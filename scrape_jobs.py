"""
SanctuaryApply v3.0 — 100% Free Automated Background Job Radar (GitHub Actions)
Zero paid APIs, zero pip dependencies (Python 3 standard library only).
Runs automatically every 6 hours on public GitHub Actions (free & unlimited),
pulls fresh listings from public APIs & Indian/global boards, and writes jobs_feed.json
for GitHub Pages to serve to unlimited users at INR 0 forever.
"""

import json
import re
import urllib.request
from datetime import datetime, timezone
from html.parser import HTMLParser
from typing import Any, Dict, List

USER_AGENT = "Mozilla/5.0 (compatible; SanctuaryApplyOpenRadar/3.0; +https://github.com)"

JSON_APIS = [
    {"name": "Remotive", "url": "https://remotive.com/api/remote-jobs?limit=35", "kind": "remotive"},
    {"name": "Arbeitnow", "url": "https://www.arbeitnow.com/api/job-board-api", "kind": "arbeitnow"},
    {"name": "Jobicy", "url": "https://jobicy.com/api/v2/remote-jobs?count=25", "kind": "jobicy"},
]

HTML_BOARDS = [
    {"name": "OnePurpos", "url": "https://onepurpos.in/jobs/", "base": "https://onepurpos.in", "sector": "Social Impact & Gender"},
    {"name": "DevNetJobsIndia", "url": "https://www.devnetjobsindia.org/", "base": "https://www.devnetjobsindia.org", "sector": "Social Impact & Gender"},
    {"name": "DevelopmentWala", "url": "https://developmentwala.org/jobs/in/delhi/", "base": "https://developmentwala.org", "sector": "Social Impact & Gender"},
    {"name": "NGOBox", "url": "https://ngobox.org/job_listing.php", "base": "https://ngobox.org", "sector": "Social Impact & Gender"},
    {"name": "Feminism in India", "url": "https://feminisminindia.com/jobs/", "base": "https://feminisminindia.com", "sector": "Social Impact & Gender"},
    {"name": "GenderJobs", "url": "https://genderjobs.org/", "base": "https://genderjobs.org", "sector": "Social Impact & Gender"},
    {"name": "Arthan Careers", "url": "https://www.arthancareers.com/job-listing", "base": "https://www.arthancareers.com", "sector": "Social Impact & Gender"},
    {"name": "ReliefWeb India", "url": "https://reliefweb.int/jobs?advanced-search=%28C119%29", "base": "https://reliefweb.int", "sector": "Social Impact & Gender"},
]

SECTOR_KEYWORDS = {
    "Social Impact & Gender": ["gender", "srhr", "ngo", "nonprofit", "education", "curriculum", "safeguarding", "policy", "advocacy", "community", "impact", "humanitarian", "climate", "youth", "public health", "merl", "csr"],
    "HR & Talent": ["human resources", "hr ", "talent", "recruit", "people operations", "people & culture", "l&d", "posh", "dei", "diversity", "compensation", "payroll"],
    "Tech & Engineering": ["engineer", "developer", "python", "javascript", "react", "data", "machine learning", "ai ", "devops", "cloud", "qa", "software", "backend", "frontend", "fullstack"],
    "Product & Design": ["product manager", "ux", "ui ", "designer", "researcher", "brand", "creative", "graphic", "content", "copywriter", "marketing", "growth"],
    "Operations & Finance": ["operations", "program manager", "project manager", "strategy", "finance", "analyst", "consultant", "account", "partnership", "fundraising"],
}


class _LinkExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self._href = None
        self._text = []

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            self._href = dict(attrs).get("href", "")
            self._text = []

    def handle_data(self, data):
        if self._href is not None:
            self._text.append(data)

    def handle_endtag(self, tag):
        if tag == "a" and self._href is not None:
            txt = " ".join("".join(self._text).split())
            if 14 <= len(txt) <= 135:
                self.links.append((txt, self._href))
            self._href = None
            self._text = []


def strip_html(raw: str) -> str:
    txt = re.sub(r"<(br|p|div|li|h[1-6])[^>]*>", "\n", raw or "", flags=re.I)
    txt = re.sub(r"<[^>]+>", " ", txt)
    lines = [re.sub(r"[ \t]{2,}", " ", ln).strip() for ln in txt.splitlines()]
    return "\n".join(ln for ln in lines if ln)[:2200]


def classify_sector(text: str, default_sector: str = "Operations & Finance") -> str:
    low = (text or "").lower()
    best_sec, best_hits = default_sector, 0
    for sec, kws in SECTOR_KEYWORDS.items():
        hits = sum(1 for k in kws if k in low)
        if hits > best_hits:
            best_hits, best_sec = hits, sec
    return best_sec


def fetch_url(url: str, timeout: int = 12) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/json,text/html"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", errors="ignore")


def collect_from_json_apis() -> List[Dict[str, Any]]:
    items: List[Dict[str, Any]] = []
    for src in JSON_APIS:
        try:
            data = json.loads(fetch_url(src["url"]))
            if src["kind"] == "remotive":
                for j in (data.get("jobs") or [])[:30]:
                    desc = strip_html(j.get("description", ""))
                    role = (j.get("title") or "").strip()
                    org = (j.get("company_name") or "Remote Company").strip()
                    loc = (j.get("candidate_required_location") or "Worldwide Remote").strip()
                    items.append({
                        "org": org, "role": role, "modeLocation": f"Remote | {loc}",
                        "deadlineLabel": "Active (Live Feed)", "applyEmail": "",
                        "portalUrl": j.get("url", ""), "sector": classify_sector(f"{role} {j.get('category','')} {desc[:300]}"),
                        "source": "Remotive", "fullJd": desc or f"{role} at {org} ({loc}).",
                    })
            elif src["kind"] == "arbeitnow":
                for j in (data.get("data") or [])[:25]:
                    desc = strip_html(j.get("description", ""))
                    role = (j.get("title") or "").strip()
                    org = (j.get("company_name") or "Hiring Team").strip()
                    loc = ("Remote | " if j.get("remote") else "") + (j.get("location") or "Global")
                    items.append({
                        "org": org, "role": role, "modeLocation": loc,
                        "deadlineLabel": "Active (Live Feed)", "applyEmail": "",
                        "portalUrl": j.get("url", ""), "sector": classify_sector(f"{role} {' '.join(j.get('tags') or [])} {desc[:300]}"),
                        "source": "Arbeitnow", "fullJd": desc or f"{role} at {org} ({loc}).",
                    })
            elif src["kind"] == "jobicy":
                for j in (data.get("jobs") or [])[:25]:
                    desc = strip_html(j.get("jobDescription") or j.get("jobExcerpt") or "")
                    role = (j.get("jobTitle") or "").strip()
                    org = (j.get("companyName") or "Remote Org").strip()
                    loc = (j.get("jobGeo") or "Remote").strip()
                    items.append({
                        "org": org, "role": role, "modeLocation": f"Remote | {loc}",
                        "deadlineLabel": "Active (Live Feed)", "applyEmail": "",
                        "portalUrl": j.get("url", ""), "sector": classify_sector(f"{role} {desc[:300]}"),
                        "source": "Jobicy", "fullJd": desc or f"{role} at {org} ({loc}).",
                    })
        except Exception as exc:
            print(f"[warn] API {src['name']} skipped: {exc}")
    return items


def collect_from_html_boards() -> List[Dict[str, Any]]:
    items: List[Dict[str, Any]] = []
    job_hints = [
        "manager", "officer", "coordinator", "lead", "specialist", "consultant", "trainer",
        "associate", "analyst", "research", "program", "programme", "engineer", "designer",
        "director", "fellow", "advisor", "gender", "education", "safeguarding", "posh", "hr",
    ]
    noise_hints = ["login", "register", "sign in", "privacy", "cookie", "about us", "contact us", "terms", "subscribe", "blog"]

    for board in HTML_BOARDS:
        try:
            html = fetch_url(board["url"], timeout=10)
            parser = _LinkExtractor()
            parser.feed(html)
            added_here = 0
            for title, href in parser.links:
                if added_here >= 10:
                    break
                low = title.lower()
                if any(n in low for n in noise_hints):
                    continue
                if not any(h in low for h in job_hints):
                    continue
                full_url = href if href.startswith("http") else (board["base"].rstrip("/") + "/" + href.lstrip("/"))
                org_guess, role_clean = f"Via {board['name']}", title[:95]
                if " at " in title:
                    p = title.split(" at ", 1)
                    role_clean, org_guess = p[0].strip()[:90], p[1].strip()[:60]
                elif " - " in title and len(title.split(" - ")) == 2:
                    p = title.split(" - ")
                    role_clean, org_guess = p[0].strip()[:90], p[1].strip()[:60]

                items.append({
                    "org": org_guess, "role": role_clean,
                    "modeLocation": f"India / Remote ({board['name']})",
                    "deadlineLabel": "Fresh Radar Listing",
                    "applyEmail": "",
                    "portalUrl": full_url,
                    "sector": classify_sector(title, board["sector"]),
                    "source": board["name"],
                    "fullJd": f"ROLE OVERVIEW\n{role_clean} at {org_guess} (discovered via {board['name']}).\n\nOpen the official listing URL to review full eligibility and paste any extra JD details into SanctuaryApply for deep ATS tailoring.",
                })
                added_here += 1
        except Exception as exc:
            print(f"[warn] Board {board['name']} skipped: {exc}")
    return items


def main() -> None:
    collected = collect_from_html_boards() + collect_from_json_apis()
    seen = set()
    deduped = []
    for item in collected:
        if not item.get("role") or not item.get("portalUrl"):
            continue
        key = (item["org"].lower()[:30], item["role"].lower()[:50])
        if key in seen:
            continue
        seen.add(key)
        item["id"] = f"feed_{abs(hash(key)) % 10000000}"
        deduped.append(item)

    # Preserve existing feed if all remote fetches failed in a restricted environment
    out_path = "jobs_feed.json"
    if not deduped:
        print("No new items fetched; keeping existing jobs_feed.json intact.")
        return

    payload = {
        "updated_at": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
        "count": len(deduped[:120]),
        "sources": [s["name"] for s in HTML_BOARDS] + [s["name"] for s in JSON_APIS],
        "jobs": deduped[:120],
    }
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
    print(f"Wrote {payload['count']} fresh jobs to {out_path} at {payload['updated_at']}.")


if __name__ == "__main__":
    main()
