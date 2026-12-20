// SanctuaryApply — Interactive Spotlight On-Screen Tutorial, Searchable FAQ & Dedication ("From Soups to Saanjh!")

window.SANCTUARY_DEDICATION_HTML = `
  <div class="dedication-folio">
    <!-- Original Artisanal Studio-Inspired Botanical & Lantern Linework -->
    <div style="text-align:center;margin-bottom:14px;">
      <svg width="110" height="44" viewBox="0 0 120 48" fill="none" style="opacity:var(--art-opacity);">
        <path d="M12 34 C30 34, 42 18, 60 18 C78 18, 90 34, 108 34" stroke="var(--ochre)" stroke-width="1.4" fill="none"/>
        <path d="M46 34 C51 20, 56 12, 60 8 C64 12, 69 20, 74 34" stroke="var(--sage)" stroke-width="1.8" fill="var(--sage-light)"/>
        <path d="M36 34 C43 24, 52 20, 60 34 C68 20, 77 24, 84 34" stroke="var(--clay)" stroke-width="1.5" fill="none"/>
        <circle cx="60" cy="6" r="3" fill="var(--clay)"/>
        <circle cx="24" cy="28" r="2" fill="var(--ochre)"/>
        <circle cx="96" cy="28" r="2" fill="var(--ochre)"/>
      </svg>
      <div style="font-size:11.5px;letter-spacing:0.18em;text-transform:uppercase;color:var(--clay);font-weight:700;margin-top:2px;">
        An Archival Note of Gratitude &amp; Solidarity
      </div>
      <h2 style="font-family:var(--font-display);font-size:31px;font-weight:700;color:var(--sage);margin:6px 0 4px;line-height:1.15;">
        For Sayantani — From Soups to Saanjh
      </h2>
      <div style="font-family:var(--font-display);font-style:italic;font-size:16.5px;color:var(--ochre);">
        “Not built to hustle harder; built so a tired mind may breathe and still claim its rightful room.”
      </div>
    </div>

    <div class="dedication-prose">
      <p>
        There is a quiet, bureaucratic cruelty woven into the modern labour market—one that rarely makes it into glossy corporate brochures. Before a human being is ever granted the dignity of a conversation, they are asked to perform an exhausting liturgy of unpaid administrative theatre: decoding opaque job descriptions, tailoring the same biography a dozen times over for algorithmic gatekeepers, hunting down strangers across networks, and composing earnest emails into an indifferent void. For someone carrying mental or physical fatigue, anxiety, panic, or a neurodivergent nervous system, that ritual does not merely feel tedious—it becomes an insurmountable wall.
      </p>
      <p>
        <strong>This sanctuary exists because of Sayantani.</strong> Without her honesty, her lived grace, and the quiet resilience with which she navigates both brilliant work and difficult days, none of these lines of code would ever have been imagined. Watching someone you love deeply possess immense capability—yet be drained by the sheer mechanical friction of applying—forces a reckoning. Every calm colour palette, every breathing pause, every 1-click tailored resume and humble outreach note here carries my deepest gratitude and thanks to her. <em>From Soups to Saanjh, always.</em>
      </p>
      <p>
        <strong>Why I built this — and why it shall remain 100% free forever:</strong><br/>
        Working as an HR and Talent professional inside a humanpower-driven organisation, I have stood on the other side of the hiring table long enough to see the exact architecture of this exhaustion—where hours bleed away, where capable candidates are lost to formatting fatigue, and how little genuine empathy conventional recruitment software spares for the applicant. As someone who is <strong>neurodivergent myself</strong>, I did not need a focus group to understand executive dysfunction, sensory overload, or decision paralysis; I live beside them every day.
      </p>
      <p>
        So I built SanctuaryApply from the candidate’s side of the barricades: to automate the gruelling manual labour—discovering roles, mapping relevant people, tailoring data-oriented ATS resumes to every single JD, and sending thoughtful applications—while keeping the interface tender, accessible, and strictly private in the user’s own hands. I have zero desire to monetise anyone’s vulnerability or turn basic livelihood-seeking into yet another subscription rent. This is offered simply in empathy, craft, and solidarity—free forever, open source, for anyone who needs a gentler bridge toward their next chapter.
      </p>
    </div>

    <div class="dedication-signoff">
      <div>
        <div style="font-family:var(--font-display);font-size:22px;font-weight:700;color:var(--sage);">— Souvik Barua</div>
        <div style="font-size:12.5px;color:var(--muted);"><em>From Soups to Saanjh</em> &bull; HR &amp; Talent Practitioner, Neurodivergent Builder</div>
      </div>
      <a class="btn btn-indigo btn-sm" href="https://www.linkedin.com/in/souvikbarua" target="_blank" rel="noopener noreferrer">
        Connect with Souvik on LinkedIn &rarr;
      </a>
    </div>
  </div>
`;

window.SANCTUARY_FAQS = [
  {
    q: "1. How is my data 100% private and leakproof? Can the creator or anyone else see my resume?",
    a: "No one — not the creator, not Cloudflare, not GitHub — can ever read your data because there is ZERO central database or backend server. When you create a Vault Account, your resume, JDs, contacts, and API keys are encrypted directly inside your browser using native C++ Web Crypto API (OWASP 2026 standard: PBKDF2-HMAC-SHA256 with 600,000 iterations + AES-256-GCM authenticated encryption with a unique random 96-bit IV on every save). Your decryption key stays non-exportable in RAM only while unlocked, and tapping 'Lock' immediately clears it from memory."
  },
  {
    q: "2B. How do 24/7 Background Job Scraping, Scheduled 9:30 AM Sending, Auto Follow-Ups & Automatic Cross-Device Sync work for ₹0?",
    a: "• 24/7 Background Job Scraping: A free GitHub Action (unlimited on public repos) runs every 6 hours, scrapes 11+ public Indian & global remote/impact/tech/HR boards into jobs_feed.json, and serves it free to every user via GitHub Pages.
• Scheduled 9:30 AM Sending & Auto 7d/14d Follow-Ups: Powered 24/7 by your own free Google Apps Script hourly time-driven trigger (Google gives every Gmail account 90 mins/day trigger runtime & 100 email recipients/day free!). Queued emails & tailored PDFs sit safely in your own Gmail Drafts and fire automatically even when your phone is off—auto-cancelling follow-ups if the employer replies!
• Automatic Zero-Knowledge Cross-Device Sync: Every time you save changes inside an Encrypted Vault Account, your browser encrypts the entire workspace with AES-256-GCM and silently syncs the unreadable ciphertext to a private Gmail Draft attachment (up to 25 MB!). Open SanctuaryApply on another phone or laptop, paste your Bridge URL + Passphrase, and everything decrypts automatically."
  },
  {
    q: "2. Why is SanctuaryApply 100% free forever for unlimited users?",
    a: "It runs completely inside your own device's browser (Local-First architecture) and is licensed under GNU AGPL-3.0. There are no server compute bills, no database hosting fees, and no subscriptions. Optional AI rewrites use your own free API keys (Gemini, Groq, OpenRouter, Cerebras, Mistral, or zero-key Pollinations), and optional 1-click email sending uses your own free Google Apps Script Web App (100 free Gmail recipients/day)."
  },
  {
    q: "3. What is the difference between ATS Resume Score and JD–Resume Fitment Score?",
    a: "• ATS Resume Score (Before → After) measures how cleanly automated Applicant Tracking Systems parse your resume for this exact opening: exact JD keyword density (45%), quantified metrics (20%), single-column ATS structure (20%), and role-title alignment (15%).\n• JD–Resume Fitment Score evaluates your true holistic suitability across 5 transparent dimensions: Skills & Keywords (30%), Experience Relevance (25%), Quantified Impact (20%), Education & Credentials (15%), and Location & Mode (10%)."
  },
  {
    q: "4. How does the app adapt for Panic, Anxiety, Depression, Fatigue, ADHD, AuDHD & Autism?",
    a: "Tap your current state in the top Emotional Check-In:\n• Overwhelmed activates Tunnel Focus Mode (hides everything except 1 calm card) + Anxiety Shield (hides dates & backlog counts).\n• Fatigued / Bed increases typography size, shows only your top 3 cards, and offers Eyes-Closed Listen Aloud.\n• Scattered / ADHD activates a gentle Tiimo-style 5/10-min progress bar (no scary countdowns) + 3 tiny checkable micro-steps.\n• Comfort & Sensory lets you choose 4 glare-free art palettes (including Dark Migraine & Quiet Monochrome), Lexend font, and Stillness Mode (zero motion). And every 'Send' has a 5-Second Undo safety bar!"
  },
  {
    q: "5. Who are Komola, Makhan, and Sona (the 3 moving pet companions)?",
    a: "They are your dynamic AI assistant companions tucked into the bottom-right corner:\n• Komola (Orange & White Cat): Calm strategist for simplifying JDs, ATS tips & grounding.\n• Makhan (Cream Labrador): Steady ADHD/AuDHD anchor for breaking tasks into tiny steps.\n• Sona (Golden Retriever): Warm cheerleader for interview confidence & humble LinkedIn notes.\nThey work offline with smart built-in answers, and automatically upgrade using your free AI keys when added. In Stillness Mode, their animations pause gently."
  },
  {
    q: "6. How do I update my resume later or move my encrypted account to another device?",
    a: "Upload a newer PDF or DOCX anytime inside 'My Resume & Vault' — SanctuaryApply parses it locally and automatically updates all ATS scores, Fitment scores, and tailored role PDFs. To switch devices securely, go to Settings → 'Export Encrypted .sanctuary Vault' (AES-256 encrypted file) or 'Sync Snapshot to My Gmail Draft', then import it on your new phone or laptop."
  },
  {
    q: "7. What if I forget my Vault Account passphrase?",
    a: "Because SanctuaryApply is truly Zero-Knowledge and has no backend server, nobody can reset or recover a forgotten passphrase — that is the mathematical proof that your encryption has zero backdoors. Keep your passphrase safely in a password manager (like Bitwarden or Apple/Google Passwords)."
  },
  {
    q: "8. How do the Indian languages work?",
    a: "Pick from 11 languages right in the top bar (English, हिन्दी, বাংলা, मराठी, தமிழ், తెలుగు, ಕನ್ನಡ, മലയാളം, ગુજરાતી, ਪੰਜਾਬੀ, ଓଡ଼ିଆ). The app loads crisp Noto Sans Indic fonts dynamically and translates navigation, check-in modes, breathing sanctuary, and prompts into natural contemporary phrasing."
  }
];

window.renderFaqAndDedication = function(filterText = '') {
  const dedHost = document.getElementById('dedicationTabHost');
  if (dedHost && !dedHost.dataset.loaded) {
    dedHost.innerHTML = window.SANCTUARY_DEDICATION_HTML;
    dedHost.dataset.loaded = '1';
  }
  const faqHost = document.getElementById('faqListHost');
  if (!faqHost) return;
  const q = (filterText || '').trim().toLowerCase();
  const list = window.SANCTUARY_FAQS.filter(item => !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q));
  faqHost.innerHTML = list.length ? list.map((item, idx) => `
    <details class="calm-drawer" ${idx === 0 && !q ? 'open' : ''}>
      <summary>${window.esc ? window.esc(item.q) : item.q}</summary>
      <div class="drawer-body" style="white-space:pre-line;color:var(--muted);">${window.esc ? window.esc(item.a) : item.a}</div>
    </details>
  `).join('') : `<div class="card" style="text-align:center;color:var(--muted);">No matching FAQ found — try asking Komola, Makhan, or Sona in the bottom-right chat!</div>`;
};

// ==================== PROFESSIONAL INTERACTIVE ON-SCREEN SPOTLIGHT GUIDED TOUR ====================
window.SanctuaryTour = (function() {
  const STEPS = [
    {
      selector: '#langSelect',
      title: '1. Choose Your Comfortable Language (11 Indian & Global Languages)',
      text: 'Switch smoothly between English, Hindi, Bengali, Marathi, Tamil, Telugu, Kannada, Malayalam, Gujarati, Punjabi, and Odia anytime.'
    },
    {
      selector: '#btnAccountTop',
      title: '2. Zero-Knowledge Encrypted Account (100% Leakproof)',
      text: 'Create your own private local account encrypted with AES-256-GCM + 600,000-iteration PBKDF2 right in your browser. Lock anytime with 1 tap.'
    },
    {
      selector: '#btnBreatheTop',
      title: '3. Emergency Breathe / Pause Sanctuary',
      text: 'Feeling anxious, panicked, or flooded? Tap here anytime for a 4-4-6 breathing orb, 5-4-3-2-1 grounding, or guilt-free Rest Mode.'
    },
    {
      selector: '#btnSensoryTop',
      title: '4. Comfort & Sensory Studio',
      text: 'Pick from 4 glare-free Studio-inspired themes (including Migraine Dark & Quiet Monochrome), Lexend font, Tunnel Focus, Anxiety Shield, and Stillness Mode.'
    },
    {
      selector: '.checkin-box',
      title: '5. Nervous-System Check-In',
      text: 'Tell the app how your mind & body feel today. One tap adapts the entire interface for Overwhelmed, Fatigued/Bed, ADHD, or Steady energy.'
    },
    {
      selector: '#tab-resume',
      title: '6. Upload Your Resume Anytime',
      text: 'Drop your PDF or DOCX resume locally in your browser. It builds your Master Vault and automatically updates tailored ATS resumes for every job.'
    },
    {
      selector: '#tab-queue',
      title: '7. 1-Tap Apply, Full JDs & Dual ATS + Fitment Scores',
      text: 'See Full JDs, honest Before → After ATS scores, 5D Fitment breakdowns, humble LinkedIn connects, and send with a 5-Second Undo safety bar.'
    },
    {
      selector: '#companionDock',
      title: '8. Meet Komola, Makhan & Sona — Your 3 AI Pet Companions!',
      text: 'Your orange-and-white cat, cream Labrador, and golden retriever stay right here to explain JDs simply, boost your ATS score, or calm anxiety anytime.'
    }
  ];

  let active = false;
  let stepIdx = 0;

  function start() {
    if (window.prefs && window.prefs.tunnel) {
      window.prefs.tunnel = false;
      window.savePrefs();
    }
    if (typeof window.showTab === 'function') window.showTab('queue');
    active = true;
    stepIdx = 0;
    document.getElementById('tourOverlay')?.classList.remove('hidden');
    renderStep();
    window.addEventListener('resize', renderStep);
    window.addEventListener('scroll', positionCardOnly, true);
  }

  function stop() {
    active = false;
    document.getElementById('tourOverlay')?.classList.add('hidden');
    window.removeEventListener('resize', renderStep);
    window.removeEventListener('scroll', positionCardOnly, true);
  }

  function next() {
    if (stepIdx < STEPS.length - 1) { stepIdx++; renderStep(); }
    else { stop(); if (window.toast) window.toast('Tour complete! Go gently at your own pace.'); }
  }
  function prev() {
    if (stepIdx > 0) { stepIdx--; renderStep(); }
  }

  function positionCardOnly() {
    if (!active) return;
    const step = STEPS[stepIdx];
    const target = document.querySelector(step.selector);
    const ring = document.getElementById('tourSpotlight');
    const tip = document.getElementById('tourTooltip');
    if (!ring || !tip) return;

    if (target) {
      const r = target.getBoundingClientRect();
      const pad = 8;
      ring.style.display = 'block';
      ring.style.top = Math.max(4, r.top - pad) + 'px';
      ring.style.left = Math.max(4, r.left - pad) + 'px';
      ring.style.width = Math.min(window.innerWidth - 12, r.width + pad * 2) + 'px';
      ring.style.height = (r.height + pad * 2) + 'px';

      const tipW = Math.min(360, window.innerWidth - 28);
      tip.style.width = tipW + 'px';
      let topPos = r.bottom + 16;
      if (topPos + 210 > window.innerHeight) {
        topPos = Math.max(14, r.top - 220);
      }
      let leftPos = Math.min(window.innerWidth - tipW - 14, Math.max(14, r.left));
      tip.style.top = topPos + 'px';
      tip.style.left = leftPos + 'px';
    } else {
      ring.style.display = 'none';
      tip.style.top = '22%';
      tip.style.left = '50%';
      tip.style.transform = 'translateX(-50%)';
    }
  }

  function renderStep() {
    if (!active) return;
    const step = STEPS[stepIdx];
    const target = document.querySelector(step.selector);
    if (target) {
      const behavior = document.documentElement.classList.contains('reduced-motion') ? 'auto' : 'smooth';
      target.scrollIntoView({ behavior, block: 'center', inline: 'nearest' });
    }
    const titleEl = document.getElementById('tourTitle');
    const bodyEl = document.getElementById('tourText');
    const countEl = document.getElementById('tourStepCount');
    const nextBtn = document.getElementById('tourNextBtn');
    const prevBtn = document.getElementById('tourPrevBtn');
    if (titleEl) titleEl.textContent = step.title;
    if (bodyEl) bodyEl.textContent = step.text;
    if (countEl) countEl.textContent = `Step ${stepIdx + 1} of ${STEPS.length}`;
    if (nextBtn) nextBtn.textContent = stepIdx === STEPS.length - 1 ? 'Finish Tour ✓' : 'Next →';
    if (prevBtn) prevBtn.disabled = (stepIdx === 0);
    setTimeout(positionCardOnly, 180);
  }

  return { start, stop, next, prev };
})();
