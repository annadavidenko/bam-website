/* BAM | 42 Bio-Domes / Biopods interactive directory */
(function () {
  const A = 'Aquatic', P = 'Plants', R = 'Reptiles', I = 'Insects', H = 'Institutional';
  const LABEL = { Aquatic: 'Aquatic', Plants: 'Plants', Reptiles: 'Reptiles', Insects: 'Insects & Invertebrates', Institutional: 'Institutional & Historical' };
  const E5 = 'Water, Soil, Air, Fire (light), Minerals.';
  const D = [
    [1,A,'Aquarium','The baseline water-filled enclosure.','Sight (color, motion, light), Hearing (water flow, filter hum), Touch (water temperature, glass), Smell (aquatic, earthy), Thermoreception (cool glass), Proprioception (reaching into tank), Chronoception (fish behavior over time).','Water, Air (oxygenation), Minerals (trace minerals), Fire (light/heater), Soil (substrate).'],
    [2,A,'Aquascape (Nature Aquarium)','An artistic underwater landscape using plants and hardscape.','Sight (color, depth, composition), Hearing (gentle flow), Touch (plant textures, water), Smell (fresh aquatic plants), Thermoreception, Chronoception (plant growth), Equilibrioception (visual depth).','Water, Soil (aquasoil), Air (CO2/oxygen), Fire (light), Minerals (trace nutrients).'],
    [3,A,'Iwagumi Aquascape','A minimalist Japanese style focused on stone arrangement and foreground plants.','Sight (contrast, minimalism, stone color), Touch (smooth stone), Hearing (silent/gentle flow), Equilibrioception (visual balance), Proprioception (spatial layout).','Water, Soil, Air, Fire (light), Minerals (stones).'],
    [4,A,'Dutch Aquarium','A formal style using "plant streets" with almost no hardscape.','Sight (color, pattern, plant streets), Smell (dense plant aroma), Touch (plant leaves), Chronoception (growth tracking).',E5],
    [5,A,'Biotope Aquarium','Strictly replicates a specific natural habitat (e.g., Rio Negro).','Sight (authentic habitat), Smell (regional scent such as leaf litter), Touch (substrate, wood), Hearing (specific flow sounds), Chronoception (seasonal simulation).',E5],
    [6,A,'Reef Aquarium','A marine tank built for corals and live rock.','Sight (vibrant colors, UV fluorescence), Smell (salinity, ocean), Touch (live rock, saltwater), Hearing (skimmer, flow), Thermoreception (warm water), Nociception (coral stings if touched).','Water, Minerals (calcium, salts), Air, Fire (intense lighting), Soil (sand, live rock).'],
    [7,A,'Brackish Aquarium','For species from estuaries where fresh and salt water mix.','Sight (tinted water), Smell (estuary mud), Touch (brackish water), Thermoreception.','Water, Soil (mud), Air, Minerals (salts), Fire.'],
    [8,A,'Nano Aquarium','A very small desktop aquarium (typically under 10–20 liters).','Sight (close-up detail), Touch (small glass surface), Proprioception (precise hand movements), Chronoception (fast observation).',E5],
    [9,A,'Refugium','A separate connected tank/sump for growing macroalgae and microfauna safely.','Sight (microfauna, macroalgae), Smell (nutrient-rich water), Hearing (overflow noise), Touch (algae texture).','Water, Soil (mud/substrate), Air, Fire (light), Minerals.'],
    [10,A,'Oceanarium','A massive public marine enclosure.','Sight (massive scale, tunnel views), Hearing (echoing water, crowds), Thermoreception (cool air/water), Equilibrioception (scale, height), Smell (saltwater).','Water, Air, Minerals, Fire (lighting), Soil (rock).'],
    [11,A,'Dolphinarium','A specialized public enclosure for dolphins (institutional reference only).','Sight (motion, color), Hearing (vocalizations, splashes), Touch (water spray, glass), Thermoreception (cool environment), Proprioception (following motion).',E5],
    [12,P,'Terrarium (Closed / Sealed)','A sealed or lidded glass container for high-humidity tropical plants.','Sight (condensation, green), Touch (glass, plant), Smell (damp, earthy), Thermoreception (humid warmth), Chronoception (slow growth).','Soil, Water (humidity), Air (sealed), Fire (light), Minerals (trace).'],
    [13,P,'Terrarium (Open)','An open-top container for succulents, cacti, and arid plants.','Sight (dry textures), Touch (arid plants), Smell (dry air), Thermoreception (room temperature).','Soil, Air, Fire (light), Minerals, Water (trace).'],
    [14,P,'Bottle Garden','A terrarium built inside a narrow-necked bottle.','Sight (tiny ecosystem), Touch (curved glass), Proprioception (precise tool use), Chronoception (long-term observation), Smell (faint earth).',E5],
    [15,P,'Wardian Case','The historical sealed glass case that came before modern terrariums.','Sight (historical glass, plants), Touch (frame, glass), Smell (Victorian earthiness), Hearing (silence).','Soil, Water, Air, Fire, Minerals (frame).'],
    [16,P,'Vivarium (Plant-Focused)','A planted enclosure that mimics a specific natural biome.','Sight (biome color), Smell (ecosystem scent), Touch (leaf textures), Hearing (misting, water features).',E5],
    [17,P,'Paludarium (Plant-Focused)','A tank with a land portion and a water portion, used for bog plants.','Sight (land/water contrast), Smell (wet soil, bog), Touch (water, soil), Hearing (waterfall, drip), Thermoreception (humid heat).',E5],
    [18,P,'Riparium','An aquarium where plants root in floating or hanging planters at the waterline.','Sight (roots, waterline), Touch (water, floating plants), Smell (fresh riverbank), Hearing (water flow).','Water, Soil (planter media), Air, Fire, Minerals.'],
    [19,P,'Aquaterrarium','A hybrid enclosure with a water section and a sloping land bank.','Sight (sloping bank), Touch (wet land), Smell (swamp), Hearing (water), Thermoreception.',E5],
    [20,R,'Herpetarium / Herptarium','A specialized enclosure or building for reptiles and amphibians.','Sight (behavior, color), Hearing (hissing, scales), Touch (scales, skin), Smell (musky), Thermoreception (basking heat), Nociception (potential bites), Proprioception (handling).','Soil, Water, Air, Fire (heat lamp), Minerals.'],
    [21,R,'Reptilarium','A term used for large reptile houses or exhibits.','Sight (large exhibits), Hearing (echoing sounds), Smell (large animal scent), Thermoreception.',E5],
    [22,R,'Serpentarium','An enclosure or facility designed for snakes.','Sight (patterns, motion), Hearing (low vibration), Touch (smooth scales), Smell (musk), Thermoreception, Proprioception (handling).',E5],
    [23,R,'Paludarium (Reptile-Focused)','A semi-aquatic setup for frogs, turtles, and semi-aquatic species.','Sight (frogs, turtles), Hearing (croaking, splashing), Touch (wet skin, water), Smell (swamp), Thermoreception.',E5],
    [24,R,'Bioactive Terrarium','A terrarium with a clean-up crew (springtails/isopods) that breaks down waste.','Sight (clean-up crew, live soil), Smell (rich earth), Touch (soil, plants), Hearing (rustling leaves), Chronoception (ecosystem balance).',E5],
    [25,R,'Screen Enclosure / Mesh Cage','A mesh cage for climbing species that need high airflow.','Sight (clear view through mesh), Touch (mesh texture), Hearing (outside noise), Thermoreception (ambient temperature).','Air (dominant), Minerals (mesh), Soil, Water, Fire (sunlight).'],
    [26,R,'Rain Chamber','A paludarium designed to simulate heavy rain and seasonal cycles.','Sight (rain, water), Hearing (rain simulation), Touch (humidity, spray), Smell (petrichor, wet earth), Thermoreception (warm rain).','Water (dominant), Soil, Air, Fire (heat), Minerals.'],
    [27,R,'Tub / Rack System','A modular ventilated bin setup used in specialized breeding facilities.','Sight (simple interior), Touch (smooth surface), Smell (minimal), Hearing (quiet).','Air, Water (bowl), Soil (substrate), Fire (heat tape), Minerals. Note: usually plastic tubs.'],
    [28,R,'Arboreal Vivarium','A vertical enclosure designed for climbing species.','Sight (verticality), Equilibrioception (height), Proprioception (reaching up), Hearing (rustling branches).','Soil (potted), Water, Air, Fire, Minerals.'],
    [29,R,'Tortoise Table','An open-topped land enclosure for tortoises, usually wooden.','Sight (open space), Touch (wood, substrate), Smell (dry grass, earth), Thermoreception (basking spot).','Soil, Air, Fire (heat), Water (bowl), Minerals.'],
    [30,I,'Formicarium (Ant Farm)','A habitat designed for observing ant tunnels and colony life.','Sight (tunnels, colony), Touch (glass, gel), Hearing (faint scratching), Chronoception (colony growth), Proprioception (observation angles).','Soil (gel/sand), Water, Air, Fire (heat), Minerals.'],
    [31,I,'Insectarium','A general enclosure for keeping live insects and arthropods.','Sight (insect detail), Touch (mesh, glass), Smell (faint organic), Hearing (buzzing).',E5],
    [32,I,'Vivarium (Invertebrate-Focused)','Balances humidity and airflow for tarantulas, mantises, or isopods.','Sight (webs, camouflage), Touch (substrate), Smell (humid earth), Thermoreception (humidity).',E5],
    [33,I,'Butterfly Habitat / Papillonneraie','A mesh or net enclosure for raising and observing butterflies.','Sight (flight, color), Hearing (wing flutter), Touch (light landing), Smell (nectar, flowers), Proprioception (ducking, moving).','Air, Fire (sunlight), Water (nectar), Soil (plants), Minerals (mesh).'],
    [34,I,'Kritter Keeper','A compact ventilated box for short-term invertebrate observation.','Sight (small clear view), Touch (ventilated lid), Hearing (lid clicking).','Air, Soil, Water, Fire, Minerals. Note: usually a plastic box.'],
    [35,I,'Outworld','A foraging arena connected outside the main ant nest.','Sight (foraging ants), Touch (surface), Smell (food), Chronoception (activity levels).',E5],
    [36,I,'Insect Hotel / Bug Hotel','A wooden structure with hollow reeds and holes where garden insects shelter.','Sight (wood, holes), Touch (rough wood), Smell (dry wood), Hearing (buzzing, scuttling).','Soil (wood), Minerals (nails), Air, Water (rain), Fire (sun).'],
    [37,I,'Bee Hotel','A wooden shelter with drilled tunnels for solitary native bees.','Sight (bees entering holes), Hearing (buzzing), Touch (wood), Smell (wax, pollen).','Soil (wood), Minerals, Air, Water, Fire.'],
    [38,I,'Termitarium','An enclosure or natural clay mound built by termites.','Sight (mounds, tunnels), Touch (mud, clay), Smell (earthy, musty), Hearing (faint chewing).','Soil (clay), Water, Air, Fire, Minerals.'],
    [39,H,'Glirarium','A historical Roman terracotta vessel with interior ledges.','Sight (historical pottery), Touch (clay), Smell (old earth), Chronoception (historical context).','Soil (clay), Air, Water, Fire, Minerals.'],
    [40,H,'Herbarium','A preserved collection of dried plant specimens on archival sheets.','Sight (dried specimens), Smell (paper, dried plants), Touch (paper), Chronoception (historical record).','Soil (paper), Minerals (pins), Air, Fire (drying). Water absent.'],
    [41,H,'Oceanarium (Institutional)','A large-scale research and public marine facility.','Sight (scale), Hearing (echo), Thermoreception (cool), Equilibrioception (depth).',E5],
    [42,H,'Vivarium (Facility)','A whole building housing multiple controlled biomes.','Sight (large scale), Hearing (echo, animals), Smell (mixed biomes), Thermoreception (varied climates).',E5]
  ];
  const IMG = {1:'../aquarium-44biopads.jpeg',30:'../antfarm-44biopads.jpeg'};
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const grid = document.getElementById('podGrid42');
  const search = document.getElementById('podSearch42');
  const countEl = document.getElementById('podCount42');
  const buttons = Array.from(document.querySelectorAll('#biopods-42 .filter-btn'));
  if (!grid) return;
  let active = 'all';
  function render() {
    const q = (search.value || '').trim().toLowerCase();
    const list = D.filter(p => (active === 'all' || p[1] === active) && (!q || (p[2] + ' ' + p[3] + ' ' + p[4] + ' ' + p[5]).toLowerCase().includes(q)));
    countEl.textContent = list.length === 42 ? 'Showing all 42 Bio-Domes / Biopods' : `Showing ${list.length} of 42 Bio-Domes / Biopods`;
    grid.innerHTML = list.length ? list.map(p => { const n=String(p[0]).padStart(2,'0'); const live=!!IMG[p[0]]; return `
      <div class="flip-card" tabindex="0" role="button" aria-pressed="false" aria-label="${n}. ${esc(p[2])}: tap to flip for details" data-cat="${p[1]}">
        <div class="flip-inner">
          <div class="flip-front"><img src="${IMG[p[0]]||'../comingsoon42-44biopads.jpeg'}" alt="${n}. ${esc(p[2])} infographic${live?'':' (coming soon)'}" loading="lazy"><div class="flip-badge"><strong>${n}. ${esc(p[2])}</strong><span>${live?'Flip ↻':'Coming soon ↻'}</span></div></div>
          <article class="pod-card flip-back" data-cat="${p[1]}">
            <div class="pod-top"><span class="pod-num">#${n}</span><span class="pod-cat-pill">${esc(LABEL[p[1]])}</span></div>
            <h3>${esc(p[2])}</h3>
            <p class="pod-brief">${esc(p[3])}</p>
            <div class="pod-box"><strong>33-Sense Lens</strong>${esc(p[4])}</div>
            <div class="pod-box pod-elements"><strong>5 Elements</strong>${esc(p[5])}</div>
          </article>
        </div>
      </div>`; }).join('') : '<p class="pod-brief">No matches. Try another word, like &ldquo;moss&rdquo; or &ldquo;touch&rdquo;.</p>';
  }
  grid.addEventListener('click', e => { const c = e.target.closest('.flip-card'); if (c) { c.classList.toggle('is-flipped'); c.setAttribute('aria-pressed', c.classList.contains('is-flipped')); } });
  grid.addEventListener('keydown', e => { const c = e.target.closest('.flip-card'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); c.click(); } });
  buttons.forEach(b => b.addEventListener('click', () => {
    buttons.forEach(x => { x.classList.remove('active'); x.setAttribute('aria-pressed', 'false'); });
    b.classList.add('active'); b.setAttribute('aria-pressed', 'true');
    active = b.dataset.filter; render();
  }));
  search.addEventListener('input', render);
  render();
})();
