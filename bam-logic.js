// js/bam-logic.js

export function initializeBAM(container) {
  if (!container) return;

  // 1. Define your questions, options, and mapping logic
  const questions = [
    {
      id: "q1",
      title: "After a busy day, what does your body feel like?",
      options: [
        { text: "A tangled wire", value: "wire", element: "Air", tier: 1 },
        { text: "A heavy rock", value: "rock", element: "Soil", tier: 1 },
        { text: "A buzzing bee", value: "bee", element: "Fire", tier: 2 },
        { text: "A dry sponge", value: "sponge", element: "Water", tier: 0 }
      ]
    },
    // ... Add Q2 through Q16 here ...
  ];

  // 2. Build the HTML for the quiz
  let quizHTML = `
    <div class="bam-bp-grid">
      <div class="bam-questions-col">
        <h2 class="bam-heading">Find Your Living Biome Pod</h2>
        <p class="bam-sub">Educational 33-Sense Sensory & Habit Calibration Tool</p>
  `;

  // Loop through questions to generate fieldsets
  questions.forEach((q, index) => {
    quizHTML += `
      <fieldset class="bam-q-group">
        <legend class="bam-q-title">${index + 1}. ${q.title}</legend>
        <div class="bam-opt-list">
          ${q.options.map(opt => `
            <button type="button" class="bam-opt-btn" data-q="${q.id}" data-val="${opt.value}">
              ${opt.text}
            </button>
          `).join('')}
        </div>
      </fieldset>
    `;
  });

  quizHTML += `</div>`; // Close questions col

  // 3. Build the results column (initially hidden or showing a placeholder)
  quizHTML += `
      <div class="bam-result-col" id="bam-results-panel">
        <span class="bam-tag">Your Blueprint</span>
        <h3 class="bam-pod-title">Awaiting Selections...</h3>
        <p class="bam-pod-meta">Complete the questions to reveal your matched pod.</p>
        <p class="bam-pod-summary">Your specific combination of energy, space, and budget will determine your ideal Biophilic Anchor.</p>
      </div>
    </div> <!-- Close grid -->
  `;

  // 4. Inject into the DOM
  container.innerHTML = quizHTML;

  // 5. Add Event Listeners for the buttons
  const buttons = container.querySelectorAll('.bam-opt-btn');
  const userSelections = {};

  buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const qId = e.target.getAttribute('data-q');
      const val = e.target.getAttribute('data-val');
      
      // Toggle visual selection
      const siblings = e.target.parentElement.querySelectorAll('.bam-opt-btn');
      siblings.forEach(sib => sib.classList.remove('is-selected'));
      e.target.classList.add('is-selected');

      // Save answer
      userSelections[qId] = val;

      // Check if all questions are answered to calculate result
      if (Object.keys(userSelections).length === questions.length) {
        calculateResult(userSelections);
      }
    });
  });
}

// 6. The Logic Engine
function calculateResult(selections) {
  const resultsPanel = document.getElementById('bam-results-panel');
  
  // Example logic: If they picked "wire" for Q1 and "sponge" for Q2, etc.
  // This is where you run your matrix scoring algorithm.
  
  resultsPanel.innerHTML = `
    <span class="bam-tag">Level 1 Ecosystem</span>
    <h3 class="bam-pod-title">The Cool Mossarium</h3>
    <p class="bam-pod-meta">Thrifted Glass Apothecary | $29–$99</p>
    <p class="bam-pod-summary">Based on your profile, you need a visual anchor that requires very little energy but offers high tactile reward.</p>
    
    <div class="bam-bars">
      <div class="bam-bars-title">5-Elements Calibration</div>
      <div class="bam-bar-row">
        <div class="bam-bar-meta"><span>Soil (Grounding)</span> <span>80%</span></div>
        <div class="bam-bar-track"><div class="bam-bar-fill" style="width: 80%;"></div></div>
      </div>
      <div class="bam-bar-row">
        <div class="bam-bar-meta"><span>Water (Calming)</span> <span>60%</span></div>
        <div class="bam-bar-track"><div class="bam-bar-fill" style="width: 60%;"></div></div>
      </div>
    </div>

    <p class="bam-next"><strong>Next Step:</strong> Download the Forager Guide to find local moss.</p>
    
    <div class="bam-support-box">
      <strong>Note:</strong> The BAM framework is educational. If you are feeling overwhelmed, please seek professional support.
    </div>
  `;
}
