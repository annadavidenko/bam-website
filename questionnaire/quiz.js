/* =========================================
   BAM | Sensory & Space Match Quiz logic
   (moved out of questionnaire/index.html)
   ========================================= */

let sterileModeActive = false;

const bammiesTrackCopy = {
  'moss-rock-eyes': {
    title: '🌿 Moss-Rock Bammie (Eyes Only · Light-Powered)',
    detail: 'Pairs smooth natural stone and moss with blinking mini digital eyes powered by indoor grow light or sunlight via a capacitor, plus kid-friendly rock, moss, and sensory facts.'
  },
  'plant-eyes-quotes': {
    title: '🌱 Living Plant Bammie (Eyes + Affirmation Quotes)',
    detail: 'Combines a compact living plant/moss vessel with a low-power display showing eyes, gentle affirmations, water/light nudges, and plant/ecosystem facts under grow or window light.'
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
    preselectValue('processing', 'low_input');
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
  document.getElementById('result').style.display = 'none';
  try {
    sessionStorage.removeItem('bam_bammies_quiz_pref');
  } catch (e) {}
  scrollToEl(document.querySelector('.quiz-container'), 40);
}

initBammiesToggle();

document.getElementById('quizForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const env = document.querySelector('input[name="env"]:checked').value;
  const kingdom = document.querySelector('input[name="kingdom"]:checked').value;
  const sense = document.querySelector('input[name="sense"]:checked').value;
  const season = document.querySelector('input[name="season"]:checked').value;
  const care = document.querySelector('input[name="care"]:checked').value;
  const economy = document.querySelector('input[name="economy"]:checked').value;
  const chrono = document.querySelector('input[name="chrono"]:checked').value;
  const fatigue = document.querySelector('input[name="fatigue"]:checked').value;
  const processing = document.querySelector('input[name="processing"]:checked').value;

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
  if (care === "zero" || env === "sterile") {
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
    auditory: "🌿 Sound & Pacing (Calm water cues or quiet, unhurried desk rhythm)"
  };

  // 3. MATCHED BIOPOD & COMMERCIAL TIER
  let podName = "The Anchored Biome Pod™ (Mossarium)";
  let tierText = "Tier 2 · Clinic / Pro Bio-Pod™ ($249 CAD)";
  let summary = "";
  let link = "../products/";

  if (economy === "diy") {
    podName = "The $0 Forager Window Jar™ & Freebies Guide";
    tierText = "Free Guide & Freebies · DIY Entry ($0 CAD)";
    summary = "You prefer starting free and hands-on. Our <strong>$0 Forager Window Jar&trade; Guide</strong> and <a href='../bammies/'>Bammies™ &amp; Freebies</a> starter options show how to assemble a simple jar setup with household and natural materials while prioritizing natural materials, avoiding unnecessary plastic, and testing components honestly.";
    link = "../resources/";
  } else if (env === "sterile" || care === "zero") {
    podName = "The Sterile Mineral & Moss Anchor";
    tierText = "Tier 1 · Founding Pilot / Low-Chore Option ($99 CAD)";
    summary = "Because you selected a sterile or low-chore setup, active fauna is filtered out in favour of clean containment, minimal maintenance, and tactile mineral/stone or enclosed moss cues.";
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
  if (env === "sterile" || env === "office") gapScore += 15;
  if (care === "zero") gapScore += 10;
  if (sense === "tactile" || sense === "olfactory") gapScore += 15;
  if (chrono === "afternoon") gapScore += 10;
  if (fatigue === "task") gapScore += 10;
  if (gapScore > 100) gapScore = 100;

  let cadence = "5 minutes daily (two 2.5-minute screen pauses)";
  if (care === "zero" || env === "sterile") cadence = "60 seconds, 3 times a week (low-chore touch/visual reset)";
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
          <td>🔬 Attention Restoration Focus:</td>
          <td>${fatigueLabels[fatigue]}</td>
        </tr>
      </table>
    </div>
  `;

  // 5. OPTIONAL BAMMIES R&D & 42 BIO-DOMES PREVIEW CARD
  if (bammiesEnabled && selectedTrack && bammiesTrackCopy[selectedTrack]) {
    const trackInfo = bammiesTrackCopy[selectedTrack];
    bammiesResultContainer.innerHTML = `
      <div class="rnd-preview-box">
        <h4>✨ Bammies™ &amp; Freebies (2-Year R&amp;D) &amp; 42 Bio-Domes Preview</h4>
        <p><strong>Selected R&amp;D Path:</strong> ${trackInfo.title}</p>
        <p>${trackInfo.detail}</p>
        <p><strong>Est. Bench Prototype Parts (2-Year R&amp;D):</strong> $39–$65 CAD (ceramic/stone $12–$18, moss/plant $5–$8, mini eyes/display $14–$27, solar/moisture $8–$12; excludes labour &amp; commercial scaling). <a href="../bammies/">View Full Bammies™ &amp; Freebies Page &rarr;</a></p>
        <p style="font-size:0.82rem;color:var(--text-muted);">Zero biometric data stored locally (PIPEDA); living animals are not recommended through the quiz for client setups; non-clinical educational R&amp;D only.</p>
      </div>
    `;
  } else {
    bammiesResultContainer.innerHTML = '';
  }

  // 6. 5-NODE INTEGRATION PLAN
  node1.innerText = env === "sterile"
    ? "Optimized for clean, contained spaces where low maintenance and minimal environmental variables matter most."
    : env === "clinic"
    ? "Suited for private Ontario OT or wellness spaces looking for a zero-admin, non-clinical sensory anchor between tasks."
    : env === "office"
    ? "Connects desk-level sensory calm with scalable workspace rollouts and circular Ontario supply."
    : "Connects a personal desk, kid's study space, or home room with calm, screen-free routines and a circular geoeconomic perspective.";

  node2.innerText = `Your responses highlight a gap in ${missingFocus}. Introducing ${podName} with ${seasonMap[season]} brings tangible physical cues into your room—supporting playful curiosity and letting go without guilt when conditions shift.`;

  node3.innerText = economy === "diy"
    ? "Starts with free educational guidance, Bammies™ & Freebies starter items, and everyday household materials while avoiding unnecessary plastic and testing components honestly."
    : economy === "structured"
    ? "Uses clear, repeatable tiers ($99 pilot, $249 pro pod, $2,190 office 10-pack / $249/mo lease, plus $29–$59 seasonal refills) fulfilled locally in Ontario."
    : "Supports circular reuse, Ontario ceramics, glass, natural stone, and local makers moving practical goods into real spaces.";

  node4.innerText = kingdom === "mineralia"
    ? "Highlights the quiet weight and coolness of stone and vessels as steady everyday anchors."
    : kingdom === "flora"
    ? "Uses hardy moss and plant life as grounded reminders of growth and natural cycles without clinical claims."
    : "Frames aquatic, reptile, or insect observation across our 42 Bio-Domes / Biopods as a thoughtful study of living systems, care boundaries, and sensory awareness.";

  if (kingdom === "fauna") {
    node5.innerText = "By exploring an aquatic or reptile setup, you connect with vetted Ontario breeders and specialty partners—repurposing traditional expertise into structured, educational living-system design.";
  } else if (kingdom === "insecta") {
    node5.innerText = "By choosing a micro-fauna or insect setup, you support local Canadian growers and breeders—turning small-scale ecology into low-chore, circular sensory design.";
  } else if (kingdom === "mineralia") {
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
