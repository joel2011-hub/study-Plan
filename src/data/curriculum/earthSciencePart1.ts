import type { Lesson } from '../../types/study';
import { defineGrade7Lesson } from './lessonBuilder';

export const EARTH_SCIENCE_PART1_LESSONS: Lesson[] = [
  defineGrade7Lesson({
    id: 'sci-lesson-0',
    subjectId: 'earth-science',
    unitId: 'sci-systems-rocks',
    topicId: 'topic-sci-spheres-inquiry',
    topicTitle: 'Scientific Inquiry & Earth’s Four Spheres',
    subtopicId: 'sub-sci-method',
    subtopicTitle: 'Scientific Method, Variables & Evidence-Based Models',
    sequenceOrder: 1,
    progressionStage: 'beginner',
    standards: ['NGSS.MS-ETS1'],
    title: 'Scientific Inquiry, Controlled Variables & Engineering Design',
    summary:
      'Design fair investigations with independent, dependent, and controlled variables, apply metric SI measurements, and build CER scientific arguments.',
    difficulty: 'foundational',
    estimatedMinutes: 14,
    learningObjectives: [
      'Distinguish independent (tested), dependent (measured), and controlled variables in Grade 7 Earth labs.',
      'Convert cleanly across metric SI prefixes (milli-, centi-, kilo-) and measure mass, volume, and density.',
      'Construct Claim–Evidence–Reasoning (CER) scientific explanations and iterate Engineering Design prototypes.',
    ],
    prerequisiteKnowledge: [
      'Familiarity with reading bar/line charts and basic measurement tools.',
    ],
    keyVocabulary: [
      { term: 'Independent vs. Dependent Variable', definition: 'Independent = the ONE condition deliberately changed; Dependent = the outcome observed/measured.' },
      { term: 'Controlled Variables (Constants)', definition: 'Factors kept identical across test groups so comparisons stay fair.' },
      { term: 'Density (D = m / V)', definition: 'Mass per unit volume (g/cm³); explains why dense oceanic crust sinks beneath continental crust.' },
      { term: 'CER Framework', definition: 'Claim (answer) + Evidence (quantitative data) + Reasoning (scientific principle linking them).' },
    ],
    sections: [
      {
        heading: 'Fair Testing & Controlled Variables',
        paragraphs: [
          'In NGSS middle school science, testing whether slope steepness speeds river erosion means changing ONLY slope angle (Independent Variable) while keeping water flow rate, soil type, and tray length identical (Controlled Variables). You then measure grams of washed sand collected (Dependent Variable).',
        ],
      },
      {
        heading: 'Metric SI Units, Density & Engineering Design',
        paragraphs: [
          'Earth scientists worldwide measure distance in meters/kilometers, mass in grams/kilograms, volume in liters/cm³, and temperature in Celsius. Density (`Density = Mass ÷ Volume`) proves crucial from mineral sorting to ocean currents and mantle convection! Meanwhile, Engineering Design (MS-ETS1) tests prototypes against real constraints, inspects failure modes, and refines.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Calculating Density to Identify Unknown Materials',
        problem: 'A shiny mineral sample has mass 54 g and displaces 20 cm³ of water in a graduated cylinder. Find its density.',
        steps: [
          'Apply D = m ÷ V.',
          'Compute 54 g ÷ 20 cm³ = 2.7 g/cm³.',
        ],
        finalAnswer: '2.7 g/cm³ (matches quartz or aluminum-rich minerals; denser than water 1.0 g/cm³, so it sinks!).',
      },
    ],
    realWorldApplications: [
      'Hydrologists test levee sand-mixes in scale flumes before constructing flood walls.',
      'Medical and environmental labs rely on strict control groups before releasing data.',
    ],
    commonMistakes: [
      {
        mistake: 'Changing TWO variables simultaneously (steep slope AND double water flow) during one trial.',
        correction: 'Keep only one Independent Variable per experiment so results aren’t muddled.',
      },
      {
        mistake: 'Writing a Reasoning line that merely repeats numbers without stating the science rule.',
        correction: 'Connect data explicitly to conservation laws, density differences, or physics principles.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'A student tests how water temperature changes salt dissolving speed using 50 mL cups at 10°C, 25°C, and 60°C. Name IV, DV, and 2 Controls.',
        hint: 'What changed intentionally? What stayed equal?',
        solution: 'IV = water temperature; DV = time to dissolve; Controls = 50 mL water volume, identical salt grain size/mass, equal stirring speed.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Compute Density if mass = 84 g and volume = 12 cm³.',
        answerKey: '7.0 g/cm³.',
      },
      {
        prompt: 'How many millimeters equal 3.5 centimeters?',
        answerKey: '35 mm.',
      },
      {
        prompt: 'What 3 components form a CER scientific argument?',
        answerKey: 'Claim, Evidence, and Reasoning.',
      },
    ],
    criticalThinkingQuestions: [
      'Why does repeating trials 3+ times and taking an average protect conclusions from accidental stopwatch errors?',
    ],
    homework: {
      title: 'Home Lab Variable Audit',
      instructions: 'Design an erosion or ice-melting mini experiment listing Hypothesis, IV, DV, 3 Constants, and how you’d verify density or time.',
      deliverables: ['1 clean experimental design sheet with metric units'],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'In an experiment measuring how soil cover affects rainwater runoff erosion, what is the Independent Variable?',
      options: [
        'Grams of eroded mud collected',
        'Type of surface cover (bare soil vs. grass vs. mulch)',
        'Amount of water poured onto every tray',
        'Room temperature',
      ],
      correctIndex: 1,
      explanation: 'The Independent Variable is the surface cover condition deliberately varied across trays.',
    },
    assessmentItems: [
      {
        question: 'In a runoff test comparing bare soil vs. planted grass using equal water poured, what is the Independent Variable?',
        options: ['Mud weight collected', 'Surface cover (bare vs. grass)', 'Water volume', 'Pan width'],
        correctIndex: 1,
        explanation: 'Surface cover is deliberately manipulated between test setups.',
      },
      {
        question: 'A rock with mass 45 g has volume 15 cm³. What is its density?',
        options: ['0.33 g/cm³', '3.0 g/cm³', '30 g/cm³', '60 g/cm³'],
        correctIndex: 1,
        explanation: 'Density = Mass / Volume = 45 / 15 = 3.0 g/cm³.',
      },
      {
        question: 'Why must engineering design teams build prototypes and run controlled failure tests?',
        options: [
          'To discover weak constraints and iteratively optimize safety before full construction',
          'To skip math measurements',
          'To avoid writing claims',
          'To eliminate dependent variables',
        ],
        correctIndex: 0,
        explanation: 'NGSS ETS1 uses testing data to refine prototypes systematically.',
      },
    ],
    lessonSummary:
      'Isolating independent variables, measuring cleanly in SI metric units, calculating density, and backing claims with evidence anchor Grade 7 scientific inquiry.',
  }),

  defineGrade7Lesson({
    id: 'sci-lesson-3',
    subjectId: 'earth-science',
    unitId: 'sci-systems-rocks',
    topicId: 'topic-sci-spheres-inquiry',
    topicTitle: 'Scientific Inquiry & Earth’s Four Spheres',
    subtopicId: 'sub-sci-spheres',
    subtopicTitle: 'Earth’s Four Spheres & Interior Layers',
    sequenceOrder: 2,
    progressionStage: 'beginner',
    standards: ['NGSS.MS-ESS2-1'],
    title: 'Earth’s Four Interconnected Spheres & Interior Layers',
    summary:
      'Trace matter and energy cycling across Earth’s Geosphere, Hydrosphere, Atmosphere, and Biosphere while mapping internal crust, mantle, outer core, and inner core.',
    difficulty: 'foundational',
    estimatedMinutes: 14,
    learningObjectives: [
      'Identify interactions between the Geosphere, Hydrosphere, Atmosphere, and Biosphere during natural events.',
      'Compare Earth’s interior compositional and mechanical layers (crust, lithosphere, asthenosphere/mantle, liquid outer core, solid inner core).',
      'Explain how thermal convection in the mantle transfers internal Earth heat outward.',
    ],
    prerequisiteKnowledge: [
      'Density differences (`D = m / V`) and basic solids/liquids heat transfer.',
    ],
    keyVocabulary: [
      { term: 'Four Spheres', definition: 'Geosphere (rock/interior), Hydrosphere (water/ice), Atmosphere (gases), Biosphere (all living organisms).' },
      { term: 'Lithosphere vs. Asthenosphere', definition: 'Rigid rocky crust + upper mantle plates (lithosphere) gliding atop hotter ductile mantle rock (asthenosphere).' },
      { term: 'Outer Core vs. Inner Core', definition: 'Molten circulating iron-nickel alloy (generates Earth’s magnetic field) vs. solid center crushed under extreme pressure.' },
      { term: 'Convection Current', definition: 'Hot less-dense fluid/mantle rising, cooling near the top, and sinking back down in a continuous loop.' },
    ],
    sections: [
      {
        heading: 'Earth as an Interlocking System',
        paragraphs: [
          'Earth’s four spheres never act in isolation. When a coastal hurricane strikes, warm ocean heat (Hydrosphere) powers swirling winds (Atmosphere) that surge waves onto barrier beaches (Geosphere) and reshape wetland habitats (Biosphere). Volcanoes similarly link Geosphere magma with Atmospheric ash and Biosphere soil fertility.',
        ],
      },
      {
        heading: 'Journey to Earth’s Core: Compositional & Mechanical Layers',
        paragraphs: [
          'Density sorted Earth early in solar-system history: dense metallic iron and nickel sank inward, leaving lighter silicate rocks at the surface! Moving inward: thin brittle Crust (basaltic ocean crust ~3.0 g/cm³ vs. thicker granitic continental crust ~2.7 g/cm³), deep warm Mantle (~2,900 km thick driving slow convection), liquid Outer Core (generating Earth’s compass-guiding magnetosphere), and super-hot SOLID iron Inner Core kept rigid by crushing overburden pressure.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Tracing a Wildfire Across All Four Spheres',
        problem: 'How does one forest wildfire involve Geosphere, Biosphere, Atmosphere, and Hydrosphere?',
        steps: [
          'Biosphere trees burn, releasing smoke particles into the Atmosphere.',
          'Loss of root-holding Biosphere leaves bare soil (Geosphere) exposed.',
          'Winter rain (Hydrosphere) washes ash and mud down slopes into streams.',
        ],
        finalAnswer: 'Every major event triggers cascading interactions across all four spheres.',
      },
    ],
    realWorldApplications: [
      'Earthquakes send P-waves and S-waves (which CANNOT travel through liquids!) deep inside Earth—proving the Outer Core is liquid!',
      'Earth’s magnetic field generated in the Outer Core shields satellites and power grids from harmful solar winds.',
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Earth’s mantle is a giant sloshing ocean of bright liquid magma everywhere.',
        correction: 'The mantle is overwhelmingly SOLID rock that flows very slowly like warm putty over millions of years.',
      },
      {
        mistake: 'Thinking the center Inner Core is liquid because it is hotter than the Outer Core.',
        correction: 'Despite 5,000°C+ heat, immense weight pressure forces iron atoms tightly into a SOLID Inner Core.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Contrast oceanic crust and continental crust in thickness and average rock density.',
        hint: 'Basalt vs. granite.',
        solution: 'Oceanic crust is thinner (~5–10 km) and denser (~3.0 g/cm³ basalt); continental crust is thicker (~30–70 km) and slightly less dense (~2.7 g/cm³ granite).',
      },
    ],
    independentPractice: [
      {
        prompt: 'Which sphere includes polar ice sheets, underground aquifers, and rain clouds?',
        answerKey: 'Hydrosphere (all liquid, frozen, and vapor water on Earth; atmosphere carries vapor/clouds too!).',
      },
      {
        prompt: 'Which interior layer is liquid metal and creates Earth’s magnetic field?',
        answerKey: 'The liquid Outer Core.',
      },
      {
        prompt: 'What process inside the mantle moves heat outward and pushes tectonic plates?',
        answerKey: 'Thermal convection currents.',
      },
    ],
    criticalThinkingQuestions: [
      'Why does granite continental crust float higher above the mantle than thinner basaltic oceanic crust?',
    ],
    homework: {
      title: 'Sphere Interaction Web & Interior Layer Cross-Section',
      instructions: 'Draw a labeled pie-slice cross-section from Crust to Inner Core showing state of matter + density notes, and write 2 sphere-interaction chains.',
      deliverables: ['1 labeled Earth-layers wedge diagram', '2 multi-sphere event chains'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Why is Earth’s Inner Core solid iron-nickel despite temperatures exceeding 5,000°C?',
      options: [
        'Cold ocean water leaks down to freeze it',
        'Intense overburden pressure from layers above forces the metal atoms tightly into a solid state',
        'It contains mostly light granite sand',
        'Gravity does not act at the center',
      ],
      correctIndex: 1,
      explanation: 'Extreme pressure at Earth’s core raises the melting point of iron above the local temperature.',
    },
    assessmentItems: [
      {
        question: 'Why does the Inner Core remain solid despite scorching heat?',
        options: [
          'Icebergs sink inward',
          'Crushing pressure forces iron-nickel into a dense solid',
          'The mantle insulates cold air',
          'It is made of dry quartz',
        ],
        correctIndex: 1,
        explanation: 'Extreme gravitational pressure overcomes melting temperature.',
      },
      {
        question: 'Which layer consists of Earth’s rigid crust fused with the topmost brittle mantle broken into plates?',
        options: ['Lithosphere', 'Outer Core', 'Biosphere', 'Troposphere'],
        correctIndex: 0,
        explanation: 'Tectonic plates are slabs of rigid lithosphere.',
      },
      {
        question: 'Salty glaciers, lakes, and groundwater together belong primarily to the:',
        options: ['Geosphere', 'Hydrosphere', 'Asthenosphere', 'Exosphere'],
        correctIndex: 1,
        explanation: 'Earth’s total water reservoir forms the hydrosphere.',
      },
    ],
    lessonSummary:
      'Earth’s spheres exchange energy continuously while internal heat drives mantle convection beneath our layered crust, liquid outer core, and pressure-solid inner core.',
  }),

  defineGrade7Lesson({
    id: 'sci-lesson-4',
    subjectId: 'earth-science',
    unitId: 'sci-systems-rocks',
    topicId: 'topic-sci-minerals-rocks',
    topicTitle: 'Minerals, Rocks, Soil & Surface Processes',
    subtopicId: 'sub-sci-minerals',
    subtopicTitle: 'Mineral Properties & Identification Tests',
    sequenceOrder: 3,
    progressionStage: 'beginner',
    standards: ['NGSS.MS-ESS2-1'],
    title: 'Minerals: Five Criteria & Diagnostic Identification Tests',
    summary:
      'Define what qualifies as a true mineral vs. a rock or synthetic gem and apply reliable tests—hardness (Mohs), streak, luster, cleavage/fracture—over misleading outer color.',
    difficulty: 'foundational',
    estimatedMinutes: 14,
    learningObjectives: [
      'Apply the 5-part scientific definition of a mineral (Naturally occurring, Inorganic, Solid, Definite chemical formula, Crystalline structure).',
      'Explain why outer color alone fails to identify minerals reliably.',
      'Perform Streak, Luster, Cleavage vs. Fracture, and Mohs Hardness scratch tests accurately.',
    ],
    prerequisiteKnowledge: [
      'Understanding solid states and computing density (`m / V`).',
    ],
    keyVocabulary: [
      { term: 'Mineral (5 Criteria)', definition: 'Naturally occurring, inorganic solid with fixed chemical composition and repeating crystal atom pattern.' },
      { term: 'Streak', definition: 'True powder color left behind when rubbing a mineral gently across unglazed white porcelain tile.' },
      { term: 'Mohs Hardness Scale (1–10)', definition: 'Resistance to scratching, ranked from soft Talc (1) and Fingernail (~2.5) to Steel (~5.5), Quartz (7), and Diamond (10).' },
      { term: 'Cleavage vs. Fracture', definition: 'Cleavage splits cleanly along flat atomic planes (mica, halite); fracture breaks in jagged or curved surfaces (quartz).' },
    ],
    sections: [
      {
        heading: 'What Makes a Mineral a Mineral?',
        paragraphs: [
          'Water ice in a natural glacier meets all 5 mineral rules (natural, inorganic, solid, H₂O, hexagonal crystal!), whereas liquid water is NOT a mineral (not solid), coal is NOT a mineral (made from ancient organic plants), and lab-grown cubic zirconia is NOT a mineral (not naturally occurring). Minerals are the pure building-block crystals making up compound rocks!',
        ],
      },
      {
        heading: 'Reliable Lab Tests vs. Misleading Color',
        paragraphs: [
          'Pure quartz comes in clear crystal, purple amethyst, pink rose quartz, and smoky brown due to tiny trace impurities—so outer color fools beginners! Instead test: (1) STREAK powder (gold-colored pyrite leaves greenish-BLACK powder; real gold leaves golden streak!); (2) MOHS HARDNESS (fingernail 2.5 scratches gypsum 2, but cannot scratch calcite 3 or quartz 7); (3) LUSTER (metallic shine vs. glassy/earthy nonmetallic); and (4) CLEAVAGE flat sheets vs. CONCHOIDAL FRACTURE.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Distinguishing Fool’s Gold (Pyrite) from Real Gold',
        problem: 'Two brassy yellow cubes sit on a lab tray. How do Streak and Mohs Hardness separate them instantly?',
        steps: [
          'Rub both gently across an unglazed ceramic streak plate: Pyrite leaves dark greenish-black powder; Gold leaves yellow streak.',
          'Scratch gently with a copper penny (~3.5) and steel knife (~5.5): soft Gold (2.5) scratches easily, while brittle hard Pyrite (6–6.5) resists a knife!',
        ],
        finalAnswer: 'Black streak + hardness ~6.5 identifies Pyrite cleanly.',
      },
    ],
    realWorldApplications: [
      'Quartz (7) forms glass, computer chip silicon, and accurate wristwatch oscillators; Graphite (1) writes on paper; Talc (1) lubricates ceramics.',
      'Mining engineers identify ore minerals by density, streak, and acid-fizz reaction (calcite fizzes in weak acid!).',
    ],
    commonMistakes: [
      {
        mistake: 'Picking mineral names strictly by matching color ("It’s pink so it must be rose quartz!").',
        correction: 'Pink can be halite, calcite, feldspar, or quartz—always verify hardness, cleavage, and streak!',
      },
      {
        mistake: 'Confusing flat shiny crystal faces with crystal Luster.',
        correction: 'Luster describes HOW light reflects (metallic vs. glassy/pearly); cleavage describes HOW it breaks along flat layers.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'An unknown clear mineral scratches glass (5.5), shows glassy luster, breaks in curved shell-like fractures, and leaves no streak on porcelain (too hard!). What is it?',
        hint: 'Hardness > 7 vs. 5.5, conchoidal fracture, glassy crystal.',
        solution: 'Quartz (Mohs hardness 7 — harder than the 6.5 porcelain streak plate!).',
      },
    ],
    independentPractice: [
      {
        prompt: 'List the 5 defining properties required for a substance to qualify as a mineral.',
        answerKey: 'Naturally occurring, inorganic, solid, definite chemical composition, ordered crystal structure.',
      },
      {
        prompt: 'Why is a seashell or coal NOT classified strictly as a mineral?',
        answerKey: 'Both originate from living organic organisms (fail the "inorganic" rule).',
      },
      {
        prompt: 'If Mineral X scratches Calcite (3) yet gets scratched by a steel file (5.5), estimate its Mohs hardness range.',
        answerKey: 'Between 3.5 and 5 (e.g., Fluorite = 4 or Apatite = 5).',
      },
    ],
    criticalThinkingQuestions: [
      'Why do diamonds (carbon atoms locked in 3D pyramid bonds) rate 10 on Mohs scale while graphite (identical pure carbon atoms in weak flat sheets) rates just 1?',
    ],
    homework: {
      title: 'Mineral Detective ID Matrix',
      instructions: 'Create a diagnostic key distinguishing Talc, Halite, Calcite, Pyrite, and Quartz using Streak, Hardness, and Cleavage/Fracture.',
      deliverables: ['5-mineral diagnostic test table', '1 paragraph explaining why color alone fails'],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'Which mineral test reveals true powder color and reliably separates brassy Pyrite ("Fool’s Gold") from real Gold?',
      options: ['Outer visual tint', 'Streak test on unglazed porcelain', 'Smelling the crystal', 'Weighing only its box'],
      correctIndex: 1,
      explanation: 'Pyrite leaves a greenish-black streak while real gold leaves a metallic yellow streak.',
    },
    assessmentItems: [
      {
        question: 'Which test reliably separates yellow Pyrite ("Fool’s Gold") from real Gold?',
        options: ['Outer color', 'Streak powder test', 'Dropping in water', 'Holding near a lamp'],
        correctIndex: 1,
        explanation: 'Streak color remains constant despite surface tarnish or impurities.',
      },
      {
        question: 'Which substance fails the scientific definition of a mineral because it was formed by ancient plants?',
        options: ['Quartz', 'Halite (rock salt)', 'Coal', 'Natural glacier ice'],
        correctIndex: 2,
        explanation: 'Coal is organic plant debris rather than an inorganic crystal.',
      },
      {
        question: 'When mica peels cleanly off in thin flat mirror-like sheets, that breakage pattern demonstrates:',
        options: ['Conchoidal fracture', 'Basal cleavage', 'Metallic streak', 'Magnetism'],
        correctIndex: 1,
        explanation: 'Breaking cleanly along flat internal atomic weak planes is cleavage.',
      },
    ],
    lessonSummary:
      'True minerals share five inorganic crystalline traits and are identified reliably using streak, Mohs scratch hardness, luster, density, and cleavage rather than variable surface color.',
  }),

  defineGrade7Lesson({
    id: 'sci-lesson-1',
    subjectId: 'earth-science',
    unitId: 'sci-systems-rocks',
    topicId: 'topic-sci-minerals-rocks',
    topicTitle: 'Minerals, Rocks, Soil & Surface Processes',
    subtopicId: 'sub-sci-rock-cycle',
    subtopicTitle: 'Igneous, Sedimentary, Metamorphic Rocks & Rock Cycle',
    sequenceOrder: 4,
    progressionStage: 'intermediate',
    standards: ['NGSS.MS-ESS2-1'],
    title: 'Earth’s Systems, Rock Families & The Rock Cycle',
    summary:
      'Compare how Igneous, Sedimentary, and Metamorphic rocks form, read crystal size cooling clues, and trace continuous Matter & Energy pathways around the Rock Cycle.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Classify rocks by formation pathway: Igneous (cooling melt), Sedimentary (WEDCC), and Metamorphic (heat & pressure without full melting).',
      'Relate Igneous crystal size to cooling speed (slow intrusive granite = big crystals vs. fast extrusive basalt/obsidian = fine or glassy).',
      'Trace non-linear multi-directional pathways around the Rock Cycle driven by solar weather and internal Earth heat.',
    ],
    prerequisiteKnowledge: [
      'Mineral identification basics and Earth’s crust/mantle layers.',
    ],
    keyVocabulary: [
      { term: 'Igneous (Intrusive vs. Extrusive)', definition: 'Cooled underground magma slowly (large interlocking crystals like granite) vs. erupted lava rapidly (tiny crystals/glassy obsidian).' },
      { term: 'Sedimentary (WEDCC)', definition: 'Formed via Weathering, Erosion, Deposition, Compaction, and Cementation of grains, shells, or fossils.' },
      { term: 'Metamorphic (Foliated vs. Nonfoliated)', definition: 'Existing rock transformed WITHOUT melting by intense underground heat and pressure (e.g., limestone → marble; shale → slate).' },
      { term: 'Magma vs. Lava', definition: 'Molten silicate rock BELOW Earth’s surface (magma) vs. erupted ONTO the surface (lava).' },
    ],
    sections: [
      {
        heading: 'Three Rock Families & Formation Clues',
        paragraphs: [
          'Rocks record their own biographies in crystal texture! Igneous rocks cool from molten rock: slow underground MAGMA gives atoms time to grow large speckled crystals (intrusive granite), while surface LAVA cools in hours or minutes forming fine-grained basalt, bubbly pumice, or glassy obsidian!',
          'Sedimentary rocks (sandstone, limestone, shale) hold flat layers and almost ALL fossil records via WEDCC (Weathering → Erosion → Deposition → Compaction → Cementation). Metamorphic rocks (slate, gneiss, marble) bake deeply without completely melting, often pressing mineral grains into striped bands (foliation).',
        ],
      },
      {
        heading: 'A Multi-Pathway Cycle (Not One Single Loop)',
        paragraphs: [
          'The Rock Cycle has NO fixed one-way track! Any rock—igneous, sedimentary, or already metamorphic—can weather into sand, sink deeper to bake into new metamorphic bands, or melt completely back into magma over geologic time, fueled simultaneously by external solar weather and internal Earth thermal energy.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Reading Texture Clues on Mystery Rocks',
        problem: 'Identify rock type and origin: Sample A has wavy alternating black-and-white mineral stripes; Sample B shows cemented seashells; Sample C has huge 1-cm pink/black interlocking crystals.',
        steps: [
          'Sample A (banded squashed minerals) → Foliated Metamorphic (gneiss).',
          'Sample B (cemented organic shell grains) → Fossiliferous Sedimentary (limestone).',
          'Sample C (large interlocking slow-cooled crystals) → Intrusive Igneous (granite).',
        ],
        finalAnswer: 'A = Metamorphic; B = Sedimentary; C = Intrusive Igneous.',
      },
    ],
    realWorldApplications: [
      'Architects select non-porous granite countertops and dense slate shingles knowing their origin durability.',
      'Oil, groundwater aquifers, and almost all dinosaur fossils reside inside porous Sedimentary rock layers.',
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Metamorphic rocks completely melt into magma before recrystallizing.',
        correction: 'If it melts completely and cools, it becomes IGNEOUS! Metamorphism changes minerals strictly in the SOLID state under heat + pressure.',
      },
      {
        mistake: 'Believing rocks follow a strict single circle (Igneous → Sedimentary → Metamorphic only).',
        correction: 'Igneous rocks can skip Sedimentary and get baked straight into Metamorphic gneiss—or melt straight back!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Explain why delicate fish fossils survive commonly inside Shale (sedimentary) yet vanish in Granite (igneous).',
        hint: 'Consider magma heat vs. gentle mud burial.',
        solution: 'Molten magma incinerates soft bones and tissues, whereas calm lake mud compacts gently around fossils over time.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Which two processes turn loose river pebbles/sand into solid Sedimentary sandstone?',
        answerKey: 'Compaction (weight squeezing layers) and Cementation (dissolved minerals gluing grains together).',
      },
      {
        prompt: 'If volcanic lava cools almost instantly in cold ocean water, will mineral crystals be huge, tiny, or absent (glassy)?',
        answerKey: 'Glassy or microscopic (atoms lack time to migrate into large crystals).',
      },
      {
        prompt: 'What parent rock bakes under heat and pressure to form pure crystalline Marble?',
        answerKey: 'Limestone.',
      },
    ],
    criticalThinkingQuestions: [
      'Which two completely different energy engines power Earth’s Rock Cycle—one inside the planet and one 93 million miles away?',
    ],
    homework: {
      title: 'Branching Rock Cycle Storyboard',
      instructions: 'Sketch all three rock types connected with labeled arrows (Melt, Cool, WEDCC, Heat/Pressure) showing at least 2 shortcut cross-paths.',
      deliverables: ['1 complete branching Rock Cycle diagram with 6 labeled transformation arrows'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which type of rock forms from layers of weathered rock particles compacted and cemented over time?',
      options: ['Igneous', 'Sedimentary', 'Metamorphic', 'Magmatic'],
      correctIndex: 1,
      explanation: 'Sedimentary rocks form through weathering, erosion, deposition, compaction, and cementation.',
    },
    assessmentItems: [
      {
        question: 'Which type of rock forms from compacted and cemented layers of sand, mud, or shell particles?',
        options: ['Igneous', 'Sedimentary', 'Metamorphic', 'Basaltic'],
        correctIndex: 1,
        explanation: 'Compaction and cementation bind sediments into sedimentary rock.',
      },
      {
        question: 'Why does intrusive Granite grow large visible mineral crystals while extrusive Obsidian is smooth volcanic glass?',
        options: [
          'Granite cools slowly deep underground giving crystals time to grow; obsidian lava quenches rapidly on surface',
          'Obsidian comes from ocean sand',
          'Granite forms from fossil shells',
          'Obsidian grows under extreme burial pressure',
        ],
        correctIndex: 0,
        explanation: 'Cooling rate directly controls igneous crystal size.',
      },
      {
        question: 'What crucial boundary separates Metamorphic baking from Igneous melting?',
        options: [
          'Metamorphic rock transforms under heat and pressure WITHOUT completely melting',
          'Metamorphic rock only forms inside glaciers',
          'Igneous rock contains fossils',
          'Sedimentary rock melts at 10°C',
        ],
        correctIndex: 0,
        explanation: 'Solid-state recrystallization defines metamorphism; complete melting resets rock to magma → igneous.',
      },
    ],
    lessonSummary:
      'Crystal texture, sedimentary layering, and banded foliation reveal each rock’s past along the non-linear, dual-energy Rock Cycle.',
  }),

  defineGrade7Lesson({
    id: 'sci-lesson-5',
    subjectId: 'earth-science',
    unitId: 'sci-systems-rocks',
    topicId: 'topic-sci-minerals-rocks',
    topicTitle: 'Minerals, Rocks, Soil & Surface Processes',
    subtopicId: 'sub-sci-weathering-soil',
    subtopicTitle: 'Weathering, Erosion, Deposition & Soil Horizons',
    sequenceOrder: 5,
    progressionStage: 'intermediate',
    standards: ['NGSS.MS-ESS2-2'],
    title: 'Weathering, Erosion, Deposition & Soil Horizons',
    summary:
      'Separate mechanical vs. chemical weathering, trace gravity/water/wind/glacial erosion and deposition landforms, and profile mature topsoil horizons.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Contrast Mechanical Weathering (ice wedging, abrasion, root pry) with Chemical Weathering (acid rain karst caves, rust oxidation).',
      'Distinguish Weathering (breaking in place), Erosion (moving sediment away), and Deposition (dropping sediment into deltas/dunes).',
      'Identify Soil Horizons (O, A topsoil, B subsoil, C weathered bedrock, R solid bedrock) and conservation practices.',
    ],
    prerequisiteKnowledge: [
      'Rock cycle fundamentals and biosphere/hydrosphere interactions.',
    ],
    keyVocabulary: [
      { term: 'Mechanical vs. Chemical Weathering', definition: 'Physical breaking into smaller identical pieces (frost wedging) vs. chemical alteration creating new compounds (rust, dissolved limestone).' },
      { term: 'Erosion & Deposition', definition: 'Erosion transports particles by gravity, rivers, wind, or glaciers; deposition settles particles when transport slows down.' },
      { term: 'Humus & Topsoil (Horizon A)', definition: 'Dark nutrient-rich organic decayed plant matter mixed with minerals supporting crops and roots.' },
      { term: 'Karst / Sinkhole', definition: 'Underground limestone caverns dissolved away slowly by slightly acidic groundwater.' },
    ],
    sections: [
      {
        heading: 'Weathering Breaks It; Erosion Moves It; Deposition Drops It',
        paragraphs: [
          'Keep these three Earth surface verbs crisp: WEATHERING shatters or dissolves rock right where it sits! Mechanical frost wedging expands water 9% inside cracks like hydraulic wedges; chemical carbonic acid carves Mammoth Cave out of limestone and iron oxidation turns red-rock canyons rust orange. Next, EROSION carries sediment down slopes via rivers, glaciers, wind, or landslides. Finally, DEPOSITION drops sediment wherever speed drops—building fertile river deltas, sand dunes, and moraines.',
        ],
      },
      {
        heading: 'Living Soil Horizons & Preventing Soil Loss',
        paragraphs: [
          'Building just 1 inch of rich dark topsoil can take hundreds of years! From top down: O Horizon (fresh leaves/humus), A Horizon (dark fertile Topsoil), B Horizon (mineral-leached clay Subsoil), C Horizon (crumbly fractured rock), and R Horizon (unweathered solid Bedrock). Farmers protect A-horizon soil from wind and flood erosion through contour plowing, cover crops, and terraced hills.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Tracing River Landforms from Mountain to Ocean',
        problem: 'Compare why steep mountain canyons cut deep V-shaped valleys while slow flat coastal mouths build wide fan-shaped deltas.',
        steps: [
          'Steep gradient = high water speed → intense downward Erosion carving V-valleys.',
          'Flat ocean mouth = abrupt water slowdown → dropped sand/silt builds fan-shaped Deltas (Deposition!).',
        ],
        finalAnswer: 'Velocity controls erosion vs. deposition along every watershed.',
      },
    ],
    realWorldApplications: [
      'Coastal engineers balance upstream dam sediment traps against shrinking river deltas and barrier beaches.',
      'Contour farming learned after the 1930s Dust Bowl saves millions of tons of American topsoil annually.',
    ],
    commonMistakes: [
      {
        mistake: 'Using "erosion" when wind or ice breaks a boulder apart without transporting pieces yet.',
        correction: 'Breaking in place is WEATHERING; carrying pieces from A to B is EROSION.',
      },
      {
        mistake: 'Mixing up U-shaped glacial valleys with V-shaped river valleys.',
        correction: 'Rivers cut sharp V-valleys; massive slow ice glaciers carve broad U-shaped valleys!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Classify each as Mechanical Weathering, Chemical Weathering, Erosion, or Deposition: (a) Acid rain wearing marble lettering; (b) Sandbars growing where a river enters a lake; (c) Mud carried downstream in a flash flood.',
        hint: 'Match Break (Chem/Mech), Move, or Drop.',
        solution: '(a) Chemical weathering; (b) Deposition; (c) Erosion.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Explain how freezing water widens cracks inside mountain granite (ice wedging).',
        answerKey: 'Water expands ~9% in volume when freezing into ice, exerting strong outward pressure that widens rock fractures repeatedly.',
      },
      {
        prompt: 'Which soil horizon contains the richest dark organic humus needed by plant roots?',
        answerKey: 'O / A Horizon (Topsoil).',
      },
      {
        prompt: 'Name two agricultural practices that slow topsoil erosion on sloped farmland.',
        answerKey: 'Terracing, contour plowing, windbreak tree rows, or winter cover crops.',
      },
    ],
    criticalThinkingQuestions: [
      'Why does crushing a rock cube into eight smaller cubes dramatically speed up CHEMICAL weathering too?',
    ],
    homework: {
      title: 'Soil Horizon Profile & Surface Change Field Sketch',
      instructions: 'Draw a labeled vertical soil profile (O, A, B, C, R) plus match one real U.S. landmark (e.g., Grand Canyon, Mammoth Cave, Mississippi Delta) to its dominant surface process.',
      deliverables: ['1 labeled O-A-B-C-R soil diagram', '1 matched landmark explanation'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Why does smashing a boulder into tiny gravel speed up chemical acid-rain weathering afterward?',
      options: [
        'It makes the rock chemically pure gold',
        'Smaller pieces expose much more total surface area to water and oxygen simultaneously',
        'Gravity turns off on gravel',
        'Topsoil instantly melts rock',
      ],
      correctIndex: 1,
      explanation: 'Breaking rock mechanically multiplies exposed surface area where chemical reactions occur.',
    },
    assessmentItems: [
      {
        question: 'Which statement cleanly separates Weathering from Erosion?',
        options: [
          'Weathering breaks rock in place; erosion transports pieces away via water, wind, ice, or gravity',
          'Erosion breaks glass; weathering melts lava',
          'Both mean dropping sand on beaches',
          'Weathering happens only underground',
        ],
        correctIndex: 0,
        explanation: 'Weathering breaks; erosion moves; deposition drops.',
      },
      {
        question: 'Which landform results primarily from DEPOSITION rather than downward cutting erosion?',
        options: ['V-shaped canyon', 'River delta fan at a sea mouth', 'Glacial U-valley', 'Limestone sinkhole'],
        correctIndex: 1,
        explanation: 'Slowing rivers deposit carried silt and sand to construct deltas.',
      },
      {
        question: 'Which soil layer holds most dark decayed plant nutrients (humus) critical for farming?',
        options: ['Bedrock (R)', 'Parent C horizon', 'Topsoil (A horizon)', 'Liquid Outer Core'],
        correctIndex: 2,
        explanation: 'Topsoil mixes mineral particles with rich organic humus.',
      },
    ],
    lessonSummary:
      'Mechanical and chemical weathering fragment bedrock, wind/water/ice erode and deposit distinct landforms across scales, and humus-rich soil horizons sustain terrestrial life.',
  }),

  defineGrade7Lesson({
    id: 'sci-lesson-6',
    subjectId: 'earth-science',
    unitId: 'sci-systems-rocks',
    topicId: 'topic-sci-plate-tectonics',
    topicTitle: 'Plate Tectonics, Earthquakes & Volcanoes',
    subtopicId: 'sub-sci-drift-seafloor',
    subtopicTitle: 'Continental Drift & Seafloor Spreading Evidence',
    sequenceOrder: 6,
    progressionStage: 'intermediate',
    standards: ['NGSS.MS-ESS2-3'],
    title: 'Continental Drift, Pangaea & Seafloor Spreading Evidence',
    summary:
      'Examine Alfred Wegener’s fossil, rock, and climate clues for Pangaea—and see how sonar mid-ocean ridges and magnetic seafloor stripes proved Plate Tectonics.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Analyze 4 lines of evidence for Pangaea (coastline puzzle fit, identical land fossils like Mesosaurus across oceans, matching mountain belts, ancient glacier grooves).',
      'Explain why scientists initially doubted Wegener until Harry Hess discovered mid-ocean seafloor spreading.',
      'Interpret symmetrical magnetic stripes and basalt rock-age patterns flanking mid-ocean ridges (NGSS MS-ESS2-3).',
    ],
    prerequisiteKnowledge: [
      'Lithosphere vs. asthenosphere, rock densities, and mantle convection.',
    ],
    keyVocabulary: [
      { term: 'Pangaea', definition: 'Ancient supercontinent (~250 million years ago) before landmasses drifted apart into modern continents.' },
      { term: 'Seafloor Spreading', definition: 'Process at mid-ocean ridges where upwelling magma creates new oceanic crust pushing older crust outward symmetrically.' },
      { term: 'Magnetic Reversal Stripes', definition: 'Alternating normal/reversed iron mineral alignments frozen identically on both sides of a mid-ocean ridge.' },
      { term: 'Subduction', definition: 'Dense older oceanic crust sinking back into the mantle at deep ocean trenches, recycling seafloor.' },
    ],
    sections: [
      {
        heading: 'Wegener’s Clues for Continental Drift',
        paragraphs: [
          'In 1912, Alfred Wegener noticed South America and Africa fit like torn puzzle pieces—not just along coasts, but matching 250-million-year-old freshwater reptile fossils (`Mesosaurus`, unable to swim across saltwater oceans!), identical tropical fern `Glossopteris` leaves on icy Antarctica, matching Appalachian & Scottish rock layers, and warm coal beds at high latitudes!',
          'Yet early geologists rejected Continental Drift because Wegener couldn’t show WHAT engine moved giant continents through rigid rock.',
        ],
      },
      {
        heading: 'The Missing Engine: Seafloor Spreading',
        paragraphs: [
          'Decades later, ocean sonar mapping discovered a 40,000-mile mountain spine down the Atlantic floor (Mid-Ocean Ridge) where brand-new basalt lava wells up continuously! Drilling showed youngest seafloor sits right at the ridge center and grows symmetrically older moving outward toward continents—and iron minerals locked symmetrical zebra stripes of Earth’s reversing magnetic field on BOTH sides! Combined with mantle convection and dense slab-pull subduction at ocean trenches, Plate Tectonics became Earth Science’s unifying theory.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Dating Seafloor Samples Across an Ocean Basin',
        problem: 'Drill Core X sits 10 km east of the Mid-Atlantic Ridge; Core Y sits 800 km west of the ridge. Which rock is older, and what proves spreading rate?',
        steps: [
          'New crust forms right at the ridge axis and travels outward symmetrically.',
          'Core Y (800 km away) has traveled far longer and is MUCH older basalt covered in thicker sediment than Core X (10 km)!',
        ],
        finalAnswer: 'Core Y is dramatically older; symmetric equal distances show matching magnetic reversal bands.',
      },
    ],
    realWorldApplications: [
      'GPS satellite stations today measure North America and Europe drifting apart directly at ~2.5 cm/year—about fingernail growth speed!',
      'Deep ocean trenches (Mariana Trench) show where the oldest Pacific plate subducts.',
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Mesosaurus fossils appear across South America and Africa because the small lizard swam across 3,000 miles of Atlantic Ocean.',
        correction: 'Mesosaurus lived in shallow freshwater lakes—proving those two continents used to touch cleanly side-by-side!',
      },
      {
        mistake: 'Thinking seafloor crust grows infinitely larger without recycling.',
        correction: 'Earth isn’t ballooning! Old crust melts back down at deep subduction trenches at roughly the same rate new crust forms at ridges.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Explain in two sentences why matching tropical fern fossils (`Glossopteris`) found buried in Antarctica support Continental Drift.',
        hint: 'Ferns need warm climates—did Earth’s equator freeze, OR was Antarctica once elsewhere?',
        solution: 'Glossopteris required warm temperate wetlands rather than frozen polar ice, showing Antarctica sat farther north as part of Pangaea before drifting to the South Pole.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Why did geologists in 1915 initially reject Wegener’s Continental Drift idea despite strong fossils?',
        answerKey: 'Wegener lacked a clear physical mechanism explaining how huge rigid plates move (later supplied by seafloor spreading + mantle convection).',
      },
      {
        prompt: 'Where is the YOUNGEST oceanic basalt crust found relative to a mid-ocean ridge?',
        answerKey: 'Directly along the central rift valley of the mid-ocean ridge.',
      },
      {
        prompt: 'What evidence preserved inside cooling basalt shows symmetrical spreading on both sides of a ridge?',
        answerKey: 'Matching zebra-like stripes of normal and reversed magnetic mineral orientation.',
      },
    ],
    criticalThinkingQuestions: [
      'How did World War II ocean sonar mapping unexpectedly solve a century-old puzzle about ancient dinosaur fossils?',
    ],
    homework: {
      title: 'Plate Evidence Brief: Pangaea to Seafloor Spreading',
      instructions: 'Summarize 3 pieces of land evidence (Wegener) and 2 pieces of ocean-floor evidence (Hess) supporting plate motion in a clean T-chart.',
      deliverables: ['3 continental clues + 2 seafloor spreading proofs'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which ocean-floor pattern provided decisive evidence for Harry Hess’s Seafloor Spreading theory?',
      options: [
        'Identical thick granite mountains everywhere underwater',
        'Youngest basalt at mid-ocean ridges flanked symmetrically by older crust and matching magnetic stripes',
        'Random fossil whales at the North Pole',
        'Flat featureless sand everywhere',
      ],
      correctIndex: 1,
      explanation: 'Symmetric age progression and mirrored magnetic polarity bands proved new crust forms at ridges and spreads outward.',
    },
    assessmentItems: [
      {
        question: 'Which seafloor discovery proved new oceanic crust forms at ridges and moves symmetrically outward?',
        options: [
          'Mirrored magnetic reversal stripes and youngest basalt centered at the ridge crest',
          'Limestone coral covering the North Pole',
          'Absence of trenches anywhere on Earth',
          'Identical ocean depth everywhere',
        ],
        correctIndex: 0,
        explanation: 'Symmetric age and magnetic bands demonstrate active spreading.',
      },
      {
        question: 'Finding identical fossils of the small freshwater reptile Mesosaurus in both Brazil and West Africa supports which claim?',
        options: [
          'Mesosaurus flew across oceans',
          'South America and Africa were once joined landmasses before drifting apart',
          'Both continents formed last century',
          'Sea levels rose 5 miles',
        ],
        correctIndex: 1,
        explanation: 'A freshwater reptile could not cross thousands of miles of open salt ocean.',
      },
      {
        question: 'Where does older, colder oceanic crust sink back into the mantle so Earth stays the same overall size?',
        options: ['Mid-ocean rift peaks', 'Subduction zones at deep ocean trenches', 'San Andreas fault', 'Desert dunes'],
        correctIndex: 1,
        explanation: 'Dense oceanic lithosphere subducts into trenches.',
      },
    ],
    lessonSummary:
      'Wegener’s continental fossils and rock belts paired with Hess’s symmetrical seafloor spreading and magnetic stripes unify into modern Plate Tectonics.',
  }),

  defineGrade7Lesson({
    id: 'sci-lesson-7',
    subjectId: 'earth-science',
    unitId: 'sci-systems-rocks',
    topicId: 'topic-sci-plate-tectonics',
    topicTitle: 'Plate Tectonics, Earthquakes & Volcanoes',
    subtopicId: 'sub-sci-boundaries',
    subtopicTitle: 'Plate Boundaries, Earthquakes & Volcanic Belts',
    sequenceOrder: 7,
    progressionStage: 'intermediate',
    standards: ['NGSS.MS-ESS2-2', 'NGSS.MS-ESS2-3'],
    title: 'Divergent, Convergent & Transform Boundaries: Earthquakes & Volcanoes',
    summary:
      'Predict earthquakes, volcanic arcs, mountain chains, and rift valleys across Divergent, Convergent, and Transform plate boundaries plus hot spots.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Compare Divergent (pulling apart), Convergent (colliding), and Transform (sliding sideways) plate boundaries.',
      'Predict landforms across 3 convergent combinations: ocean-continent (Andes/Cascades), ocean-ocean (island arcs), continent-continent (Himalayas).',
      'Explain why earthquake epicenters and volcanoes cluster tightly along the Pacific Ring of Fire plus isolated mantle hot spots (Hawaii).',
    ],
    prerequisiteKnowledge: [
      'Rock density contrast (basalt vs. granite) and seafloor spreading/subduction.',
    ],
    keyVocabulary: [
      { term: 'Divergent Boundary', definition: 'Plates moving APART, forming mid-ocean ridges (Atlantic) or continental rift valleys (East Africa) with gentle magma.' },
      { term: 'Convergent Boundary', definition: 'Plates colliding together—triggering volcanic trenches if dense ocean crust subducts, or towering folded mountains if two continents smash.' },
      { term: 'Transform Boundary', definition: 'Plates grinding horizontally past one another along faults (San Andreas Fault), building frequent powerful shallow earthquakes without volcanoes.' },
      { term: 'Hot Spot', definition: 'Stationary mantle thermal plume melting rising basalt straight through the middle of a moving plate (creating the Hawaiian island chain).' },
    ],
    sections: [
      {
        heading: 'Three Boundary Interactions & Landforms',
        paragraphs: [
          'Every tectonic plate edge obeys simple push-pull physics: DIVERGENT boundaries pull apart as magma wells gently into Mid-Ocean Ridges or continental rift valleys. TRANSFORM boundaries grind side-by-side in jagged friction sticks-and-slips (California’s San Andreas Fault), storing elastic stress until rocks snap violently as earthquakes—notice transform edges almost NEVER build explosive volcanoes!',
          'CONVERGENT boundaries depend on crust density: when dense oceanic basalt meets light continental granite, the ocean slab subducts steeply underneath, releasing water that melts magma up into volcanic chains like the Cascades (Mt. Rainier, Mt. St. Helens) and Andes! When two thick buoyant CONTINENTS collide (India crashing into Asia), neither sinks—crumpling rock skyward into non-volcanic Himalayas!',
        ],
      },
      {
        heading: 'Earthquake Epicenters, Ring of Fire & Hot Spots',
        paragraphs: [
          'Plotting global earthquakes and volcanoes outlines plate boundaries dramatically—especially the Pacific "Ring of Fire." Inside the Pacific Plate far from edges, stationary mantle Hot Spots burn chains of shield volcanoes like Hawaii as the plate glides slowly northwest over millions of years.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Predicting Landforms from Plate Types',
        problem: 'Two continental plates of identical low density (~2.7 g/cm³) collide at 4 cm/year. Will they produce deep volcanic trenches or folded non-volcanic peaks?',
        steps: [
          'Compare densities: both granite plates are too buoyant to sink deeply into dense mantle.',
          'Plates crumple upward horizontally into folded metamorphic mountain belts (like Himalayas/Appalachians) with strong earthquakes and scarce volcanism.',
        ],
        finalAnswer: 'Folded towering non-volcanic mountain range + shallow-to-moderate earthquakes.',
      },
    ],
    realWorldApplications: [
      'Seismographs locate earthquake epicenters in seconds using the time gap between fast P-waves and slower S-waves.',
      'Knowing fault zones guides strict building codes in California, Washington, Alaska, and Japan.',
    ],
    commonMistakes: [
      {
        mistake: 'Expecting active explosive volcanoes along Transform boundaries like the San Andreas Fault.',
        correction: 'Transform plates scrape horizontally without subduction melting or rifting magma—they unleash major earthquakes, not volcanoes!',
      },
      {
        mistake: 'Thinking Hawaii sits on a Convergent or Divergent boundary.',
        correction: 'Hawaii sits smack in the middle of the Pacific Plate above an isolated mantle Hot Spot.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Explain why Hawaii’s Big Island has active erupting volcanoes while older northwest Hawaiian islands (like Kauai) are extinct and eroded.',
        hint: 'Which one sits directly over the stationary Hot Spot plume today?',
        solution: 'As the Pacific Plate slides northwest, older islands ride off the fixed mantle plume and go extinct while the Big Island sits right over the active heat source.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Which U.S. mountain volcanic arc formed from oceanic Juan de Fuca crust subducting beneath North America?',
        answerKey: 'The Cascade Range (Washington/Oregon, e.g., Mount St. Helens).',
      },
      {
        prompt: 'What kind of boundary creates Iceland’s widening volcanic rift valleys and the Mid-Atlantic Ridge?',
        answerKey: 'Divergent plate boundary.',
      },
      {
        prompt: 'Why do Transform boundaries release huge earthquakes yet almost zero volcanoes?',
        answerKey: 'Plates lock sideways with massive rock friction and snap suddenly, without pulling crust open or subducting wet slab rock to melt.',
      },
    ],
    criticalThinkingQuestions: [
      'Why does the Atlantic Ocean gradually grow wider each year while the Pacific Ocean slowly narrows around its Ring of Fire trenches?',
    ],
    homework: {
      title: 'Plate Boundary Field Matrix',
      instructions: 'Build a 3-row boundary chart (Divergent, Convergent [3 subtypes], Transform) listing Motion, Volcanoes (Y/N), Earthquakes (Y/N), and 1 real geographic landmark each.',
      deliverables: ['Complete 5-scenario boundary table with real U.S./world examples'],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'What geological features form when dense oceanic crust converges with and subducts beneath lighter continental crust?',
      options: [
        'Quiet mid-ocean rift plains with zero volcanoes',
        'A deep ocean trench paired with coastal volcanic mountain ranges (like the Andes or Cascades)',
        'Transform strike-slip deserts only',
        'Dry flat granite shelves',
      ],
      correctIndex: 1,
      explanation: 'Subducting oceanic lithosphere carves an offshore trench and triggers flux melting fueling inland volcanic peaks.',
    },
    assessmentItems: [
      {
        question: 'Which feature forms when dense oceanic crust subducts under continental crust?',
        options: [
          'Deep offshore trench + coastal volcanic mountains',
          'Mid-ocean divergent ridge',
          'Hot-spot atoll chain',
          'Transform-only desert fault',
        ],
        correctIndex: 0,
        explanation: 'Subduction melts magma beneath the overriding continent while forming an offshore trench.',
      },
      {
        question: 'The Himalayan mountains rose cleanly from which collision?',
        options: [
          'Two buoyant continental plates crumpling skyward',
          'A divergent sea floor spreading center',
          'A mid-plate hot spot',
          'Two transform faults sliding gently',
        ],
        correctIndex: 0,
        explanation: 'India colliding into Eurasia uplifted non-volcanic folded continental mountains.',
      },
      {
        question: 'Which event dominates Transform boundaries like California’s San Andreas Fault?',
        options: ['Frequent strong earthquakes without major volcanoes', 'Shield-volcano chains', 'Deep subduction trenches', 'New basalt seafloor growth'],
        correctIndex: 0,
        explanation: 'Horizontal frictional lock-and-slip produces powerful shallow quakes.',
      },
    ],
    lessonSummary:
      'Plate motion types—pulling apart, sliding horizontally, or colliding by density—govern global distribution of ridges, trenches, earthquakes, folded mountains, and volcanic arcs.',
  }),

  defineGrade7Lesson({
    id: 'sci-lesson-8',
    subjectId: 'earth-science',
    unitId: 'sci-systems-rocks',
    topicId: 'topic-sci-plate-tectonics',
    topicTitle: 'Plate Tectonics, Earthquakes & Volcanoes',
    subtopicId: 'sub-sci-u1-rev',
    subtopicTitle: 'Unit 1 Solid Earth & Plate Tectonics Revision',
    sequenceOrder: 8,
    progressionStage: 'revision',
    standards: ['NGSS.MS-ESS2-1', 'NGSS.MS-ESS2-2', 'NGSS.MS-ESS2-3'],
    title: 'Unit 1 Solid Earth, Rocks & Plate Tectonics Revision',
    summary:
      'Synthesize all Unit 1 Earth Science mastery—from metric inquiry and spheres through minerals, rock cycle, weathering/soil, seafloor spreading, and plate boundaries.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Trace matter and energy continuously from mantle convection to plate boundaries, earthquakes, rocks, and surface erosion.',
      'Diagnose mineral/rock lab samples and experimental variable questions cleanly under Unit 1 synthesis.',
      'Explain spatial and time scales spanning sudden earthquakes/floods vs. million-year mountain building.',
    ],
    prerequisiteKnowledge: [
      'Unit 1 Lessons 1–7 across Earth systems, rocks, soil, and plate tectonics.',
    ],
    keyVocabulary: [
      { term: 'Geoscience Scales (Spatial & Time)', definition: 'Processes range from rapid localized landslides (seconds/meters) to slow continental drift (centimeters/year across eons).' },
      { term: 'Seismic Waves (P & S)', definition: 'Compressional P-waves travel through solids and liquids; Shear S-waves stop completely at Earth’s liquid Outer Core.' },
      { term: 'Dual Energy Engines', definition: 'Internal radioactive/residual heat drives uplift and volcanism; solar energy drives weathering, wind, and rain erosion.' },
      { term: 'Uniformitarianism', definition: 'Principle that physical surface processes shaping Earth today (erosion, deposition, tectonics) operated similarly across Earth’s deep past.' },
    ],
    sections: [
      {
        heading: 'Connecting Deep Interior to Surface Landscape',
        paragraphs: [
          'Unit 1 reveals one unified story: internal heat drives mantle convection beneath rigid lithospheric plates. Divergent, convergent, and transform boundaries build volcanoes, trenches, and folded mountains, exposing granite and basalt at the surface. Immediately, sun-powered Atmosphere and Hydrosphere weather those peaks, erode sediment down valleys, build fertile A-horizon topsoil, and bury shells on ocean floors to start the Rock Cycle anew!',
        ],
      },
      {
        heading: 'Unit 1 Exam Practice: Rapid Scales vs. Deep Time',
        paragraphs: [
          'On Unit 1 checks, watch carefully for NGSS MS-ESS2-2 scale questions: tectonic plates creep ~2–10 cm/year across millions of years, yet snapping transform stress unleashes a magnitude 7 earthquake in 20 seconds! Check variables (`IV/DV`), Density (`m/V`), Mohs streak/cleavage, WEDCC, and crust density collisions smoothly.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Multi-Concept Unit 1 Scenario Analysis',
        problem: 'Two oceanic plates collide in the western Pacific, sparking earthquakes and volcanic islands whose basalt then erodes into black sand beaches. Trace ALL 3 rock types and spheres involved.',
        steps: [
          'Ocean-ocean convergent subduction melts basalt magma → extrusive Igneous volcano islands.',
          'Rain/waves (Hydrosphere/Atmosphere) mechanically weather basalt → erode & deposit black beach sand (early Sedimentary!).',
          'Deep burial near the trench pressure-bakes crustal rocks → Metamorphic.',
        ],
        finalAnswer: 'Tectonic collision → Igneous volcanism → Surface weathering/deposition → Metamorphic trench burial.',
      },
    ],
    realWorldApplications: [
      'Geologists assess regional mineral resources, soil sustainability, and earthquake risk simultaneously for safe city planning.',
      'Seismic wave shadow zones map planets and Earth’s interior without ever drilling past 12 km.',
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting which rock type holds nearly all fossils during review tests.',
        correction: 'Sedimentary rocks (never hot magma or crushing metamorphic heat) preserve delicate bones and leaves.',
      },
      {
        mistake: 'Confusing Divergent rifting with Convergent folded mountain uplift.',
        correction: 'Divergent pulls apart (thin rifts/ridges); Convergent pushes together (trenches/mountains).',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Explain in two sentences why S-waves disappear on seismic detectors on the exact opposite side of Earth from an earthquake.',
        hint: 'Check state of matter of the Outer Core.',
        solution: 'Shear S-waves cannot travel through liquids, so hitting Earth’s molten liquid Outer Core casts a giant S-wave shadow zone opposite the epicenter.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Which rock family requires intense heat and pressure WITHOUT completely melting?',
        answerKey: 'Metamorphic rock.',
      },
      {
        prompt: 'Name 2 pieces of evidence showing Pangaea once existed before Atlantic seafloor spreading.',
        answerKey: 'Coastline jigsaw fit, Mesosaurus freshwater fossils on opposite shores, matching rock strata, and ancient glacial scars.',
      },
      {
        prompt: 'Which soil horizon sits directly above unweathered Bedrock (R) vs. at the nutrient-rich top?',
        answerKey: 'C horizon (partially weathered rock) sits right over Bedrock; O/A horizons sit at the nutrient-rich top.',
      },
    ],
    criticalThinkingQuestions: [
      'Imagine if Earth’s radioactive interior heat cooled completely cold tomorrow—what would slowly happen to mountains over millions of years without tectonic uplift?',
    ],
    homework: {
      title: 'Unit 1 Complete Concept Synthesis Map',
      instructions: 'Write a 6-sentence synthesis linking Mantle Convection → Plate Boundary → Igneous/Metamorphic Rocks → Weathering/Erosion → Sedimentary Strata.',
      deliverables: ['1 cohesive 6-sentence Unit 1 cycle summary'],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'What prevents Earth’s mountains from being eroded totally flat forever over billions of years?',
      options: [
        'Rainwater stops falling after 1,000 years',
        'Internal mantle convection and convergent tectonic plate uplift continuously raise new mountains',
        'Granite is impossible to weather',
        'Gravity pushes sand back uphill',
      ],
      correctIndex: 1,
      explanation: 'Plate tectonics driven by internal heat continually uplifts crust to balance surface weathering and erosion.',
    },
    assessmentItems: [
      {
        question: 'Why are Earth’s mountains not permanently worn flat despite nonstop weathering and erosion?',
        options: [
          'Granite never weathers',
          'Tectonic plate uplift driven by internal heat continuously builds new highlands',
          'Gravity disappears at peaks',
          'Rivers push rocks uphill',
        ],
        correctIndex: 1,
        explanation: 'Internal thermal energy opposes solar-powered surface erosion.',
      },
      {
        question: 'Which seismic observation proves Earth’s Outer Core is liquid?',
        options: [
          'S-waves cannot pass through the Outer Core, leaving an S-wave shadow zone',
          'Volcanoes glow blue',
          'Compasses always break',
          'Lakes freeze at top',
        ],
        correctIndex: 0,
        explanation: 'Shear S-waves propagate strictly through solids and stop at liquid boundaries.',
      },
      {
        question: 'Which sequence correctly orders surface change steps from solid cliff to river delta?',
        options: [
          'Deposition → Melting → Erosion',
          'Weathering → Erosion → Deposition',
          'Subduction → Streak → Freezing',
          'Compaction → Weathering → Rift',
        ],
        correctIndex: 1,
        explanation: 'Rock breaks (weathering), travels (erosion), and settles (deposition).',
      },
    ],
    lessonSummary:
      'Unit 1 Solid Earth integrates scientific inquiry, mineral identification, the Rock Cycle, surface erosion/soils, and Plate Tectonics into one dynamic planetary engine.',
  }),

  // ================= UNIT 2: WATER CYCLE, WEATHER, RESOURCES & SOLAR SYSTEM =================
  defineGrade7Lesson({
    id: 'sci-lesson-2',
    subjectId: 'earth-science',
    unitId: 'sci-water-weather-space',
    topicId: 'topic-sci-water-atmosphere',
    topicTitle: 'Hydrosphere, Atmosphere & Weather Systems',
    subtopicId: 'sub-sci-water-cycle',
    subtopicTitle: 'Water Cycle, Watersheds & Ocean Currents',
    sequenceOrder: 9,
    progressionStage: 'beginner',
    standards: ['NGSS.MS-ESS2-4'],
    title: 'The Water Cycle, Watersheds, Aquifers & Ocean Currents',
    summary:
      'Model how solar radiation and gravity continuously move Earth’s water through evaporation, transpiration, condensation, precipitation, aquifers, and ocean currents.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Trace phase changes and flows across the Water Cycle—specifically naming solar energy and gravity as twin drivers (NGSS MS-ESS2-4).',
      'Explain how watersheds, runoff vs. infiltration, and underground aquifers store limited freshwater.',
      'Describe how temperature and salinity differences (density!) drive global thermohaline deep-ocean circulation.',
    ],
    prerequisiteKnowledge: [
      'States of matter (solid ice, liquid water, water vapor gas) and Density = m / V.',
    ],
    keyVocabulary: [
      { term: 'Transpiration', definition: 'Evaporation of water vapor from tiny leaf pores (stomata) in plants into the atmosphere.' },
      { term: 'Condensation', definition: 'Cooling water vapor turning back into liquid cloud droplets or ice crystals around dust nuclei.' },
      { term: 'Watershed & Aquifer', definition: 'Land area draining rain into one river basin; underground permeable rock/sand layer holding groundwater.' },
      { term: 'Thermohaline Circulation', definition: 'Deep ocean conveyor belt driven by cold, extra-salty (high-density) polar water sinking and spreading globally.' },
    ],
    sections: [
      {
        heading: 'Sun & Gravity Drive the Water Cycle (MS-ESS2-4)',
        paragraphs: [
          'Every drop on Earth recycles nonstop! Solar energy heats ocean water into invisible vapor (Evaporation) and pulls vapor upward from forest leaves (Transpiration). Rising moist air cools and condenses into clouds (Condensation). Then GRAVITY takes over: pulling rain/snow downward (Precipitation), steering streams through Watersheds (Runoff), and pulling water slowly down into porous underground Aquifers (Infiltration).',
          'Note how tiny our accessible liquid freshwater supply is: ~97% of Earth’s water is salty ocean, ~2% is frozen glaciers/ice caps, leaving under 1% easily accessible in rivers, lakes, and shallow aquifers!',
        ],
      },
      {
        heading: 'Surface vs. Deep Thermohaline Ocean Currents',
        paragraphs: [
          'Surface ocean currents like the warm Gulf Stream are steered by prevailing winds and deflected by Earth’s rotation (Coriolis Effect). Deep below, colder temperatures and salty brine left behind when sea ice freezes raise water DENSITY—causing polar North Atlantic water to sink and circulate warmth worldwide over centuries!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Predicting Urban Parking Lots vs. Forest Runoff',
        problem: 'Why does paving a grassy hillside with asphalt parking lots worsen sudden flash floods downstream?',
        steps: [
          'Asphalt is impermeable—rainwater CANNOT infiltrate into underground soil aquifers.',
          'Nearly 100% turns instantly into rapid surface runoff pouring into storm drains and creeks simultaneously.',
        ],
        finalAnswer: 'Impermeable pavement blocks infiltration and spikes peak flash runoff.',
      },
    ],
    realWorldApplications: [
      'Cities install permeable pavers and rain gardens so storms recharge underground aquifers instead of flooding basements.',
      'Protecting watershed trees keeps drinking water reservoirs naturally filtered and cool.',
    ],
    commonMistakes: [
      {
        mistake: 'Thinking clouds are made of invisible water vapor gas.',
        correction: 'Water vapor is 100% invisible! Visible fluffy white clouds are already CONDENSED tiny liquid droplets or ice crystals.',
      },
      {
        mistake: 'Forgetting GRAVITY’s role in precipitation, infiltration, and river flow (blaming only the Sun).',
        correction: 'Sunlight lifts water UP (evaporation/transpiration); Gravity pulls water DOWN (rain, runoff, aquifers).',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Explain how BOTH temperature drop AND salt leftover during sea-ice freezing make polar seawater sink.',
        hint: 'Check Density = Mass / Volume.',
        solution: 'Cold water contracts densely AND extra dissolved salt leaves heavier mass per liter, causing dense cold salty water to sink beneath warmer surface currents.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Which two natural forces power the entire global Water Cycle?',
        answerKey: 'Solar radiation (heating/evaporation) and Gravity (precipitation, runoff, infiltration).',
      },
      {
        prompt: 'Roughly what percentage of ALL Earth’s water is salty ocean water?',
        answerKey: 'About 97% (only ~3% is fresh, and most fresh water is locked in ice).',
      },
      {
        prompt: 'What process releases water vapor from tree leaves into the air?',
        answerKey: 'Transpiration.',
      },
    ],
    criticalThinkingQuestions: [
      'If warm Earth climate slows down polar sea-ice formation, how could altered surface salinity affect the deep Atlantic conveyor current?',
    ],
    homework: {
      title: 'Water Cycle Drivers & Local Watershed Trace',
      instructions: 'Sketch the Water Cycle labeling solar-driven UP arrows (evaporation/transpiration) and gravity-driven DOWN arrows (precipitation, runoff, infiltration/aquifer).',
      deliverables: ['1 complete labeled Water Cycle diagram distinguishing Solar vs. Gravity steps'],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'What happens directly during Condensation in the water cycle?',
      options: [
        'Liquid ocean water turns into invisible gas vapor',
        'Water vapor cools and turns back into tiny liquid cloud droplets or ice crystals',
        'Salty water freezes into solid iron',
        'Trees absorb water through roots',
      ],
      correctIndex: 1,
      explanation: 'Cooling water vapor condenses onto microscopic dust/salt particles to form visible clouds and fog.',
    },
    assessmentItems: [
      {
        question: 'Which two forces together drive water through every pathway of the global Water Cycle?',
        options: [
          'Magnetism and friction',
          'Solar energy (evaporation) and Gravity (precipitation, runoff, infiltration)',
          'Tides and volcanoes',
          'Sound waves and lightning',
        ],
        correctIndex: 1,
        explanation: 'Sunlight powers phase lift; gravity pulls liquid and ice downward.',
      },
      {
        question: 'Why does cold, extra-salty polar seawater sink into deep ocean basins?',
        options: [
          'It has higher density than warmer, fresher surface water',
          'It loses gravity',
          'Wind blows downward',
          'Salt dissolves rocks',
        ],
        correctIndex: 0,
        explanation: 'Cold salty water packs more mass per volume (higher density) and sinks cleanly.',
      },
      {
        question: 'Visible clouds in the sky consist primarily of:',
        options: [
          'Invisible water vapor gas',
          'Condensed microscopic liquid water droplets and ice crystals',
          'Pure oxygen bubbles',
          'Melted silicate ash',
        ],
        correctIndex: 1,
        explanation: 'Vapor turns visible only after condensing into liquid droplets or ice crystals.',
      },
    ],
    lessonSummary:
      'Sunlight and gravity cycle water continually through oceans, invisible vapor, visible clouds, watersheds, aquifers, and density-driven deep ocean currents.',
  }),

  defineGrade7Lesson({
    id: 'sci-lesson-9',
    subjectId: 'earth-science',
    unitId: 'sci-water-weather-space',
    topicId: 'topic-sci-water-atmosphere',
    topicTitle: 'Hydrosphere, Atmosphere & Weather Systems',
    subtopicId: 'sub-sci-atmosphere-weather',
    subtopicTitle: 'Atmosphere Layers, Air Pressure, Fronts & Storms',
    sequenceOrder: 10,
    progressionStage: 'intermediate',
    standards: ['NGSS.MS-ESS2-5'],
    title: 'Atmosphere Layers, Air Pressure, Fronts & Severe Storms',
    summary:
      'Explore atmospheric gas composition and layers, decode High vs. Low barometric pressure systems and Cold/Warm fronts, and explain thunderstorm and hurricane formation.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Name the atmosphere’s gas mix (~78% N₂, ~21% O₂) and thermal layers (Troposphere weather, Stratosphere ozone, Mesosphere, Thermosphere).',
      'Relate High vs. Low air pressure to wind flow, cloud formation, and clear vs. stormy skies (NGSS MS-ESS2-5).',
      'Interpret weather maps showing Cold Fronts, Warm Fronts, air masses (cP, mT), and tornado/hurricane engines.',
    ],
    prerequisiteKnowledge: [
      'Evaporation/condensation and warm air rising by convection (density).',
    ],
    keyVocabulary: [
      { term: 'Troposphere vs. Stratosphere', definition: 'Lowest dense layer holding nearly all clouds and weather vs. second layer containing UV-shielding Ozone (O₃).' },
      { term: 'High vs. Low Pressure', definition: 'High (H) = sinking dry cool air (clear skies); Low (L) = rising warm moist air cooling into clouds and precipitation.' },
      { term: 'Cold Front vs. Warm Front', definition: 'Dense cold air wedging steeply under warm air (brief heavy storms) vs. gentle warm air gliding up over cold air (steady light rain).' },
      { term: 'Air Mass (cP / mT)', definition: 'Giant uniform body of air sharing temperature and moisture of its origin—Continental Polar (cold/dry) vs. Maritime Tropical (warm/humid).' },
    ],
    sections: [
      {
        heading: 'Our Thin Protective Atmosphere',
        paragraphs: [
          'Earth’s air is ~78% Nitrogen, ~21% Oxygen, and ~1% Argon, CO₂, and variable Water Vapor. Almost all clouds, winds, and rain occur inside the bottom TROPOSPHERE (~12 km high), where temperature drops steadily with altitude. Just above sits the STRATOSPHERE, where Ozone molecules absorb harmful solar ultraviolet rays.',
        ],
      },
      {
        heading: 'Air Pressure, Fronts & Weather Prediction (MS-ESS2-5)',
        paragraphs: [
          'Wind blows horizontally from HIGH pressure toward LOW pressure! At a Low-pressure center (L), warm humid air rises, expands, cools, and condenses into stormy clouds; at a High-pressure center (H), dense dry air sinks gently, warming and evaporating clouds for clear sunshine. When cold dense air collides with warm humid air along a COLD FRONT (blue triangles), steep rapid lifting builds towering thunderstorm clouds, whereas a WARM FRONT (red semicircles) slides smoothly upward for prolonged gentle drizzle.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Forecasting Tomorrow’s Weather from a Map Front',
        problem: 'A Cold Front moving southeast at 30 mph sits 150 miles northwest of your town while warm humid mT air sits ahead. What weather sequence arrives in ~5 hours?',
        steps: [
          'Travel time = 150 mi ÷ 30 mph = 5 hours.',
          'Steep cold front lifts humid warm air rapidly → sharp gusty thunderstorms followed by crisp cooler, drier High-pressure skies!',
        ],
        finalAnswer: 'Short intense storms/showers in ~5 hours, then abrupt temperature drop and clearing skies.',
      },
    ],
    realWorldApplications: [
      'Barometers dropping swiftly warn sailors and farmers hours ahead of approaching Low-pressure storms.',
      'Meteorologists track warm ocean heat (>26.5°C) fueling Low-pressure hurricanes.',
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Oxygen makes up the majority of Earth’s atmosphere.',
        correction: 'Nitrogen is ~78%—nearly four times larger than Oxygen’s 21%!',
      },
      {
        mistake: 'Confusing High pressure with stormy turbulence because "high" sounds intense.',
        correction: 'High pressure = sinking stabilizing air = sunny calm skies; Low pressure = rising storm-building air!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Decode the weather properties of an air mass labeled "mP" vs. "cT".',
        hint: 'm = maritime (wet ocean), c = continental (dry land); P = polar (cold), T = tropical (warm).',
        solution: 'mP (maritime Polar) = cool and humid; cT (continental Tropical) = hot and dry.',
      },
    ],
    independentPractice: [
      {
        prompt: 'In which atmospheric layer does protective Ozone (O₃) absorb ultraviolet solar radiation?',
        answerKey: 'Stratosphere.',
      },
      {
        prompt: 'Which way does surface wind flow between an H (High, 1024 mb) and L (Low, 998 mb) pressure center?',
        answerKey: 'Out of High toward Low (curved slightly by Coriolis force).',
      },
      {
        prompt: 'Why do hurricanes lose wind strength quickly after moving inland over dry land?',
        answerKey: 'They lose warm ocean evaporation latent-heat fuel.',
      },
    ],
    criticalThinkingQuestions: [
      'Why does climbing to the top of Mount Everest require bottled oxygen even though the atmosphere STILL has 21% oxygen proportion there?',
    ],
    homework: {
      title: 'Fronts & Pressure Forecasting Practice',
      instructions: 'Sketch Cold Front vs. Warm Front side-view diagrams showing how air masses wedge or glide, and contrast H vs. L pressure weather.',
      deliverables: ['2 front side-profile diagrams', 'High vs. Low pressure comparison summary'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which surface weather conditions are typically associated with a strong High-pressure (H) center?',
      options: [
        'Rapidly rising humid air and hurricanes',
        'Gently sinking dry air producing calm, mostly clear skies',
        'Steep cold fronts triggering hailstorms',
        'Zero nitrogen in the air',
      ],
      correctIndex: 1,
      explanation: 'Sinking air in High pressure warms slightly and inhibits cloud formation, yielding sunny fair weather.',
    },
    assessmentItems: [
      {
        question: 'Which weather condition typically accompanies an approaching Cold Front hitting warm humid air?',
        options: [
          'Immediate dry heat wave with no clouds',
          'Rapid upward lifting producing towering clouds, brief heavy storms, and cooler temperatures afterward',
          'Five days of foggy warm drizzle only',
          'Zero wind shift',
        ],
        correctIndex: 1,
        explanation: 'Dense cold air wedges steeply beneath warm air, driving swift vertical storm clouds.',
      },
      {
        question: 'What gas makes up ~78% of dry air near Earth’s surface?',
        options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Argon'],
        correctIndex: 2,
        explanation: 'Earth’s atmosphere is ~78% N₂ and ~21% O₂.',
      },
      {
        question: 'How does an "mT" (Maritime Tropical) air mass behave?',
        options: ['Cold and dry', 'Warm and humid', 'Freezing and dusty', 'Vacuum only'],
        correctIndex: 1,
        explanation: 'Maritime = moist over oceans; Tropical = warm.',
      },
    ],
    lessonSummary:
      'Air mass moisture/temperature, High/Low barometric circulation, and colliding fronts explain changing daily weather across our protective Troposphere and Stratosphere.',
  }),
];
