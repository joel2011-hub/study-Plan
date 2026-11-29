import type { Lesson } from '../../types/study';
import { defineGrade7Lesson } from './lessonBuilder';

export const PRE_ALGEBRA_PART3_LESSONS: Lesson[] = [
  defineGrade7Lesson({
    id: 'math-lesson-u4-2',
    subjectId: 'pre-algebra',
    unitId: 'math-geometry-measurement',
    topicId: 'topic-math-angles-triangles',
    topicTitle: 'Angles, Triangles & 3D Cross-Sections',
    subtopicId: 'sub-math-triangle-cond',
    subtopicTitle: 'Triangle Inequality, Angle Sum & Construction Conditions',
    sequenceOrder: 23,
    progressionStage: 'intermediate',
    standards: ['CCSS.7.G.2'],
    title: 'Triangle Conditions: Side Lengths & Angle Sums',
    summary:
      'Test whether three side lengths can close into a triangle, apply the 180° interior angle sum, and decide when given conditions yield a unique, multiple, or impossible triangle.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Apply the Triangle Side Sum Theorem: the two shortest side lengths must strictly exceed the longest side (a + b > c).',
      'Explain why three interior triangle angles always total 180°.',
      'Determine whether given side/angle measurements define zero triangles, exactly one unique triangle, or infinitely many triangles (CCSS.7.G.2).',
    ],
    prerequisiteKnowledge: [
      'Classifying acute, right, and obtuse angles.',
      'Solving simple linear equations summing to 180°.',
    ],
    keyVocabulary: [
      { term: 'Triangle Side Sum Rule', definition: 'Three segments form a triangle if and only if the sum of any two sides is strictly greater than the third side.' },
      { term: 'Unique Triangle', definition: 'A set of side/angle measurements (e.g., SSS or SAS) that locks down one exact size and shape.' },
    ],
    sections: [
      {
        heading: 'When Three Lengths Fail to Meet',
        paragraphs: [
          'Imagine hinging a 4 cm stick and a 5 cm stick to a 10 cm base. Even stretched completely flat along the base, 4 + 5 = 9 cm stops short of 10 cm—they cannot touch!',
          'Similarly, 4 cm, 5 cm, and 9 cm flatten into a straight line with zero area. Thus the two shorter sides must add up to STRICTLY MORE than the longest side (a + b > c).',
        ],
      },
      {
        heading: 'Unique vs. Multiple Triangles from Angles & Sides',
        paragraphs: [
          'In CCSS.7.G.2, three given side lengths (like 5 cm, 6 cm, 8 cm) always lock into ONE unique triangle. By contrast, three angles summing to 180° (like 60°-60°-60°) produce MANY similar triangles of different sizes—large or tiny—because no side length anchors scale.',
        ],
        calloutTitle: 'Shortcut Check for Side Lengths',
        calloutBody:
          'You only need one check: verify (shortest side + middle side) > longest side. If >, valid triangle!',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Testing Possible Third Side Lengths',
        problem: 'Two sides of a triangle measure 7 in and 11 in. What range of lengths x works for the third side?',
        steps: [
          'Minimum bound: x + 7 > 11 -> x > 4.',
          'Maximum bound: 7 + 11 > x -> x < 18.',
          'Combine both bounds: 4 < x < 18.',
        ],
        finalAnswer: 'Any third side strictly between 4 inches and 18 inches.',
      },
    ],
    realWorldApplications: [
      'Bridge truss engineers lock rigid triangular frames using fixed steel beam lengths (SSS rigidity) because rectangles wobble while triangles hold shape.',
    ],
    commonMistakes: [
      {
        mistake: 'Accepting 3 cm, 7 cm, 10 cm as a triangle because 3 + 7 = 10.',
        correction: 'Equal sums collapse flat onto the base—strictly greater (> 10) is required!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Can sides 6 cm, 9 cm, and 14 cm form a triangle? If a triangle has angles 48° and 72°, find the third angle.',
        hint: 'Check 6 + 9 vs. 14, and subtract 48 + 72 from 180.',
        solution: 'Yes (6 + 9 = 15 > 14); third angle = 180° - 120° = 60°.',
      },
    ],
    independentPractice: [
      { prompt: 'Do 5 ft, 8 ft, and 14 ft form a triangle?', answerKey: 'No (5 + 8 = 13 < 14).' },
      { prompt: 'Does specifying angles 40°, 60°, and 80° determine a unique triangle?', answerKey: 'No; infinitely many scaled triangles exist.' },
    ],
    criticalThinkingQuestions: [
      'Why can no triangle ever contain two obtuse angles?',
    ],
    homework: {
      title: 'Triangle Construction & Conditions Check',
      instructions: 'Sketch or test side triples with paper strips or a ruler.',
      deliverables: [
        'Test 5 sets of side lengths and 3 sets of angles, classifying Zero / Unique / Many.',
      ],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'Which set of measurements ALWAYS creates ONE unique triangle?',
      options: [
        'Angles 50°, 60°, 70°',
        'Sides 4 cm, 5 cm, 10 cm',
        'Sides 6 cm, 8 cm, 10 cm',
        'Angles 90°, 50°, 50°',
      ],
      correctIndex: 2,
      explanation: 'Three valid sides (6 + 8 > 10) lock in one exact unique triangle; 50-60-70 allows many sizes, 4-5-10 fails side sum, and 90-50-50 exceeds 180°.',
    },
    assessmentItems: [
      {
        question: 'Which set of measurements ALWAYS creates ONE unique triangle?',
        options: [
          'Angles 50°, 60°, 70°',
          'Sides 4 cm, 5 cm, 10 cm',
          'Sides 6 cm, 8 cm, 10 cm',
          'Angles 90°, 50°, 50°',
        ],
        correctIndex: 2,
        explanation: 'SSS with 6 + 8 > 10 produces exactly one congruent triangle.',
      },
      {
        question: 'Two sides of a triangle are 5 m and 9 m. Which length CANNOT be the third side?',
        options: ['5 m', '8 m', '13 m', '14 m'],
        correctIndex: 3,
        explanation: '5 + 9 = 14 is not strictly greater than 14, so 14 m collapses flat.',
      },
    ],
    lessonSummary:
      'Triangles require side lengths where two shortest sides exceed the longest side and three interior angles totaling 180°; three valid sides lock one unique shape.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u4-3',
    subjectId: 'pre-algebra',
    unitId: 'math-geometry-measurement',
    topicId: 'topic-math-angles-triangles',
    topicTitle: 'Angles, Triangles & 3D Cross-Sections',
    subtopicId: 'sub-math-cross-sections',
    subtopicTitle: 'Cross-Sections of Right Prisms & Pyramids',
    sequenceOrder: 24,
    progressionStage: 'intermediate',
    standards: ['CCSS.7.G.3'],
    title: 'Cross-Sections of Right Prisms & Pyramids',
    summary:
      'Visualize the 2D plane polygons formed when slicing right rectangular prisms and square/rectangular pyramids horizontally, vertically, or diagonally.',
    difficulty: 'grade-level',
    estimatedMinutes: 14,
    learningObjectives: [
      'Identify the 2D shape created by slicing a right prism or pyramid parallel to its base.',
      'Determine cross-sections produced by vertical cuts perpendicular to the base through faces or vertices (CCSS.7.G.3).',
      'Explain why diagonal cuts can generate trapezoids or higher-sided polygons.',
    ],
    prerequisiteKnowledge: [
      'Distinguishing bases and lateral faces of right prisms vs. pyramids.',
      'Naming 2D polygons (triangle, rectangle, trapezoid, pentagon, hexagon).',
    ],
    keyVocabulary: [
      { term: 'Cross-Section', definition: 'The flat 2D face exposed when a plane slices completely through a 3D solid.' },
      { term: 'Parallel Slice', definition: 'A slice parallel to the base of a prism or pyramid, producing a shape matching the base.' },
      { term: 'Perpendicular Slice', definition: 'A vertical cut at 90° to the base; gives a rectangle in a right prism and a triangle (or trapezoid) in a pyramid.' },
    ],
    sections: [
      {
        heading: 'Horizontal vs. Vertical Slices in Prisms and Pyramids',
        paragraphs: [
          'Slice a loaf of bread (a right rectangular prism) parallel to the end face: every slice matches that exact base rectangle. Slice perpendicular to the base straight down: the cut exposes another rectangle!',
          'In a square pyramid, parallel horizontal cuts shrink toward the apex yet remain squares. Vertical cuts passing cleanly through the top apex reveal triangles—while vertical cuts off-center from the apex reveal trapezoids!',
        ],
      },
      {
        heading: 'Counting Crossed Faces for Diagonal Cuts',
        paragraphs: [
          'Every time a flat blade passes through one flat face of a solid, it draws one straight edge on the cross-section. Slice diagonally through 5 faces of a cube, and you reveal a pentagon; slice through all 6 faces, and you uncover a regular hexagon!',
        ],
        calloutTitle: 'Faces Cut = Polygon Sides',
        calloutBody:
          'Count how many flat faces of the 3D solid the slicing plane touches—that count tells you how many sides the 2D cross-section has!',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Predicting Pyramid Cross-Sections',
        problem: 'A square pyramid is sliced (a) parallel to its base and (b) vertically directly through its apex and opposite base edges. Name both shapes.',
        steps: [
          'Parallel to the square base: cross-section is a smaller square.',
          'Vertically straight through the apex down to the base: crosses two opposite lateral triangles and the square base -> 3 faces -> a triangle.',
        ],
        finalAnswer: '(a) Square; (b) Triangle.',
      },
    ],
    realWorldApplications: [
      'Medical MRI and CT scanners build 3D internal organ images by stacking thin 2D cross-sectional slices.',
      'Geologists examine vertical mountain cross-sections to inspect rock strata folding.',
    ],
    commonMistakes: [
      {
        mistake: 'Thinking a vertical slice through a cube or rectangular prism makes a triangle.',
        correction: 'Only a diagonal cut slicing off a corner creates a triangle; a vertical perpendicular slice stays a rectangle.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'What cross-section is made by slicing a right triangular prism parallel to its triangular base?',
        hint: 'Parallel slices in prisms mirror the base identically.',
        solution: 'A triangle congruent to the base.',
      },
    ],
    independentPractice: [
      { prompt: 'Name the cross-section of a cylinder sliced parallel to its circular bases.', answerKey: 'Circle' },
      { prompt: 'Can slicing a right triangular prism perpendicular to its triangular base produce a rectangle?', answerKey: 'Yes (cutting straight along its rectangular lateral faces).' },
    ],
    criticalThinkingQuestions: [
      'Why is it impossible to slice a cube with a flat plane to produce a heptagon (7 sides)?',
    ],
    homework: {
      title: '3D Slicing Sketch Log',
      instructions: 'Sketch 3 solids and shade the cut plane cleanly.',
      deliverables: [
        'Draw horizontal, vertical, and angled cuts on a rectangular prism and a square pyramid.',
      ],
      estimatedMinutes: 14,
    },
    reviewCheck: {
      question: 'A square pyramid is sliced vertically through its top vertex (apex), perpendicular to the square base. What 2D cross-section is formed?',
      options: ['Square', 'Rectangle', 'Triangle', 'Pentagon'],
      correctIndex: 2,
      explanation: 'A vertical cut through the apex meets the pyramid at a single top point and widens linearly down to the base, forming a triangle.',
    },
    assessmentItems: [
      {
        question: 'A square pyramid is sliced vertically through its top vertex (apex), perpendicular to the square base. What 2D cross-section is formed?',
        options: ['Square', 'Rectangle', 'Triangle', 'Pentagon'],
        correctIndex: 2,
        explanation: 'Passing through the apex narrows the top to a vertex, creating a triangular slice.',
      },
      {
        question: 'Which 2D shape results from slicing a right triangular prism perpendicular to its triangular base?',
        options: ['Triangle', 'Rectangle', 'Pentagon', 'Circle'],
        correctIndex: 1,
        explanation: 'Perpendicular cuts through a right prism slice down the height at constant width, making a rectangle.',
      },
    ],
    lessonSummary:
      'Parallel slices mirror a solid’s base, perpendicular prism cuts yield rectangles, pyramid apex cuts yield triangles, and counting intersected faces predicts polygon sides.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u4-4',
    subjectId: 'pre-algebra',
    unitId: 'math-geometry-measurement',
    topicId: 'topic-math-circles-volume',
    topicTitle: 'Circles, Composite Area, Surface Area & Volume',
    subtopicId: 'sub-math-circles',
    subtopicTitle: 'Circumference & Area of Circles',
    sequenceOrder: 25,
    progressionStage: 'intermediate',
    standards: ['CCSS.7.G.4'],
    title: 'Circumference & Area of Circles',
    summary:
      'Relate radius, diameter, pi, circumference (C = 2πr = πd), and area (A = πr^2) to solve exact and rounded circle problems including semicircles.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'State why pi = C/d holds constant across circles of every size (CCSS.7.G.4).',
      'Compute circumference (C = πd or 2πr) and area (A = πr^2) leaving answers both in terms of π and approximated with 3.14 or 22/7.',
      'Find perimeters and areas of semicircles and quarter-circles accurately.',
    ],
    prerequisiteKnowledge: [
      'Squaring numbers (r^2 = r × r).',
      'Solving simple one-step equations dividing by π.',
    ],
    keyVocabulary: [
      { term: 'Pi (π)', definition: 'The constant ratio of any circle’s circumference to its diameter, approximately 3.14 or 22/7.' },
      { term: 'Circumference', definition: 'The perimeter distance around the outside of a circle (C = πd = 2πr).' },
      { term: 'Circle Area', definition: 'Square units inside a circle (A = πr^2); always uses radius squared, never diameter.' },
    ],
    sections: [
      {
        heading: 'Do Not Confuse 2πr with πr^2!',
        paragraphs: [
          'Circumference is a 1D length around the edge (units like cm or ft), calculated with C = 2πr = πd. Area fills 2D square space inside (units^2 like cm^2), calculated with A = πr^2.',
          'Whenever a problem gives diameter d, immediately divide by 2 to record r = d/2 before computing A = πr^2.',
        ],
      },
      {
        heading: 'Watch Out for Semicircle Perimeters',
        paragraphs: [
          'The area of a semicircle is simply (1/2)πr^2. However, its PERIMETER is half the curved circumference PLUS the straight diameter cut across the bottom: P = πr + d!',
        ],
        calloutTitle: 'Radius Before Area Formula',
        calloutBody:
          'When given diameter d = 10 in, pause and write r = 5 in FIRST so you compute π(5^2) = 25π instead of π(10^2) = 100π!',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Comparing Exact vs. Approximate Circle Area',
        problem: 'A circular pizza has a 14-inch diameter. Find its area in terms of π and using π ≈ 22/7.',
        steps: [
          'Find radius: r = 14 ÷ 2 = 7 inches.',
          'Exact area: A = π(7)^2 = 49π in^2.',
          'Approximation with 22/7: A ≈ (22/7) × 49 = 22 × 7 = 154 in^2.',
        ],
        finalAnswer: '49π in^2 (≈ 154 in^2)',
      },
    ],
    realWorldApplications: [
      'Athletic track designers compute semicircular curve lengths using C = πd to stagger lane starting blocks fairly.',
    ],
    commonMistakes: [
      {
        mistake: 'Evaluating πr^2 by doubling r (2r) instead of squaring r (r × r).',
        correction: '6^2 means 6 × 6 = 36, NOT 12!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'A circular pond has circumference 31.4 m (use π ≈ 3.14). Find its diameter and radius.',
        hint: 'Solve C = πd for d.',
        solution: 'd = 31.4 ÷ 3.14 = 10 m; r = 5 m.',
      },
    ],
    independentPractice: [
      { prompt: 'Find exact circumference and area of a circle with r = 6 cm.', answerKey: 'C = 12π cm; A = 36π cm^2' },
      { prompt: 'Find the perimeter of a semicircle with diameter 8 ft (use π ≈ 3.14).', answerKey: '0.5(3.14)(8) + 8 = 12.56 + 8 = 20.56 ft' },
    ],
    criticalThinkingQuestions: [
      'If a 12-inch pizza costs $12 and a 16-inch pizza costs $18, which gives more square inches of pizza per dollar?',
    ],
    homework: {
      title: 'Circle Circumference & Area Investigation',
      instructions: 'Label r and d at the top of every problem before substituting.',
      deliverables: [
        'Compute both exact (π) and decimal (3.14) answers for 5 circle/semicircle items.',
      ],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'A circular garden has a diameter of 12 feet. What is its area in terms of π?',
      options: ['12π ft^2', '24π ft^2', '36π ft^2', '144π ft^2'],
      correctIndex: 2,
      explanation: 'r = 12 ÷ 2 = 6 ft, so A = π(6^2) = 36π ft^2.',
    },
    assessmentItems: [
      {
        question: 'A circular garden has a diameter of 12 feet. What is its area in terms of π?',
        options: ['12π ft^2', '24π ft^2', '36π ft^2', '144π ft^2'],
        correctIndex: 2,
        explanation: 'Half of 12 is r = 6; 6^2 = 36, giving 36π ft^2.',
      },
      {
        question: 'How much distance does a bike wheel of radius 10 in roll in 1 full rotation (π ≈ 3.14)?',
        options: ['31.4 in', '62.8 in', '314 in', '20 in'],
        correctIndex: 1,
        explanation: '1 full rotation equals circumference C = 2π(10) = 20(3.14) = 62.8 in.',
      },
    ],
    lessonSummary:
      'Circle circumference measures 1D distance around the edge via πd = 2πr, while 2D interior area uses radius squared in A = πr^2.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u4-5',
    subjectId: 'pre-algebra',
    unitId: 'math-geometry-measurement',
    topicId: 'topic-math-circles-volume',
    topicTitle: 'Circles, Composite Area, Surface Area & Volume',
    subtopicId: 'sub-math-composite-2d',
    subtopicTitle: 'Area & Perimeter of Composite 2D Figures',
    sequenceOrder: 26,
    progressionStage: 'advanced',
    standards: ['CCSS.7.G.6'],
    title: 'Area & Perimeter of Composite 2D Figures',
    summary:
      'Decompose complex L-shapes, trapezoids, and stadium windows into triangles, rectangles, and semicircles to compute total area and outer perimeter.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Split irregular polygons into non-overlapping rectangles, triangles, parallelograms, and trapezoids to sum area (CCSS.7.G.6).',
      'Use subtraction ("whole shape minus cutout hole") cleanly for shaded region problems.',
      'Calculate outer perimeter accurately by excluding internal dashed dividing lines.',
    ],
    prerequisiteKnowledge: [
      'Area formulas: Rectangle (bh), Triangle (1/2 bh), Trapezoid (1/2 (b1 + b2)h), Circle (πr^2).',
    ],
    keyVocabulary: [
      { term: 'Composite Figure', definition: 'A 2D shape built by combining or cutting away two or more simpler geometric figures.' },
      { term: 'Subtraction Method', definition: 'Computing shaded area by finding the large enclosing region minus unshaded cutouts.' },
    ],
    sections: [
      {
        heading: 'Addition Decomposition vs. Cutout Subtraction',
        paragraphs: [
          'Two clean methods simplify almost every composite figure: (1) Partition the figure into rectangles/triangles/semicircles and ADD areas, or (2) Box the whole shape in a large rectangle and SUBTRACT the missing corners or center hole.',
          'Always verify missing side lengths by subtracting opposite parallel segments before calculating triangle heights or rectangle widths.',
        ],
      },
      {
        heading: 'Perimeter Only Walks the Outer Fence!',
        paragraphs: [
          'When adding a semicircle onto a rectangle’s end (like an arched Norman window), include that internal dashed diameter inside AREA calculations, but DO NOT add internal dotted lines when walking around the OUTER perimeter!',
        ],
        calloutTitle: 'Trace the Outside Edge',
        calloutBody:
          'When finding perimeter, trace the outer boundary with a finger and label every single edge length—never include interior cut lines!',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Window Area (Rectangle + Semicircle)',
        problem: 'An arched window consists of a 4 ft wide by 6 ft tall rectangle topped by a semicircle of diameter 4 ft. Find total glass area (π ≈ 3.14).',
        steps: [
          'Rectangle area: 4 × 6 = 24 ft^2.',
          'Semicircle radius: 4 ÷ 2 = 2 ft.',
          'Semicircle area: 0.5 × 3.14 × 2^2 = 0.5 × 3.14 × 4 = 6.28 ft^2.',
          'Total area: 24 + 6.28 = 30.28 ft^2.',
        ],
        finalAnswer: '30.28 ft^2',
      },
    ],
    realWorldApplications: [
      'Flooring installers split L-shaped hallways and kitchens into rectangles to order exact square footage of hardwood planks.',
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting the 1/2 in triangle area (1/2 bh) or semicircle area (1/2 πr^2).',
        correction: 'Triangles are half a rectangle and semicircles are half a circle—never skip the 1/2 factor!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'A 10 m by 8 m rectangular lawn has a rectangular flowerbed 4 m by 3 m cut from its center. Find the remaining grass area.',
        hint: 'Subtract the inner rectangle area from the outer rectangle area.',
        solution: '(10 × 8) - (4 × 3) = 80 - 12 = 68 m^2.',
      },
    ],
    independentPractice: [
      { prompt: 'Find the area of a triangle with base 9 cm and height 6 cm sitting on top of a 9 cm square.', answerKey: '81 + 27 = 108 cm^2' },
      { prompt: 'Find the area of a trapezoid with bases 7 ft and 11 ft and height 4 ft.', answerKey: '0.5 × (7 + 11) × 4 = 36 ft^2' },
    ],
    criticalThinkingQuestions: [
      'Does splitting an L-shape horizontally vs. vertically ever change its total area? Explain why.',
    ],
    homework: {
      title: 'Composite Figures Workshop',
      instructions: 'Sketch dividing lines lightly and label each sub-shape Area A, Area B.',
      deliverables: [
        'Solve 4 composite area/perimeter figures including at least one shaded-cutout problem.',
      ],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'A circular mirror of radius 3 in is glued centered onto a square wooden board of side 8 in. What area of wood remains visible around the mirror (π ≈ 3.14)?',
      options: ['35.74 in^2', '54.58 in^2', '28.26 in^2', '45.16 in^2'],
      correctIndex: 0,
      explanation: 'Square = 8^2 = 64 in^2; circle = 3.14 × 3^2 = 28.26 in^2; visible = 64 - 28.26 = 35.74 in^2.',
    },
    assessmentItems: [
      {
        question: 'A circular mirror of radius 3 in is glued centered onto a square wooden board of side 8 in. What area of wood remains visible around the mirror (π ≈ 3.14)?',
        options: ['35.74 in^2', '54.58 in^2', '28.26 in^2', '45.16 in^2'],
        correctIndex: 0,
        explanation: '64 - 28.26 = 35.74 in^2.',
      },
      {
        question: 'When computing perimeter of a shape made by attaching a triangle onto one side of a rectangle, you should:',
        options: [
          'Add all sides of both shapes including the shared seam',
          'Add only the outer boundary segments',
          'Multiply height by base',
          'Double the area',
        ],
        correctIndex: 1,
        explanation: 'Perimeter traces only the outside edge, omitting shared internal edges.',
      },
    ],
    lessonSummary:
      'Composite figures simplify cleanly by partitioning into non-overlapping standard polygons or subtracting cutouts, while outer perimeter omits interior cut lines.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u4-6',
    subjectId: 'pre-algebra',
    unitId: 'math-geometry-measurement',
    topicId: 'topic-math-circles-volume',
    topicTitle: 'Circles, Composite Area, Surface Area & Volume',
    subtopicId: 'sub-math-sa-vol',
    subtopicTitle: 'Surface Area & Volume of Prisms & Pyramids',
    sequenceOrder: 27,
    progressionStage: 'advanced',
    standards: ['CCSS.7.G.6'],
    title: 'Surface Area & Volume of Prisms & Pyramids',
    summary:
      'Unfold 2D nets to calculate surface area of prisms and pyramids and use V = B · h (and V = 1/3 B · h) to compute interior volume in cubic units.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Compute total surface area of rectangular prisms, triangular prisms, and square pyramids by summing face areas from nets.',
      'Calculate volume of any right prism using V = B · h (where B is Base Area, not base edge length).',
      'Apply V = (1/3) B · h for pyramids and distinguish surface area (square units) from volume (cubic units).',
    ],
    prerequisiteKnowledge: [
      'Areas of rectangles and triangles.',
      'Distinguishing bases from lateral faces in triangular prisms.',
    ],
    keyVocabulary: [
      { term: 'Surface Area (SA)', definition: 'The sum of the areas of ALL outer 2D faces of a 3D figure, measured in square units.' },
      { term: 'Volume (V)', definition: 'The 3D space inside a solid measured in cubic units; for prisms V = Base Area (B) × Height (h).' },
      { term: 'Net', definition: 'A 2D flattened pattern showing every face of a 3D solid unfolded.' },
    ],
    sections: [
      {
        heading: 'Using Nets So No Face Is Ever Forgotten',
        paragraphs: [
          'A triangular prism has FIVE faces: 2 identical triangles (bases) plus 3 rectangular sides! Unfolding a prism or pyramid into a labeled net prevents missing faces.',
          'For a rectangular prism of dimensions l, w, h, opposite faces match in three pairs: SA = 2lw + 2lh + 2wh.',
        ],
      },
      {
        heading: 'Big B Means Base AREA in V = B · h',
        paragraphs: [
          'In CCSS.7.G.6, capital B in V = B · h always stands for the AREA of the base polygon, while h is the perpendicular distance connecting the two parallel bases! For a triangular prism lying on its rectangular side, the triangle is STILL the base!',
          'A pyramid with identical base B and height h holds exactly one-third the prism’s volume: V = (1/3)Bh.',
        ],
        calloutTitle: 'Check Units: Squared vs. Cubed',
        calloutBody:
          'Wrapping paper / paint covers Surface Area (units^2). Filling water / sand fills Volume (units^3).',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Triangular Prism Volume & Surface Area',
        problem: 'A right triangular prism has right-triangle bases with legs 6 cm and 8 cm (hypotenuse 10 cm) and prism length h = 12 cm. Find Volume and Surface Area.',
        steps: [
          'Triangle base area B = 0.5 × 6 × 8 = 24 cm^2.',
          'Volume V = B · h = 24 × 12 = 288 cm^3.',
          'Surface Area = 2 triangle bases (2 × 24 = 48) + 3 rectangular lateral faces (6×12 + 8×12 + 10×12 = 72 + 96 + 120 = 288).',
          'Total SA = 48 + 288 = 336 cm^2.',
        ],
        finalAnswer: 'Volume = 288 cm^3; Surface Area = 336 cm^2.',
      },
    ],
    realWorldApplications: [
      'Shipping companies minimize cardboard Surface Area per package while protecting required interior product Volume.',
    ],
    commonMistakes: [
      {
        mistake: 'Assuming all 3 rectangular faces of a triangular prism have equal width.',
        correction: 'Each rectangle’s width matches one edge of the triangle—compute all three individually unless the triangle is equilateral!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Find the volume of a cube with edge length 5 in, and its surface area.',
        hint: 'Volume = 5^3; Surface Area = 6 identical squares of 5^2.',
        solution: 'V = 125 in^3; SA = 6 × 25 = 150 in^2.',
      },
    ],
    independentPractice: [
      { prompt: 'Find SA and V of a box 4 m × 3 m × 10 m.', answerKey: 'SA = 2(12 + 40 + 30) = 164 m^2; V = 120 m^3.' },
      { prompt: 'Find volume of a square pyramid with base edge 6 cm and height 9 cm.', answerKey: 'V = (1/3)(36)(9) = 108 cm^3.' },
    ],
    criticalThinkingQuestions: [
      'Two boxes both hold V = 24 cm^3 (1×2×12 vs. 2×3×4). Which uses LESS cardboard surface area, and why does that matter in shipping?',
    ],
    homework: {
      title: '3D Packaging Surface Area & Volume Lab',
      instructions: 'Sketch the unfolded net for each solid before summing faces.',
      deliverables: [
        'Compute both SA and V for one rectangular prism, one triangular prism, and one square pyramid.',
      ],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'A right prism has a triangular base of area 18 in^2 and a height of 7 in. What is its volume?',
      options: ['25 in^3', '42 in^3', '126 in^3', '252 in^3'],
      correctIndex: 2,
      explanation: 'V = B · h = 18 × 7 = 126 in^3.',
    },
    assessmentItems: [
      {
        question: 'A right prism has a triangular base of area 18 in^2 and a height of 7 in. What is its volume?',
        options: ['25 in^3', '42 in^3', '126 in^3', '252 in^3'],
        correctIndex: 2,
        explanation: 'Base area B = 18 multiplied by prism height h = 7 gives 126 in^3.',
      },
      {
        question: 'What is the surface area of a cube with side length 4 cm?',
        options: ['16 cm^2', '64 cm^2', '96 cm^2', '24 cm^2'],
        correctIndex: 2,
        explanation: '6 faces × (4 × 4) = 6 × 16 = 96 cm^2.',
      },
    ],
    lessonSummary:
      'Surface area unfolds a 3D solid into a 2D net to sum outer face areas in square units, while prism volume multiplies base area B by height h in cubic units.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u4-7',
    subjectId: 'pre-algebra',
    unitId: 'math-geometry-measurement',
    topicId: 'topic-math-circles-volume',
    topicTitle: 'Circles, Composite Area, Surface Area & Volume',
    subtopicId: 'sub-math-u4-revision',
    subtopicTitle: 'Unit 4 Geometry & Measurement Revision Prep',
    sequenceOrder: 28,
    progressionStage: 'revision',
    standards: ['CCSS.7.G.2', 'CCSS.7.G.4', 'CCSS.7.G.5', 'CCSS.7.G.6'],
    title: 'Unit 4 Geometry & Measurement Revision Prep',
    summary:
      'Synthesize CCSS 7.G skills: angle equations, triangle side/angle theorems, cross-sections, circle formulas, composite figures, surface area, and prism volume.',
    difficulty: 'grade-level',
    estimatedMinutes: 18,
    learningObjectives: [
      'Select and apply exact Grade 7 geometry formulas without mixing up circumference vs. area or surface area vs. volume.',
      'Combine algebraic equation solving cleanly with geometric properties.',
    ],
    prerequisiteKnowledge: [
      'Completion of Topics 1 and 2 in Unit 4.',
    ],
    keyVocabulary: [
      { term: 'Linear vs Square vs Cubic Units', definition: 'Lengths/perimeters use units^1; areas/surface areas use units^2; volumes use units^3.' },
    ],
    sections: [
      {
        heading: 'Unit 4 Formula Quick-Verify Sheet',
        paragraphs: [
          'Keep five Grade 7 geometry truths front and center: (1) Vertical angles match, linear pairs total 180°, complementary total 90°. (2) Triangle sum = 180° and short + short > long. (3) C = πd and A = πr^2 (always half diameter first!). (4) Composite cutouts subtract hole area. (5) Prism V = Bh and SA sums every unfolded face.',
        ],
      },
      {
        heading: 'Checking Dimensional Sanity',
        paragraphs: [
          'Before finalizing any geometry answer, look at your units and magnitude: if a box holds 240 cm^3, surface area cannot be smaller than one face!',
        ],
        calloutTitle: 'Radius vs Diameter Trap Check',
        calloutBody:
          'Circle questions deliberately give diameter half the time. Highlight "radius" or "diameter" before touching π!',
        calloutTone: 'safety',
      },
    ],
    workedExamples: [
      {
        title: 'Multi-Standard Unit 4 Synthesis',
        problem: 'A circular fish pond has circumference 18π ft. Find its area in terms of π.',
        steps: [
          'From C = πd = 18π, diameter d = 18 ft.',
          'Find radius: r = 18 ÷ 2 = 9 ft.',
          'Compute area: A = π(9^2) = 81π ft^2.',
        ],
        finalAnswer: '81π ft^2',
      },
    ],
    realWorldApplications: [
      'Landscape architects combine angle slopes, circular patio areas, and soil volume cubic yards in park designs.',
    ],
    commonMistakes: [
      {
        mistake: 'Using diameter directly in πr^2 or skipping 1/2 in triangular prism bases.',
        correction: 'Always write r = d/2 and B = (1/2)bh explicitly before multiplying.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'An equilateral triangle’s angles are labeled (2x + 10)° each. Find x.',
        hint: 'Each angle in an equilateral triangle is 60° (or 3(2x + 10) = 180).',
        solution: '2x + 10 = 60 -> 2x = 50 -> x = 25.',
      },
    ],
    independentPractice: [
      { prompt: 'Do sides 8 in, 8 in, and 16 in form a triangle?', answerKey: 'No (8 + 8 = 16, not strictly greater than 16).' },
      { prompt: 'Find volume of a rectangular prism 2.5 ft × 4 ft × 6 ft.', answerKey: '60 ft^3' },
    ],
    criticalThinkingQuestions: [
      'If you double every edge length of a cube, how does its surface area scale vs. its volume?',
    ],
    homework: {
      title: 'Unit 4 Mixed Geometry Study Sheet',
      instructions: 'Write the formula used before substituting numbers on every item.',
      deliverables: [
        'Solve 8 mixed Unit 4 problems across 7.G.2–6.',
      ],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'A circle has circumference 10π meters. What is its area in terms of π?',
      options: ['5π m^2', '25π m^2', '100π m^2', '20π m^2'],
      correctIndex: 1,
      explanation: 'd = 10 -> r = 5 -> A = π(5^2) = 25π m^2.',
    },
    assessmentItems: [
      {
        question: 'A circle has circumference 10π meters. What is its area in terms of π?',
        options: ['5π m^2', '25π m^2', '100π m^2', '20π m^2'],
        correctIndex: 1,
        explanation: 'Radius is 5, so area = 25π m^2.',
      },
      {
        question: 'Two supplementary angles are (3x)° and (6x)°. Find the smaller angle.',
        options: ['20°', '60°', '120°', '30°'],
        correctIndex: 1,
        explanation: '9x = 180 -> x = 20 -> smaller angle = 3(20) = 60°.',
      },
    ],
    lessonSummary:
      'Unit 4 geometry combines algebraic equations with angle laws, triangle conditions, circular measurement, 2D decomposition, and 3D surface area and volume.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u5-1',
    subjectId: 'pre-algebra',
    unitId: 'math-statistics-probability',
    topicId: 'topic-math-sampling-data',
    topicTitle: 'Random Sampling & Comparing Data Distributions',
    subtopicId: 'sub-math-random-samples',
    subtopicTitle: 'Populations, Random Sampling & Valid Inferences',
    sequenceOrder: 29,
    progressionStage: 'beginner',
    standards: ['CCSS.7.SP.1'],
    title: 'Populations, Random Sampling & Valid Inferences',
    summary:
      'Distinguish populations from samples, evaluate whether sampling methods are random or biased, and scale sample proportions to make valid population predictions.',
    difficulty: 'foundational',
    estimatedMinutes: 14,
    learningObjectives: [
      'Distinguish a full population from a subset sample (CCSS.7.SP.1).',
      'Identify biased vs. representative simple random samples in school and city surveys.',
      'Use proportional reasoning on representative samples to estimate whole-population counts (CCSS.7.SP.2).',
    ],
    prerequisiteKnowledge: [
      'Setting up and solving proportions.',
      'Percent of a whole number.',
    ],
    keyVocabulary: [
      { term: 'Population', definition: 'The entire group about which information or predictions are desired.' },
      { term: 'Random Sample', definition: 'A subset chosen so every member of the population has an equal chance of selection.' },
      { term: 'Sampling Bias', definition: 'Systematic distortion occurring when one subgroup is overrepresented or excluded (e.g., polling only basketball fans about school sports funding).' },
    ],
    sections: [
      {
        heading: 'Why Randomness Beats Convenience',
        paragraphs: [
          'Surveying every resident in a city (a census) takes enormous time and cost, so researchers study a smaller sample. However, surveying ONLY students standing in the band hallway about whether school money should buy more instruments introduces strong sampling bias.',
          'A valid sample gives EVERY student an equal chance—for example, drawing 60 ID numbers randomly from the school’s full enrollment roster.',
        ],
      },
      {
        heading: 'Using Samples to Predict Populations (CCSS.7.SP.2)',
        paragraphs: [
          'Once a sample is truly random and unbiased, scale its ratio up proportionally! If 18 out of 50 randomly surveyed Grade 7 students walk to school, in a class of 300 seventh graders we predict (18/50) × 300 = 108 walkers.',
        ],
        calloutTitle: 'Check Who Is Excluded!',
        calloutBody:
          'To test any survey for bias, ask: "Who in the whole population had zero chance of being asked?"',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Detecting Bias & Making Predictions',
        problem: 'In a factory quality check, an inspector randomly pulls 40 lightbulbs across all assembly shifts and finds 3 defective. If 2,000 bulbs are made today, predict how many will be defective.',
        steps: [
          'Confirm method is random across all shifts (unbiased).',
          'Set up proportion: 3 / 40 = x / 2,000.',
          'Multiply: x = (3 / 40) × 2,000 = 150 defective bulbs.',
        ],
        finalAnswer: 'About 150 defective bulbs.',
      },
    ],
    realWorldApplications: [
      'Election pollsters and wildlife biologists (mark-and-recapture counts) estimate millions from carefully randomized small samples.',
    ],
    commonMistakes: [
      {
        mistake: 'Assuming a huge sample size fixes a biased method.',
        correction: 'Asking 5,000 people leaving a pizza shop whether they like pizza still fails to represent the whole town!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Is asking the first 20 students arriving at library tutoring biased if predicting average homework hours for ALL students?',
        hint: 'Are library visitors typical of everyone?',
        solution: 'Biased—students arriving early to library tutoring likely study more than average.',
      },
    ],
    independentPractice: [
      { prompt: 'In a random sample of 80 town households, 22 compost scraps. Predict how many of 1,600 town households compost.', answerKey: '440 households' },
      { prompt: 'Give one unbiased way to sample 30 students out of 450 in a middle school.', answerKey: 'Assign every student 1–450 and select 30 via random number generator.' },
    ],
    criticalThinkingQuestions: [
      'Why do multiple random samples of 50 students from the same school give slightly different percentages (e.g., 34%, 38%, 32%)?',
    ],
    homework: {
      title: 'Survey Bias & Population Inference Practice',
      instructions: 'Identify bias sources and calculate scaled population estimates.',
      deliverables: [
        'Classify 4 survey designs as Representative or Biased with 1 sentence each, plus 2 inference proportions.',
      ],
      estimatedMinutes: 14,
    },
    reviewCheck: {
      question: 'Which sampling method best represents ALL 600 students in a middle school when choosing cafeteria menu items?',
      options: [
        'Asking the first 30 students in the pizza line',
        'Polling all members of the varsity track team',
        'Using a computer to randomly select 50 student ID numbers from the full roster',
        'Posting an optional survey link inside the chess club room',
      ],
      correctIndex: 2,
      explanation: 'Selecting randomly from the entire student roster gives every student an equal chance.',
    },
    assessmentItems: [
      {
        question: 'Which sampling method best represents ALL 600 students in a middle school when choosing cafeteria menu items?',
        options: [
          'Asking the first 30 students in the pizza line',
          'Polling all members of the varsity track team',
          'Using a computer to randomly select 50 student ID numbers from the full roster',
          'Posting an optional survey link inside the chess club room',
        ],
        correctIndex: 2,
        explanation: 'Only full-roster random selection avoids location or club bias.',
      },
      {
        question: 'In a random sample of 25 teens, 9 prefer audiobooks. Out of 500 teens, about how many prefer audiobooks?',
        options: ['180', '225', '125', '90'],
        correctIndex: 0,
        explanation: '(9 / 25) × 500 = 180.',
      },
    ],
    lessonSummary:
      'Representative random samples avoid convenience bias so proportions observed in a sample scale validly to make whole-population inferences.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u5-2',
    subjectId: 'pre-algebra',
    unitId: 'math-statistics-probability',
    topicId: 'topic-math-sampling-data',
    topicTitle: 'Random Sampling & Comparing Data Distributions',
    subtopicId: 'sub-math-mad-iqr',
    subtopicTitle: 'Comparing Data Sets with Mean, Median, MAD & IQR',
    sequenceOrder: 30,
    progressionStage: 'intermediate',
    standards: ['CCSS.7.SP.3'],
    title: 'Comparing Data Sets with Mean, Median, MAD & IQR',
    summary:
      'Compare two numerical populations by measuring centers (mean vs. median) and variability (MAD vs. IQR) on dot plots and box plots.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Compute Mean Absolute Deviation (MAD) to measure average distance from the mean.',
      'Compute Interquartile Range (IQR = Q3 - Q1) from box plots or ordered lists.',
      'Express how far apart two population centers sit as a multiple of their shared variability (CCSS.7.SP.3 & 7.SP.4).',
    ],
    prerequisiteKnowledge: [
      'Calculating mean, median, range, and quartiles (Q1, Q3) of small data sets.',
      'Reading dot plots and box plots.',
    ],
    keyVocabulary: [
      { term: 'Mean Absolute Deviation (MAD)', definition: 'The average of absolute distances |value - mean| across every data point.' },
      { term: 'Interquartile Range (IQR)', definition: 'Q3 - Q1, measuring the spread of the middle 50% of an ordered dataset.' },
      { term: 'Measure Choice Rule', definition: 'Pair Mean with MAD for symmetric data; pair Median with IQR for skewed data or outliers.' },
    ],
    sections: [
      {
        heading: 'Measuring Spread: MAD and IQR',
        paragraphs: [
          'Two basketball players can both average 14 points/game, yet one scores 12–16 every night (tiny variability) while the other swings from 2 to 28 (huge variability).',
          'Compute MAD in three clean steps: (1) Find the Mean; (2) Find the nonnegative distance |x - mean| for each value; (3) Average those distances! Larger MAD or IQR means wider spread and less consistency.',
        ],
      },
      {
        heading: 'Comparing Two Populations in Multiples of Variability',
        paragraphs: [
          'In CCSS.7.SP.3, if Team A’s mean height is 68 in and Team B’s is 64 in (difference = 4 in), and both teams have MAD = 2 in, the centers are separated by 4 ÷ 2 = 2 MADs! If difference >= 2 MADs, the two groups noticeably separate; if < 1 MAD, they heavily overlap.',
        ],
        calloutTitle: 'Outlier Protection Rule',
        calloutBody:
          'When a dataset has extreme outliers or strong skew, use Median and IQR instead of Mean and MAD!',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Calculating Mean and MAD Step by Step',
        problem: 'Find the Mean and MAD of quiz scores: 6, 8, 10, 12, 14.',
        steps: [
          'Mean = (6 + 8 + 10 + 12 + 14) / 5 = 50 / 5 = 10.',
          'Distances from 10: |6-10|=4, |8-10|=2, |10-10|=0, |12-10|=2, |14-10|=4.',
          'Average distances: (4 + 2 + 0 + 2 + 4) / 5 = 12 / 5 = 2.4.',
        ],
        finalAnswer: 'Mean = 10; MAD = 2.4.',
      },
    ],
    realWorldApplications: [
      'Sports analysts compare consistency (MAD of lap times) alongside average speed when selecting relay runners.',
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting to take absolute value when computing deviations from the mean, so positive and negative gaps cancel out to 0.',
        correction: 'Distances from the mean must ALWAYS be positive before averaging!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Team Red has mean 82, MAD 3; Team Blue has mean 76, MAD 3. How many MADs separate their means?',
        hint: 'Divide |82 - 76| by 3.',
        solution: '6 ÷ 3 = 2 MADs apart.',
      },
    ],
    independentPractice: [
      { prompt: 'Find the MAD of {2, 4, 4, 6}.', answerKey: 'Mean = 4; deviations {2, 0, 0, 2}; MAD = 1.' },
      { prompt: 'Given Q1 = 15 and Q3 = 29 on a box plot, find IQR.', answerKey: '29 - 15 = 14' },
    ],
    criticalThinkingQuestions: [
      'If every number in a dataset increases by +10, what happens to its Mean and what happens to its MAD?',
    ],
    homework: {
      title: 'Comparing Two Populations with MAD & IQR',
      instructions: 'Show the table of absolute deviations for every MAD computation.',
      deliverables: [
        'Calculate Mean & MAD for two 5-value classes and compare separation in MAD units.',
      ],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'What is the Mean Absolute Deviation (MAD) of the data set {10, 12, 14, 16, 18}?',
      options: ['2.4', '4.0', '14.0', '0'],
      correctIndex: 0,
      explanation: 'Mean = 14; absolute deviations are {4, 2, 0, 2, 4}; sum = 12; 12 ÷ 5 = 2.4.',
    },
    assessmentItems: [
      {
        question: 'What is the Mean Absolute Deviation (MAD) of the data set {10, 12, 14, 16, 18}?',
        options: ['2.4', '4.0', '14.0', '0'],
        correctIndex: 0,
        explanation: 'Average of |x - 14| = (4+2+0+2+4)/5 = 2.4.',
      },
      {
        question: 'Which pair of statistics best summarizes a heavily skewed dataset with a huge outlier?',
        options: ['Mean and Range', 'Median and IQR', 'Mean and MAD', 'Mode and Range'],
        correctIndex: 1,
        explanation: 'Median and IQR resist pulling from extreme outliers.',
      },
    ],
    lessonSummary:
      'Comparing two populations inspects both center separation and spread (MAD for symmetric means, IQR for skewed medians) to judge overlap meaningfully.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u5-3',
    subjectId: 'pre-algebra',
    unitId: 'math-statistics-probability',
    topicId: 'topic-math-probability',
    topicTitle: 'Probability Models & Compound Events',
    subtopicId: 'sub-math-simple-prob',
    subtopicTitle: 'Theoretical vs. Experimental Probability',
    sequenceOrder: 31,
    progressionStage: 'beginner',
    standards: ['CCSS.7.SP.5'],
    title: 'Theoretical vs. Experimental Probability',
    summary:
      'Express likelihood from 0 to 1, compute theoretical and complement probabilities, and contrast expected probabilities with real experimental trials.',
    difficulty: 'foundational',
    estimatedMinutes: 15,
    learningObjectives: [
      'Describe probabilities on the 0 to 1 scale (impossible, unlikely, equally likely, likely, certain) per CCSS.7.SP.5.',
      'Calculate theoretical probability P(event) = favorable outcomes / total equally likely outcomes and complementary probability 1 - P(event).',
      'Compare experimental relative frequency against theoretical expectation as trial counts grow (CCSS.7.SP.6).',
    ],
    prerequisiteKnowledge: [
      'Converting fluently between simplified fractions, decimals, and percents.',
    ],
    keyVocabulary: [
      { term: 'Theoretical Probability', definition: 'Expected likelihood derived by counting equally likely outcomes before running an experiment.' },
      { term: 'Experimental Probability', definition: 'Observed relative frequency: successes / total trials performed.' },
      { term: 'Complement (Not E)', definition: 'All outcomes where event E does not occur; P(not E) = 1 - P(E).' },
    ],
    sections: [
      {
        heading: 'From 0 (Impossible) to 1 (Certain)',
        paragraphs: [
          'Probability ALWAYS lives between 0 and 1 (or 0% to 100%)—it can never be negative or exceed 1! Exactly 0.5 (50%) marks "equally likely" like a fair coin landing heads.',
          'Complementary events add to 1: if P(rain) = 35%, then P(no rain) = 100% - 35% = 65%.',
        ],
      },
      {
        heading: 'Why Experiments Drift Near Theory Over Many Trials',
        paragraphs: [
          'Flip a fair coin 10 times and getting 7 heads (experimental 0.70) is totally normal! However, over 1,000 flips, experimental relative frequency settles close to theoretical 0.50—the Law of Large Numbers. Use theoretical or reliable experimental probability to predict future trials by multiplying P(E) × trials.',
        ],
        calloutTitle: 'Equal Outcome Check',
        calloutBody:
          'Favorable / Total ONLY gives theoretical probability when every outcome is equally likely (like equal-sized spinner wedges!).',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Using Experimental Results to Predict Future Outcomes',
        problem: 'In 60 spins, a loaded wheel landed on Blue 21 times. Out of 200 future spins, how many times would you expect Blue?',
        steps: [
          'Compute experimental probability: 21 / 60 = 7 / 20 = 0.35.',
          'Multiply by future trials: 0.35 × 200 = 70.',
        ],
        finalAnswer: 'About 70 times.',
      },
    ],
    realWorldApplications: [
      'Insurance actuaries combine thousands of historical claim trials (experimental probability) to price annual premiums fairly.',
    ],
    commonMistakes: [
      {
        mistake: 'Adding trials incorrectly or claiming a spinner with tiny Blue and giant Red wedges gives P(Blue) = 1/2.',
        correction: 'When outcomes are NOT equal size, use area/angle fraction or experimental relative frequency instead of counting colors!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'A fair 6-sided die is rolled. Find P(number > 4) and P(not > 4).',
        hint: 'Numbers > 4 are {5, 6}.',
        solution: 'P(> 4) = 2/6 = 1/3; P(not > 4) = 1 - 1/3 = 2/3.',
      },
    ],
    independentPractice: [
      { prompt: 'A bag holds 4 red, 5 blue, and 3 green marbles. Find P(green).', answerKey: '3/12 = 1/4 (0.25 or 25%)' },
      { prompt: 'Roll a standard die 180 times. Predict how many times it lands on 5.', answerKey: '(1/6) × 180 = 30 times' },
    ],
    criticalThinkingQuestions: [
      'If a coin lands Heads 5 times in a row, is Tails "due" on flip 6? Explain why or why not.',
    ],
    homework: {
      title: 'Probability Lab: Coin & Die Experiment',
      instructions: 'Compare 20 real coin flips or rolls with theoretical prediction.',
      deliverables: [
        'Record 20 trial results, compute experimental fraction, and solve 4 complement/prediction items.',
      ],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'A jar contains 3 red, 4 yellow, and 5 green tiles. One tile is drawn at random. What is P(NOT yellow)?',
      options: ['1/3', '2/3', '3/4', '1/4'],
      correctIndex: 1,
      explanation: 'Total = 12; yellow = 4 (1/3); complement P(not yellow) = 1 - 1/3 = 8/12 = 2/3.',
    },
    assessmentItems: [
      {
        question: 'A jar contains 3 red, 4 yellow, and 5 green tiles. One tile is drawn at random. What is P(NOT yellow)?',
        options: ['1/3', '2/3', '3/4', '1/4'],
        correctIndex: 1,
        explanation: '8 non-yellow out of 12 tiles simplifies to 2/3.',
      },
      {
        question: 'A meteorologist says P(snow) = 0.25. Which description fits this likelihood best?',
        options: ['Impossible', 'Unlikely', 'Equally likely', 'Certain'],
        correctIndex: 1,
        explanation: '0.25 sits halfway between 0 (impossible) and 0.5 (equally likely), so it is unlikely.',
      },
    ],
    lessonSummary:
      'Probabilities range from 0 to 1; theoretical likelihood assumes equally likely outcomes while experimental probability tracks observed relative frequencies.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u5-4',
    subjectId: 'pre-algebra',
    unitId: 'math-statistics-probability',
    topicId: 'topic-math-probability',
    topicTitle: 'Probability Models & Compound Events',
    subtopicId: 'sub-math-compound-prob',
    subtopicTitle: 'Compound Events, Sample Spaces & Tree Diagrams',
    sequenceOrder: 32,
    progressionStage: 'advanced',
    standards: ['CCSS.7.SP.8'],
    title: 'Compound Events, Sample Spaces & Tree Diagrams',
    summary:
      'Represent multi-stage compound events using organized lists, outcome tables, and tree diagrams to find compound probabilities and design simulations.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Construct complete sample spaces for 2- and 3-stage compound events using organized lists, tables, and tree diagrams (CCSS.7.SP.8b).',
      'Calculate probabilities of independent compound events by multiplying stage probabilities or counting grid cells.',
      'Distinguish "with replacement" vs. "without replacement" in multi-draw problems and simulate events with coins, dice, or spinners.',
    ],
    prerequisiteKnowledge: [
      'Simple probability and multiplying fractions.',
    ],
    keyVocabulary: [
      { term: 'Compound Event', definition: 'A probability outcome combining two or more simple events occurring together or in sequence.' },
      { term: 'Sample Space', definition: 'The complete organized set of all possible outcomes for an experiment.' },
      { term: 'Fundamental Counting Principle', definition: 'If stage 1 has m choices and stage 2 has n choices, there are m × n total combined outcomes.' },
    ],
    sections: [
      {
        heading: 'Three Ways to Map a Compound Sample Space',
        paragraphs: [
          'Suppose you flip a coin (H, T) and roll a 4-sided die (1, 2, 3, 4). A table or tree diagram organizes all 2 × 4 = 8 equally likely pairs: H1, H2, H3, H4, T1, T2, T3, T4.',
          'From that organized sample space, you can spot immediately that P(Heads AND even number) = 2/8 = 1/4 ({H2, H4}). Or multiply independent probabilities: P(H) × P(even) = (1/2)(2/4) = 1/4!',
        ],
      },
      {
        heading: 'With Replacement vs. Without Replacement',
        paragraphs: [
          'If you draw one marble from {R, R, B} and DO NOT put it back before drawing a second marble, the second denominator shrinks from 3 to 2! Drawing a tree diagram keeps conditional counts spotless when items are not replaced.',
        ],
        calloutTitle: 'Sum-of-Dice Warning!',
        calloutBody:
          'Rolling two standard dice creates 6 × 6 = 36 pairs—NOT 11 sums! A sum of 7 happens 6 ways (1+6 through 6+1 -> 6/36), whereas a sum of 12 happens only once (6+6 -> 1/36).',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Tree Diagram & Multiplication Rule',
        problem: 'A sandwich shop offers 2 breads (Wheat, Sourdough), 3 fillings (Turkey, Cheese, Veggie), and 2 drinks (Water, Juice). Find total meal combinations and P(Wheat + Turkey + Water).',
        steps: [
          'Counting Principle: 2 × 3 × 2 = 12 total outcomes in the tree diagram.',
          'Only 1 exact branch matches Wheat-Turkey-Water.',
          'Probability = 1/12 (or 1/2 × 1/3 × 1/2 = 1/12).',
        ],
        finalAnswer: '12 combinations; P = 1/12.',
      },
    ],
    realWorldApplications: [
      'Password security analysts multiply character choices per position to estimate how hard a passcode is to brute-force.',
    ],
    commonMistakes: [
      {
        mistake: 'Treating HT and TH as the same single outcome when flipping two coins.',
        correction: 'Coin 1=H, Coin 2=T is distinct from Coin 1=T, Coin 2=H—2 coins always yield 4 outcomes (HH, HT, TH, TT), making P(1 of each) = 2/4 = 1/2!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'You roll two 6-sided dice. What is P(both dice show an odd number)?',
        hint: 'Each die has 3/6 = 1/2 chance of odd.',
        solution: '(1/2) × (1/2) = 1/4 (9 out of 36 grid cells).',
      },
    ],
    independentPractice: [
      { prompt: 'Flip 3 fair coins. How many outcomes are in the sample space, and what is P(all 3 Heads)?', answerKey: '8 outcomes; P(HHH) = 1/8.' },
      { prompt: 'Draw 2 tiles WITH replacement from {Red, Blue, Blue}. Find P(Red then Red).', answerKey: '(1/3) × (1/3) = 1/9.' },
    ],
    criticalThinkingQuestions: [
      'How could you simulate 3 free-throw shots by a 50% shooter using three coins in class?',
    ],
    homework: {
      title: 'Tree Diagrams & Sample Space Builder',
      instructions: 'Draw complete tree diagrams or 2D outcome grids for each problem.',
      deliverables: [
        'Build 2 tree diagrams and 1 6×6 dice sum table, answering 4 probability questions.',
      ],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Two fair coins are tossed and a fair 6-sided die is rolled. How many total outcomes are in the sample space, and what is P(Head, Head, 5)?',
      options: ['12 outcomes; 1/12', '24 outcomes; 1/24', '10 outcomes; 1/10', '24 outcomes; 1/12'],
      correctIndex: 1,
      explanation: '2 × 2 × 6 = 24 outcomes; exactly 1 outcome is (H, H, 5), giving 1/24.',
    },
    assessmentItems: [
      {
        question: 'Two fair coins are tossed and a fair 6-sided die is rolled. How many total outcomes are in the sample space, and what is P(Head, Head, 5)?',
        options: ['12 outcomes; 1/12', '24 outcomes; 1/24', '10 outcomes; 1/10', '24 outcomes; 1/12'],
        correctIndex: 1,
        explanation: 'Sample space size = 2 × 2 × 6 = 24, so P(HH5) = 1/24.',
      },
      {
        question: 'If you flip two fair coins, what is the probability of getting one Heads and one Tails (in either order)?',
        options: ['1/4', '1/3', '1/2', '3/4'],
        correctIndex: 2,
        explanation: 'Out of {HH, HT, TH, TT}, two outcomes (HT and TH) have one of each: 2/4 = 1/2.',
      },
    ],
    lessonSummary:
      'Tree diagrams, tables, and the counting principle map complete compound sample spaces cleanly so multi-stage probabilities multiply or count accurately.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u5-5',
    subjectId: 'pre-algebra',
    unitId: 'math-statistics-probability',
    topicId: 'topic-math-probability',
    topicTitle: 'Probability Models & Compound Events',
    subtopicId: 'sub-math-u5-revision',
    subtopicTitle: 'Unit 5 Statistics & Probability Revision Prep',
    sequenceOrder: 33,
    progressionStage: 'revision',
    standards: ['CCSS.7.SP.1', 'CCSS.7.SP.3', 'CCSS.7.SP.5', 'CCSS.7.SP.8'],
    title: 'Unit 5 Statistics & Probability Revision Prep',
    summary:
      'Review all CCSS 7.SP standards—random sampling, MAD/IQR data comparisons, simple/experimental probability, and compound sample spaces—before final Grade 7 exams.',
    difficulty: 'grade-level',
    estimatedMinutes: 18,
    learningObjectives: [
      'Evaluate sample bias, compute proportional inferences, compare two populations using MAD/IQR, and solve compound probability spaces.',
      'Synthesize Grade 7 Pre-Algebra reasoning cleanly ahead of cumulative Grade 7 end-of-course assessment.',
    ],
    prerequisiteKnowledge: [
      'Completion of all Unit 5 lessons (7.SP.1–8).',
    ],
    keyVocabulary: [
      { term: 'Bias vs Random Variability', definition: 'Bias skews predictions systematically; random variability creates small natural spread around the true value.' },
    ],
    sections: [
      {
        heading: 'Grade 7 Statistics & Probability Synthesis',
        paragraphs: [
          'Unit 5 equips you to be a sharp data reader: first ask HOW data was collected (random or biased?); second examine center AND spread (mean/MAD or median/IQR); third distinguish theoretical vs. experimental likelihoods; and fourth list every branch of compound sample spaces.',
        ],
      },
      {
        heading: 'Final Grade 7 Readiness Check',
        paragraphs: [
          'You have completed all five Pre-Algebra units—Expressions & Integers (7.NS), Ratios & Percents (7.RP), Linear Equations & Inequalities (7.EE), Geometry & Measurement (7.G), and Statistics & Probability (7.SP)—building the exact foundation needed before Grade 8 Algebra!',
        ],
        calloutTitle: 'Verify Probability Bounds',
        calloutBody:
          'Any probability answer < 0 or > 1 means a numerator/denominator flip happened—catch it instantly!',
        calloutTone: 'safety',
      },
    ],
    workedExamples: [
      {
        title: 'Comprehensive Statistics & Probability Exam Question',
        problem: 'A spinner has equal sectors numbered 1, 2, 3, 4. You spin twice. Find P(sum equals 5).',
        steps: [
          'Total ordered pairs = 4 × 4 = 16.',
          'List pairs summing to 5: (1,4), (2,3), (3,2), (4,1) -> 4 pairs.',
          'Compute probability: 4 / 16 = 1/4 = 25%.',
        ],
        finalAnswer: '1/4 (0.25 or 25%)',
      },
    ],
    realWorldApplications: [
      'Public health analysts use random testing samples, IQR hospital wait comparisons, and compound risk models every day.',
    ],
    commonMistakes: [
      {
        mistake: 'Adding probabilities of independent stages instead of multiplying them (e.g., 1/2 + 1/2 = 1 for two heads).',
        correction: 'Independent joint events ("A AND B") MULTIPLY probabilities, making compound occurrence rarer!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'A random poll of 50 shoppers shows 14 carry reusable bags. Out of 900 daily shoppers, how many likely carry reusable bags?',
        hint: 'Scale 14/50 up to 900.',
        solution: '(14 / 50) × 900 = 252 shoppers.',
      },
    ],
    independentPractice: [
      { prompt: 'Compute MAD of {15, 17, 19, 21}.', answerKey: 'Mean = 18; deviations {3, 1, 1, 3}; MAD = 2.' },
      { prompt: 'Spin a 3-color spinner and flip a coin. Find sample space size.', answerKey: '3 × 2 = 6 outcomes.' },
    ],
    criticalThinkingQuestions: [
      'Why does multiplying 180° triangle sums, 2πr circles, and y = kx proportions prepare you seamlessly for Grade 8 math?',
    ],
    homework: {
      title: 'Unit 5 & Grade 7 Capstone Study Sheet',
      instructions: 'Review all 5 units’ key formulas and check every unit label.',
      deliverables: [
        'Complete 8 cumulative Unit 5 problems across sampling, MAD/IQR, and compound probability.',
      ],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'A bag has 1 red and 3 blue tokens. You pick one, REPLACE it, and pick again. What is P(both blue)?',
      options: ['9/16', '3/8', '1/2', '6/12'],
      correctIndex: 0,
      explanation: 'P(blue) = 3/4 each time with replacement, so (3/4) × (3/4) = 9/16.',
    },
    assessmentItems: [
      {
        question: 'A bag has 1 red and 3 blue tokens. You pick one, REPLACE it, and pick again. What is P(both blue)?',
        options: ['9/16', '3/8', '1/2', '6/12'],
        correctIndex: 0,
        explanation: '(3/4) × (3/4) = 9/16.',
      },
      {
        question: 'Class A has median 84, IQR 6. Class B has median 84, IQR 18. Which statement is true?',
        options: [
          'Class A scores are much more consistent near 84',
          'Class B has a higher center',
          'Both classes have identical spread',
          'Class B has no outliers',
        ],
        correctIndex: 0,
        explanation: 'Identical medians (84), but smaller IQR (6 vs 18) shows tighter clustering.',
      },
    ],
    lessonSummary:
      'Unit 5 completes the CCSS Grade 7 Pre-Algebra sequence by uniting unbiased sampling, center-and-spread data analysis, and single/compound probability.',
  }),
];
