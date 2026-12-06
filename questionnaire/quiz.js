/* =========================================
   BAM | Sensory & Space Match Quiz logic
   (moved out of questionnaire/index.html)
   ========================================= */

let sterileModeActive = false;

const bammiesTrackCopy = {
  'moss-rock-eyes': {
    title: '🌿 Moss-Rock Bammie (Eyes Only · Light-Powered)',
    detail: 'Pairs smooth natural stone and moss with soft glowing eyes (no screen) powered by indoor grow light or sunlight via a capacitor, plus kid-friendly rock, moss, and sensory facts.'
  },
  'plant-eyes-quotes': {
    title: '🌱 Living Plant Bammie (Eyes + Affirmation Quotes)',
    detail: 'Combines a compact living plant/moss vessel with soft glowing eyes, swappable printed affirmation and plant-fact cards, and a simple light cue when water or light runs low. No screen, no app, no Wi-Fi.'
  },
  'heartbeat-studio': {
    title: '✨ Silent "Heartbeat" + Custom Eyes/Quotes Studio',
    detail: 'Explores an optional soft sound or silent visual "heartbeat"/pulse in quiet stretches, plus customizable eyes and messages via a $0 Starter Freebie and optional creator/theme packs.'
  },
  'biopods-42': {
    title: '🌿 42 Bio-Domes / Biopods Taxonomy (Flora, Mineralia, Insecta & Micro-Fauna, Fauna)',
    detail: 'Maps your space and care bandwidth across all 42 Bio-Domes / Biopods and 33 Senses while keeping non-clinical boundaries and low-chore/mineral alternatives clear.'
  }
};

function selectOption(label) {
  const name = label.querySelector('input').name;
  document.querySelectorAll(`input[name="${name}"]`).forEach(input => {
    input.closest('.option-label').classList.remove('selected');
  });
  label.classList.add('selected');
}

function preselectValue(name, value) {
  const input = document.querySelector(`input[name="${name}"][value="${value}"]`);
  if (input) {
    input.checked = true;
    selectOption(input.closest('.option-label'));
  }
}

function toggleSterileMode() {
  const btn = document.getElementById('sterileModeBtn');
  sterileModeActive = !sterileModeActive;
  btn.classList.toggle('active', sterileModeActive);
  btn.setAttribute('aria-pressed', String(sterileModeActive));

  if (sterileModeActive) {
    preselectValue('env', 'sterile');
    preselectValue('kingdom', 'mineralia');
    preselectValue('care', 'zero');
  }
}

function initBammiesToggle() {
  const optCheckbox = document.getElementById('optInBammiesRnd');
  const trackWrap = document.getElementById('bammiesTrackWrap');
  if (!optCheckbox || !trackWrap) return;

  trackWrap.style.display = optCheckbox.checked ? 'block' : 'none';
  optCheckbox.addEventListener('change', function () {
    trackWrap.style.display = optCheckbox.checked ? 'block' : 'none';
  });
}

function scrollToEl(el, offset) {
  const top = el.getBoundingClientRect().top + window.scrollY - (offset || 40);
  window.scrollTo({ top: top, behavior: 'smooth' });
}

function resetQuiz() {
  document.getElementById('quizForm').reset();
  document.querySelectorAll('.option-label').forEach(el => el.classList.remove('selected'));
  sterileModeActive = false;
  const btn = document.getElementById('sterileModeBtn');
  btn.classList.remove('active');
  btn.setAttribute('aria-pressed', 'false');
  document.getElementById('bammiesTrackWrap').style.display = 'none';
  document.getElementById('bammiesResultContainer').innerHTML = '';
  document.getElementById('protoMatchContainer').innerHTML = '';
  document.getElementById('result').style.display = 'none';
  try {
    sessionStorage.removeItem('bam_bammies_quiz_pref');
  } catch (e) {}
  scrollToEl(document.querySelector('.quiz-container'), 40);
}

initBammiesToggle();

document.getElementById('quizForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const pick = (n, def) => { const x = document.querySelector('input[name="' + n + '"]:checked'); return (!x || x.value === 'unsure') ? def : x.value; };
  const env = pick('env', 'home');
  const light = pick('light', 'some');
  const household = pick('household', 'none');
  const kingdomRaw = pick('kingdom', 'flora');
  const sense = pick('sense', 'visual');
  const fatigue = pick('fatigue', 'task');
  const chrono = pick('chrono', 'afternoon');
  const care = pick('care', 'weekly');
  const economy = pick('economy', 'structured');
  // safety lock: kids, pets or soil/mould preference → sealed, no live micro-fauna/fauna
  const safetyLock = env === 'sterile' || household !== 'none';
  const kingdom = (safetyLock && (kingdomRaw === 'fauna' || kingdomRaw === 'insecta')) ? 'mineralia' : kingdomRaw;
  const noLightFlora = light === 'none' && kingdom === 'flora';
  // derived (merged questions)
  const season = kingdom === 'mineralia' ? 'autumn' : chrono === 'morning' ? 'spring' : chrono === 'afternoon' ? 'summer' : 'winter';
  const processing = (fatigue === 'task' && !safetyLock) ? 'high_input' : 'low_input';

  const optCheckbox = document.getElementById('optInBammiesRnd');
  const trackSelect = document.getElementById('bammiesTrackSelect');
  const bammiesEnabled = Boolean(optCheckbox && optCheckbox.checked);
  const selectedTrack = bammiesEnabled && trackSelect ? trackSelect.value : null;

  try {
    sessionStorage.setItem('bam_bammies_quiz_pref', JSON.stringify({
      enabled: bammiesEnabled,
      track: selectedTrack,
      rAndDCostRangeCAD: '$39-$65 CAD (parts est.)',
      note: 'Non-clinical R&D & 42 Bio-Domes preview; no biometric data collected.'
    }));
  } catch (err) {}

  const resultDiv = document.getElementById('result');
  const stateHeading = document.getElementById('profileStateHeading');
  const resultType = document.getElementById('resultType');
  const resultText = document.getElementById('resultText');
  const lifestylePaceEl = document.getElementById('lifestylePace');
  const missingFocusEl = document.getElementById('missingFocus');
  const elementsFocus = document.getElementById('elementsFocus');
  const senseFocus = document.getElementById('senseFocus');
  const blueprintContainer = document.getElementById('blueprintContainer');
  const bammiesResultContainer = document.getElementById('bammiesResultContainer');

  const node1 = document.getElementById('node1');
  const node2 = document.getElementById('node2');
  const node3 = document.getElementById('node3');
  const node4 = document.getElementById('node4');
  const node5 = document.getElementById('node5');
  const primaryTierLink = document.getElementById('primaryTierLink');

  // 1. LIFESTYLE PACE
  let lifestylePace = "";
  if (care === "zero" || safetyLock) {
    lifestylePace = "🌿 The Frictionless Minimalist — You need a low-chore, low-guilt anchor that stays steady even when your schedule goes into overdrive.";
  } else if (care === "weekly") {
    lifestylePace = "🌿 The Rhythmic Observer — You thrive with a predictable ~5-minute weekly reset that mirrors your own need for a screen break.";
  } else {
    lifestylePace = "🌱 The Active Steward — You enjoy a hands-on daily ritual that pulls focus away from screens and into tangible observation.";
  }

  // 2. WHAT YOU ARE MISSING & WHY IT WORKS
  let missingFocus = "";
  let whyItWorks = "";
  if (sense === "tactile") {
    missingFocus = "🌿 Mechanoreception & Thermoreception (Tactile & Temperature Grounding)";
    whyItWorks = "Because your day lacks physical texture and temperature contrast, this setup pairs cool mineral stone with tactile surfaces to interrupt the flat feedback loop of a keyboard and glass screen.";
  } else if (sense === "visual") {
    missingFocus = "✨ Visual Soft Fascination & Depth Perception (Eye-Muscle Rest)";
    whyItWorks = "Because straight digital lines and close-up glare fatigue your eyes, organic fractal geometry and gentle natural motion allow visual focus to soften and rest.";
  } else if (sense === "olfactory") {
    missingFocus = "🌱 Natural Earth & Damp-Moss Cues (Geosmin Familiarity)";
    whyItWorks = "Indoor air rarely carries natural earth signals; subtle damp-moss and soil cues (geosmin) bring a familiar outdoor sensory anchor straight to your desk.";
  } else if (sense === "glare") {
    missingFocus = "🕶️ Visual Comfort & Glare Relief (Softer Light on Tired Eyes)";
    whyItWorks = "Because bright screens and harsh overhead light are wearing out your eyes, your setup leans on calm natural colour and texture, plus a passive tinted-lens option to soften glare when you look up from the screen.";
  } else {
    missingFocus = "🌿 Natural Acoustic Pacing & Quiet Room Rhythm";
    whyItWorks = "Repetitive office or device noise fragments attention; gentle water movement or quiet environmental pacing softens harsh room transitions.";
  }

  const seasonMap = {
    spring: "🌱 Spring Rhythm (Air & Renewal · Cool-to-Mild Cues)",
    summer: "✨ Summer Rhythm (Fire / Daylight & Warmth · Natural Daylight & Gentle Thermal Cues Only)",
    autumn: "🌿 Autumn Rhythm (Minerals & Grounding · Crisp Structure)",
    winter: "🌿 Winter Rhythm (Water & Stillness · Low-Chore Calm)"
  };

  const senseMap = {
    visual: "✨ Sight & Natural Motion (Soft fascination away from flat screens)",
    tactile: "🌿 Touch & Temperature (Cool stone, smooth glass, and natural texture)",
    olfactory: "🌱 Scent & Earthiness (Subtle damp-moss / geosmin cues where appropriate)",
    auditory: "🌿 Sound & Pacing (Calm water cues or quiet, unhurried desk rhythm)",
    glare: "🕶️ Sight & Light Comfort (Less glare, warmer tones, calmer contrast)"
  };

  // 3. MATCHED BIOPOD & COMMERCIAL TIER
  let podName = "The Anchored Biome Pod™ (Mossarium)";
  let tierText = "Tier 2 · Clinic / Pro Bio-Pod™ ($249 CAD)";
  let summary = "";
  let link = "../products/";

  if (env === "wall" && economy !== "diy") {
    podName = "The $0 REA Retrofit Audit Pack";
    tierText = "Free Retrofit Audit · $0 CAD → $249 Clinic / Pro Bio-Pod™";
    summary = "With only wall space free, we start with a <strong>$0 Retrofit Audit</strong> of your room, then place a $249 Clinic / Pro Bio-Pod™ where it fits today.";
    link = "../partners/";
  } else if (economy === "diy") {
    podName = "The $0 Forager Window Jar™ & Freebies Guide";
    tierText = "Free Guide & Freebies · DIY Entry ($0 CAD)";
    summary = "You prefer starting free and hands-on. Our <strong>$0 Forager Window Jar&trade; Guide</strong> and <a href='../bammies/'>Bammies™ &amp; Freebies</a> starter options show how to assemble a simple jar setup with household and natural materials while prioritizing natural materials, avoiding unnecessary plastic, and testing components honestly.";
    link = "../resources/";
  } else if (safetyLock || care === "zero") {
    podName = "The Sterile Mineral & Moss Anchor";
    tierText = "Tier 1 · Founding Pilot / Low-Chore Option ($99 CAD)";
    summary = (household === "kids" ? "With young kids around, we picked a sealed vessel with a child-safe locking lid. "
      : household === "pets" ? "With curious pets around, we picked a sealed, weighted vessel that stays put. "
      : household === "sensitive" ? "Because the space prefers no soil or mould, we filtered out open soil and live micro-fauna. "
      : "") + "Active fauna is filtered out in favour of clean containment, minimal maintenance, and tactile mineral/stone or enclosed moss cues.";
    link = "../products/";
  } else if (noLightFlora) {
    podName = "The Preserved Moss & Stone Anchor";
    tierText = "Tier 1 · Founding Pilot / Low-Chore Option ($99 CAD)";
    summary = "Live moss needs some daylight, and your spot has none. Preserved moss and natural stone give you the same green, textured calm without needing a window.";
    link = "../products/";
  } else if (env === "office") {
    podName = "The Desk-as-a-Service Office 10-Pack";
    tierText = "B2B Workspace · $2,190 CAD or $249/mo Lease";
    summary = "For shared or boutique office desks, a tidy, low-plastic anchor designed to avoid unnecessary plastic and test materials honestly creates calm physical cues at work without adding clutter or screen noise.";
    link = "../partners/#offices";
  } else if (kingdom === "fauna") {
    podName = "The Hydro-Dynamic Flow Anchor™ (Nano-Aquatic)";
    tierText = "Tier 3 · Advanced Living System ($249+)";
    summary = "Your interest in aquatics connects to our <strong>Hydro-Dynamic Flow Anchor&trade;</strong> within the 42 Bio-Domes / Biopods taxonomy, pairing gentle water motion and sensory observation with clear care and space responsibilities.";
    link = "../products/";
  } else if (kingdom === "insecta") {
    podName = "The Chronoception Focus Module™ (Micro-Habitat)";
    tierText = "Tier 2 · Bioactive Observation ($249 CAD)";
    summary = "Drawn to micro-fauna and insects, this setup highlights small-scale ecological cycles and unhurried observation across our 42 Bio-Domes / Biopods.";
    link = "../products/";
  } else if (kingdom === "companion") {
    podName = "The Zero-Bug Mineral & Moss Pilot";
    tierText = "Tier 1 · Founding Pilot Kit ($99 CAD)";
    summary = "You want a calm desk buddy without live care. Today that is our sealed, zero-bug mineral &amp; moss <strong>$99 Founding Pilot Kit</strong>: no feeding, no app, no Wi-Fi.";
    link = "../products/";
  } else if (kingdom === "mineralia") {
    podName = "The LithoPod™ Mineral & Cool-Stone Anchor";
    tierText = "Tier 1 · Low-Chore Mineral Focus ($99 CAD)";
    summary = "Drawn to non-living earth materials, your setup emphasizes tactile thermoreception—the coolness of stone, balanced weight, and clean geometric form with minimal upkeep.";
    link = "../products/";
  } else {
    podName = "The Anchored Biome Pod™ (Mossarium)";
    tierText = "Tier 2 · Clinic / Pro Bio-Pod™ ($249 CAD)";
    summary = "This path combines hardy Canadian moss with simple weekly care, supported by a clean bio-loop (or a low-chore option) to target sensory grounding.";
    link = env === "clinic" ? "../evidence-base/" : "../products/";
  }

  // 4. DESK SENSORY GAP SCORE & HABIT BLUEPRINT
  let gapScore = 40;
  if (env === "sterile" || env === "office" || env === "wall") gapScore += 15;
  if (light === "none") gapScore += 10;
  if (sense === "glare") gapScore += 10;
  if (care === "zero") gapScore += 10;
  if (sense === "tactile" || sense === "olfactory") gapScore += 15;
  if (chrono === "afternoon") gapScore += 10;
  if (fatigue === "task") gapScore += 10;
  if (gapScore > 100) gapScore = 100;

  let cadence = "5 minutes daily (two 2.5-minute screen pauses)";
  if (care === "zero" || safetyLock) cadence = "60 seconds, 3 times a week (low-chore touch/visual reset)";
  if (care === "daily") cadence = "10–15 minutes daily (observation + light tending ritual)";

  let timing = "Morning Window (7 AM – 10 AM): Place near natural daylight cues to start the workday grounded.";
  if (chrono === "afternoon") timing = "3 PM Reset Trigger: Use during the mid-afternoon screen slump to break tunnel vision.";
  if (chrono === "night") timing = "Evening Wind-Down (1 hour before rest): View under warm, low-glare lighting away from bright screens.";

  const density = processing === "low_input"
    ? "Low-Stimulus Density: Sealed, uncluttered layout with a single calm focal point."
    : "High-Interest Density: Layered natural textures, living growth, or ecological motion to hold curiosity.";

  const fatigueLabels = {
    decision: "🌿 Decision Fatigue → Minimalist visual clarity (fewer competing choices)",
    task: "🌿 Task & Screen Fatigue → Organic soft fascination (resting directed focus)",
    social: "🩺 People & Meeting Fatigue → Quiet, non-demanding physical presence"
  };

  blueprintContainer.innerHTML = `
    <div class="blueprint-box">
      <h4>🌿 B.A.M.&trade; Environmental Sensory Blueprint</h4>
      <div style="font-size:0.9rem;margin-bottom:0.5rem;">
        <strong>🔬 Desk Sensory Gap Score:</strong> ${gapScore}/100
        <div class="sdi-bar-container">
          <div class="sdi-bar-fill" style="width:${gapScore}%;"></div>
        </div>
        <span style="color:var(--text-muted);font-size:0.8rem;">(Higher scores reflect a wider gap between indoor screen demands and natural physical cues.)</span>
      </div>
      <table class="blueprint-table">
        <tr>
          <td>🧭 Sensory Threshold:</td>
          <td>${processing === 'low_input' ? 'Low-Stimulus Preference (Calm, enclosed)' : 'High-Interest Observer (Engaged by living detail)'}</td>
        </tr>
        <tr>
          <td>🌿 Suggested Reset Cadence:</td>
          <td>${cadence}</td>
        </tr>
        <tr>
          <td>✨ Daylight &amp; Energy Timing:</td>
          <td>${timing}</td>
        </tr>
        <tr>
          <td>🌱 Ecological Density:</td>
          <td>${density}</td>
        </tr>
        <tr>
          <td>☀️ Light at Your Spot:</td>
          <td>${light === 'bright' ? 'Bright window light: live moss and plants will thrive.' : light === 'some' ? 'Some daylight: hardy moss and low-light plants fit well.' : 'No window: preserved moss, stone, or a small grow light.'}</td>
        </tr>
        <tr>
          <td>🛡️ Household Safety:</td>
          <td>${household === 'kids' ? 'Sealed vessel with child-safe locking lid.' : household === 'pets' ? 'Sealed, weighted vessel; keep out of paw reach.' : household === 'sensitive' ? 'No open soil, mould, or live micro-fauna.' : 'Standard setup.'}</td>
        </tr>
        <tr>
          <td>🔬 Attention Restoration Focus:</td>
          <td>${fatigueLabels[fatigue]}</td>
        </tr>
      </table>
    </div>
  `;

  // 4b. MATCHED R&D PROTOTYPE (COMING SOON)
  const lensMode = chrono === "morning"
    ? "Yellow Clarity Lens (crisp contrast for mornings and tank viewing)"
    : chrono === "afternoon"
    ? "Screen-to-Nature or Neutral Glare-Cut Lens (afternoon screen glare)"
    : "Amber Chill-Out Lens (warm evening wind-down)";
  const protos = {
    wall: { name: "B'Blocks™ Sensory Wall", why: "You picked a space with only wall room free. B'Blocks™ are modular 12×12\" wall blocks (moss, stone, geode) that mount on the wall with zero desk or floor space.", href: "../products/#sensory-wall", cta: "See the Sensory Wall →" },
    bammies: { name: "Bammies™ (Screen-Free Desk Companion)", why: "You want a gentle desk buddy without live care. Bammies™ are light-powered moss-rock companions with soft glowing eyes and printed kind-message cards. No app, no Wi-Fi.", href: "../bammies/", cta: "Meet the Bammies →" },
    blenz: { name: "B'Lenz™ (“Be a Lenz”)", why: "Your answers point to tired, glare-strained eyes. B'Lenz™ are passive tinted lenses. Your matched mode: " + lensMode + ".", href: "../products/#blenz", cta: "See B'Lenz →" },
    biopods: { name: "42 Biopods (Full 33-Sense Taxonomy)", why: "You enjoy living detail and hands-on care. Explore all 42 Bio-Domes / Biopods to find your next living anchor.", href: "../products/#biopods-42", cta: "Explore all 42 →" }
  };
  const hits = [];
  if (env === "wall") hits.push("wall");
  if (kingdom === "companion") hits.push("bammies");
  if (sense === "glare" || (fatigue === "task" && chrono !== "morning")) hits.push("blenz");
  if (kingdom === "fauna" && care === "daily" && !hits.includes("blenz")) hits.push("blenz");
  if (!hits.length) hits.push(care === "zero" || safetyLock ? "wall" : "biopods");
  const main = protos[hits[0]];
  const also = hits.slice(1).map(k => protos[k].name);
  document.getElementById('protoMatchContainer').innerHTML = `
    <div class="proto-grid">
      <div class="proto-card live">
        <span class="proto-pill">READY NOW · V1</span>
        <h4>Your V1 Starting Anchor</h4>
        <p><strong>${podName}</strong><br>${tierText}</p>
        <a class="btn" href="${link}">Explore this option →</a>
      </div>
      <div class="proto-card soon">
        <span class="proto-pill">COMING SOON · R&amp;D</span>
        <h4>Your Matched R&amp;D Prototype</h4>
        <p><strong>${main.name}</strong><br>${main.why}</p>
        <a class="btn" href="${main.href}">${main.cta}</a>
      </div>
    </div>
    ${also.length ? '<p class="proto-also">Also matched: ' + also.join(' · ') + '</p>' : ''}
  `;
  const horizon = main.name + (hits.includes("blenz") && hits[0] !== "blenz" ? " + B'Lenz™ " + lensMode.split(" (")[0] : (hits[0] === "blenz" ? " · " + lensMode.split(" (")[0] : ""));
  blueprintContainer.querySelector('.blueprint-table').insertAdjacentHTML('beforeend', '<tr><td>🧭 R&amp;D Horizon Match:</td><td>' + horizon + ' (coming soon, not for sale yet)</td></tr>');

  // 5. OPTIONAL BAMMIES R&D & 42 BIO-DOMES PREVIEW CARD
  if (bammiesEnabled && selectedTrack && bammiesTrackCopy[selectedTrack]) {
    const trackInfo = bammiesTrackCopy[selectedTrack];
    bammiesResultContainer.innerHTML = `
      <div class="rnd-preview-box">
        <h4>✨ Bammies™ &amp; Freebies (2-Year R&amp;D) &amp; 42 Bio-Domes Preview</h4>
        <p><strong>Selected R&amp;D Path:</strong> ${trackInfo.title}</p>
        <p>${trackInfo.detail}</p>
        <p><strong>Est. Bench Prototype Parts (2-Year R&amp;D):</strong> $39–$65 CAD (ceramic/stone $12–$18, moss/plant $5–$8, glow eyes &amp; printed cards $14–$27, solar/moisture $8–$12; excludes labour &amp; commercial scaling). <a href="../bammies/">View Full Bammies™ &amp; Freebies Page &rarr;</a></p>
        <p style="font-size:0.82rem;color:var(--text-muted);">Zero biometric data stored locally (PIPEDA); living animals are not recommended through the quiz for client setups; non-clinical educational R&amp;D only.</p>
      </div>
    `;
  } else {
    bammiesResultContainer.innerHTML = '';
  }

  // 6. 5-NODE INTEGRATION PLAN
  node1.innerText = (env === "sterile" || household !== "none")
    ? "Optimized for clean, contained spaces where low maintenance and minimal environmental variables matter most."
    : env === "clinic"
    ? "Suited for private Ontario OT or wellness spaces looking for a zero-admin, non-clinical sensory anchor between tasks."
    : env === "wall"
    ? "Moves sensory cues off the desk and onto the wall, so tight rooms and waiting areas still get a natural anchor."
    : env === "office"
    ? "Connects desk-level sensory calm with scalable workspace rollouts and circular Ontario supply."
    : "Connects a personal desk, kid's study space, or home room with calm, screen-free routines and a circular geoeconomic perspective.";

  node2.innerText = `Your responses highlight a gap in ${missingFocus}. Introducing ${podName} with ${seasonMap[season]} brings tangible physical cues into your room—supporting playful curiosity and letting go without guilt when conditions shift.`;

  node3.innerText = economy === "diy"
    ? "Starts with free educational guidance, Bammies™ & Freebies starter items, and everyday household materials while avoiding unnecessary plastic and testing components honestly."
    : economy === "structured"
    ? "Uses clear, repeatable tiers ($99 pilot, $249 pro pod, $2,190 office 10-pack / $249/mo lease, plus $29–$59 seasonal refills) fulfilled locally in Ontario."
    : "Supports circular reuse, Ontario ceramics, glass, natural stone, and local makers moving practical goods into real spaces.";

  node4.innerText = kingdom === "companion"
    ? "Starts with a screen-free, no-care companion: steady natural materials now, with light-powered Bammies™ in R&D."
    : kingdom === "mineralia"
    ? "Highlights the quiet weight and coolness of stone and vessels as steady everyday anchors."
    : kingdom === "flora"
    ? "Uses hardy moss and plant life as grounded reminders of growth and natural cycles without clinical claims."
    : "Frames aquatic, reptile, or insect observation across our 42 Bio-Domes / Biopods as a thoughtful study of living systems, care boundaries, and sensory awareness.";

  if (kingdom === "fauna") {
    node5.innerText = "By exploring an aquatic or reptile setup, you connect with vetted Ontario breeders and specialty partners—repurposing traditional expertise into structured, educational living-system design.";
  } else if (kingdom === "insecta") {
    node5.innerText = "By choosing a micro-fauna or insect setup, you support local Canadian growers and breeders—turning small-scale ecology into low-chore, circular sensory design.";
  } else if (kingdom === "mineralia" || kingdom === "companion") {
    node5.innerText = "By choosing a mineral setup, you support local rock/mineral suppliers and Ontario ceramicists—giving non-living natural materials an intentional, grounding role in everyday spaces.";
  } else {
    node5.innerText = "By choosing a flora setup, you support Ontario moss growers, nurseries, and ceramicists—repurposing local horticulture into a circular Bio Primary, Techno Secondary supply chain.";
  }

  // INJECT INTO DOM
  stateHeading.innerText = `🌿 Matched Ecosystem: ${podName}`;
  resultType.innerText = tierText;
  resultText.innerHTML = `${summary}<br><br><strong>Why This Matches Your Space &amp; Senses:</strong> ${whyItWorks}`;
  lifestylePaceEl.innerText = lifestylePace;
  missingFocusEl.innerText = missingFocus;
  elementsFocus.innerText = seasonMap[season];
  senseFocus.innerText = senseMap[sense];
  primaryTierLink.href = link;

  resultDiv.style.display = 'block';
  scrollToEl(resultDiv, 24);
});

/* ---------- One-question-per-screen stepper ---------- */
(function () {
  const form = document.getElementById('quizForm');
  const steps = Array.from(form.querySelectorAll('.quiz-step'));
  if (!steps.length) return;
  const back = document.getElementById('quizBack');
  const next = document.getElementById('quizNext');
  const hint = document.getElementById('quizHint');
  const fill = document.getElementById('quizFill');
  const count = document.getElementById('quizCount');
  const part = document.getElementById('quizPart');
  const total = steps.filter(s => s.classList.contains('question-block')).length;
  let i = 0;
  form.classList.add('quiz-stepper');

  function answered(step) {
    const radios = step.querySelectorAll('input[type="radio"]');
    return !radios.length || Array.from(radios).some(r => r.checked);
  }
  function show(n) {
    i = Math.max(0, Math.min(steps.length - 1, n));
    steps.forEach((s, k) => s.classList.toggle('is-current', k === i));
    const isQ = steps[i].classList.contains('question-block');
    count.textContent = isQ ? 'Question ' + (i + 1) + ' of ' + total : 'Almost done';
    part.innerHTML = steps[i].dataset.part || '';
    fill.style.width = Math.round(((i + 1) / steps.length) * 100) + '%';
    back.disabled = i === 0;
    form.classList.toggle('on-last', i === steps.length - 1);
    hint.textContent = '';
  }
  function go(dir) {
    if (dir > 0 && !answered(steps[i])) { hint.textContent = 'Pick an answer, or choose “Not Sure” to skip.'; return; }
    show(i + dir);
    const box = document.querySelector('.quiz-container');
    if (box.getBoundingClientRect().top < 0) scrollToEl(box, 80);
  }
  back.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  form.addEventListener('change', e => {
    if (e.target.type === 'radio' && steps[i].contains(e.target) && i < steps.length - 1) {
      setTimeout(() => go(1), 350);
    }
  });
  form.addEventListener('reset', () => setTimeout(() => show(0), 0));
  window.bamQuizGoTo = show;
  show(0);
})();
