import type { Lesson, Subject } from '../types/study';

export const SUBJECTS: Subject[] = [
  {
    id: 'art',
    name: 'Art',
    shortName: 'Art',
    tagline: 'Elements, principles, observation & creative expression',
    accentHex: '#E11D48',
    softBgClass: 'bg-rose-50/90',
    accentTextClass: 'text-rose-700',
    borderTintClass: 'border-rose-200/80',
    units: [
      {
        id: 'art-elements',
        subjectId: 'art',
        title: 'Elements & Principles of Art',
        description: 'Line, value, color harmony, balance, and focal emphasis.',
        order: 1,
      },
      {
        id: 'art-observation',
        subjectId: 'art',
        title: 'Observation, Technique & Appreciation',
        description: 'Everyday sketching techniques, shading light & shadow, and reading artworks.',
        order: 2,
      },
    ],
  },
  {
    id: 'pre-algebra',
    name: 'Pre-Algebra',
    shortName: 'Pre-Algebra',
    tagline: 'Integers, ratios, proportions, equations & coordinate geometry',
    accentHex: '#9333EA',
    softBgClass: 'bg-purple-50/90',
    accentTextClass: 'text-purple-700',
    borderTintClass: 'border-purple-200/80',
    units: [
      {
        id: 'math-expressions-integers',
        subjectId: 'pre-algebra',
        title: 'Expressions & Integers',
        description: 'Variables, order of operations, negative numbers, and properties.',
        order: 1,
      },
      {
        id: 'math-ratios-percents',
        subjectId: 'pre-algebra',
        title: 'Fractions, Ratios, Proportions & Percents',
        description: 'Unit rates, proportional reasoning, percent change, and fraction fluency.',
        order: 2,
      },
      {
        id: 'math-equations-geometry',
        subjectId: 'pre-algebra',
        title: 'Equations, Inequalities & Coordinate Geometry',
        description: 'Two-step equations, graphing inequalities, coordinate planes, and area/volume.',
        order: 3,
      },
    ],
  },
  {
    id: 'ict',
    name: 'ICT',
    shortName: 'ICT',
    tagline: 'Digital literacy, safety, computing, productivity & coding basics',
    accentHex: '#4F46E5',
    softBgClass: 'bg-indigo-50/90',
    accentTextClass: 'text-indigo-700',
    borderTintClass: 'border-indigo-200/80',
    units: [
      {
        id: 'ict-safety-literacy',
        subjectId: 'ict',
        title: 'Digital Literacy & Online Safety',
        description: 'Protecting privacy, evaluating online sources, and respectful digital citizenship.',
        order: 1,
      },
      {
        id: 'ict-systems-coding',
        subjectId: 'ict',
        title: 'Computing Systems, Productivity & Coding',
        description: 'Hardware vs. software, spreadsheets, and core programming logic.',
        order: 2,
      },
    ],
  },
  {
    id: 'earth-science',
    name: 'Earth Science',
    shortName: 'Earth Science',
    tagline: 'Earth systems, rocks, water cycle, weather, plates & space',
    accentHex: '#0D9488',
    softBgClass: 'bg-teal-50/90',
    accentTextClass: 'text-teal-800',
    borderTintClass: 'border-teal-200/80',
    units: [
      {
        id: 'sci-systems-rocks',
        subjectId: 'earth-science',
        title: 'Earth’s Systems, Rocks & Plate Tectonics',
        description: 'Four spheres, rock cycle, mineral properties, and shifting tectonic plates.',
        order: 1,
      },
      {
        id: 'sci-water-weather-space',
        subjectId: 'earth-science',
        title: 'Water Cycle, Weather, Resources & Solar System',
        description: 'Atmosphere, climate patterns, conservation, and our planetary neighborhood.',
        order: 2,
      },
    ],
  },
  {
    id: 'english',
    name: 'English',
    shortName: 'English',
    tagline: 'Literature analysis & clear, confident grammar',
    accentHex: '#C026D3',
    softBgClass: 'bg-fuchsia-50/90',
    accentTextClass: 'text-fuchsia-800',
    borderTintClass: 'border-fuchsia-200/80',
    units: [
      {
        id: 'eng-literature',
        subjectId: 'english',
        title: 'Literature',
        subtitle: 'Reading, Theme & Figurative Language',
        description: 'Analyze plot, character, setting, point of view, theme, and textual evidence.',
        order: 1,
      },
      {
        id: 'eng-grammar',
        subjectId: 'english',
        title: 'Grammar',
        subtitle: 'Sentence Craft & Conventions',
        description: 'Parts of speech, sentence structure, punctuation, verb tenses, and word usage.',
        order: 2,
      },
    ],
  },
  {
    id: 'music',
    name: 'Music',
    shortName: 'Music',
    tagline: 'Rhythm, melody, notation, tempo, dynamics & active listening',
    accentHex: '#EA580C',
    softBgClass: 'bg-orange-50/90',
    accentTextClass: 'text-orange-800',
    borderTintClass: 'border-orange-200/80',
    units: [
      {
        id: 'music-notation-rhythm',
        subjectId: 'music',
        title: 'Rhythm, Melody & Notation Basics',
        description: 'Note values, time signatures, treble/bass staves, and melodic contour.',
        order: 1,
      },
      {
        id: 'music-expression-listening',
        subjectId: 'music',
        title: 'Tempo, Dynamics, Instruments & Listening',
        description: 'Expressive markings, instrument families, and identifying musical form.',
        order: 2,
      },
    ],
  },
  {
    id: 'french',
    name: 'French',
    shortName: 'French',
    tagline: 'Greetings, pronunciation tips, everyday words & short dialogues',
    accentHex: '#2563EB',
    softBgClass: 'bg-sky-50/90',
    accentTextClass: 'text-sky-800',
    borderTintClass: 'border-sky-200/80',
    units: [
      {
        id: 'fr-greetings-pronunciation',
        subjectId: 'french',
        title: 'Greetings, Courtesy & Pronunciation Guide',
        description: 'Polite introductions, helpful sound guides, and everyday classroom dialogues.',
        order: 1,
      },
      {
        id: 'fr-vocab-grammar',
        subjectId: 'french',
        title: 'Everyday Vocabulary & Basic Grammar',
        description: 'Gendered articles, être & avoir, numbers, and building simple sentences.',
        order: 2,
      },
    ],
  },
  {
    id: 'bible',
    name: 'Bible',
    shortName: 'Bible',
    tagline: 'Biblical literacy, literary genres, stories & respectful perspectives',
    accentHex: '#B45309',
    softBgClass: 'bg-amber-50/90',
    accentTextClass: 'text-amber-800',
    borderTintClass: 'border-amber-200/80',
    units: [
      {
        id: 'bible-texts-genres',
        subjectId: 'bible',
        title: 'Biblical Texts, Structure & Literary Genres',
        description: 'Distinguishing textual summary from interpretation across historical traditions.',
        order: 1,
      },
      {
        id: 'bible-stories-wisdom',
        subjectId: 'bible',
        title: 'Key Stories & Wisdom Literature',
        description: 'Reading Ruth, Psalms, and parables thoughtfully with cultural context.',
        order: 2,
      },
    ],
  },
  {
    id: 'pe',
    name: 'PE',
    shortName: 'PE',
    tagline: 'Physical Fitness, Badminton, Table Tennis & Swimming fundamentals',
    accentHex: '#059669',
    softBgClass: 'bg-emerald-50/90',
    accentTextClass: 'text-emerald-800',
    borderTintClass: 'border-emerald-200/80',
    units: [
      {
        id: 'pe-fitness',
        subjectId: 'pe',
        title: 'Physical Fitness',
        description: 'Safe warm-ups, hydration habits, aerobic pacing, and bodyweight technique.',
        order: 1,
      },
      {
        id: 'pe-badminton',
        subjectId: 'pe',
        title: 'Badminton',
        description: 'Racket grip, ready stance, overhead clear, underhand serve, and court safety.',
        order: 2,
      },
      {
        id: 'pe-table-tennis',
        subjectId: 'pe',
        title: 'Table Tennis',
        description: 'Shakehand grip, footwork, forehand drive, backhand push, and rally rules.',
        order: 3,
      },
      {
        id: 'pe-swimming',
        subjectId: 'pe',
        title: 'Swimming',
        description: 'Water safety, supervised pool rules, rhythmic breathing, and stroke form.',
        order: 4,
      },
    ],
  },
];

export const LESSONS: Lesson[] = [
  // ================= ART =================
  {
    id: 'art-lesson-1',
    subjectId: 'art',
    unitId: 'art-elements',
    title: 'Elements of Art: Line, Value & Color Harmony',
    summary: 'Explore how artists guide the viewer’s eye using expressive lines, light-to-dark value, and thoughtful color pairs.',
    difficulty: 'foundational',
    estimatedMinutes: 10,
    learningObjectives: [
      'Identify the core elements of art: line, shape, form, value, color, texture, and space.',
      'Use a 5-step value scale to turn flat shapes into three-dimensional forms.',
      'Combine warm and cool colors intentionally without needing specialized studio paints.',
    ],
    keyVocabulary: [
      { term: 'Value', definition: 'The lightness or darkness of a tone, used to show light and shadow.' },
      { term: 'Contour Line', definition: 'A continuous line that defines the outer edge and major interior folds of an object.' },
      { term: 'Complementary Colors', definition: 'Colors opposite each other on the color wheel (such as blue and orange) that create strong contrast.' },
      { term: 'Focal Point', definition: 'The area in an artwork that draws the viewer’s attention first.' },
    ],
    sections: [
      {
        heading: 'Building Blocks of Visual Art',
        paragraphs: [
          'Every drawing, collage, or painting relies on the same visual toolkit: the elements of art. When you adjust the thickness of a pencil line or shade one side of an apple darker than the other, you are using elements deliberately to communicate mood and depth.',
          'Value is especially powerful because even a black-and-white sketch feels lifelike when it includes highlights, midtones, core shadows, and a cast shadow on the table.',
        ],
      },
      {
        heading: 'Try It at Home (No Fancy Supplies Needed)',
        paragraphs: [
          'All you need for strong value practice is a regular #2 pencil and scrap or notebook paper. Pressing lightly creates soft highlights; layering small circular strokes builds smooth dark tones.',
        ],
        calloutTitle: 'Creative Studio Prompt: 5-Minute Everyday Sphere',
        calloutBody:
          'Place a mug or orange near a desk lamp. Lightly draw a circle, then mark a small oval where the light hits brightest. Shade smoothly from light to dark toward the opposite side, and add a soft shadow underneath where the object touches the surface.',
        calloutTone: 'creative',
      },
    ],
    reviewCheck: {
      question: 'Which element of art refers specifically to how light or dark a tone appears?',
      options: ['Texture', 'Value', 'Symmetry', 'Proportion'],
      correctIndex: 1,
      explanation: 'Value measures lightness and darkness, allowing artists to model 3D form and create contrast.',
    },
  },
  {
    id: 'art-lesson-2',
    subjectId: 'art',
    unitId: 'art-observation',
    title: 'Observational Sketching & Reading an Artwork',
    summary: 'Learn how to draw what you actually see—not what you guess—and describe artworks using principles of design.',
    difficulty: 'grade-level',
    estimatedMinutes: 12,
    learningObjectives: [
      'Use negative space and proportion checks to improve observational drawing accuracy.',
      'Apply principles of design—balance, contrast, emphasis, and movement—when viewing art.',
      'Observe everyday objects closely with patience and curiosity.',
    ],
    keyVocabulary: [
      { term: 'Negative Space', definition: 'The empty space around and between the main subjects of an artwork.' },
      { term: 'Asymmetrical Balance', definition: 'Visual balance achieved by arranging different-sized elements that feel equal in visual weight.' },
      { term: 'Proportion', definition: 'The size relationship between one part of an object or figure and another.' },
    ],
    sections: [
      {
        heading: 'Drawing What You See',
        paragraphs: [
          'Our brains love shortcuts: if we draw a leaf from memory, we often draw a simple almond shape. Observational drawing slows us down so we notice curved stems, jagged edges, and overlapping shadows.',
          'A helpful trick is checking negative space—for example, looking at the triangle of air between a mug’s handle and its body. If that negative shape looks right, your handle proportion will look right too.',
        ],
      },
      {
        heading: 'Art Appreciation: Describe, Analyze, Interpret',
        paragraphs: [
          'When looking at a painting or sculpture in a museum or book, start by listing what you literally see (colors, objects, figures). Next, notice how the artist created emphasis or movement. Finally, ask what story or emotion the piece invites.',
        ],
        calloutTitle: 'Creative Prompt: Blind-Contour Warm-Up',
        calloutBody:
          'With a pen or pencil on notebook paper, look only at your non-drawing hand—not at your paper—for 60 seconds while tracing its outer edges in one slow continuous line. It will look wonderfully quirky, and it trains your eye and hand to move together!',
        calloutTone: 'creative',
      },
    ],
    reviewCheck: {
      question: 'Why do artists check negative space while sketching an object like a chair or mug?',
      options: [
        'To fill the entire paper with dark black ink',
        'To compare the shapes of empty gaps so proportions stay accurate',
        'To avoid drawing any shadows or textures',
        'To erase the main subject completely',
      ],
      correctIndex: 1,
      explanation: 'Observing the shapes of empty space around an object prevents your brain from relying on simplified symbols.',
    },
  },

  // ================= PRE-ALGEBRA =================
  {
    id: 'math-lesson-1',
    subjectId: 'pre-algebra',
    unitId: 'math-expressions-integers',
    title: 'Integers, Expressions & Order of Operations',
    summary: 'Work confidently with positive and negative integers, variables, and multi-step algebraic expressions.',
    difficulty: 'foundational',
    estimatedMinutes: 14,
    learningObjectives: [
      'Add, subtract, multiply, and divide positive and negative integers accurately.',
      'Evaluate algebraic expressions by substituting values and following the order of operations.',
      'Combine like terms using the distributive and commutative properties.',
    ],
    keyVocabulary: [
      { term: 'Variable', definition: 'A letter or symbol that represents an unknown or changing number.' },
      { term: 'Coefficient', definition: 'The numerical factor multiplied by a variable, such as 4 in 4x.' },
      { term: 'Absolute Value', definition: 'The distance of a number from zero on a number line, always zero or positive.' },
      { term: 'Like Terms', definition: 'Terms that have the exact same variable raised to the same power (e.g., 3x and -7x).' },
    ],
    sections: [
      {
        heading: 'Integer Rules Without Guesswork',
        paragraphs: [
          'Think of integers on a vertical thermometer or number line. Adding a negative number moves you down (or left), while subtracting a negative number removes a drop—so subtracting a negative is the same as adding a positive: a - (-b) = a + b.',
          'For multiplication and division, two numbers with the same sign produce a positive result, and two numbers with opposite signs produce a negative result.',
        ],
      },
      {
        heading: 'Simplifying Expressions',
        paragraphs: [
          'Before substituting a value or solving, group like terms together and apply the distributive property: a(b + c) = ab + ac. Remember to distribute any negative sign in front of parentheses to every term inside.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Example 1: Evaluating with Negatives',
        problem: 'Evaluate 3x - 2(x - 5) when x = -4.',
        steps: [
          'First simplify using the distributive property: 3x - 2x + 10 (notice -2 × -5 = +10).',
          'Combine like terms: (3x - 2x) + 10 = x + 10.',
          'Substitute x = -4: (-4) + 10 = 6.',
        ],
        finalAnswer: '6',
      },
      {
        title: 'Example 2: Integer Order of Operations',
        problem: 'Compute -18 ÷ 3 + (-4)^2.',
        steps: [
          'Evaluate the exponent first: (-4)^2 = (-4) × (-4) = 16.',
          'Perform division from left to right: -18 ÷ 3 = -6.',
          'Add the results: -6 + 16 = 10.',
        ],
        finalAnswer: '10',
      },
    ],
    reviewCheck: {
      question: 'What is the value of 5 - (-8) + (-3)?',
      options: ['-6', '0', '10', '16'],
      correctIndex: 2,
      explanation: 'Subtracting -8 is the same as adding +8: 5 + 8 = 13. Then 13 + (-3) = 10.',
    },
  },
  {
    id: 'math-lesson-2',
    subjectId: 'pre-algebra',
    unitId: 'math-ratios-percents',
    title: 'Fractions, Ratios, Proportions & Percentages',
    summary: 'Solve unit rates, set up proportions, convert smoothly between fractions, decimals, and percents, and find percent change.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Calculate unit rates and verify whether two ratios form a proportion.',
      'Solve real-world problems involving discounts, sales tax, and percent increase or decrease.',
      'Multiply and divide fractions and mixed numbers fluently.',
    ],
    keyVocabulary: [
      { term: 'Unit Rate', definition: 'A comparison of two quantities where the second quantity is 1 unit (e.g., miles per 1 hour).' },
      { term: 'Proportion', definition: 'An equation stating that two ratios are equivalent, such as a/b = c/d.' },
      { term: 'Percent Change', definition: 'The amount of increase or decrease expressed as a percent of the original amount.' },
    ],
    sections: [
      {
        heading: 'Proportional Reasoning in Everyday Life',
        paragraphs: [
          'Whenever recipes scale up, maps show distances, or unit prices compare snack packs, proportions are at work. Two ratios are proportional if their cross-products are equal or if both simplify to the exact same unit rate.',
        ],
      },
      {
        heading: 'Connecting Fractions, Decimals & Percents',
        paragraphs: [
          'Percent literally means "per hundred." So 35% = 35/100 = 0.35. To find percent change, divide the difference between the new and original values by the ORIGINAL value, then multiply by 100.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Example 1: Solving a Proportion',
        problem: 'A cyclist travels 36 miles in 3 hours. At the same constant speed, how far will she travel in 5 hours?',
        steps: [
          'Find the unit rate: 36 miles ÷ 3 hours = 12 miles per hour.',
          'Multiply the unit rate by 5 hours: 12 × 5 = 60 miles.',
          'Check with proportion: 36/3 = d/5 → 3d = 180 → d = 60.',
        ],
        finalAnswer: '60 miles',
      },
      {
        title: 'Example 2: Percent Discount',
        problem: 'A sketchbook normally costs $24 and is 25% off. What is the sale price before tax?',
        steps: [
          'Convert 25% to a decimal: 0.25 (or fraction 1/4).',
          'Find the discount amount: 0.25 × $24 = $6.',
          'Subtract the discount from the original price: $24 - $6 = $18.',
        ],
        finalAnswer: '$18',
      },
    ],
    reviewCheck: {
      question: 'A notebook price rises from $4.00 to $5.00. What is the percent increase?',
      options: ['10%', '20%', '25%', '80%'],
      correctIndex: 2,
      explanation: 'The increase is $1.00. Dividing by the original price ($4.00) gives 1/4 = 0.25, which is 25%.',
    },
  },
  {
    id: 'math-lesson-3',
    subjectId: 'pre-algebra',
    unitId: 'math-equations-geometry',
    title: 'Two-Step Equations, Inequalities & Coordinate Plane Geometry',
    summary: 'Balance equations step by step, reverse inequality signs when multiplying by negatives, and plot geometric figures.',
    difficulty: 'challenge',
    estimatedMinutes: 16,
    learningObjectives: [
      'Solve two-step linear equations and check solutions by substitution.',
      'Solve and interpret inequalities, including reversing the inequality sign when dividing by a negative number.',
      'Plot ordered pairs in all four quadrants and calculate perimeter, area, and prism volume.',
    ],
    keyVocabulary: [
      { term: 'Inverse Operations', definition: 'Operations that undo each other, such as addition and subtraction or multiplication and division.' },
      { term: 'Quadrant', definition: 'One of the four regions of the coordinate plane separated by the x-axis and y-axis.' },
      { term: 'Inequality', definition: 'A mathematical sentence comparing expressions using <, >, ≤, or ≥.' },
    ],
    sections: [
      {
        heading: 'Balancing Equations & Inequalities',
        paragraphs: [
          'Think of an equation as a balanced scale: whatever you do to one side, you must do to the other. Undo addition or subtraction first, then undo multiplication or division.',
          'Inequalities follow the same steps, with one famous twist: if you multiply or divide both sides by a negative number, flip the inequality symbol (for example, -2x > 10 becomes x < -5).',
        ],
      },
      {
        heading: 'Coordinate Plane & Basic Geometry',
        paragraphs: [
          'An ordered pair (x, y) tells you horizontal movement first (left/right along x), then vertical movement (up/down along y). In geometry, remember Area of a Triangle = (1/2) × base × height, and Circumference of a Circle = π × diameter.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Example 1: Two-Step Equation',
        problem: 'Solve 4n - 7 = 21.',
        steps: [
          'Add 7 to both sides: 4n - 7 + 7 = 21 + 7 → 4n = 28.',
          'Divide both sides by 4: 4n ÷ 4 = 28 ÷ 4 → n = 7.',
          'Check: 4(7) - 7 = 28 - 7 = 21. Correct!',
        ],
        finalAnswer: 'n = 7',
      },
      {
        title: 'Example 2: Inequality with a Negative Coefficient',
        problem: 'Solve -3x + 4 ≤ 19.',
        steps: [
          'Subtract 4 from both sides: -3x ≤ 15.',
          'Divide both sides by -3 and flip the ≤ sign to ≥: x ≥ -5.',
        ],
        finalAnswer: 'x ≥ -5',
      },
    ],
    reviewCheck: {
      question: 'In which quadrant is the point (-6, 4) located?',
      options: ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'],
      correctIndex: 1,
      explanation: 'Points with a negative x-coordinate and a positive y-coordinate lie in Quadrant II (top-left).',
    },
  },

  // ================= ICT =================
  {
    id: 'ict-lesson-1',
    subjectId: 'ict',
    unitId: 'ict-safety-literacy',
    title: 'Online Safety, Privacy & Responsible Communication',
    summary: 'Protect your personal information, spot suspicious links, and communicate respectfully in digital spaces.',
    difficulty: 'foundational',
    estimatedMinutes: 10,
    learningObjectives: [
      'Explain why personal details (address, phone number, school schedule, passwords) should remain private online.',
      'Evaluate online information by checking author expertise, evidence, and date.',
      'Practice respectful digital communication and know how to respond to cyberbullying.',
    ],
    keyVocabulary: [
      { term: 'Personal Information (PII)', definition: 'Details that identify you in real life, such as your full name, home address, phone number, school, or passwords.' },
      { term: 'Phishing', definition: 'A deceptive message pretending to be a trusted person or service to trick you into revealing private info.' },
      { term: 'Digital Footprint', definition: 'The trail of posts, comments, likes, and uploads left behind when you use the internet.' },
    ],
    sections: [
      {
        heading: 'Guard Your Personal Information',
        paragraphs: [
          'Even in friendly games, forums, or group chats, never share private details such as your home address, phone number, school name, real-time location, or passwords. Use strong, unique passphrases and keep accounts private with trusted parent or guardian guidance.',
          'If a message urges you to "click right now or lose your account," pause! Check with a trusted adult before clicking unfamiliar links or downloading attachments.',
        ],
        calloutTitle: 'Privacy & Safety Reminder',
        calloutBody:
          'Never post personal contact info, private photos, or passwords online—even to people who claim to be classmates or support staff. When in doubt, ask a parent, guardian, or teacher.',
        calloutTone: 'safety',
      },
      {
        heading: 'Smart Fact-Checking & Kind Communication',
        paragraphs: [
          'Before trusting an online claim, ask three questions: Who wrote this? What evidence supports it? Do two other reliable sources agree? And remember: behind every username is a real person—write messages you would be proud to say in person.',
        ],
      },
    ],
    reviewCheck: {
      question: 'A pop-up claims you won a free tablet and asks for your home address and password. What is the safest response?',
      options: [
        'Enter only your school address instead',
        'Close the page immediately without entering any personal information',
        'Share the link with friends so they can try it first',
        'Reply asking why they need your password',
      ],
      correctIndex: 1,
      explanation: 'Legitimate contests or services never ask for passwords, and unfamiliar pop-ups requesting personal details are classic phishing attempts.',
    },
  },
  {
    id: 'ict-lesson-2',
    subjectId: 'ict',
    unitId: 'ict-systems-coding',
    title: 'Computing Hardware, Spreadsheets & Coding Basics',
    summary: 'Understand how hardware and software collaborate, organize data with spreadsheets, and write basic coding logic.',
    difficulty: 'grade-level',
    estimatedMinutes: 13,
    learningObjectives: [
      'Distinguish between input, processing, memory/storage, and output hardware.',
      'Use basic spreadsheet formulas such as =SUM() and =AVERAGE() to summarize data.',
      'Explain variables, conditionals (if/else), and loops in introductory programming.',
    ],
    keyVocabulary: [
      { term: 'CPU (Central Processing Unit)', definition: 'The processor chip that executes instructions and calculations in a computer.' },
      { term: 'Algorithm', definition: 'A clear, step-by-step sequence of instructions designed to solve a problem.' },
      { term: 'Conditional', definition: 'A rule (if / else) that tells a program to run different steps depending on whether a condition is true.' },
    ],
    sections: [
      {
        heading: 'Inside a Computing System & Productivity Tools',
        paragraphs: [
          'Every computer follows the Input → Process → Output cycle. Keyboards and microphones send input; the CPU processes instructions using fast temporary RAM and long-term SSD storage; screens and speakers deliver output.',
          'In spreadsheets, cells are named by column letter and row number (like B4). Starting a cell with = tells the spreadsheet to compute a formula, such as =SUM(B2:B6), updating automatically if numbers change.',
        ],
      },
      {
        heading: 'Introductory Coding Concepts',
        paragraphs: [
          'Programs combine three fundamental ideas: Variables store information (like score = 0), Loops repeat steps efficiently without copying code, and Conditionals let programs make decisions (if score >= 10, display "Great job!").',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Tracing a Simple Loop & Conditional',
        problem: 'If total = 0 and a loop repeats 3 times adding 5 each time, what does total equal at the end?',
        steps: [
          'Start: total = 0.',
          'Pass 1: total = 0 + 5 = 5.',
          'Pass 2: total = 5 + 5 = 10.',
          'Pass 3: total = 10 + 5 = 15.',
        ],
        finalAnswer: 'total = 15',
      },
    ],
    reviewCheck: {
      question: 'In a spreadsheet, which formula correctly calculates the total of cells C2 through C8?',
      options: ['SUM(C2:C8)', '=SUM(C2:C8)', '=ADD(C2 to C8)', 'TOTAL=C2:C8'],
      correctIndex: 1,
      explanation: 'Spreadsheet formulas must begin with an equals sign (=), and a range is written with a colon like C2:C8.',
    },
  },

  // ================= EARTH SCIENCE =================
  {
    id: 'sci-lesson-1',
    subjectId: 'earth-science',
    unitId: 'sci-systems-rocks',
    title: 'Earth’s Systems, the Rock Cycle & Plate Tectonics',
    summary: 'See how Earth’s four spheres interact, how rocks transform over geologic time, and why tectonic plates reshape continents.',
    difficulty: 'grade-level',
    estimatedMinutes: 14,
    learningObjectives: [
      'Describe interactions among the geosphere, hydrosphere, atmosphere, and biosphere.',
      'Compare igneous, sedimentary, and metamorphic rocks by how they form.',
      'Explain divergent, convergent, and transform plate boundaries.',
    ],
    keyVocabulary: [
      { term: 'Geosphere', definition: 'All the solid rock, soil, and molten interior layers of Earth.' },
      { term: 'Igneous Rock', definition: 'Rock formed when melted magma or lava cools and solidifies.' },
      { term: 'Plate Tectonics', definition: 'The scientific theory that Earth’s outer shell is divided into moving slabs over the mantle.' },
    ],
    sections: [
      {
        heading: 'Four Interconnected Spheres & The Rock Cycle',
        paragraphs: [
          'Earth works like one giant connected system. Rain (hydrosphere) falls through air (atmosphere), erodes canyon rock (geosphere), and nourishes forest trees (biosphere).',
          'Meanwhile, rocks slowly recycle: heat melts rock into magma that cools into igneous rock; weathering breaks rocks into sand that compacts into sedimentary rock; and intense heat and pressure bake existing rock into metamorphic rock.',
        ],
      },
      {
        heading: 'Moving Plates Shape Our Planet',
        paragraphs: [
          'Slow convection currents in Earth’s warm mantle move tectonic plates just a few centimeters per year. Where plates pull apart (divergent), new crust forms; where they collide (convergent), mountains or volcanoes rise; where they slide past one another (transform), earthquakes occur.',
        ],
      },
    ],
    reviewCheck: {
      question: 'Which type of rock forms from layers of weathered rock particles compacted and cemented over time?',
      options: ['Igneous', 'Sedimentary', 'Metamorphic', 'Magmatic'],
      correctIndex: 1,
      explanation: 'Sedimentary rocks form when weathered sediments settle in layers, compact under weight, and cement together.',
    },
  },
  {
    id: 'sci-lesson-2',
    subjectId: 'earth-science',
    unitId: 'sci-water-weather-space',
    title: 'Water Cycle, Weather vs. Climate, Resources & Solar System',
    summary: 'Trace water through the sky and ground, distinguish daily weather from long-term climate, and tour our solar system.',
    difficulty: 'foundational',
    estimatedMinutes: 13,
    learningObjectives: [
      'Trace evaporation, condensation, precipitation, runoff, and collection in the water cycle.',
      'Contrast short-term weather with long-term regional climate.',
      'Compare renewable and nonrenewable natural resources and list the inner and outer planets.',
    ],
    keyVocabulary: [
      { term: 'Condensation', definition: 'The process where water vapor cools and turns back into tiny liquid droplets forming clouds.' },
      { term: 'Climate', definition: 'The average weather pattern of a region measured over 30 years or more.' },
      { term: 'Renewable Resource', definition: 'A natural resource that can replenish within a human lifetime, such as sunlight or wind.' },
    ],
    sections: [
      {
        heading: 'Water, Weather & Natural Resources',
        paragraphs: [
          'The sun powers the water cycle by warming oceans and lakes into water vapor (evaporation), which cools into clouds (condensation) and returns as rain or snow (precipitation). Remember: weather is what happens outside today; climate is the long-term pattern over decades.',
          'Responsible stewardship means conserving nonrenewable fossil fuels and minerals while expanding renewable sources like solar, wind, and hydroelectric power.',
        ],
      },
      {
        heading: 'Our Solar System',
        paragraphs: [
          'Four small, rocky inner planets—Mercury, Venus, Earth, and Mars—orbit closest to the Sun. Beyond the asteroid belt lie the four giant outer planets: gas giants Jupiter and Saturn, and ice giants Uranus and Neptune.',
        ],
      },
    ],
    reviewCheck: {
      question: 'Which statement accurately describes the difference between weather and climate?',
      options: [
        'Weather is measured over decades, while climate lasts one afternoon.',
        'Weather describes short-term atmospheric conditions, while climate is the long-term average.',
        'Climate only applies to deserts, while weather happens near oceans.',
        'They are exact synonyms with no difference.',
      ],
      correctIndex: 1,
      explanation: 'Weather changes day by day or hour by hour; climate reflects long-term averages across many years.',
    },
  },

  // ================= ENGLISH: LITERATURE =================
  {
    id: 'eng-lit-lesson-1',
    subjectId: 'english',
    unitId: 'eng-literature',
    title: 'Literature: Theme, Plot, Setting & Textual Evidence',
    summary: 'Read closely to uncover central themes, trace plot tension, and support claims with specific evidence from the text.',
    difficulty: 'grade-level',
    estimatedMinutes: 13,
    learningObjectives: [
      'Distinguish a story’s topic from its deeper central theme.',
      'Identify exposition, rising action, climax, falling action, and resolution.',
      'Support an interpretation using direct details and quotes from a passage.',
    ],
    keyVocabulary: [
      { term: 'Theme', definition: 'The central message or insight about life that a story conveys (more than a single word).' },
      { term: 'Setting', definition: 'The time, place, and atmosphere in which a story unfolds.' },
      { term: 'Textual Evidence', definition: 'Specific words, actions, or details from a text used to prove an idea.' },
    ],
    sections: [
      {
        heading: 'Short Reading Passage: "The Lantern in the Greenhouse"',
        paragraphs: [
          'Read this original short scene carefully and notice what the setting and Maya’s choice reveal.',
        ],
        calloutTitle: 'Original Passage',
        calloutBody:
          'Rain drummed against the glass roof of Aunt Clara’s cedar greenhouse. Maya gripped the brass watering can, staring at the rows of drooping violet seedlings. Earlier that afternoon, she had forgotten to close the roof vent before the sudden autumn chill. Now her fingers trembled, tempted to slip back inside the house and blame the wind. Instead, Maya lit the small storm lantern, pulled the sash tight, and began wrapping each clay pot in burlap—one quiet rescue at a time.',
        calloutTone: 'passage',
      },
      {
        heading: 'From Plot Details to Theme',
        paragraphs: [
          'A topic might just be "honesty" or "gardening," whereas a theme is a full idea, such as: "Taking responsibility for a mistake requires courage, even when nobody is watching."',
          'Notice how the evidence supports that theme: Maya is tempted to blame the wind, yet she stays in the cold greenhouse and wraps every pot in burlap.',
        ],
      },
    ],
    reviewCheck: {
      question: 'Which sentence best expresses a theme supported by "The Lantern in the Greenhouse"?',
      options: [
        'Greenhouses are expensive to repair in autumn.',
        'True responsibility means fixing your mistakes rather than making excuses.',
        'Violet seedlings grow fastest during heavy rainstorms.',
        'Lanterns are brighter than electric lights.',
      ],
      correctIndex: 1,
      explanation: 'Maya chooses to repair the harm caused by forgetting the vent instead of hiding or blaming the wind.',
    },
  },
  {
    id: 'eng-lit-lesson-2',
    subjectId: 'english',
    unitId: 'eng-literature',
    title: 'Literature: Character, Point of View & Figurative Language',
    summary: 'Examine how narrator perspective shapes what readers know and how similes, metaphors, and personification bring scenes alive.',
    difficulty: 'grade-level',
    estimatedMinutes: 12,
    learningObjectives: [
      'Compare first-person, third-person limited, and third-person omniscient points of view.',
      'Interpret similes, metaphors, personification, and sensory imagery in context.',
      'Infer character traits from dialogue, inner thoughts, and actions.',
    ],
    keyVocabulary: [
      { term: 'Point of View (POV)', definition: 'The narrative perspective from which a story is told (e.g., first-person "I" vs. third-person "she/he/they").' },
      { term: 'Metaphor', definition: 'A direct comparison saying one thing is another without using "like" or "as".' },
      { term: 'Personification', definition: 'Giving human qualities or actions to non-human objects or ideas.' },
    ],
    sections: [
      {
        heading: 'How Point of View Shapes a Story',
        paragraphs: [
          'In first-person point of view ("I hurried down the hall"), readers experience the narrator’s exact thoughts and blind spots. In third-person limited, the narrator uses "he," "she," or "they" while staying close to one character’s perspective. Third-person omniscient can reveal thoughts from multiple characters.',
        ],
      },
      {
        heading: 'Reading Figurative Language',
        paragraphs: [
          'Authors paint mental pictures with comparisons: a simile uses "like" or "as" ("her laugh rang like silver bells"), while a metaphor blends ideas directly ("the hallway was a river of backpacks"). Personification gives objects life ("the old locker groaned in protest").',
        ],
        calloutTitle: 'Original Practice Lines',
        calloutBody:
          '"The morning fog curled its cool fingers around the bicycle racks, turning the playground into a quiet silver island." Here, fog is personified ("curled its cool fingers") and the playground is compared through a metaphor ("a quiet silver island").',
        calloutTone: 'passage',
      },
    ],
    reviewCheck: {
      question: 'Which phrase is an example of personification?',
      options: [
        'Her backpack was as heavy as a sack of bricks.',
        'The classroom clock glared impatiently at the daydreaming students.',
        'The library was a treasure chest of mysteries.',
        'He ran swiftly toward the bus stop.',
      ],
      correctIndex: 1,
      explanation: '"Glared impatiently" gives a human emotion and action to an inanimate clock.',
    },
  },

  // ================= ENGLISH: GRAMMAR =================
  {
    id: 'eng-gram-lesson-1',
    subjectId: 'english',
    unitId: 'eng-grammar',
    title: 'Grammar: Parts of Speech & Sentence Structure',
    summary: 'Identify the eight parts of speech and build clear simple, compound, and complex sentences without fragments or run-ons.',
    difficulty: 'foundational',
    estimatedMinutes: 12,
    learningObjectives: [
      'Identify nouns, pronouns, verbs, adjectives, adverbs, prepositions, conjunctions, and interjections in context.',
      'Combine independent and dependent clauses into compound and complex sentences.',
      'Fix sentence fragments and comma splices.',
    ],
    keyVocabulary: [
      { term: 'Independent Clause', definition: 'A group of words with a subject and verb that expresses a complete thought.' },
      { term: 'Dependent Clause', definition: 'A clause with a subject and verb that begins with a subordinating word (like "because" or "although") and cannot stand alone.' },
      { term: 'Coordinating Conjunction', definition: 'Connecting words summarized by FANBOYS: for, and, nor, but, or, yet, so.' },
    ],
    sections: [
      {
        heading: 'Parts of Speech in Action',
        paragraphs: [
          'Words earn their part of speech by what they do in a sentence. Adjectives describe nouns ("bright lantern"), while adverbs modify verbs, adjectives, or other adverbs ("worked carefully"). Prepositions show relationships in space or time ("under the desk", "before lunch").',
        ],
      },
      {
        heading: 'Crafting Strong Sentences',
        paragraphs: [
          'A compound sentence joins two independent clauses using a comma plus a FANBOYS conjunction ("I packed my flute, and Maya packed her sketchbook") or a semicolon.',
          'A complex sentence pairs an independent clause with a dependent clause ("Although the rain started early, we still walked to the library"). Never join two complete sentences with only a comma—that creates a comma splice!',
        ],
      },
    ],
    reviewCheck: {
      question: 'Which sentence is punctuated correctly as a compound sentence?',
      options: [
        'Nora finished her essay, she still checked every comma.',
        'Nora finished her essay, yet she still checked every comma.',
        'Because Nora finished her essay, and she checked every comma.',
        'Nora finished her essay yet she still checked, every comma.',
      ],
      correctIndex: 1,
      explanation: 'Two independent clauses can be joined cleanly with a comma followed by a coordinating conjunction like "yet".',
    },
  },
  {
    id: 'eng-gram-lesson-2',
    subjectId: 'english',
    unitId: 'eng-grammar',
    title: 'Grammar: Punctuation, Verb Tense, Agreement & Word Choice',
    summary: 'Master subject-verb agreement, consistent verb tenses, capitalization, apostrophes, and commonly confused words.',
    difficulty: 'grade-level',
    estimatedMinutes: 13,
    learningObjectives: [
      'Match singular and plural subjects with the correct verb form, even when phrases sit in between.',
      'Maintain consistent verb tense within a paragraph.',
      'Use their/there/they’re, its/it’s, and your/you’re accurately.',
    ],
    keyVocabulary: [
      { term: 'Subject-Verb Agreement', definition: 'Making sure a singular subject takes a singular verb and a plural subject takes a plural verb.' },
      { term: 'Apostrophe', definition: 'A punctuation mark used to show possession (Marie’s book) or missing letters in contractions (it’s = it is).' },
      { term: 'Proper Noun', definition: 'A specific name of a person, place, language, or holiday that must be capitalized.' },
    ],
    sections: [
      {
        heading: 'Tricky Subject-Verb Agreement',
        paragraphs: [
          'Prepositional phrases between a subject and verb can be distracting. In "The box of colored pencils belongs on the shelf," the core subject is "box" (singular), not "pencils"—so the verb is "belongs."',
          'Also keep verb tenses steady: if you start telling a story in the past tense, stay in the past tense unless you deliberately shift to a different time.',
        ],
      },
      {
        heading: 'Commonly Confused Words & Capitalization',
        paragraphs: [
          'Remember: "it’s" always means "it is" or "it has," while "its" shows ownership ("The dog wagged its tail"). Similarly, "they’re" = "they are," "there" = a place, and "their" = belonging to them. Always capitalize specific languages (French, English), days, months, and proper titles.',
        ],
      },
    ],
    reviewCheck: {
      question: 'Choose the sentence with both correct subject-verb agreement and correct word usage.',
      options: [
        'The stack of library books are waiting on there table.',
        'The stack of library books is waiting on their table.',
        'The stack of library books is waiting on they’re table.',
        'The stack of library books are waiting on its table.',
      ],
      correctIndex: 1,
      explanation: '"Stack" is singular so it pairs with "is," and "their" correctly shows possession.',
    },
  },

  // ================= MUSIC =================
  {
    id: 'music-lesson-1',
    subjectId: 'music',
    unitId: 'music-notation-rhythm',
    title: 'Rhythm, Meter & Notation Basics',
    summary: 'Read note durations, decode time signatures, and locate pitches on the treble and bass staves.',
    difficulty: 'foundational',
    estimatedMinutes: 11,
    learningObjectives: [
      'Count whole, half, quarter, and eighth notes and rests in 4/4 and 3/4 time.',
      'Explain what the top and bottom numbers of a time signature mean.',
      'Name notes on the lines and spaces of the treble clef staff.',
    ],
    keyVocabulary: [
      { term: 'Time Signature', definition: 'Two stacked numbers at the start of music showing beats per measure (top) and which note gets one beat (bottom).' },
      { term: 'Measure (Bar)', definition: 'A single rhythmic grouping separated by vertical bar lines on a staff.' },
      { term: 'Treble Clef', definition: 'The G clef symbol used for higher-pitched instruments and voices.' },
    ],
    sections: [
      {
        heading: 'Counting Beats & Reading Note Values',
        paragraphs: [
          'In 4/4 time, there are 4 beats in every measure and a quarter note gets 1 beat. A whole note lasts 4 beats, a half note lasts 2 beats, and a pair of eighth notes shares 1 beat ("1-and").',
          'Rests measure silence just as carefully as notes measure sound. Counting quietly ("1, 2, 3, 4") keeps an ensemble locked together.',
        ],
      },
      {
        heading: 'Navigating the Staff',
        paragraphs: [
          'A standard musical staff has 5 lines and 4 spaces. On the treble clef, the spaces from bottom to top spell F-A-C-E, and the lines from bottom to top are E-G-B-D-F ("Every Good Boy Deserves Fruit").',
        ],
      },
    ],
    reviewCheck: {
      question: 'In 4/4 time, how many quarter-note beats equal one half note plus two quarter notes?',
      options: ['2 beats', '3 beats', '4 beats', '6 beats'],
      correctIndex: 2,
      explanation: 'One half note (2 beats) + two quarter notes (1 + 1 = 2 beats) equals 4 beats.',
    },
  },
  {
    id: 'music-lesson-2',
    subjectId: 'music',
    unitId: 'music-expression-listening',
    title: 'Tempo, Dynamics, Instrument Families & Active Listening',
    summary: 'Recognize expressive Italian terms, group orchestral instruments into families, and listen for melody and form.',
    difficulty: 'grade-level',
    estimatedMinutes: 11,
    learningObjectives: [
      'Define core dynamic markings (piano, forte, crescendo) and tempo terms (adagio, andante, allegro).',
      'Classify instruments into strings, woodwinds, brass, and percussion.',
      'Listen actively to identify repeating themes (AB / ABA form).',
    ],
    keyVocabulary: [
      { term: 'Dynamics', definition: 'How loudly or softly music is played, such as p (piano = soft) and f (forte = loud).' },
      { term: 'Tempo', definition: 'The speed of the steady beat, from slow (adagio) to walking pace (andante) to fast (allegro).' },
      { term: 'Crescendo', definition: 'Gradually growing louder over a passage.' },
    ],
    sections: [
      {
        heading: 'Shaping Mood with Tempo & Dynamics',
        paragraphs: [
          'Two musicians can play the exact same notes yet create completely different moods by changing tempo and dynamics. Soft piano chords at a gentle andante speed feel calm and reflective, while bright forte brass at allegro speed sounds celebratory.',
        ],
      },
      {
        heading: 'Listening for Families & Form',
        paragraphs: [
          'Orchestral instruments fall into four families: Strings (violin, cello), Woodwinds (flute, clarinet, oboe), Brass (trumpet, French horn, trombone), and Percussion (timpani, snare drum, marimba). As you listen to a piece, notice when a main melody returns—such as ABA ternary form, where the opening A section returns after a contrasting B section.',
        ],
      },
    ],
    reviewCheck: {
      question: 'Which Italian musical term tells performers to play at a brisk, lively, fast tempo?',
      options: ['Adagio', 'Piano', 'Allegro', 'Diminuendo'],
      correctIndex: 2,
      explanation: 'Allegro indicates a bright, fast tempo; adagio is slow, piano means soft, and diminuendo means getting softer.',
    },
  },

  // ================= FRENCH =================
  {
    id: 'fr-lesson-1',
    subjectId: 'french',
    unitId: 'fr-greetings-pronunciation',
    title: 'French Greetings, Courtesy & Pronunciation Guide',
    summary: 'Greet classmates and teachers politely in French, practice gentle sound guides, and read a short everyday dialogue.',
    difficulty: 'foundational',
    estimatedMinutes: 11,
    learningObjectives: [
      'Use appropriate French greetings for morning, evening, friends, and adults.',
      'Notice helpful pronunciation patterns such as silent final consonants and nasal vowels.',
      'Read and understand a short introductory conversation with English translations.',
    ],
    keyVocabulary: [
      { term: 'Bonjour', definition: 'Hello / Good day (polite for anyone during the day).', pronunciationHint: 'approx. "bohn-zhoor" (soft nasal "on")' },
      { term: 'Merci beaucoup', definition: 'Thank you very much.', pronunciationHint: 'approx. "mehr-see boh-koo"' },
      { term: 'S’il vous plaît', definition: 'Please (polite/formal or plural).', pronunciationHint: 'approx. "seel voo pleh"' },
      { term: 'Comment t’appelles-tu ?', definition: 'What is your name? (informal/to a peer).', pronunciationHint: 'approx. "koh-mahn tah-pel too"' },
    ],
    sections: [
      {
        heading: 'Pronunciation Guidance (Helpful Approximations)',
        paragraphs: [
          'French sounds flow smoothly from syllable to syllable, and final consonants like -s, -t, -d, and -e are often silent (for example, the "s" in "très" and the "t" in "salut" are not pronounced).',
          'Written English approximations like "bohn-zhoor" are helpful starting guides rather than exact matches—listening to native French speakers from different regions is the best way to tune your ear, because sounds like the French "r" and "u" do not have exact English equivalents.',
        ],
      },
      {
        heading: 'Short Dialogue: First Day of French Class',
        paragraphs: [
          'Practice reading both roles aloud:',
        ],
        calloutTitle: 'Dialogue & English Meanings',
        calloutBody:
          'Marie : « Bonjour ! Comment t’appelles-tu ? » (Hello! What is your name?)\nLéo : « Salut ! Je m’appelle Léo. Et toi ? » (Hi! My name is Léo. And you?)\nMarie : « Je m’appelle Marie. Enchantée ! » (My name is Marie. Nice to meet you!)\nLéo : « Enchanté ! À demain ! » (Nice to meet you! See you tomorrow!)',
        calloutTone: 'info',
      },
    ],
    reviewCheck: {
      question: 'Which phrase politely means "Thank you very much" in French?',
      options: ['S’il vous plaît', 'À bientôt', 'Merci beaucoup', 'Je suis désolé'],
      correctIndex: 2,
      explanation: '"Merci beaucoup" means "Thank you very much." "S’il vous plaît" means "please," and "À bientôt" means "See you soon."',
    },
  },
  {
    id: 'fr-lesson-2',
    subjectId: 'french',
    unitId: 'fr-vocab-grammar',
    title: 'Everyday French Vocabulary, Articles & Être / Avoir',
    summary: 'Learn masculine and feminine articles, numbers 1–20, days of the week, and two essential French verbs.',
    difficulty: 'grade-level',
    estimatedMinutes: 13,
    learningObjectives: [
      'Choose le, la, l’, or les and un, une, or des appropriately.',
      'Conjugate être (to be) and avoir (to have) with singular pronouns.',
      'Form simple French sentences about age, school supplies, and favorite days.',
    ],
    keyVocabulary: [
      { term: 'le / la / l’ / les', definition: 'Definite articles meaning "the" (masculine, feminine, before vowel/mute h, and plural).' },
      { term: 'être (je suis, tu es, il/elle est)', definition: 'To be (I am, you are, he/she is).' },
      { term: 'avoir (j’ai, tu as, il/elle a)', definition: 'To have (I have, you have, he/she has — also used for age!).' },
    ],
    sections: [
      {
        heading: 'Nouns Have Grammatical Gender',
        paragraphs: [
          'In French, every noun is paired with either a masculine article (le livre = the book, un crayon = a pencil) or a feminine article (la table = the table, une gomme = an eraser). Learning the article together with every new word makes grammar much easier later!',
        ],
      },
      {
        heading: 'Using Être & Avoir',
        paragraphs: [
          'Unlike English, French uses "avoir" (to have) to express age: "J’ai douze ans" literally means "I have twelve years" (I am twelve years old). Use "être" for descriptions and identity: "Je suis élève" (I am a student) or "Le cours est intéressant" (The class is interesting).',
        ],
      },
    ],
    reviewCheck: {
      question: 'How do you say "I am thirteen years old" naturally in French?',
      options: ['Je suis treize ans.', 'J’ai treize ans.', 'Tu as treize ans.', 'Il est treize ans.'],
      correctIndex: 1,
      explanation: 'French uses the verb "avoir" (j’ai = I have) to state someone’s age: "J’ai treize ans."',
    },
  },

  // ================= BIBLE =================
  {
    id: 'bible-lesson-1',
    subjectId: 'bible',
    unitId: 'bible-texts-genres',
    title: 'Understanding Biblical Texts: Genres, Summary & Interpretation',
    summary: 'Learn how the Bible is organized into literary genres and how readers distinguish what a passage says from how traditions interpret it.',
    difficulty: 'foundational',
    estimatedMinutes: 11,
    learningObjectives: [
      'Identify major literary genres within biblical texts, including narrative, poetry, wisdom, prophecy, and letters.',
      'Distinguish clearly between summarizing a text and offering an interpretation.',
      'Appreciate why Jewish, Catholic, Orthodox, and Protestant traditions organize or read certain books differently.',
    ],
    keyVocabulary: [
      { term: 'Textual Summary', definition: 'Stating objectively who, what, where, and when appear directly in a passage.' },
      { term: 'Interpretation', definition: 'Explaining what a passage means, teaches, or implies beyond a bare plot summary.' },
      { term: 'Wisdom Literature', definition: 'Biblical books such as Proverbs, Job, and Ecclesiastes that explore ethics, choices, and human questions.' },
    ],
    sections: [
      {
        heading: 'A Library of Many Genres',
        paragraphs: [
          'Rather than a single book written in one style, the Bible is a collection of ancient writings spanning historical narrative (such as Exodus or Acts), poetry and songs (Psalms), wisdom sayings (Proverbs), prophetic speeches (Isaiah), Gospels, and letters (Epistles).',
          'Recognizing the genre helps readers read carefully: poetry uses vivid metaphors and parallelism, whereas letters address specific ancient communities.',
        ],
      },
      {
        heading: 'Summary vs. Interpretation Across Traditions',
        paragraphs: [
          'When studying biblical texts academically and respectfully, it helps to separate two steps: First, textual summary asks, "What happens in these verses?" Second, interpretation asks, "What meaning do readers draw from this?"',
          'Different faith communities also arrange the canon differently: for instance, the Hebrew Bible (Tanakh) includes 24 books in three sections (Torah, Nevi’im, Ketuvim), Protestant Bibles list 66 books across Old and New Testaments, and Catholic and Orthodox Bibles include additional deuterocanonical books.',
        ],
      },
    ],
    reviewCheck: {
      question: 'Which statement is a textual summary rather than an interpretation?',
      options: [
        'This story proves everyone should move to a new city.',
        'In Psalm 23, the speaker describes God using the image of a shepherd beside quiet waters.',
        'Every reader agrees this poem is strictly about modern leadership.',
        'This verse is more important than all other poetry.',
      ],
      correctIndex: 1,
      explanation: 'Describing the explicit imagery and speaker in Psalm 23 summarizes what is written in the text without imposing a single interpretation.',
    },
  },
  {
    id: 'bible-lesson-2',
    subjectId: 'bible',
    unitId: 'bible-stories-wisdom',
    title: 'Reading Ruth, Psalms & Parables in Context',
    summary: 'Explore three well-known biblical selections while separating historical context, narrative detail, and diverse traditional reflections.',
    difficulty: 'grade-level',
    estimatedMinutes: 12,
    learningObjectives: [
      'Summarize the main narrative arc of the Book of Ruth.',
      'Recognize Hebrew poetic parallelism in the Book of Psalms.',
      'Explain how parables in the Gospels use everyday comparisons to spark reflection.',
    ],
    keyVocabulary: [
      { term: 'Parallelism', definition: 'A poetic pattern where two lines echo, sharpen, or contrast each other’s idea.' },
      { term: 'Parable', definition: 'A short everyday story told to prompt moral or spiritual reflection.' },
      { term: 'Gleaning', definition: 'An ancient custom described in Leviticus and Ruth where farmers left grain edges for people in need.' },
    ],
    sections: [
      {
        heading: 'The Book of Ruth & The Psalms',
        paragraphs: [
          'In the Book of Ruth (Chapters 1–4), Naomi and her Moabite daughter-in-law Ruth return to Bethlehem during the barley harvest, where Ruth gathers leftover grain (gleaning) in Boaz’s field. Textually, the narrative traces loyalty, grief, and family kindness.',
          'Readers across traditions draw varied emphases from Ruth: Jewish tradition reads Ruth at Shavuot and highlights kindness (chesed) and welcoming the stranger, while Christian traditions also note Ruth’s mention in the genealogy of King David and Jesus.',
        ],
      },
      {
        heading: 'Parables in the Gospels',
        paragraphs: [
          'In the New Testament Gospels (for example, the Parable of the Good Samaritan in Luke 10:25–37), Jesus tells a story about a traveler helped by an unexpected Samaritan neighbor after others pass by. Textually, the story contrasts inaction with practical care; different commentators focus on neighborly compassion, cultural boundaries, or theological meanings.',
        ],
      },
    ],
    reviewCheck: {
      question: 'In the Book of Ruth, why was Ruth able to gather leftover barley in Boaz’s fields?',
      options: [
        'She bought the farm using silver coins.',
        'Ancient gleaning practices allowed people in need to gather fallen grain behind harvesters.',
        'Boaz was a Roman governor.',
        'She planted the seeds herself the week before.',
      ],
      correctIndex: 1,
      explanation: 'The text directly connects Ruth’s gathering to the custom of gleaning behind the harvesters.',
    },
  },

  // ================= PE =================
  {
    id: 'pe-lesson-1',
    subjectId: 'pe',
    unitId: 'pe-fitness',
    title: 'Physical Fitness: Warm-Ups, Hydration & Safe Conditioning',
    summary: 'Build lifelong fitness habits with dynamic warm-ups, smart hydration, and safe bodyweight exercise form.',
    difficulty: 'foundational',
    estimatedMinutes: 10,
    learningObjectives: [
      'Explain why dynamic warm-ups prepare muscles and joints better than cold static stretching.',
      'Monitor hydration before, during, and after activity.',
      'Perform foundational exercises (squats, planks, push-ups) with safe alignment under adult/coach supervision.',
    ],
    keyVocabulary: [
      { term: 'Dynamic Warm-Up', definition: 'Active movements like arm circles, marching, and gentle lunges that raise heart rate gradually.' },
      { term: 'Cool-Down', definition: 'Slowing down movement at the end of exercise paired with gentle stretches.' },
      { term: 'Target Heart Rate Zone', definition: 'A safe, moderate-to-vigorous heart rate range during aerobic activity.' },
    ],
    sections: [
      {
        heading: 'Warm Up, Hydrate, Move Safely',
        paragraphs: [
          'Spend 5 minutes warming up dynamically before running or playing sports so blood flows smoothly to muscles and joints. Drink water regularly before you feel thirsty, especially in warm gyms or outdoors.',
          'During strength exercises, prioritize slow control and good posture over speed or heavy weight. Stop immediately if you feel sharp joint pain or dizziness, and always follow your PE teacher’s or trusted adult’s guidance.',
        ],
        calloutTitle: 'Safety & Supervision',
        calloutBody:
          'Always exercise in a clear space wearing supportive athletic shoes, keep water nearby, and check in with a coach, teacher, or parent/guardian when trying new conditioning routines.',
        calloutTone: 'safety',
      },
    ],
    reviewCheck: {
      question: 'Which activity is best at the very start of a PE session before playing a sport?',
      options: [
        'Sprinting at maximum speed immediately',
        'A 5-minute dynamic warm-up with light jogging and arm circles',
        'Holding extreme stretches on cold muscles for 3 minutes',
        'Skipping water until the next morning',
      ],
      correctIndex: 1,
      explanation: 'Dynamic warm-ups safely raise muscle temperature and prepare joints for movement.',
    },
  },
  {
    id: 'pe-lesson-2',
    subjectId: 'pe',
    unitId: 'pe-badminton',
    title: 'Badminton: Grip, Ready Stance, Serve & Overhead Clear',
    summary: 'Learn the handshake forehand grip, court movement, and clean shuttlecock contact for friendly rallies.',
    difficulty: 'grade-level',
    estimatedMinutes: 10,
    learningObjectives: [
      'Demonstrate the relaxed "handshake" forehand grip.',
      'Describe the ready stance and basic underhand serve rules.',
      'Execute a high, deep overhead clear while keeping safe court spacing.',
    ],
    keyVocabulary: [
      { term: 'Shuttlecock (Birdie)', definition: 'The feathered or synthetic cone-shaped projectile hit across the badminton net.' },
      { term: 'Overhead Clear', definition: 'A high, deep shot sending the shuttlecock toward the back of the opponent’s court.' },
      { term: 'Ready Stance', definition: 'Knees slightly bent, weight on the balls of the feet, racket held up in front.' },
    ],
    sections: [
      {
        heading: 'Grip, Stance & Court Awareness',
        paragraphs: [
          'Hold the racket as if shaking hands with the handle—keep your wrist relaxed rather than squeezing tightly like a frying pan! Stand near the center of your side in a ready stance between shots.',
          'On the underhand serve, strike the shuttlecock below waist height and aim diagonally into the opposite service box. During doubles, communicate clearly with your partner ("Mine!") so rackets never collide.',
        ],
        calloutTitle: 'Court Safety Note',
        calloutBody:
          'Check that court lines are dry, keep stray shuttlecocks off the playing floor so nobody slips, and play under teacher or adult supervision.',
        calloutTone: 'safety',
      },
    ],
    reviewCheck: {
      question: 'During a legal badminton serve, where must the racket make contact with the shuttlecock?',
      options: [
        'Above your head',
        'Behind your back',
        'Below waist height with an underhand motion',
        'After the shuttlecock bounces on the floor',
      ],
      correctIndex: 2,
      explanation: 'In badminton, serves are hit with an underhand motion below waist height without bouncing.',
    },
  },
  {
    id: 'pe-lesson-3',
    subjectId: 'pe',
    unitId: 'pe-table-tennis',
    title: 'Table Tennis: Grip, Footwork & Forehand/Backhand Rallies',
    summary: 'Master the shakehand grip, light side-to-side footwork, and controlled paddle angles over the net.',
    difficulty: 'grade-level',
    estimatedMinutes: 10,
    learningObjectives: [
      'Hold the paddle using a balanced shakehand grip.',
      'Keep serves legal by tossing the ball upward from an open palm.',
      'Adjust paddle angle to return balls cleanly without smashing wildly.',
    ],
    keyVocabulary: [
      { term: 'Shakehand Grip', definition: 'Holding the paddle handle naturally like shaking hands, with index finger resting along the back rubber.' },
      { term: 'Rally', definition: 'A continuous sequence of legal back-and-forth hits across the net.' },
      { term: 'Let', definition: 'A serve that touches the top of the net on the way over and lands legally, replayed without penalty.' },
    ],
    sections: [
      {
        heading: 'Control Comes Before Power',
        paragraphs: [
          'Stand about an arm’s length behind the end line with knees slightly bent. On a serve, rest the ball on a flat open palm behind the end line, toss it straight up, and let it bounce once on your side before crossing the net.',
          'For steady rallies, brush slightly upward through the ball on forehand drives and use short, compact strokes on backhand pushes.',
        ],
        calloutTitle: 'Equipment & Space Safety',
        calloutBody:
          'Keep space clear behind the table so you do not trip while stepping back, and use table tennis paddles safely with adult supervision.',
        calloutTone: 'safety',
      },
    ],
    reviewCheck: {
      question: 'What happens if a table tennis serve clips the top of the net and still lands legally in the receiver’s court?',
      options: [
        'The server immediately loses the point.',
        'The receiver gets two points.',
        'It is called a "let" and the server replays the serve.',
        'The game ends immediately.',
      ],
      correctIndex: 2,
      explanation: 'A serve that touches the net and lands legally is a "let," so the serve is replayed cleanly.',
    },
  },
  {
    id: 'pe-lesson-4',
    subjectId: 'pe',
    unitId: 'pe-swimming',
    title: 'Swimming: Water Safety, Breathing & Stroke Fundamentals',
    summary: 'Learn essential pool safety rules, calm rhythmic breathing, and streamlined freestyle and backstroke form.',
    difficulty: 'foundational',
    estimatedMinutes: 11,
    learningObjectives: [
      'Follow non-negotiable water safety rules—including never swimming without a lifeguard or qualified adult supervision.',
      'Practice relaxed bubble-blowing exhale underwater and side-breath timing on dry land or supervised shallow water.',
      'Describe streamlined body position and steady flutter kick mechanics.',
    ],
    keyVocabulary: [
      { term: 'Streamline', definition: 'Stretching arms straight overhead, ears squeezed gently between arms, to glide smoothly with low water resistance.' },
      { term: 'Flutter Kick', definition: 'Quick, rhythmic alternating kicks initiated from the hips with relaxed ankles.' },
      { term: 'Rhythmic Breathing', definition: 'Exhaling smoothly underwater and turning the head to inhale cleanly without lifting the chin high.' },
    ],
    sections: [
      {
        heading: 'Water Safety Always Comes First',
        paragraphs: [
          'Swimming is fantastic lifelong exercise, and safety rules make every pool session enjoyable. Never enter any pool, lake, or ocean alone—even strong swimmers rely on lifeguards, qualified swim instructors, and active adult supervision.',
          'Walk—never run—on wet pool decks, check water depth markers before entering, and never dive into shallow water.',
        ],
        calloutTitle: 'Important Water Safety Notice',
        calloutBody:
          'App study guides NEVER replace a certified lifeguard, qualified swim instructor, or direct adult supervision. Never practice swimming or water drills alone—only enter the water when a responsible, qualified adult or lifeguard is actively watching.',
        calloutTone: 'safety',
      },
      {
        heading: 'Stroke Mechanics & Breathing Form',
        paragraphs: [
          'In freestyle (front crawl), keep your eyes looking down at the pool floor so your hips float high, kick gently from the hips rather than bending deeply at the knees, and exhale bubbles steadily underwater before turning your ear toward the water to inhale.',
          'In backstroke, keep your chin slightly tucked, look straight up at the ceiling or sky, and maintain steady alternating arm circles and flutter kicks.',
        ],
      },
    ],
    reviewCheck: {
      question: 'Which rule is essential before practicing any swimming skill?',
      options: [
        'Practice alone early in the morning when the pool is quiet',
        'Only swim when a qualified lifeguard, instructor, or actively supervising adult is present',
        'Dive headfirst into shallow water to warm up',
        'Hold your breath continuously without ever exhaling',
      ],
      correctIndex: 1,
      explanation: 'Never swim alone. Qualified lifeguards, instructors, and direct adult supervision are mandatory for safe water activity.',
    },
  },
];
