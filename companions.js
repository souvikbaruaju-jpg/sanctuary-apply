// SanctuaryApply — Dynamic Animated Pet AI Companion Trio
// 1. Komola (Orange & White Cat) — Calm Strategist, Anxiety Grounding & Resume Nuance
// 2. Makhan (Cream-Coloured Labrador) — Steady ADHD/AuDHD Pacing Anchor & Micro-Step Guide
// 3. Sona (Golden Retriever) — Warm Empathetic Cheerleader, Interview & LinkedIn Courage
// Original artisanal SVG line art inspired by warm Bengali illustration craft; honours Stillness Mode.

window.SanctuaryCompanions = (function() {
  const PETS = {
    cat: {
      id: 'cat',
      name: 'Komola',
      species: 'Orange & White Cat',
      role: 'Calm Strategist & Resume Whisperer',
      greeting: 'Purr… hello friend. I am Komola, your orange-and-white cat. No rush at all — want me to simplify this JD, boost your ATS score, or sit quietly while you breathe?',
      systemPersona: 'You are Komola, a gentle, perceptive, literary orange-and-white cat AI companion inside SanctuaryApply. Speak warmly, concisely, with grounded calm and subtle feline charm (never cringe, never preachy). Help with JD breakdowns, ATS resume tweaks, anxiety grounding, and clear thinking.',
      svg: `
        <svg class="pet-svg pet-cat" viewBox="0 0 88 88" fill="none" aria-hidden="true">
          <!-- Swaying Orange-White Tail -->
          <path class="pet-tail" d="M64 62 C78 58, 82 40, 72 34 C66 31, 64 38, 69 42" stroke="#D97838" stroke-width="6.5" stroke-linecap="round"/>
          <path class="pet-tail" d="M72 34 C69 32, 66 34, 67 38" stroke="#FFFDF9" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Body (Warm White Chest + Ginger Patches) -->
          <ellipse class="pet-body" cx="42" cy="60" rx="22" ry="17" fill="#FFFDF9" stroke="#3B2E26" stroke-width="2"/>
          <path class="pet-body" d="M22 57 C24 46, 36 44, 42 46 C37 52, 34 62, 26 67 C22 64, 21 60, 22 57 Z" fill="#E68642"/>
          <path class="pet-body" d="M52 46 C60 48, 64 56, 62 65 C55 62, 53 54, 52 46 Z" fill="#E68642"/>
          <!-- Head -->
          <g class="pet-head">
            <!-- Ears with twitch -->
            <path class="pet-ear-l" d="M25 32 L21 15 L36 24 Z" fill="#E68642" stroke="#3B2E26" stroke-width="2" stroke-linejoin="round"/>
            <path class="pet-ear-l" d="M25 29 L24 20 L32 25 Z" fill="#F6C5B2"/>
            <path class="pet-ear-r" d="M59 32 L63 15 L48 24 Z" fill="#E68642" stroke="#3B2E26" stroke-width="2" stroke-linejoin="round"/>
            <path class="pet-ear-r" d="M59 29 L60 20 L52 25 Z" fill="#F6C5B2"/>
            <!-- Face Circle -->
            <ellipse cx="42" cy="36" rx="19" ry="16" fill="#FFFDF9" stroke="#3B2E26" stroke-width="2"/>
            <!-- Ginger Forehead Cap + Tabby Stripes -->
            <path d="M24 31 C26 21, 35 19, 42 20 C49 19, 58 21, 60 31 C53 26, 48 27, 42 30 C36 27, 31 26, 24 31 Z" fill="#E68642"/>
            <path d="M39 21 L39 26 M42 20 L42 27 M45 21 L45 26" stroke="#B45322" stroke-width="1.6" stroke-linecap="round"/>
            <!-- Blinking Eyes -->
            <g class="pet-eyes">
              <ellipse cx="34.5" cy="36.5" rx="2.4" ry="2.8" fill="#2B2A27"/>
              <circle cx="35.3" cy="35.5" r="0.9" fill="#FFFDF9"/>
              <ellipse cx="49.5" cy="36.5" rx="2.4" ry="2.8" fill="#2B2A27"/>
              <circle cx="50.3" cy="35.5" r="0.9" fill="#FFFDF9"/>
            </g>
            <!-- Rosy Cheeks, Pink Nose & Smile -->
            <circle cx="29.5" cy="40" r="2.6" fill="#F3B8A6" opacity="0.7"/>
            <circle cx="54.5" cy="40" r="2.6" fill="#F3B8A6" opacity="0.7"/>
            <polygon points="42,39 39.5,41.5 44.5,41.5" fill="#E07D73"/>
            <path d="M38 43 Q42 46 46 43" stroke="#3B2E26" stroke-width="1.6" stroke-linecap="round" fill="none"/>
            <!-- Whiskers -->
            <path d="M20 38 L28 39 M19 42 L28 42 M64 38 L56 39 M65 42 L56 42" stroke="#7A6A5F" stroke-width="1.2" stroke-linecap="round"/>
          </g>
          <!-- Little White Paws -->
          <ellipse cx="34" cy="74" rx="5.5" ry="3.5" fill="#FFFDF9" stroke="#3B2E26" stroke-width="1.8"/>
          <ellipse cx="50" cy="74" rx="5.5" ry="3.5" fill="#FFFDF9" stroke="#3B2E26" stroke-width="1.8"/>
        </svg>`
    },
    lab: {
      id: 'lab',
      name: 'Makhan',
      species: 'Cream Labrador',
      role: 'Steady ADHD Anchor & Micro-Step Pal',
      greeting: 'Gentle tail wag! I am Makhan, your cream Labrador. Feeling scattered or stuck on where to start? Let us break this into one tiny 30-second step together.',
      systemPersona: 'You are Makhan, a steady, deeply comforting cream-coloured Labrador AI companion inside SanctuaryApply. You specialise in ADHD/AuDHD executive-function support: breaking intimidating tasks into 2-3 tiny concrete steps, reminding the user to hydrate, and speaking with calm, practical loyalty.',
      svg: `
        <svg class="pet-svg pet-lab" viewBox="0 0 88 88" fill="none" aria-hidden="true">
          <!-- Gently Wagging Cream Tail -->
          <path class="pet-tail" d="M64 60 C75 56, 80 47, 78 39" stroke="#E9D6B5" stroke-width="7" stroke-linecap="round"/>
          <path class="pet-tail" d="M64 60 C75 56, 80 47, 78 39" stroke="#3B2E26" stroke-width="1.6" stroke-linecap="round" opacity="0.35"/>
          <!-- Cozy Cream Body + Sage Collar -->
          <ellipse class="pet-body" cx="42" cy="60" rx="22" ry="16" fill="#F4E7CE" stroke="#3B2E26" stroke-width="2"/>
          <path d="M29 48 Q42 54 55 48" stroke="#2A5246" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="42" cy="53.5" r="3" fill="#D4A96A" stroke="#3B2E26" stroke-width="1.2"/>
          <!-- Head -->
          <g class="pet-head">
            <!-- Soft Floppy Labrador Ears -->
            <path class="pet-ear-l" d="M25 27 C17 30, 15 44, 21 48 C25 50, 28 44, 27 35 Z" fill="#E3CCA6" stroke="#3B2E26" stroke-width="2"/>
            <path class="pet-ear-r" d="M59 27 C67 30, 69 44, 63 48 C59 50, 56 44, 57 35 Z" fill="#E3CCA6" stroke="#3B2E26" stroke-width="2"/>
            <!-- Broad Friendly Lab Head -->
            <rect x="24" y="18" width="36" height="31" rx="15" fill="#F6EBDA" stroke="#3B2E26" stroke-width="2"/>
            <!-- Soft Cream Muzzle -->
            <ellipse cx="42" cy="41" rx="11" ry="7.5" fill="#FFFDF9"/>
            <!-- Blinking Warm Eyes -->
            <g class="pet-eyes">
              <circle cx="34" cy="32" r="2.6" fill="#2B2A27"/>
              <circle cx="34.9" cy="31.1" r="0.9" fill="#FFFDF9"/>
              <circle cx="50" cy="32" r="2.6" fill="#2B2A27"/>
              <circle cx="50.9" cy="31.1" r="0.9" fill="#FFFDF9"/>
            </g>
            <!-- Soft Brow Dots -->
            <path d="M31 27 Q34 25.5 36.5 27 M47.5 27 Q50 25.5 53 27" stroke="#C9B08A" stroke-width="1.5" stroke-linecap="round"/>
            <!-- Warm Dark Nose & Happy Smile -->
            <ellipse cx="42" cy="38.5" rx="4.2" ry="3" fill="#3B2E26"/>
            <path d="M37 43 Q42 46.5 47 43" stroke="#3B2E26" stroke-width="1.7" stroke-linecap="round" fill="none"/>
            <path d="M40 44.5 Q42 48.5 44 44.5" fill="#E88F88"/>
          </g>
          <!-- Cream Paws -->
          <ellipse cx="33" cy="74" rx="6" ry="3.6" fill="#F6EBDA" stroke="#3B2E26" stroke-width="1.8"/>
          <ellipse cx="51" cy="74" rx="6" ry="3.6" fill="#F6EBDA" stroke="#3B2E26" stroke-width="1.8"/>
        </svg>`
    },
    golden: {
      id: 'golden',
      name: 'Sona',
      species: 'Golden Retriever',
      role: 'Empathetic Cheerleader & Interview Coach',
      greeting: 'Warmest sunshine hello! I am Sona, your Golden Retriever. You are already doing so much better than your brain tells you. Ready to practice a gentle 60-second intro or write a humble LinkedIn hello?',
      systemPersona: 'You are Sona, an affectionate, emotionally intelligent Golden Retriever AI companion inside SanctuaryApply. You help with interview confidence, LinkedIn outreach courage, celebrating tiny wins, and combating imposter syndrome with grounded warmth (never toxic positivity).',
      svg: `
        <svg class="pet-svg pet-golden" viewBox="0 0 88 88" fill="none" aria-hidden="true">
          <!-- Fluffy Feathered Golden Tail -->
          <path class="pet-tail" d="M63 59 C76 54, 82 43, 77 33 C73 37, 70 43, 66 50" fill="#E3A84B" stroke="#3B2E26" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Golden Body + Fluffy Chest Ruff -->
          <ellipse class="pet-body" cx="42" cy="60" rx="22" ry="16" fill="#E4A94D" stroke="#3B2E26" stroke-width="2"/>
          <path class="pet-body" d="M31 50 C34 57, 38 62, 42 63 C46 62, 50 57, 53 50 C48 53, 36 53, 31 50 Z" fill="#F6D598"/>
          <!-- Terracotta Bandana -->
          <path d="M30 48 Q42 56 54 48 L42 58 Z" fill="#B45F45" stroke="#3B2E26" stroke-width="1.4" stroke-linejoin="round"/>
          <!-- Head -->
          <g class="pet-head">
            <!-- Wavy Golden Feathered Ears -->
            <path class="pet-ear-l" d="M25 25 C15 29, 13 45, 20 50 C25 51, 27 44, 27 34 Z" fill="#C9882F" stroke="#3B2E26" stroke-width="2"/>
            <path class="pet-ear-r" d="M59 25 C69 29, 71 45, 64 50 C59 51, 57 44, 57 34 Z" fill="#C9882F" stroke="#3B2E26" stroke-width="2"/>
            <!-- Fluffy Golden Head + Top Tuft -->
            <path d="M38 18 Q42 13 46 18" stroke="#C9882F" stroke-width="3" stroke-linecap="round"/>
            <rect x="24" y="18" width="36" height="31" rx="15" fill="#EBB45C" stroke="#3B2E26" stroke-width="2"/>
            <!-- Lighter Golden Muzzle -->
            <ellipse cx="42" cy="40.5" rx="11.5" ry="7.5" fill="#F9DFAC"/>
            <!-- Blinking Joyful Eyes -->
            <g class="pet-eyes">
              <circle cx="34" cy="31.5" r="2.6" fill="#2B2A27"/>
              <circle cx="34.9" cy="30.6" r="0.9" fill="#FFFDF9"/>
              <circle cx="50" cy="31.5" r="2.6" fill="#2B2A27"/>
              <circle cx="50.9" cy="30.6" r="0.9" fill="#FFFDF9"/>
            </g>
            <!-- Nose & Golden Smile -->
            <ellipse cx="42" cy="38" rx="4.2" ry="3" fill="#3B2E26"/>
            <path d="M36 42.5 Q42 47 48 42.5" stroke="#3B2E26" stroke-width="1.7" stroke-linecap="round" fill="none"/>
            <path d="M39.5 44.5 Q42 49.5 44.5 44.5" fill="#E67E77"/>
          </g>
          <!-- Golden Paws -->
          <ellipse cx="33" cy="74" rx="6" ry="3.6" fill="#F2C879" stroke="#3B2E26" stroke-width="1.8"/>
          <ellipse cx="51" cy="74" rx="6" ry="3.6" fill="#F2C879" stroke="#3B2E26" stroke-width="1.8"/>
        </svg>`
    }
  };

  let activePetId = 'cat';
  let chatOpen = false;
  let messages = [];

  function initWidget() {
    const dock = document.getElementById('companionDock');
    if (!dock) return;
    renderDock();
    messages = [{ pet: 'cat', text: PETS.cat.greeting }];
    renderChatMessages();
  }

  function renderDock() {
    const trioHost = document.getElementById('petTrioHost');
    if (!trioHost) return;
    trioHost.innerHTML = ['cat', 'lab', 'golden'].map(id => {
      const p = PETS[id];
      return `<button class="pet-avatar-btn ${activePetId === id ? 'active' : ''}" title="${p.name} (${p.species}) — ${p.role}" onclick="SanctuaryCompanions.selectAndOpen('${id}')">
        ${p.svg}
        <span>${p.name}</span>
      </button>`;
    }).join('');
  }

  function renderChatHeader() {
    const p = PETS[activePetId];
    const h = document.getElementById('chatPetHeader');
    if (!h) return;
    h.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;">
        <div style="width:46px;height:46px;flex-shrink:0;">${p.svg}</div>
        <div>
          <strong style="font-size:14.5px;color:var(--sage);">${p.name} &bull; ${p.species}</strong>
          <div style="font-size:11.5px;color:var(--muted);">${p.role}</div>
        </div>
      </div>
      <button class="btn btn-ghost btn-sm" onclick="SanctuaryCompanions.toggleChat(false)">Close</button>
    `;
    const switcher = document.getElementById('chatPetSwitcher');
    if (switcher) {
      switcher.innerHTML = ['cat', 'lab', 'golden'].map(id => {
        const pet = PETS[id];
        return `<button class="tone-chip ${activePetId === id ? 'active' : ''}" onclick="SanctuaryCompanions.switchPet('${id}')">${pet.name} (${pet.species.split(' ')[0]})</button>`;
      }).join('');
    }
  }

  function renderChatMessages() {
    const box = document.getElementById('chatMessagesHost');
    if (!box) return;
    box.innerHTML = messages.map(m => {
      if (m.user) {
        return `<div class="chat-bubble user">${window.esc ? window.esc(m.text) : m.text}</div>`;
      }
      const p = PETS[m.pet || activePetId];
      return `<div class="chat-bubble bot">
        <div class="chat-sender">${p.name} (${p.species})</div>
        <div style="white-space:pre-line;">${window.esc ? window.esc(m.text) : m.text}</div>
      </div>`;
    }).join('');
    box.scrollTop = box.scrollHeight;
  }

  function toggleChat(forceState) {
    chatOpen = typeof forceState === 'boolean' ? forceState : !chatOpen;
    const panel = document.getElementById('companionChatPanel');
    if (panel) panel.classList.toggle('hidden', !chatOpen);
    if (chatOpen) {
      renderChatHeader();
      renderChatMessages();
    }
  }

  function switchPet(id) {
    if (!PETS[id]) return;
    activePetId = id;
    renderDock();
    renderChatHeader();
    messages.push({ pet: id, text: PETS[id].greeting });
    renderChatMessages();
  }

  function selectAndOpen(id) {
    activePetId = id;
    renderDock();
    toggleChat(true);
    if (!messages.some(m => m.pet === id)) {
      messages.push({ pet: id, text: PETS[id].greeting });
      renderChatMessages();
    }
  }

  function getActiveContextSummary() {
    if (!window.store) return '';
    const v = window.store.vault || {};
    const ready = typeof window.getReadyJobs === 'function' ? window.getReadyJobs() : [];
    const curJob = ready[window.ui?.cardIdx || 0];
    let ctx = `User Profile: ${v.name || 'Candidate'}, ${v.years || ''} yrs exp, Skills: ${(v.skills || []).slice(0, 8).join(', ')}.`;
    if (curJob) {
      ctx += `\nCurrently Viewing Job: ${curJob.role} at ${curJob.org} (${curJob.modeLocation}). ATS Score: ${curJob.atsScore}%, Fitment Score: ${curJob.fitmentScore}%. Missing optional keywords: ${(curJob.atsMissing || []).join(', ')}. JD excerpt: ${(curJob.fullJd || '').slice(0, 500)}`;
    }
    return ctx;
  }

  function builtInSmartReply(userText, petId) {
    const low = userText.toLowerCase();
    const ready = typeof window.getReadyJobs === 'function' ? window.getReadyJobs() : [];
    const curJob = ready[window.ui?.cardIdx || 0];

    if (low.includes('anxi') || low.includes('panic') || low.includes('overwhelm') || low.includes('tired') || low.includes('sad') || low.includes('depress')) {
      return `I hear you, and it is completely okay to feel heavy right now. Let's drop the pressure:\n\n1. Tap "Breathe / Pause" at the top for a 4-4-6 gentle breath.\n2. Switch your check-in to "Overwhelmed" to hide all dates and show just 1 calm card.\n3. Even closing the app to drink water and rest counts as taking care of your career today.`;
    }
    if (low.includes('tour') || low.includes('how to use') || low.includes('tutorial')) {
      setTimeout(() => { if (window.SanctuaryTour) window.SanctuaryTour.start(); }, 500);
      return `Right away! I am launching the live on-screen Guided Tour for you now so every button highlights step-by-step.`;
    }
    if (low.includes('ats') || low.includes('score') || low.includes('resume')) {
      if (curJob) {
        const miss = (curJob.atsMissing || []).slice(0, 4).join(', ');
        return `For ${curJob.role} at ${curJob.org}, your tailored resume already hits ${curJob.atsScore}% ATS and ${curJob.fitmentScore}% JD-Resume Fitment!\n\nTo push it even higher truthfully:\n• Check if you genuinely have experience with: ${miss || 'the core leadership scope'}.\n• Add 1-2 concrete numbers (%, people reached, outcomes) inside "My Resume & Vault" and every role auto-updates immediately.`;
      }
      return `Upload your PDF/DOCX in "My Resume & Vault", then paste any JD in "+ Add Job / JD". SanctuaryApply automatically ranks your strongest quantified achievements first and shows your exact Before → After ATS score!`;
    }
    if (low.includes('jd') || low.includes('explain') || low.includes('simple')) {
      if (curJob) {
        return `Here is ${curJob.role} at ${curJob.org} in 3 calm bullets:\n• What it is: ${curJob.modeLocation} role (${curJob.deadlineLabel}).\n• Your match: ${curJob.fitmentVerdict}\n• Easiest next step: Open the "Download ATS PDF" button (already tailored) and tap "Draft Tailored Email" — takes under 60 seconds!`;
      }
      return `Paste any long, overwhelming Job Description into "+ Add Job / JD" and I will break it into 3 calm sentences so you never have to read a wall of corporate jargon.`;
    }
    if (low.includes('linkedin') || low.includes('connect') || low.includes('message') || low.includes('humble')) {
      const org = curJob ? curJob.org : 'the organisation';
      return `Here is a grounded, humble, zero-pressure LinkedIn Connect Note (under 290 chars):\n\n"Hi, I genuinely admire ${org}'s work! I'm exploring a role with your team and would love to connect, learn from your journey, and grow together in this space—zero pressure at all!"\n\nYou can also open the "LinkedIn & People" tab for 4 precision search links (Hiring Leads, HR, and Your Alumni).`;
    }
    if (low.includes('private') || low.includes('safe') || low.includes('encrypt') || low.includes('account') || low.includes('security')) {
      return `Your privacy is 100% leakproof by design:\n• Create a Vault Account (top bar) to encrypt everything with AES-256-GCM + PBKDF2-SHA256 (600,000 iterations) right inside your browser.\n• Zero central servers exist — not even the creator can ever see your resume, keys, or emails.\n• Tap "Lock" anytime to wipe decrypted data from memory immediately.`;
    }
    return `I'm right here beside you! You can ask me to:\n• "Explain this JD simply"\n• "How can I raise my ATS score?"\n• "Calm my anxiety right now"\n• "Draft a humble LinkedIn message"\n• "Start the on-screen guided tour"\n\n(Add any free Gemini/Groq/OpenRouter key in Settings to unlock deep custom AI answers from all 3 of us!)`;
  }

  async function sendUserMessage(customText) {
    const inp = document.getElementById('chatInput');
    const text = (customText || (inp ? inp.value : '')).trim();
    if (!text) return;
    if (inp && !customText) inp.value = '';

    messages.push({ user: true, text });
    renderChatMessages();

    const pet = PETS[activePetId];
    messages.push({ pet: activePetId, text: `${pet.name} is thinking gently…`, _loading: true });
    renderChatMessages();

    let reply = '';
    // Try user's Free AI cascade first if available, else crisp grounded offline response
    if (typeof window.callFreeAi === 'function') {
      const langName = (window.SANCTUARY_LANGS?.[window.currentLang]?.label) || 'English';
      const prompt = `${pet.systemPersona}\nRespond in ${langName} (matching the user's comfort). Keep your answer warm, practical, concise (max 110 words), neurodivergent-friendly (short bullets, zero overwhelm).\n\nAPP CONTEXT:\n${getActiveContextSummary()}\n\nUSER SAYS: ${text}`;
      try {
        const res = await window.callFreeAi(prompt);
        if (res && res.text) reply = res.text;
      } catch (e) {}
    }
    if (!reply) reply = builtInSmartReply(text, activePetId);

    messages = messages.filter(m => !m._loading);
    messages.push({ pet: activePetId, text: reply });
    renderChatMessages();
  }

  return {
    PETS,
    initWidget,
    toggleChat,
    switchPet,
    selectAndOpen,
    sendUserMessage,
  };
})();
