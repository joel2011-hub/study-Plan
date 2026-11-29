import type { Lesson } from '../../types/study';
import { defineGrade7Lesson } from './lessonBuilder';

export const EARTH_SCIENCE_PART2_LESSONS: Lesson[] = [
  defineGrade7Lesson({
    id: 'sci-lesson-10',
    subjectId: 'earth-science',
    unitId: 'sci-water-weather-space',
    topicId: 'topic-sci-water-atmosphere',
    topicTitle: 'Hydrosphere, Atmosphere & Weather Systems',
    subtopicId: 'sub-sci-climate',
    subtopicTitle: 'Weather vs. Climate & Global Circulation Patterns',
    sequenceOrder: 11,
    progressionStage: 'intermediate',
    standards: ['NGSS.MS-ESS2-6'],
    title: 'Weather vs. Climate, Coriolis Winds & Global Climate Zones',
    summary:
      'Contrast short-term weather with 30-year regional climate and explain how latitude, uneven solar heating, Coriolis wind belts, oceans, and rain-shadow mountains shape climates (NGSS MS-ESS2-6).',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Distinguish daily changing weather from 30-year statistical regional climate.',
      'Explain how unequal solar heating between Equator and Poles plus Earth’s rotation (Coriolis Effect) produce Trade Winds and Prevailing Westerlies.',
      'Analyze how ocean currents, elevation, and mountain rain shadows alter climates at identical latitudes.',
    ],
    prerequisiteKnowledge: [
      'Air pressure circulation and warm/cold ocean currents.',
    ],
    keyVocabulary: [
      { term: 'Climate', definition: 'Long-term 30-year average temperature and precipitation patterns for a region.' },
      { term: 'Coriolis Effect', definition: 'Apparent rightward deflection of global winds and ocean gyres in the Northern Hemisphere due to Earth’s spin.' },
      { term: 'Rain Shadow', definition: 'Dry leeward desert/steppe region behind coastal mountains after moist ocean air dumps rain rising up the windward side.' },
      { term: 'Greenhouse Effect (Natural)', definition: 'Trace gases (H₂O, CO₂, CH₄) trapping outgoing infrared warmth so Earth averages a livable +15°C instead of -18°C.' },
    ],
    sections: [
      {
        heading: 'Weather Today vs. Climate Over Decades',
        paragraphs: [
          'Weather tells you whether to carry an umbrella this afternoon; Climate tells you whether to buy snow boots or light linen for the entire year! A single chilly April snowstorm does not turn Phoenix into a tundra—climate tracks 30+ years of averages and seasonal ranges.',
        ],
      },
      {
        heading: 'Global Wind Belts, Ocean Moderation & Rain Shadows (MS-ESS2-6)',
        paragraphs: [
          'Sunlight strikes Earth’s curved equator nearly straight overhead (intense heat per square meter), while oblique sunlight spreads thin across icy poles. Rising warm equatorial air and sinking polar air combine with Earth’s spin (Coriolis Effect) into steady global wind cells—pushing weather across the continental U.S. generally from west to east (Prevailing Westerlies)!',
          'Geography modifies latitude drastically: oceans hold high specific heat so coastal San Francisco stays mild year-round compared to freezing inland Omaha, while tall Cascade/Sierra Nevada ranges squeeze moisture out on lush rainy west slopes and cast bone-dry Rain Shadow deserts eastward.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Explaining Seattle Rain vs. Eastern Washington Dryness',
        problem: 'Seattle and Spokane sit at similar northern latitudes, yet western Washington hosts temperate rainforests while central/eastern Washington gets semi-arid desert plains. Why?',
        steps: [
          'Prevailing Westerlies blow moist Pacific Ocean air eastward into the Cascade Mountains.',
          'Air forced uphill cools and condenses into heavy rain on the windward western side.',
          'Sinking air warming down the leeward eastern slope stays bone-dry (Rain Shadow Effect).',
        ],
        finalAnswer: 'Cascade Mountain Rain Shadow splits wet windward coast from dry leeward interior.',
      },
    ],
    realWorldApplications: [
      'Knowing Prevailing Westerlies explains why U.S. weather radar tracks storms moving from California/Midwest toward the East Coast.',
      'Monitoring rising atmospheric CO₂ from fossil-fuel combustion helps climate scientists model shifting rainfall belts and glacial melt.',
    ],
    commonMistakes: [
      {
        mistake: 'Using one cold winter week as disproof of long-term global climate trends.',
        correction: 'Short-term cold snaps are WEATHER; 30-year global temperature averages track CLIMATE.',
      },
      {
        mistake: 'Thinking the Coriolis Effect decides which direction water swirls down a tiny kitchen sink.',
        correction: 'Sink drains are way too small; Coriolis shapes planetary-scale wind belts, hurricanes, and ocean currents hundreds of miles wide!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Why is London, England (~51°N, same latitude as chilly Calgary, Canada!) mild and rarely frozen solid in January?',
        hint: 'Check ocean moderation + Gulf Stream / North Atlantic Drift.',
        solution: 'The warm North Atlantic current carries tropical Atlantic warmth northward and westerly winds carry mild ocean air over Great Britain.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Name the 4 main geographic controls shaping regional climate.',
        answerKey: 'Latitude, proximity to large oceans/currents, elevation, and mountain barriers (rain shadows) / prevailing winds.',
      },
      {
        prompt: 'Which side of a coastal mountain range—windward or leeward—receives heavy rain and snow?',
        answerKey: 'Windward side (where moist air rises and cools).',
      },
      {
        prompt: 'Without ANY natural greenhouse gases (water vapor, CO₂), would Earth be too cold or hotter?',
        answerKey: 'Far too cold (~-18°C / 0°F global average frozen iceball).',
      },
    ],
    criticalThinkingQuestions: [
      'Why does high specific heat capacity of water protect coastal cities against extreme summer heatwaves and winter freezes?',
    ],
    homework: {
      title: 'Climate Controls & Rain Shadow Analysis',
      instructions: 'Sketch a mountain rain shadow from ocean → windward slope → desert valley, plus list 3 examples differentiating weather vs. climate.',
      deliverables: ['1 labeled rain shadow cross-section', '3 contrasting weather vs. climate statements'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which statement accurately describes the difference between weather and climate?',
      options: [
        'Weather is measured over decades, while climate lasts one afternoon.',
        'Weather describes short-term atmospheric conditions, while climate is the long-term average.',
        'Climate only applies to deserts, while weather happens near oceans.',
        'They are exact synonyms with no difference.',
      ],
      correctIndex: 1,
      explanation: 'Weather changes hourly/daily; climate reflects multi-decade averages and seasonal norms.',
    },
    assessmentItems: [
      {
        question: 'Which statement separates Weather from Climate cleanly?',
        options: [
          'Weather is 30-year averages; climate is today’s drizzle',
          'Weather is short-term daily conditions; climate is multi-decade long-term patterns',
          'Climate ignores precipitation',
          'Both mean exact hourly temperature',
        ],
        correctIndex: 1,
        explanation: 'Time scale distinguishes short-term weather from 30+ year climate.',
      },
      {
        question: 'Why does the leeward (downwind) side of tall coastal mountains often become dry desert?',
        options: [
          'Ocean waves jump peaks',
          'Moist air drops rain rising up the windward side, leaving dry warming air descending the leeward side',
          'Wind blows strictly downward everywhere',
          'Gravity disappears behind peaks',
        ],
        correctIndex: 1,
        explanation: 'This Rain Shadow effect concentrates moisture on windward slopes.',
      },
      {
        question: 'What deflects global Trade Winds and Prevailing Westerlies into curved belts?',
        options: ['Earth’s rotation (Coriolis Effect)', 'Volcanic magma', 'Lunar eclipses', 'Mohs hardness'],
        correctIndex: 0,
        explanation: 'Earth spinning eastward deflects air currents horizontally across hemispheres.',
      },
    ],
    lessonSummary:
      'Unequal solar heating, Coriolis wind belts, ocean currents, elevation, and mountain rain shadows weave Earth’s diverse 30-year climate zones.',
  }),

  defineGrade7Lesson({
    id: 'sci-lesson-11',
    subjectId: 'earth-science',
    unitId: 'sci-water-weather-space',
    topicId: 'topic-sci-space-resources',
    topicTitle: 'Earth in Space & Natural Resources',
    subtopicId: 'sub-sci-seasons-moon',
    subtopicTitle: 'Earth’s Tilt, Seasons, Moon Phases & Eclipses',
    sequenceOrder: 12,
    progressionStage: 'intermediate',
    standards: ['NGSS.MS-ESS1-1'],
    title: 'Earth’s 23.5° Tilt, Seasons, Lunar Phases & Eclipses',
    summary:
      'Model the Earth–Sun–Moon system (NGSS MS-ESS1-1) to explain why axial tilt causes opposite hemisphere seasons, how monthly moon phases cycle, and why eclipses happen.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Explain why Earth’s 23.5° fixed axial tilt (NOT Earth–Sun distance!) drives seasons, daylight hours, and sun angles.',
      'Identify all 8 lunar phases across the ~29.5-day orbit without confusing Moon shadows with Earth’s shadow.',
      'Contrast Solar Eclipse (Sun–Moon–Earth) vs. Lunar Eclipse (Sun–Earth–Moon) and explain why they don’t occur monthly.',
    ],
    prerequisiteKnowledge: [
      'Basic familiarity with Earth’s 24-hour rotation and 365.25-day revolution.',
    ],
    keyVocabulary: [
      { term: 'Axial Tilt (23.5°)', definition: 'Earth’s spin axis stays tilted ~23.5° pointing toward Polaris year-round, tilting hemispheres toward/away from direct sunlight.' },
      { term: 'Solstice vs. Equinox', definition: 'Max/min daylight extremes (June & Dec) vs. equal ~12h day/night globally (March & Sept).' },
      { term: 'Waxing vs. Waning Phases', definition: 'Lit fraction growing larger toward Full Moon (waxing, right side lit in N. Hemisphere) vs. shrinking toward New Moon (waning).' },
      { term: 'Umbra & Penumbra', definition: 'Dark inner total-shadow cone (umbra) vs. lighter outer partial shadow (penumbra) cast during eclipses.' },
    ],
    sections: [
      {
        heading: 'Why Distance Does NOT Cause Seasons!',
        paragraphs: [
          'Check one astonishing fact: Earth is actually CLOSEST to the Sun in early JANUARY (~147 million km) during freezing Northern Hemisphere winter! Seasons happen strictly because Earth’s spin axis stays tilted 23.5° toward Polaris: in June, the Northern Hemisphere leans toward the Sun (higher midday angle = concentrated beam per meter² + long ~15h summer days), while Australia simultaneously tilts away into winter!',
        ],
      },
      {
        heading: 'Moon Phases & Eclipses (MS-ESS1-1)',
        paragraphs: [
          'Half the Moon is ALWAYS sunlit; phases simply change how much of that lit half faces Earth as the Moon orbits every ~29.5 days (New → Waxing Crescent → 1st Quarter → Waxing Gibbous → Full → Waning Gibbous → 3rd Quarter → Waning Crescent). Remember: Moon phases are NOT caused by Earth’s shadow! Earth’s shadow ONLY falls on a Full Moon during a rare LUNAR ECLIPSE, while a New Moon casts its small umbra on Earth during a SOLAR ECLIPSE—rare because the Moon’s orbit tilts 5° relative to Earth’s!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Solving Hemisphere Season & Lunar Geometry',
        problem: 'In December, Buenos Aires (Argentina, Southern Hemisphere) celebrates hot sunny summer break while Chicago freezes. Explain why using axial tilt, AND name what phase precedes a Lunar Eclipse.',
        steps: [
          'In December, Earth’s Southern Hemisphere leans TOWARD the Sun (steep rays + long days) while the Northern Hemisphere leans AWAY.',
          'For Earth to cast its shadow cleanly across the whole Moon (Lunar Eclipse), alignment must be Sun–Earth–Moon = FULL MOON phase!',
        ],
        finalAnswer: 'Opposite 23.5° tilt gives Argentina December summer; Lunar Eclipses occur strictly at Full Moon.',
      },
    ],
    realWorldApplications: [
      'Spring tides (extra-high tidal ranges) occur twice monthly at New AND Full Moon when Sun and Moon pull along one straight line; Neap tides occur at Quarter phases.',
      'Certified ISO solar glasses protect eyes cleanly when viewing solar eclipses.',
    ],
    commonMistakes: [
      {
        mistake: 'Claiming summer is warm because Earth orbits closer to the Sun in July.',
        correction: 'If distance caused summer, BOTH North and South Hemispheres would have summer together—instead June is winter in Sydney and summer in New York!',
      },
      {
        mistake: 'Explaining crescent moons as "Earth’s shadow blocking part of the Moon."',
        correction: 'Phases come strictly from viewing the Sun-lit hemisphere from varying orbit angles!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Order these 4 milestones starting at New Moon (Day 0): Full Moon, Third Quarter, First Quarter, New Moon.',
        hint: 'Divide ~28–29.5 days cleanly into quarters (~7.4 days each).',
        solution: 'New (~Day 0) → First Quarter (~Day 7) → Full Moon (~Day 15) → Third Quarter (~Day 22) → New (~Day 29.5).',
      },
    ],
    independentPractice: [
      {
        prompt: 'Which object sits in the middle during a Solar Eclipse: Sun, Moon, or Earth?',
        answerKey: 'The Moon (Sun – Moon – Earth alignment at New Moon).',
      },
      {
        prompt: 'Why do we NOT experience a solar and lunar eclipse every single month?',
        answerKey: 'The Moon’s orbital plane tilts ~5° compared to Earth’s orbit around the Sun, so shadows usually pass slightly above or below.',
      },
      {
        prompt: 'During the September/March Equinoxes, roughly how many hours of daylight occur around the globe?',
        answerKey: 'Nearly equal 12 hours day and 12 hours night everywhere.',
      },
    ],
    criticalThinkingQuestions: [
      'If Earth’s axis stood straight upright at 0° tilt instead of 23.5°, how would seasons and daylight hours behave throughout the year?',
    ],
    homework: {
      title: 'Earth–Sun–Moon Model Sketchbook',
      instructions: 'Diagram (1) Earth at June vs. December showing 23.5° tilt toward Polaris, and (2) 8 labeled Moon phases around a central Earth with Sunlight entering from the right.',
      deliverables: ['1 seasonal tilt diagram', '1 complete 8-phase lunar cycle wheel'],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'What is the primary scientific cause of Earth’s four seasons?',
      options: [
        'Earth orbiting far closer to the Sun in July than in January',
        'Earth’s 23.5° axial tilt changing Sun ray angles and daylight length as Earth orbits',
        'The Moon blocking sunlight every winter',
        'Ocean currents reversing twice annually',
      ],
      correctIndex: 1,
      explanation: '23.5° axial tilt controls beam concentration and day length opposite across hemispheres.',
    },
    assessmentItems: [
      {
        question: 'What is the primary cause of seasonal temperature differences between summer and winter?',
        options: [
          'Closer Sun distance in July',
          'Earth’s 23.5° tilted spin axis altering sunlight angle and daylight duration',
          'Lunar phases',
          'Volcanic ash',
        ],
        correctIndex: 1,
        explanation: 'Steeper sun angles concentrate energy per unit area during longer summer days.',
      },
      {
        question: 'During which exact lunar phase can a Solar Eclipse occur?',
        options: ['Full Moon', 'First Quarter', 'New Moon', 'Waning Gibbous'],
        correctIndex: 2,
        explanation: 'The Moon must pass directly between Sun and Earth (New Moon).',
      },
      {
        question: 'When it is July summer in Texas, what season is occurring simultaneously in South Africa?',
        options: ['Also summer', 'Winter', 'Spring', 'Equinox'],
        correctIndex: 1,
        explanation: 'Southern Hemisphere tilts away from direct rays when the Northern Hemisphere leans toward the Sun.',
      },
    ],
    lessonSummary:
      'Earth’s fixed 23.5° axial tilt causes opposite seasons, our ~29.5-day orbit displays sunlit lunar phases, and rare 5°-aligned syzygies cast solar and lunar eclipses.',
  }),

  defineGrade7Lesson({
    id: 'sci-lesson-12',
    subjectId: 'earth-science',
    unitId: 'sci-water-weather-space',
    topicId: 'topic-sci-space-resources',
    topicTitle: 'Earth in Space & Natural Resources',
    subtopicId: 'sub-sci-solar-gravity',
    subtopicTitle: 'Solar System Planets & Gravity in Orbits',
    sequenceOrder: 13,
    progressionStage: 'intermediate',
    standards: ['NGSS.MS-ESS1-2'],
    title: 'Solar System Architecture & Gravity’s Role in Orbits',
    summary:
      'Tour terrestrial rocky worlds vs. gas and ice giants, distinguish mass from weight, and model how gravity + forward inertia maintain stable planetary and galactic orbits (NGSS MS-ESS1-2).',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Compare the four rocky inner Terrestrial planets with the four outer Jovian Gas/Ice Giants across the Asteroid Belt.',
      'Contrast asteroids, comets ("icy dirty snowballs" with sun-facing tails pointing away!), and meteoroids/meteors/meteorites.',
      'Explain how gravitational attraction (growing with mass and dropping sharply with distance) pairs with forward inertia to keep orbits elliptical.',
    ],
    prerequisiteKnowledge: [
      'Basic awareness of the Sun as our central star and Earth orbiting in ~365 days.',
    ],
    keyVocabulary: [
      { term: 'Terrestrial vs. Jovian Planets', definition: 'Dense small rocky inner worlds (Mercury, Venus, Earth, Mars) vs. giant hydrogen/ice outer worlds (Jupiter, Saturn, Uranus, Neptune).' },
      { term: 'Gravity & Inertia', definition: 'Universal pull proportional to masses & inverse square of distance paired with tangential forward motion creating curved orbits.' },
      { term: 'Mass vs. Weight', definition: 'Amount of matter inside you (constant kg everywhere!) vs. gravitational pull force on that mass (1/6 on Moon!).' },
      { term: 'Meteoroid / Meteor / Meteorite', definition: 'Space pebble flying in orbit / glowing streak burning in atmosphere / rock fragment landing on the ground.' },
    ],
    sections: [
      {
        heading: 'Comparing Our Planetary Neighborhood',
        paragraphs: [
          'Closest to the Sun’s intense heat, heavy metals and silicate minerals condensed into four compact rocky planets: Mercury, Venus (runaway CO₂ greenhouse inferno), Earth, and Mars. Beyond the Asteroid Belt lie the giant outer worlds where chilly space let massive cores capture hydrogen/helium envelopes (Gas Giants Jupiter & Saturn) and frozen water/methane/ammonia mantles (Ice Giants Uranus & Neptune).',
        ],
      },
      {
        heading: 'How Gravity & Forward Speed Sustain Orbits (MS-ESS1-2)',
        paragraphs: [
          'Why doesn’t gravity yank Earth straight into the Sun? Imagine swinging a foam ball on a string: forward speed (Inertia) tries to carry Earth in a straight line into deep space, while Sun’s Gravity pulls continually inward—bending trajectory smoothly into a repeating closed elliptical orbit! Remember Newton’s universal law: greater MASS strengthens gravity, while increasing DISTANCE weakens it sharply. That same gravity binds billions of stars inside the Milky Way Galaxy!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Weight vs. Mass on the Moon and Jupiter',
        problem: 'An astronaut’s body has mass 60 kg (weight ~588 N on Earth). Compare mass and weight on the Moon (~1/6 Earth gravity) vs. Jupiter cloud tops (~2.5× Earth gravity).',
        steps: [
          'Mass NEVER changes just by traveling—still 60 kg everywhere!',
          'Weight scales directly with local gravity: ~98 N on Moon; ~1,470 N near Jupiter.',
        ],
        finalAnswer: 'Mass stays constant (60 kg); weight shifts dramatically with planetary mass and radius.',
      },
    ],
    realWorldApplications: [
      'Geostationary weather satellites orbit ~35,786 km high where orbital speed matches Earth’s exact 24-hour spin.',
      'Comparing Venus’s thick greenhouse blanket to Mars’s thin cold atmosphere teaches planetary climate physics.',
    ],
    commonMistakes: [
      {
        mistake: 'Thinking astronauts floating inside the International Space Station feel ZERO gravity.',
        correction: 'At ISS altitude (~400 km), Earth’s gravity is still ~90% as strong as on the ground! Astronauts float because both station and astronauts are in continuous sideways free-fall around curved Earth.',
      },
      {
        mistake: 'Thinking a comet’s glowing tail trails behind its travel direction.',
        correction: 'Solar wind blows comet tails ALWAYS pointing AWAY from the Sun—even when the comet flies away tail-first!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'What would happen to Earth’s path instantly if the Sun’s gravitational pull vanished completely while Earth kept its sideways orbital speed?',
        hint: 'Check Newton’s First Law (inertia).',
        solution: 'Earth would fly straight off along a tangent line into dark interstellar space at ~30 km/s!',
      },
    ],
    independentPractice: [
      {
        prompt: 'List all 8 planets in order from the Sun and mark where the main Asteroid Belt sits.',
        answerKey: 'Mercury, Venus, Earth, Mars — [Asteroid Belt] — Jupiter, Saturn, Uranus, Neptune.',
      },
      {
        prompt: 'Identify whether a glowing "shooting star" burning in our atmosphere is a meteoroid, meteor, or meteorite.',
        answerKey: 'Meteor (becomes a meteorite only if a rock piece survives to touch the ground).',
      },
      {
        prompt: 'How does doubling distance between two objects change gravitational attraction between them?',
        answerKey: 'Gravity weakens significantly (drops to 1/4 strength under the inverse-square law).',
      },
    ],
    criticalThinkingQuestions: [
      'Why does Mercury swing around the Sun in just 88 Earth days while distant Neptune requires 165 Earth years?',
    ],
    homework: {
      title: 'Orbital Mechanics & Planetary Classification Matrix',
      instructions: 'Sketch an orbit showing Gravity arrow (inward) + Inertia arrow (tangent) and write a 4-column comparison table for Inner Rocky vs. Outer Giant planets.',
      deliverables: ['1 vector force orbit diagram', 'Inner vs. Outer planet comparison matrix'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which two physical factors work together to keep Earth moving continuously in a stable elliptical orbit around the Sun?',
      options: [
        'Solar wind pushing outward + magnetic attraction',
        'Sun’s inward gravitational pull + Earth’s sideways forward inertia',
        'Lunar tides + ocean convection',
        'Atmospheric drag + plate tectonics',
      ],
      correctIndex: 1,
      explanation: 'Gravity pulls continuously toward the center while inertia carries Earth sideways, bending the path into a closed orbit.',
    },
    assessmentItems: [
      {
        question: 'Which balance keeps planets orbiting the Sun rather than crashing straight inward or flying off into deep space?',
        options: [
          'Gravity pulling inward balanced with forward orbital inertia',
          'Static magnetism',
          'Air resistance',
          'Atmospheric Ozone',
        ],
        correctIndex: 0,
        explanation: 'Perpendicular inertia + central gravity sustain orbital ellipses.',
      },
      {
        question: 'Why does an astronaut’s MASS remain identical on Mars while WEIGHT decreases to roughly 38%?',
        options: [
          'Mass counts matter regardless of location, whereas weight measures local gravitational force',
          'Astronaut suits inflate',
          'Mars orbits backwards',
          'Weight only exists inside water',
        ],
        correctIndex: 0,
        explanation: 'Gravity changes weight force; atomic matter mass stays unchanged.',
      },
      {
        question: 'Which two outer solar system planets are classified specifically as Ice Giants due to water/ammonia/methane icy mantles?',
        options: ['Mercury and Venus', 'Jupiter and Saturn', 'Uranus and Neptune', 'Mars and Ceres'],
        correctIndex: 2,
        explanation: 'Uranus and Neptune contain heavier icy volatiles than gas giants Jupiter and Saturn.',
      },
    ],
    lessonSummary:
      'Gravitational attraction between masses paired with forward orbital inertia governs planetary orbits, comet tails, terrestrial vs. giant worlds, and galactic structure.',
  }),

  defineGrade7Lesson({
    id: 'sci-lesson-13',
    subjectId: 'earth-science',
    unitId: 'sci-water-weather-space',
    topicId: 'topic-sci-space-resources',
    topicTitle: 'Earth in Space & Natural Resources',
    subtopicId: 'sub-sci-resources',
    subtopicTitle: 'Renewable & Nonrenewable Resources & Stewardship',
    sequenceOrder: 14,
    progressionStage: 'intermediate',
    standards: ['NGSS.MS-ESS3-1'],
    title: 'Earth’s Uneven Natural Resources & Sustainable Stewardship',
    summary:
      'Explain why fossil fuels, metallic ores, and fertile aquifers sit unevenly across Earth’s crust (NGSS MS-ESS3-1) and weigh renewable vs. nonrenewable energy tradeoffs.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Distinguish Renewable (solar, wind, hydro, geothermal, sustainable timber) from Nonrenewable (coal, oil, natural gas, copper/lithium ores).',
      'Explain scientifically WHY minerals, fossil fuels, and aquifers are distributed unevenly across Earth (past geologic climates, ocean basins, subduction volcanoes — MS-ESS3-1).',
      'Evaluate energy trade-offs (intermittency, emissions, mining footprint, conservation, Reduce–Reuse–Recycle).',
    ],
    prerequisiteKnowledge: [
      'Rock cycle (sedimentary burial), plate boundaries, and watershed aquifers.',
    ],
    keyVocabulary: [
      { term: 'Nonrenewable Resource', definition: 'Resources formed across millions of geologic years (coal, petroleum, ores) consumed vastly faster than nature replaces them.' },
      { term: 'Renewable Resource', definition: 'Energy/materials replenished naturally on short human timescales (sunlight, wind, flowing water, geothermal heat).' },
      { term: 'Ore Mineral Deposit', definition: 'Rock concentrated enough with valuable metals (copper, iron, lithium) formed by volcanic heat, hydrothermal veins, or evaporation.' },
      { term: 'Per Capita Consumption', definition: 'Average resource quantity used per individual citizen in a community or nation.' },
    ],
    sections: [
      {
        heading: 'Why Resources Aren’t Spread Evenly Around Earth (MS-ESS3-1)',
        paragraphs: [
          'Why do Middle East basins hold vast oil reserves, Chile holds giant copper mines, and the Great Plains tap the Ogallala Aquifer? Ancient geology controls location! Coal compressed ancient tropical swamps buried 300 million years ago; Oil and Natural Gas cooked ancient microscopic marine plankton buried in sedimentary sea basins; Copper and Gold precipitated from superheated magma fluids along convergent plate volcanoes; and clean Groundwater collects ONLY where permeable sandstone/gravel sits above watertight clay!',
        ],
      },
      {
        heading: 'Energy Tradeoffs & Practical Conservation',
        paragraphs: [
          'Every energy choice carries pros and constraints: Coal/Oil pack dense portable energy yet release greenhouse CO₂ and air particulates; Solar and Wind produce zero tailpipe emissions yet fluctuate when clouds pass or winds calm (requiring battery storage or diverse grid mixing); Geothermal taps Earth’s crust cleanly yet concentrates near volcanic belts. Smart stewardship combines clean renewables with efficiency (LED bulbs, insulation, transit, recycling aluminum—which uses 95% LESS electricity than refining raw bauxite ore!).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Explaining Why Ancient Ocean Basins Hold Modern Oil Fields',
        problem: 'Dry desert land in West Texas produces vast crude oil today. What ancient Earth environments explain this?',
        steps: [
          '250+ million years ago, Texas sat submerged under warm shallow tropical seas teeming with marine plankton.',
          'Microscopic plankton sank into oxygen-poor mud, got buried deeply beneath thick sedimentary rock, and transformed under heat/pressure into liquid oil trapped under porous sandstone domes.',
        ],
        finalAnswer: 'Ancient marine basins + deep burial + impermeable cap rock explain modern oil location.',
      },
    ],
    realWorldApplications: [
      'Recycled aluminum cans return to store shelves within 60 days saving 95% ore mining electricity.',
      'Grid engineers balance wind/solar farms with pumped hydro and battery banks across states.',
    ],
    commonMistakes: [
      {
        mistake: 'Thinking crude oil comes from dinosaur bones rather than microscopic marine plankton and algae.',
        correction: 'Coal came mainly from ancient swamp plants; oil/natural gas formed overwhelmingly from marine plankton.',
      },
      {
        mistake: 'Treating underground groundwater aquifers as endlessly fast-refilling rivers.',
        correction: 'Deep aquifers can take centuries to recharge—pumping faster than rain infiltration drops water tables!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Explain one geological reason why geothermal electricity plants thrive in Iceland and northern California rather than flat middle-continent plains.',
        hint: 'Where is hot magma closest to Earth’s surface?',
        solution: 'Iceland sits over a divergent plate rift and California borders active subduction/tectonic faults bringing heat close to surface groundwater.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Why are metallic copper veins frequently concentrated around ancient or active convergent volcanic belts?',
        answerKey: 'Superheated magma groundwater fluids dissolve metals and precipitate concentrated ore veins as rocks cool along plate margins.',
      },
      {
        prompt: 'Contrast Coal formation environment vs. Petroleum (Oil) formation environment.',
        answerKey: 'Coal = ancient swampy peat/ferns on land; Petroleum = buried marine plankton under ancient shallow seas.',
      },
      {
        prompt: 'Rank Reduce, Reuse, Recycle from highest energy savings to lowest.',
        answerKey: '1. Reduce (don’t make/consume extra waste at all); 2. Reuse; 3. Recycle.',
      },
    ],
    criticalThinkingQuestions: [
      'As world population and electronics use grow, why does mining lithium and copper require both recycling programs AND clean extraction standards?',
    ],
    homework: {
      title: 'Resource Origin & Energy Tradeoff Brief',
      instructions: 'Compare 2 renewable and 2 nonrenewable resources across Origin Time, Distribution Reason, Environmental Impact, and 1 personal conservation habit.',
      deliverables: ['4-resource matrix + 1 actionable household conservation note'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'According to NGSS MS-ESS3-1, why are fossil fuels and metal ores located unevenly across different regions on Earth?',
      options: [
        'Humans buried them evenly 200 years ago',
        'Past geologic conditions (ancient seas, swamps, volcanic hydrothermal fluids) varied wildly by region across millions of years',
        'Wind blew oil droplets strictly to deserts',
        'Gravity pulls copper only to the Southern Hemisphere',
      ],
      correctIndex: 1,
      explanation: 'Uneven resource geography reflects millions of years of ancient plate tectonics, marine basins, and geologic climates.',
    },
    assessmentItems: [
      {
        question: 'Why are mineral ores and fossil fuels distributed unevenly around Earth?',
        options: [
          'They formed in specific past environments (ancient shallow seas, coal swamps, hydrothermal volcanic zones) distributed irregularly over Earth history',
          'Modern factories buried them',
          'Moon tides push coal onto shorelines',
          'Uniform distribution across all rocks',
        ],
        correctIndex: 0,
        explanation: 'Past climates, plate boundaries, and sedimentary basins concentrated deposits locally.',
      },
      {
        question: 'Which fossil fuel originated primarily from compressed ancient terrestrial swamp vegetation rather than marine plankton?',
        options: ['Coal', 'Crude oil', 'Geothermal steam', 'Uranium'],
        correctIndex: 0,
        explanation: 'Swamp ferns and peat compressed over millions of years formed coal seams.',
      },
      {
        question: 'Why is Reduce placed FIRST ahead of Recycle in conservation hierarchy?',
        options: [
          'Preventing excess packaging/consumption eliminates mining, manufacturing, AND transport emissions entirely',
          'Recycling uses zero energy',
          'Reduce creates more landfill',
          'Aluminum cannot be melted',
        ],
        correctIndex: 0,
        explanation: 'Consuming less overall saves 100% of production and reprocessing energy.',
      },
    ],
    lessonSummary:
      'Geologic history dictates why ores, fossil fuels, and aquifers sit unevenly across regions, urging smart renewable transitions and Reduce–Reuse–Recycle stewardship.',
  }),

  defineGrade7Lesson({
    id: 'sci-lesson-14',
    subjectId: 'earth-science',
    unitId: 'sci-water-weather-space',
    topicId: 'topic-sci-space-resources',
    topicTitle: 'Earth in Space & Natural Resources',
    subtopicId: 'sub-sci-u2-rev',
    subtopicTitle: 'Unit 2 Weather, Space & Resources Revision',
    sequenceOrder: 15,
    progressionStage: 'revision',
    standards: ['NGSS.MS-ESS1-1', 'NGSS.MS-ESS1-2', 'NGSS.MS-ESS2-4', 'NGSS.MS-ESS3-1'],
    title: 'Unit 2 Water, Weather, Space & Resources Revision',
    summary:
      'Connect solar energy, atmospheric fronts, climate belts, Earth–Sun–Moon orbital mechanics, and uneven planetary resources into one integrated Unit 2 review.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Synthesize how solar energy drives BOTH the Water Cycle and global Wind/Climate circulation alongside Gravity.',
      'Resolve classic misconceptions across clouds vs. vapor, weather vs. climate, axial tilt seasons, moon phases vs. eclipses, and gravity vs. inertia.',
      'Practice multi-concept Unit 2 NGSS scenario reasoning cleanly.',
    ],
    prerequisiteKnowledge: [
      'Completion of Unit 2 Lessons 9–14.',
    ],
    keyVocabulary: [
      { term: 'Latent Heat', definition: 'Solar heat absorbed during evaporation and released later when clouds condense—powering rainstorms and hurricanes.' },
      { term: 'Density (Atmosphere & Oceans)', definition: 'Cool dry air sinks (High pressure) and cold salty water sinks (Thermohaline conveyor).' },
      { term: 'Syzygy Alignment', definition: 'Straight-line Sun–Moon–Earth geometry driving both eclipses (when orbital planes cross) and Spring tides.' },
      { term: 'Sustainable Yield', definition: 'Using renewable aquifers/forests no faster than natural regeneration refills them.' },
    ],
    sections: [
      {
        heading: 'The Unifying Power of Sunlight & Gravity in Unit 2',
        paragraphs: [
          'Step back and admire the unity across Unit 2: Solar radiation powers ocean evaporation, forest transpiration, equatorial atmospheric lifting, High/Low weather systems, prevailing climate belts, and renewable wind/solar/hydro energy—while also powering ancient swamp/plankton ecosystems that slowly cooked into today’s uneven fossil deposits! Meanwhile, Gravity pulls rain downward into aquifers, sinks dense polar seawater, binds Earth along its tilted seasonal orbit around the Sun, and swings our phase-cycling Moon.',
        ],
      },
      {
        heading: 'Rapid-Fire Misconception Check for Unit 2 Exams',
        paragraphs: [
          'Check every one: (1) Clouds = liquid/ice droplets, NOT invisible vapor; (2) Seasons = 23.5° axial tilt, NOT July closeness; (3) Moon phases = viewing angle of lit side, NOT Earth’s shadow; (4) Astronauts float in orbit from sideways free-fall, NOT zero gravity; (5) Groundwater aquifers can deplete if pumped faster than rain infiltration.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Connecting Sun, Rain Shadow, Aquifer & Farming',
        problem: 'A valley lies east of a tall Pacific coastal range. Why must farmers there monitor deep aquifer pumping carefully instead of relying on steady summer rain?',
        steps: [
          'Prevailing Westerlies drop Pacific ocean moisture on the windward western mountain side → dry leeward Rain Shadow east side.',
          'Low annual rain means slow aquifer infiltration recharge, so over-pumping risks shrinking non-sustainable groundwater levels.',
        ],
        finalAnswer: 'Rain-shadow climate constrains surface rain, making careful aquifer stewardship critical.',
      },
    ],
    realWorldApplications: [
      'NASA satellites measure cloud cover, aquifer depletion (GRACE gravity sensors!), ocean temperatures, and solar output simultaneously.',
      'Integrated Earth system thinking prepares students directly for Unit 3 Geologic Time and Natural Hazards.',
    ],
    commonMistakes: [
      {
        mistake: 'Explaining Spring tides as occurring ONLY in the spring season (March–May).',
        correction: '"Spring" comes from "springing up"—strong Spring tides happen TWICE EVERY MONTH at New and Full Moon year-round!',
      },
      {
        mistake: 'Confusing Cold Front storms (brief sharp rain) with Warm Front clouds (wide gentle rain).',
        correction: 'Steep dense Cold Fronts push humid air rapidly high upward.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Contrast how Lunar Eclipses and normal Crescent Moons differ in what creates the dark unlit portion.',
        hint: 'Shadow from Earth vs. the Moon’s own unlit night half.',
        solution: 'Normal Crescent moons simply look from an angle at the Moon’s own night side; a Lunar Eclipse physically passes the Full Moon through Earth’s dark shadow cone.',
      },
    ],
    independentPractice: [
      {
        prompt: 'What happens to Earth’s seasons in July when the Northern Hemisphere leans toward the Sun?',
        answerKey: 'Northern Hemisphere gets Summer (steeper sunlight + longer days); Southern Hemisphere simultaneously experiences Winter.',
      },
      {
        prompt: 'Which atmospheric barometric reading (990 mb Low vs. 1028 mb High) predicts clear calm skies?',
        answerKey: '1028 mb High pressure.',
      },
      {
        prompt: 'Unit 2 Check: Why does cold salty water sink in the North Atlantic Ocean?',
        answerKey: 'Low temperature and high salinity raise water density above surrounding warmer water.',
      },
    ],
    criticalThinkingQuestions: [
      'Why might coastal cities near warm ocean currents experience milder winters yet stronger late-summer hurricane fuel?',
    ],
    homework: {
      title: 'Unit 2 Five-Topic Flash Synthesis',
      instructions: 'Write 1 concise sentence summarizing the core cause-and-effect rule for each: Water Cycle, Air Pressure/Fronts, Climate Rain Shadows, Seasons/Phases, and Natural Resource Distribution.',
      deliverables: ['5 high-yield causal summary statements'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which statement in Unit 2 review is scientifically ACCURATE?',
      options: [
        'Summer occurs because Earth moves far closer to the Sun in July',
        'Clouds consist of invisible pure water vapor gas',
        'Seasons result from Earth’s 23.5° axial tilt while Moon phases result from our viewing angle of the Sun-lit half',
        'There is zero gravity acting on astronauts aboard the orbiting Space Station',
      ],
      correctIndex: 2,
      explanation: 'Axial tilt drives seasonal sunlight intensity/day length, and viewing angle drives monthly lunar phases.',
    },
    assessmentItems: [
      {
        question: 'Which statement accurately fixes classic astronomy misconceptions?',
        options: [
          'Moon phases happen when Earth blocks sunlight monthly',
          'Seasons happen due to 23.5° axial tilt, and astronauts float in orbit via continuous sideways free-fall rather than zero gravity',
          'Summer happens when Earth approaches closest to the Sun in July',
          'Comet tails lag behind travel direction',
        ],
        correctIndex: 1,
        explanation: 'Both axial tilt seasons and orbital free-fall explain observations accurately.',
      },
      {
        question: 'Which sequence shows clean renewable energy stewardship?',
        options: [
          'Pumping ancient desert aquifers past recharge rates',
          'Reducing demand first, pairing solar/wind with battery/hydro storage, and recycling metals',
          'Burning peat wetlands rapidly',
          'Paving all watersheds with blacktop',
        ],
        correctIndex: 1,
        explanation: 'Conservation + renewable diversification + recycling preserve finite resources.',
      },
      {
        question: 'Which factor steers U.S. mid-latitude storm tracks mostly from west toward east?',
        options: ['Prevailing Westerlies', 'Coriolis backward spin', 'Inner core pressure', 'Subduction zones'],
        correctIndex: 0,
        explanation: 'Prevailing Westerly winds dominate 30°–60° latitudes.',
      },
    ],
    lessonSummary:
      'Unit 2 connects solar heating, density-driven ocean/air circulation, weather fronts, axial-tilt seasons, gravity-inertia orbits, and sustainable resource stewardship.',
  }),

  // ================= UNIT 3: GEOLOGIC TIME, FOSSILS & NATURAL HAZARDS =================
  defineGrade7Lesson({
    id: 'sci-lesson-15',
    subjectId: 'earth-science',
    unitId: 'sci-geologic-history',
    topicId: 'topic-sci-geologic-time',
    topicTitle: 'Fossils, Rock Strata & Geologic Time',
    subtopicId: 'sub-sci-strata-dating',
    subtopicTitle: 'Law of Superposition, Cross-Cutting & Index Fossils',
    sequenceOrder: 16,
    progressionStage: 'intermediate',
    standards: ['NGSS.MS-ESS1-4'],
    title: 'Relative Dating: Rock Strata, Cross-Cutting & Index Fossils',
    summary:
      'Reconstruct Earth’s relative rock history like a geologist using Superposition, Original Horizontality, Cross-Cutting Relationships, Unconformities, and Index Fossils (NGSS MS-ESS1-4).',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Apply Steno’s Principles (Superposition, Original Horizontality) to order undisturbed sedimentary strata from oldest to youngest.',
      'Apply Cross-Cutting Relationships (faults and igneous magma intrusions are YOUNGER than any rock layer they cut across).',
      'Correlate rock layers across distant canyons using short-lived, widespread Index Fossils (e.g., trilobites, ammonites).',
    ],
    prerequisiteKnowledge: [
      'Sedimentary layer formation (WEDCC) and igneous intrusions.',
    ],
    keyVocabulary: [
      { term: 'Law of Superposition', definition: 'In undisturbed horizontal sedimentary rock strata, the OLDEST layers sit at the bottom and YOUNGEST sit at the top.' },
      { term: 'Cross-Cutting Relationship', definition: 'Any fault crack, canyon, or hardened magma dike cutting across rock layers MUST be younger than the layers it cuts!' },
      { term: 'Index Fossil', definition: 'Fossil of a distinctive organism that lived widely across Earth yet only for a brief, well-known span of geologic time.' },
      { term: 'Unconformity', definition: 'A buried erosion surface representing missing geologic time where older rock wore away before new sediments buried it.' },
    ],
    sections: [
      {
        heading: 'Reading Canyon Walls as Pages of History',
        paragraphs: [
          'Relative dating doesn’t ask "exactly how many millions of years old?"—it asks "Which event happened FIRST, SECOND, THIRD?" Like stacking homework papers in a folder, undisturbed bottom sedimentary rock formed first (Superposition) in flat horizontal sheets (Original Horizontality).',
          'Then detectives look for interruptions: if a glowing basalt dike shoots vertically upward through Layers A, B, and C yet stops underneath Layer D, that intrusion MUST be younger than A, B, C and older than D (Cross-Cutting)! Similarly, a fault cracking Layers 1–4 happened AFTER Layer 4.',
        ],
      },
      {
        heading: 'Connecting Continents with Index Fossils',
        paragraphs: [
          'Suppose geologists inspect cliff outcrops miles apart. Finding identical distinctive **Index Fossils**—marine creatures like Cambrian Trilobites or Mesozoic Ammonites that spread swiftly worldwide yet went extinct rapidly—proves rock strata in Arizona and Nevada formed during the exact same brief geologic age! Combined with absolute radioactive half-life dating (determining exact numerical ages in years), scientists reconstruct rock timelines worldwide.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Ordering a Four-Layer Outcrop + Fault + Intrusion Puzzle',
        problem: 'Bottom sandstone (S) sits under shale (H) and limestone (L). A granite dike (D) cuts across S and H, and an erosion wavy line (U) flattens both H and D before top conglomerate (C) covers everything. Order events Oldest → Youngest!',
        steps: [
          '1st: Sandstone S deposited flat at base.',
          '2nd: Shale H deposited above S (wait—L sits where? Say S → H → L; here granite D cut S & H only, stopping below erosion U!).',
          '3rd: Granite dike D intruded through S and H.',
          '4th: Erosion surface (Unconformity U) planed off H and D.',
          '5th: Top Conglomerate C buried the entire unconformity!',
        ],
        finalAnswer: 'Oldest → Youngest: S → H → D → Unconformity U → C.',
      },
    ],
    realWorldApplications: [
      'Oil exploration teams correlate deep underground index microfossils (foraminifera) across drill cores to map energy reservoirs.',
      'Grand Canyon wall trails literally reveal nearly 2 billion years of Superposition and the Great Unconformity!',
    ],
    commonMistakes: [
      {
        mistake: 'Picking a slow-evolving organism that survived unchanged for 400 million years as an Index Fossil.',
        correction: 'An Index Fossil MUST span a SHORT geologic time window AND wide geography—a fossil living 400 million years cannot narrow a layer’s age!',
      },
      {
        mistake: 'Thinking a fault is OLDER than the layers it breaks because it sits deep underground.',
        correction: 'You cannot crack rock layers until those rock layers ALREADY exist—so any cutting fault/intrusion is YOUNGER than what it cuts!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Out of 4 fossil species found at an outcrop, Species X lived globally for 2 million years while Species Y lived in one small pond for 250 million years. Which makes an ideal Index Fossil?',
        hint: 'Check BOTH criteria: wide geographic spread + brief geologic lifespan.',
        solution: 'Species X—widespread across sites yet confined to one narrow 2-million-year window!',
      },
    ],
    independentPractice: [
      {
        prompt: 'State the Law of Superposition clearly in one sentence.',
        answerKey: 'In undisturbed sedimentary sequences, older strata lie beneath younger strata.',
      },
      {
        prompt: 'If a vertical magma intrusion stops flat right at the bottom of Sandstone Layer 5, did the intrusion happen BEFORE or AFTER Layer 5 was deposited?',
        answerKey: 'BEFORE Layer 5 (the intrusion cooled and was buried/eroded before Layer 5 laid flat atop it).',
      },
      {
        prompt: 'What does an "unconformity" (wavy eroded gap) tell geologists happened?',
        answerKey: 'Uplift and erosion removed existing rock layers, leaving a gap in the rock record before new deposition resumed.',
      },
    ],
    criticalThinkingQuestions: [
      'How can tectonic folding overturn cliff strata upside down so older rocks temporarily sit atop younger rocks—and what clues reveal it?',
    ],
    homework: {
      title: 'Strata Puzzle Designer',
      instructions: 'Draw a 5-event cliff cross-section containing at least 3 sedimentary strata, 1 cutting fault or igneous dike, and 1 index fossil, then write its Oldest-to-Youngest sequence key.',
      deliverables: ['1 neat geologic cross-section diagram + 5-step chronological sequence key'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'According to Cross-Cutting Relationships, if a basalt magma dike cuts completely through Sandstone A and Shale B yet stops below Limestone C, what is true?',
      options: [
        'The basalt dike is the oldest rock in the entire cliff',
        'The basalt dike is YOUNGER than Sandstone A and Shale B, and OLDER than Limestone C',
        'Limestone C formed before Sandstone A',
        'Fossils never appear inside Limestone C',
      ],
      correctIndex: 1,
      explanation: 'A magma intrusion must be younger than every layer it cuts across and older than any undisturbed layer covering it.',
    },
    assessmentItems: [
      {
        question: 'If an earthquake fault breaks cleanly across Rock Layers 1, 2, and 3, yet stops beneath unbroken Layer 4, when did the earthquake fault occur?',
        options: [
          'Before Layer 1 formed',
          'After Layer 3 formed and before Layer 4 was deposited',
          'After Layer 4 formed',
          'Simultaneously with Layer 1',
        ],
        correctIndex: 1,
        explanation: 'Faults postdate layers they offset and predate intact overlying layers.',
      },
      {
        question: 'Which two traits define a high-value Index Fossil for correlating outcrops?',
        options: [
          'Tiny single-pond location + 500-million-year lifespan',
          'Wide geographic distribution + brief distinct geologic time span',
          'Soft jellyfish without shells',
          'Found exclusively inside granite magma',
        ],
        correctIndex: 1,
        explanation: 'Widespread occurrence lets you match distant cliffs; brief existence pins down one tight time period.',
      },
      {
        question: 'In an undisturbed cliff of sedimentary beds, where is the oldest layer located?',
        options: ['At the very top', 'At the bottom', 'In the middle only', 'Inside modern soil'],
        correctIndex: 1,
        explanation: 'By the Law of Superposition, deposition stacks younger sediments atop older ones.',
      },
    ],
    lessonSummary:
      'Superposition, cross-cutting intrusions/faults, unconformities, and brief-lived widespread index fossils let scientists assemble Earth’s relative rock chronology accurately.',
  }),

  defineGrade7Lesson({
    id: 'sci-lesson-16',
    subjectId: 'earth-science',
    unitId: 'sci-geologic-history',
    topicId: 'topic-sci-geologic-time',
    topicTitle: 'Fossils, Rock Strata & Geologic Time',
    subtopicId: 'sub-sci-time-scale',
    subtopicTitle: 'Geologic Time Scale & Major Earth Eras',
    sequenceOrder: 17,
    progressionStage: 'intermediate',
    standards: ['NGSS.MS-ESS1-4'],
    title: 'Geologic Time Scale: Eons, Eras & Turning Points in Earth History',
    summary:
      'Comprehend Earth’s 4.6-billion-year Geologic Time Scale (Precambrian through Paleozoic, Mesozoic, and Cenozoic Eras) based on rock strata and fossil transitions (NGSS MS-ESS1-4).',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Explain how fossil changes and mass extinction boundaries—NOT equal calendar years—divide Eons and Eras on the Geologic Time Scale.',
      'Summarize defining hallmarks of Precambrian Time (~88% of Earth history!) and the three Phanerozoic Eras: Paleozoic, Mesozoic, and Cenozoic.',
      'Connect fossil evidence (cyanobacteria oxygenating air, Cambrian explosion, Pangaea/dinosaurs, asteroid iridium impact) to Earth sphere changes.',
    ],
    prerequisiteKnowledge: [
      'Index fossils, relative strata dating, and Pangaea plate drift.',
    ],
    keyVocabulary: [
      { term: 'Geologic Time Scale (GTS)', definition: 'Standard timeline dividing Earth’s ~4.6-billion-year history into Eons, Eras, Periods, and Epochs using fossil/rock boundaries.' },
      { term: 'Precambrian Time', definition: 'Earliest ~88% of Earth history (~4.6 Ga to 541 Ma): Earth cools, oceans form, single-celled cyanobacteria oxygenate the atmosphere.' },
      { term: 'Paleozoic / Mesozoic / Cenozoic Eras', definition: '"Ancient Life" (trilobites, early fish, coal swamps) → "Middle Life" (Pangaea breakup, dinosaurs, flowering plants) → "Recent Life" (mammals diversify, modern humans late).' },
      { term: 'Mass Extinction', definition: 'Rapid global loss of >75% of species across rock boundaries (e.g., end-Permian volcanism; end-Cretaceous K-Pg asteroid impact).' },
    ],
    sections: [
      {
        heading: 'Why Eras Aren’t Equal Lengths (Deep Time Proportion)',
        paragraphs: [
          'Imagine Earth’s entire 4.6 billion years compressed onto a single 24-hour clock! Midnight to nearly 9:00 PM (~88% of Earth history!) is PRECAMBRIAN TIME—when molten Earth cooled, oceans condensed, and tiny microbes invented photosynthesis, flooding our air with oxygen for the first time! Hard-shelled animals only explode across fossil strata at 9:10 PM (the Cambrian start of the Paleozoic Era).',
        ],
      },
      {
        heading: 'Three Eras of Complex Life & Mass Extinction Resets (MS-ESS1-4)',
        paragraphs: [
          'Why do scientists draw sharp boundary lines at 252 Ma and 66 Ma? Mass extinctions permanently rewrote ecosystems! Paleozoic ("ancient life": ocean invertebrates, early fishes, amphibians, coal forests) ended in a vast Siberian volcanic extinction. Mesozoic ("middle life": dinosaurs, Pangaea splitting, first birds and flowers) ended abruptly 66 million years ago when an asteroid slammed into Yucatán—leaving a worldwide clay layer rich in space-metal **iridium**! That opened the Cenozoic ("recent life") Era of mammals, grasslands, ice ages, and human civilization appearing only in the final second before midnight.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Reading a Mass Extinction Boundary in Rock Strata',
        problem: 'In a cliff sequence, limestone beds packed with ammonites and dinosaur footprints stop cleanly beneath a thin 2-cm clay band rich in iridium, above which only tiny mammal bones and fern spores appear. What Era boundary did you find?',
        steps: [
          'Ammonites + dinosaurs pinpoint late Mesozoic (Cretaceous).',
          'Global iridium-rich clay marks the 66 Ma Chicxulub asteroid impact.',
          'Shift to mammal dominance above confirms the Mesozoic → Cenozoic transition!',
        ],
        finalAnswer: 'The 66 Ma K–Pg boundary between the Mesozoic and Cenozoic Eras.',
      },
    ],
    realWorldApplications: [
      'Geologic timelines calibrate planetary exploration—helping Mars rovers search ancient lake clays matching Earth’s early habitable conditions.',
      'Understanding rapid environmental change in ancient mass extinctions highlights biodiversity resilience.',
    ],
    commonMistakes: [
      {
        mistake: 'Thinking dinosaurs and early humans walked the Earth together.',
        correction: 'Non-avian dinosaurs went extinct 66 million years ago—over 65 million years BEFORE early hominins appeared!',
      },
      {
        mistake: 'Assuming Precambrian, Paleozoic, Mesozoic, and Cenozoic each span equal ~1-billion-year blocks.',
        correction: 'Precambrian spans ~4 billion years (~88%); all complex fossil history fits inside the last ~541 million years (~12%).',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Order these 4 milestones chronologically from oldest to youngest: Dinosaurs dominate Mesozoic, Cyanobacteria oxygenate oceans, Cenozoic mammals diversify, Trilobites thrive in Paleozoic seas.',
        hint: 'Precambrian → Paleozoic → Mesozoic → Cenozoic.',
        solution: '1. Cyanobacteria (Precambrian) → 2. Trilobites (Paleozoic) → 3. Dinosaurs (Mesozoic) → 4. Mammals (Cenozoic).',
      },
    ],
    independentPractice: [
      {
        prompt: 'Roughly how old is Earth based on radiometric meteorite and zircon rock dating?',
        answerKey: 'About 4.6 billion (4,600 million) years old.',
      },
      {
        prompt: 'What single 2-cm chemical clue worldwide links the end of non-avian dinosaurs 66 Ma ago to an asteroid collision?',
        answerKey: 'An unusually high spike of extraterrestrial iridium inside the K–Pg boundary clay layer (plus impact crater at Chicxulub).',
      },
      {
        prompt: 'Which Geologic Time unit represents nearly 88% of Earth’s entire timeline before abundant shelled fossils?',
        answerKey: 'Precambrian Time.',
      },
    ],
    criticalThinkingQuestions: [
      'Why do geologists use major changes in fossil assemblages and extinction layers—rather than neat 100-million-year calendar blocks—to mark Era boundaries?',
    ],
    homework: {
      title: '24-Hour Earth History Clock & Era Summary',
      instructions: 'Create a 4-section table summarizing Precambrian, Paleozoic, Mesozoic, and Cenozoic (approx. time span, dominant life/climate, major boundary event).',
      deliverables: ['4-part Geologic Time comparison table'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which statement accurately describes the proportions of Earth’s ~4.6-billion-year Geologic Time Scale?',
      options: [
        'Humans appear halfway through Precambrian Time',
        'Precambrian microbial life spans nearly 88% of Earth history before shelled Paleozoic fossils',
        'Each Era lasts exactly 500 million years',
        'Dinosaurs evolved after Cenozoic mammals',
      ],
      correctIndex: 1,
      explanation: 'Precambrian rocks cover ~4 billion years (~88%), while complex multicellular eras occupy the last ~541 million years.',
    },
    assessmentItems: [
      {
        question: 'Which section of the Geologic Time Scale accounts for nearly 88% of Earth’s ~4.6-billion-year age?',
        options: ['Precambrian Time', 'Mesozoic Era', 'Cenozoic Era', 'Paleozoic Era'],
        correctIndex: 0,
        explanation: 'Single-celled life and early oceans dominated earth’s first ~4 billion years.',
      },
      {
        question: 'What boundary evidence separates the Mesozoic Era ("Age of Reptiles") from the Cenozoic Era 66 million years ago?',
        options: [
          'A sudden global iridium-rich clay band matching an asteroid impact and disappearing ammonite/dinosaur fossils',
          'Start of oxygen photosynthesis',
          'Formation of Earth’s iron core',
          'Splitting of California',
        ],
        correctIndex: 0,
        explanation: 'The K–Pg iridium layer marks the end-Cretaceous asteroid extinction.',
      },
      {
        question: 'Which sequence orders the three Phanerozoic Eras from OLDEST to MOST RECENT?',
        options: [
          'Cenozoic → Mesozoic → Paleozoic',
          'Paleozoic → Mesozoic → Cenozoic',
          'Mesozoic → Paleozoic → Cenozoic',
          'Precambrian → Cenozoic → Mesozoic',
        ],
        correctIndex: 1,
        explanation: 'Ancient (Paleo-) → Middle (Meso-) → Recent (Ceno-).',
      },
    ],
    lessonSummary:
      'Earth’s 4.6-billion-year Geologic Time Scale divides history by major fossil, oxygen, and mass-extinction rock boundaries—from vast Precambrian beginnings through Paleozoic, Mesozoic, and Cenozoic eras.',
  }),

  defineGrade7Lesson({
    id: 'sci-lesson-17',
    subjectId: 'earth-science',
    unitId: 'sci-geologic-history',
    topicId: 'topic-sci-natural-hazards',
    topicTitle: 'Natural Hazards & Engineering Mitigation',
    subtopicId: 'sub-sci-hazard-forecast',
    subtopicTitle: 'Monitoring & Forecasting Natural Hazards',
    sequenceOrder: 18,
    progressionStage: 'advanced',
    standards: ['NGSS.MS-ESS3-2'],
    title: 'Monitoring & Forecasting Natural Hazards Using Geoscience Data',
    summary:
      'Analyze historical hazard maps, volcano tiltmeters, Doppler weather radar, and ocean tsunami buoys to forecast catastrophic natural events (NGSS MS-ESS3-2).',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Compare natural hazards with sudden unpredictable onset (earthquakes) vs. trackable warning horizons (hurricanes, floods, volcanic unrest).',
      'Match monitoring technologies—seismographs, tiltmeters/gas sensors, Doppler radar, stream gauges, and DART tsunami buoys—to their warning signs.',
      'Interpret historical hazard recurrence data to evaluate regional risk (NGSS MS-ESS3-2).',
    ],
    prerequisiteKnowledge: [
      'Plate boundaries (earthquakes/volcanoes) and Low-pressure weather systems.',
    ],
    keyVocabulary: [
      { term: 'Natural Hazard vs. Natural Disaster', definition: 'A hazard is a natural threat (earthquake fault, storm track); it becomes a disaster when harming vulnerable communities.' },
      { term: 'Precursor Signals', definition: 'Early warning measurements like volcano ground swelling (tiltmeter), SO₂ gas spikes, or river gauge crests.' },
      { term: 'Doppler Weather Radar', definition: 'Radar detecting rainfall intensity AND wind rotation direction inside storms to issue timely tornado warnings.' },
      { term: 'DART Tsunami Buoys', definition: 'Deep-ocean pressure sensors detecting faint seafloor earthquake tsunami pulses to warn distant coasts.' },
    ],
    sections: [
      {
        heading: 'Which Hazards Give Hours or Days vs. Seconds of Notice? (MS-ESS3-2)',
        paragraphs: [
          'Effective emergency planning honors physical forecasting limits! Satellites and Doppler radar track HURRICANES days ahead across oceans and spot TORNADO wind rotation ("hook echoes") 10–20 minutes beforehand. Volcano tiltmeters, GPS ground inflation, and rising sulfur dioxide gas signal rising magma DAYS or WEEKS before eruptions.',
          'By contrast, EARTHQUAKES still cannot be predicted weeks in advance by calendar date! Instead, engineers map long-term fault probability AND deploy Earthquake Early Warning (EEW) apps that detect fast initial P-waves near an epicenter to flash alerts 5–45 seconds BEFORE slower shaking S-waves reach cities miles away—halting trains and surgeons cleanly!',
        ],
      },
      {
        heading: 'Reading Hazard Maps & River Hydrographs',
        paragraphs: [
          'History teaches location risk: floodplain zoning maps show 100-year flood zones (1% annual probability—meaning multiple serious floods can still hit inside a 30-year mortgage!), while Ring of Fire DART ocean pressure buoys alert Hawaii and Oregon hours before Pacific megathrust tsunamis arrive.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Evaluating Warning Data Across Four Hazards',
        problem: 'A monitoring station notes ground swelling (+4 cm/week) and 200 tiny harmonic tremors under Mount Hood while a river gauge downstream stays normal. What hazard needs immediate heightened alert?',
        steps: [
          'Ground inflation + harmonic magma tremors point directly to volcanic magma rising upward.',
          'Stream gauge warns downstream towns later ONLY if snowmelt sparks lahar mudflows upon eruption.',
        ],
        finalAnswer: 'Volcanic eruption precursor activity (issue volcanic advisory + prepare lahar valley routes).',
      },
    ],
    realWorldApplications: [
      'California, Oregon, and Washington operate the ShakeAlert EEW network turning 10 seconds of automated P-wave warning into open firehouse doors and stopped elevators.',
      'National Hurricane Center cones combine satellite infrared data and hurricane-hunter aircraft measurements.',
    ],
    commonMistakes: [
      {
        mistake: 'Thinking a "100-year flood" can ONLY happen once every exact 100 years (so if one hit last summer, you’re safe for 99 years!).',
        correction: '"100-year flood" simply means a 1-in-100 (1%) chance EVERY SINGLE YEAR—independent each flood season!',
      },
      {
        mistake: 'Claiming seismologists can predict exact Tuesday dates for major earthquakes.',
        correction: 'Seismologists forecast long-term probability zones and issue seconds-long P-wave shaking warnings once rupture begins.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Explain how a fast P-wave allows a 20-second Earthquake Early Warning alert to a city 100 km away before the destructive S-wave hits.',
        hint: 'P-waves (~6 km/s) travel faster than S-waves (~3.5 km/s), and radio/internet signals travel at light speed!',
        solution: 'Near-epicenter sensors detect fast P-waves immediately and flash electronic alerts at light speed faster than slower damaging shear/surface waves arrive.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Match tool to hazard: (a) Tiltmeter & SO₂ gas analyzer; (b) Doppler Radar; (c) Deep-ocean seafloor pressure buoy (DART).',
        answerKey: '(a) Volcano magma rise; (b) Severe thunderstorms/tornadoes; (c) Tsunamis.',
      },
      {
        prompt: 'If a house sits inside a "100-year floodplain" and survived a huge flood this year, what is its chance of another 100-year flood next year?',
        answerKey: 'Still 1% (probabilities reset annually!).',
      },
      {
        prompt: 'Name one vital life-saving action enabled by a 15-second Earthquake Early Warning.',
        answerKey: 'Drop-Cover-Hold On under desks, automatically brake high-speed trains, shut natural gas valves, pause surgeries.',
      },
    ],
    criticalThinkingQuestions: [
      'Why might issuing TOO many false-alarm tornado or tsunami warnings weaken public safety during a real emergency?',
    ],
    homework: {
      title: 'Geoscience Early-Warning Technology Profile',
      instructions: 'Compare forecasting lead times and sensor tools for Earthquakes, Volcanic Eruptions, Hurricanes, and Flash Floods in a 4-row chart.',
      deliverables: ['4-hazard monitoring & lead-time summary table'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which sensor network warns coastal Pacific communities hours ahead when an undersea megathrust earthquake triggers ocean-wave displacements?',
      options: [
        'DART deep-ocean pressure tsunami buoys paired with seismic monitoring',
        'Mohs porcelain streak plates',
        'Atmospheric Ozone balloons',
        'Topsoil horizon samplers',
      ],
      correctIndex: 0,
      explanation: 'DART buoys detect tsunami water-column pressure waves in deep ocean far ahead of coastlines.',
    },
    assessmentItems: [
      {
        question: 'Which statement accurately describes modern Earthquake forecasting vs. Hurricane forecasting?',
        options: [
          'Hurricanes can be tracked days ahead via satellites/radar, while earthquakes lack calendar prediction yet allow seconds-long P-wave early alerts once rupture starts',
          'Both can be predicted cleanly 14 days ahead',
          'Neither uses monitoring instruments',
          'Earthquakes always give 48 hours of tiltmeter notice',
        ],
        correctIndex: 0,
        explanation: 'Atmospheric storms build measurably over days; rock fault rupture remains sudden except brief P-wave travel gaps.',
      },
      {
        question: 'Which instrument warns volcanologists that magma is inflating underground beneath a mountain flank?',
        options: ['Tiltmeter / GPS deformation monitor', 'Barometer', 'Rain gauge', 'Wind vane'],
        correctIndex: 0,
        explanation: 'Tiltmeters detect slight ground slope swelling caused by rising magma.',
      },
      {
        question: 'What does a "100-year flood zone" mean statistically?',
        options: [
          'A flood occurs only every exact century',
          'At least a 1% probability of major flooding exists in any given single year',
          'No flood can happen twice in 10 years',
          'Rivers dry up for 100 years',
        ],
        correctIndex: 1,
        explanation: 'Each year carries an independent 1-in-100 risk.',
      },
    ],
    lessonSummary:
      'Matching hazard physics with Doppler radar, tiltmeters, DART tsunami buoys, P-wave early alerts, and honest risk maps turns monitoring data into saved lives.',
  }),

  defineGrade7Lesson({
    id: 'sci-lesson-18',
    subjectId: 'earth-science',
    unitId: 'sci-geologic-history',
    topicId: 'topic-sci-natural-hazards',
    topicTitle: 'Natural Hazards & Engineering Mitigation',
    subtopicId: 'sub-sci-hazard-design',
    subtopicTitle: 'Engineering Hazard Mitigation & Unit 3 Revision',
    sequenceOrder: 19,
    progressionStage: 'revision',
    standards: ['NGSS.MS-ESS3-2', 'NGSS.MS-ETS1'],
    title: 'Engineering Hazard Mitigation & Unit 3 Earth History Revision',
    summary:
      'Design and critique engineering solutions reducing earthquake, flood, coastal surge, and landslide damage (NGSS MS-ESS3-2 & ETS1) while mastering Unit 3 Earth Science.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Explain seismic engineering mitigations: cross-bracing shear trusses, base isolation rubber/lead bearings, ductile steel flexibility, and securing furniture.',
      'Compare watershed/coastal flood mitigations (wetland restoration, permeable pavements, levees, elevated pilings, tornado storm shelters).',
      'Synthesize all Unit 3 concepts: relative dating rules, index fossils, 4.6-Ga Geologic Time eras, hazard monitoring, and engineering tradeoffs.',
    ],
    prerequisiteKnowledge: [
      'Engineering Design variables (Unit 1), relative dating & eras, and hazard forecasting (Lessons 16–18).',
    ],
    keyVocabulary: [
      { term: 'Mitigation', definition: 'Engineering, planning, and preparedness actions taken BEFORE hazards strike to reduce structural failure and harm.' },
      { term: 'Base Isolation', definition: 'Mounting a building atop flexible layered rubber-and-steel bearings so seismic ground shaking slides sideways underneath cleanly.' },
      { term: 'Cross-Bracing & Shear Walls', definition: 'Diagonal X-trusses distributing sideways shaking loads safely into the foundation instead of pancaking frames.' },
      { term: 'Bioswale / Wetland Buffer', definition: 'Living plant sponge landscapes absorbing excess stormwater runoff naturally while filtering pollutants.' },
    ],
    sections: [
      {
        heading: 'Designing Resilient Cities & Evaluating Tradeoffs (MS-ESS3-2 / ETS1)',
        paragraphs: [
          'You cannot stop tectonic plates from shifting or hurricanes from spinning—so engineers practice MITIGATION! In seismic cities, unreinforced brick walls shatter cleanly unless retrofitted with ductile steel frames, diagonal **cross-bracing** (triangles resist sideways shear far better than loose rectangles!), and **base isolators** decoupling hospitals cleanly from shaking bedrock.',
          'For floods and coastal surges, strict concrete levees protect neighborhoods up to design height yet starve wetlands if poorly placed—so smart regions pair elevated pilings and retention ponds with restored salt-marsh sponges and permeable streets!',
        ],
      },
      {
        heading: 'Unit 3 Mastery Synthesis: Past Strata to Resilient Futures',
        paragraphs: [
          'Geology connects backward AND forward: relative dating (Superposition, Cross-Cutting, Unconformities, Index Fossils) reveals how asteroid shocks, volcanoes, and shifting plates shaped Earth over 4.6 billion years—and today’s hazard scientists turn those rock lessons into monitoring alerts and shock-resilient infrastructure.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Testing a Model Seismic Frame Under Engineering Constraints',
        problem: 'Two 4-story toothpick/cardboard tower prototypes sit on a shake table: Tower A uses open square doorways; Tower B adds diagonal X-bracing and flexible rubber feet (base isolation). Compare outcomes!',
        steps: [
          'Lateral shake forces rack unbraced rectangles into parallelograms → Tower A twists and collapses.',
          'Rubber base feet absorb ground acceleration + diagonal triangles hold geometry stiff → Tower B sways safely intact!',
        ],
        finalAnswer: 'Base isolation + triangular cross-bracing dramatically cut top-floor collapse forces.',
      },
    ],
    realWorldApplications: [
      'Japan’s Shinkansen bullet trains and Taipei 101 tuned mass dampers prove engineering protects skyscrapers in high-seismic zones.',
      'Rebuilding restored coastal oyster reefs and marshes absorbs hurricane storm waves naturally across Gulf and Atlantic states.',
    ],
    commonMistakes: [
      {
        mistake: 'Thinking taller rigid brittle concrete without flexibility resists earthquakes best.',
        correction: 'Stiff brittle unreinforced brick snaps! Controlled flexibility (ductile steel + base isolation + cross-bracing) absorbs shaking energy safely.',
      },
      {
        mistake: 'Assuming building higher concrete river walls has zero downsides downstream.',
        correction: 'Pinching a river tightly inside narrow concrete levees pushes faster, higher flood peaks onto downstream communities!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Why is a triangle frame inherently stronger than an unbraced square frame during sideways earthquake forces?',
        hint: 'Try pushing sideways on a square corner vs. a triangle vertex with fixed side lengths.',
        solution: 'A triangle cannot change angles without bending/breaking a side length, locking walls rigid against sideways shear.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Explain in one sentence how Base Isolation protects a hospital during a major earthquake.',
        answerKey: 'Flexible laminated bearings under the foundation absorb sideways ground motion so upper floors sway gently instead of snapping.',
      },
      {
        prompt: 'Name two non-structural green engineering solutions that cut urban flash flooding.',
        answerKey: 'Permeable sidewalks/pavers, rain gardens/bioswales, and preserving floodplain wetlands.',
      },
      {
        prompt: 'Unit 3 Check: Look back at Lesson 16—how can an ancient eroded riverbed inside rock strata help engineers siting dams?',
        answerKey: 'Spotting weak unconformities, faults, and porous sand layers keeps dams anchored strictly into sound watertight bedrock.',
      },
    ],
    criticalThinkingQuestions: [
      'How do engineers balance cost constraints against safety resilience when retrofitting 100-year-old school buildings in seismic zones?',
    ],
    homework: {
      title: 'Unit 3 Hazard Mitigation Prototype Proposal',
      instructions: 'Pick either Earthquakes OR Coastal Floods, sketch 2 specific engineering design improvements on a community map/building, and note one tradeoff/constraint for each.',
      deliverables: ['1 annotated engineering mitigation sketch + tradeoff evaluation'],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'Which building engineering feature decouples a structure’s foundation from intense horizontal earthquake ground motion?',
      options: [
        'Heavy unreinforced stone facades',
        'Base isolation bearings layered with flexible rubber and steel',
        'Removing diagonal cross-braces',
        'Building directly across active surface fault scarps',
      ],
      correctIndex: 1,
      explanation: 'Base isolators absorb lateral ground displacement cleanly before destructive forces shoot upward.',
    },
    assessmentItems: [
      {
        question: 'Which engineering strategy absorbs horizontal earthquake ground motion beneath a hospital foundation?',
        options: [
          'Unreinforced clay brick',
          'Base isolation bearings',
          'Flat glass skylights',
          'Zero vertical columns',
        ],
        correctIndex: 1,
        explanation: 'Flexible base bearings isolate buildings cleanly from abrupt ground shifts.',
      },
      {
        question: 'Why do engineers insert diagonal X-bracing inside frame walls?',
        options: [
          'Triangles resist sideways racking shear cleanly without collapsing like open squares',
          'To block indoor windows',
          'To increase building brittleness',
          'To trap floodwater',
        ],
        correctIndex: 0,
        explanation: 'Triangular geometry resists lateral shear distortion.',
      },
      {
        question: 'Across Unit 3 review, which two disciplines unite in NGSS MS-ESS1-4 & MS-ESS3-2?',
        options: [
          'Reading Earth’s rock/fossil record & using geoscience data to engineer safer hazard mitigation',
          'Astronomy & baking bread',
          'Painting portraits & French verbs',
          'Swimming strokes only',
        ],
        correctIndex: 0,
        explanation: 'Unit 3 bridges geologic deep-time interpretation with forward-looking hazard engineering.',
      },
    ],
    lessonSummary:
      'Unit 3 unites relative dating, index fossils, Earth’s 4.6-billion-year eras, early-warning sensors, and structural/green hazard mitigation into complete Grade 7 Earth Science.',
  }),
];
