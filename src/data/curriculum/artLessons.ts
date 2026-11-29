import type { Lesson } from '../../types/study';
import { defineGrade7Lesson } from './lessonBuilder';

export const ART_GRADE7_LESSONS: Lesson[] = [
  defineGrade7Lesson({
    id: 'art-lesson-1',
    subjectId: 'art',
    unitId: 'art-elements',
    topicId: 'topic-art-elements-core',
    topicTitle: 'Visual Elements & Color Theory',
    subtopicId: 'sub-art-line-value',
    subtopicTitle: 'Elements of Art: Line, Value & Color Harmony',
    sequenceOrder: 1,
    progressionStage: 'beginner',
    standards: ['NCAS.VA.Cr1'],
    title: 'Elements of Art: Line, Value & Color Harmony',
    summary:
      'Explore how artists guide the viewer’s eye using expressive line weight, a five-step value scale, and warm/cool color harmony.',
    difficulty: 'foundational',
    estimatedMinutes: 14,
    learningObjectives: [
      'Identify the seven core elements of art: line, shape, form, value, color, texture, and space.',
      'Construct a 5-step value scale to turn flat geometric shapes into convincing three-dimensional forms.',
      'Pair complementary and warm/cool colors intentionally to create mood and focal contrast.',
    ],
    prerequisiteKnowledge: [
      'Familiarity with basic primary colors (red, yellow, blue) and secondary colors (orange, green, purple).',
      'Ability to sketch simple geometric outlines with a regular graphite pencil.',
    ],
    keyVocabulary: [
      { term: 'Value', definition: 'The relative lightness or darkness of a tone, used to model light and shadow.' },
      { term: 'Contour Line', definition: 'A continuous line defining the outer edge and major interior folds of an object.' },
      { term: 'Complementary Colors', definition: 'Opposite colors on the color wheel (such as blue/orange or red/green) that heighten contrast.' },
      { term: 'Core Shadow', definition: 'The darkest band on a curved form where direct light stops reaching the surface.' },
    ],
    sections: [
      {
        heading: 'The Seven Elements of Visual Art',
        paragraphs: [
          'Every Grade 7 studio project—whether pencil drawing, collage, or digital illustration—uses the same fundamental visual vocabulary: line, shape, form, value, color, texture, and space. Across American art programs aligned with the National Core Arts Standards (NCAS), students learn to choose these elements deliberately rather than by accident.',
          'Varying line weight (pressing darker on shadow edges and lighter on sunlit edges) immediately makes an outline feel weighted and three-dimensional instead of flat.',
        ],
      },
      {
        heading: 'Modeling Depth with a 5-Step Value Scale',
        paragraphs: [
          'Value turns a 2D circle into a 3D sphere. From a single desk lamp, an object shows a bright highlight, soft midtones, a core shadow along the turning edge, a subtle reflected light bounce from the table, and a grounded cast shadow.',
          'Warm hues (red, orange, yellow) tend to advance visually toward the viewer, while cool hues (blue, green, violet) recede smoothly into the background.',
        ],
        calloutTitle: 'Studio Prompt: 5-Minute Everyday Sphere',
        calloutBody:
          'Place a mug or orange near a lamp. Draw a light circle, mark the bright highlight spot, shade smoothly from step 1 to step 5 toward the shadow side, and anchor the base with a soft cast shadow.',
        calloutTone: 'creative',
      },
    ],
    workedExamples: [
      {
        title: 'Building a Gradated Graphite Sphere',
        problem: 'How do you convert a flat circle into a 3D shaded sphere using only a #2 pencil?',
        steps: [
          'Pick a light direction (upper left) and mark a clean oval highlight.',
          'Layer light circular pencil strokes around the upper half for step 2–3 midtones.',
          'Darken the crescent opposite the light source for the core shadow (step 4–5).',
          'Leave a tiny sliver of lighter reflected light along the bottom edge and add a dark cast shadow underneath.',
        ],
        finalAnswer: 'Smooth value transitions + cast shadow create believable 3D volume.',
      },
      {
        title: 'Selecting a High-Contrast Color Harmony',
        problem: 'Choose a color scheme that makes a terracotta flower pot pop against its background.',
        steps: [
          'Identify the dominant warm orange-red hue of the pot.',
          'Look across the traditional RYB color wheel to find its complement: blue-green.',
          'Tint or tone down the background blue-green slightly so the warm pot commands immediate attention.',
        ],
        finalAnswer: 'Muted cool teal background + warm terracotta focal subject.',
      },
    ],
    realWorldApplications: [
      'Product illustrators and industrial designers use value gradients to show curved stainless steel and glass surfaces before prototypes are built.',
      'Graphic designers pair complementary accent colors on movie posters and book covers to guide readers straight to titles.',
    ],
    commonMistakes: [
      {
        mistake: 'Outlining every shaded sphere with a thick dark black ring.',
        correction: 'Let value contrast between the object and background define the edge cleanly instead of heavy cartoon outlines.',
      },
      {
        mistake: 'Smudging graphite heavily with oily fingers, leaving muddy streaks.',
        correction: 'Build smooth layers gradually with light circular pencil strokes or use a folded tissue or blending stump sparingly.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Draw five equal 1-inch squares side by side and shade them cleanly from paper-white (1) to deep graphite black (5).',
        hint: 'Keep step 3 clearly halfway between white and black before adjusting steps 2 and 4.',
        solution: 'Five evenly spaced value steps with no abrupt jumps between boxes 2, 3, and 4.',
      },
      {
        prompt: 'Name two pairs of complementary colors and label which hue in each pair feels warmer.',
        hint: 'Check opposites across the 6-part color wheel (Red-Yellow-Blue / Green-Purple-Orange).',
        solution: 'Red (warm) & Green (cool); Orange (warm) & Blue (cool); Yellow (warm) & Violet (cool).',
      },
    ],
    independentPractice: [
      {
        prompt: 'Draw a cylinder (a soup can) lit from the right side and label highlight, midtone, core shadow, and cast shadow.',
        answerKey: 'Right edge stays light; curved vertical core shadow sits left of center; cast shadow extends left along the table.',
      },
      {
        prompt: 'Sketch a small landscape thumbnail twice: once using mostly cool analogous colors (blue, blue-green, green) and once using warm analogous colors.',
        answerKey: 'Cool sketch conveys calm/night/chill; warm sketch conveys sunlight/energy/evening warmth.',
      },
      {
        prompt: 'Identify whether dark red mixed with white creates a tint, shade, or tone.',
        answerKey: 'A tint (hue + white raises lightness/value).',
      },
    ],
    criticalThinkingQuestions: [
      'Why does a tiny bright highlight next to a deep dark shadow feel brighter than the exact same highlight surrounded by pale yellow?',
      'How do illustrators use line weight variation alone (without shading) to suggest sunlight on a character?',
    ],
    homework: {
      title: 'Tonal Value Study of an Everyday Cylinder',
      instructions: 'Set a plain coffee mug or paper cup on white paper under one lamp and complete a careful pencil value drawing.',
      deliverables: ['1 completed 5-step value scale strip at the top of the page', '1 shaded mug drawing showing all 5 light/shadow zones'],
      estimatedMinutes: 20,
    },
    reviewCheck: {
      question: 'Which element of art refers specifically to how light or dark a tone appears?',
      options: ['Texture', 'Value', 'Symmetry', 'Proportion'],
      correctIndex: 1,
      explanation: 'Value measures lightness and darkness, allowing artists to model 3D form and create contrast.',
    },
    assessmentItems: [
      {
        question: 'Which element of art refers specifically to how light or dark a tone appears?',
        options: ['Texture', 'Value', 'Symmetry', 'Proportion'],
        correctIndex: 1,
        explanation: 'Value measures lightness and darkness, allowing artists to model 3D form and create contrast.',
      },
      {
        question: 'Adding black to a pure hue creates a:',
        options: ['Tint', 'Shade', 'Complement', 'Monochrome highlight'],
        correctIndex: 1,
        explanation: 'Adding black lowers the value and creates a shade; adding white creates a tint.',
      },
      {
        question: 'Why does a shaded sphere show a faint lighter band just inside its dark lower edge?',
        options: ['Direct lamp glare', 'Reflected light bouncing back from the tabletop', 'An eraser mistake', 'Thick contour ink'],
        correctIndex: 1,
        explanation: 'Light bounces off the resting surface onto the underside of the sphere, creating subtle reflected light.',
      },
    ],
    lessonSummary:
      'Line weight, a controlled 5-step value scale, and purposeful warm/cool color harmony give flat drawings depth, clarity, and expressive mood.',
  }),

  defineGrade7Lesson({
    id: 'art-lesson-2b',
    subjectId: 'art',
    unitId: 'art-elements',
    topicId: 'topic-art-elements-core',
    topicTitle: 'Visual Elements & Color Theory',
    subtopicId: 'sub-art-shape-texture',
    subtopicTitle: 'Shape, Form, Space & Visual Texture',
    sequenceOrder: 2,
    progressionStage: 'beginner',
    standards: ['NCAS.VA.Cr1'],
    title: 'Shape, Form, Space & Visual Texture',
    summary:
      'Distinguish flat 2D shapes from 3D forms, organize foreground-middleground-background space, and simulate surface textures with mark-making.',
    difficulty: 'foundational',
    estimatedMinutes: 14,
    learningObjectives: [
      'Contrast geometric vs. organic shapes and show how 2D shapes convert into 3D forms.',
      'Create depth across flat paper using overlap, scale change, vertical placement, and atmospheric perspective.',
      'Draw convincing implied textures (bark, woven fabric, glass, stone) using stippling and hatching.',
    ],
    prerequisiteKnowledge: [
      'Understanding of 5-step light-to-dark value scales from Lesson 1.',
      'Recognition of basic 2D shapes and 3D solids from elementary geometry.',
    ],
    keyVocabulary: [
      { term: 'Organic Shape', definition: 'Irregular, free-flowing shapes often inspired by nature, such as leaves, clouds, or rivers.' },
      { term: 'Implied Texture', definition: 'Visual mark-making that looks rough, glossy, or soft on smooth paper without physical bumps.' },
      { term: 'Atmospheric Perspective', definition: 'Making distant mountains or objects lighter, cooler, and less detailed to convey depth.' },
      { term: 'Picture Plane', definition: 'The flat two-dimensional surface of your drawing paper or canvas.' },
    ],
    sections: [
      {
        heading: 'From Flat Shape to Solid Form',
        paragraphs: [
          'A shape is flat and defined by height and width alone—either crisp geometric shapes (triangles, rectangles) or free-flowing organic shapes (tree canopies, spilled water). A form adds the third dimension of depth through cross-contours, overlapping planes, and value shading.',
        ],
      },
      {
        heading: 'Illusion of Deep Space & Implied Texture',
        paragraphs: [
          'Artists divide space into foreground (largest, sharpest detail, lowest on the page), middleground, and background (smallest, softer edges, paler atmospheric values). Alongside depth, directional hatching, short broken strokes, or stippled dots imitate furry, woody, metallic, or wet surfaces.',
        ],
        calloutTitle: 'Texture Matrix Exercise',
        calloutBody:
          'Divide one page into four small boxes. Fill each box purely with pen or pencil marks suggesting: (1) tree bark, (2) knitted wool, (3) shiny metal cylinder, and (4) crumpled foil.',
        calloutTone: 'creative',
      },
    ],
    workedExamples: [
      {
        title: 'Turning Geometric Shapes into 3D Forms',
        problem: 'Convert a flat triangle and rectangle into a square pyramid and cube.',
        steps: [
          'Add angled receding edges leading toward a back plane.',
          'Shade one face dark, one midtone, and keep the top face light.',
          'Wrap faint cross-contour lines or cast shadows onto the ground.',
        ],
        finalAnswer: 'Converging depth lines plus distinct face values create 3D solidity.',
      },
    ],
    realWorldApplications: [
      'Architects and urban planners layer foreground trees, middleground buildings, and pale background skylines to make street proposals readable.',
      'Video game environment artists paint implied stone and moss textures onto low-polygon surfaces.',
    ],
    commonMistakes: [
      {
        mistake: 'Drawing background trees just as dark and high-contrast as foreground trees.',
        correction: 'Reduce detail and lighten contrast in distant elements so they recede convincingly.',
      },
      {
        mistake: 'Drawing flat horizontal bands across a curved tree trunk instead of curved cross-contours.',
        correction: 'Wrap texture lines slightly upward or downward following the cylindrical curvature.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Sketch three overlapping spheres of the same object size showing one close, one medium distance, and one far away.',
        hint: 'Combine overlap, smaller scale, higher vertical placement, and lighter value for the distant sphere.',
        solution: 'Foreground sphere lowest/largest/sharpest; middleground tucked behind; background highest/smallest/softest.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Classify a brick wall, oak leaf, stop sign, and ocean wave as geometric or organic.',
        answerKey: 'Brick wall & stop sign = geometric; oak leaf & ocean wave = organic.',
      },
      {
        prompt: 'Draw a 3-layer landscape silhouette showing foreground, middleground, and background values.',
        answerKey: 'Darkest silhouette closest, medium value mid-distance, palest wash in the far hills.',
      },
      {
        prompt: 'Explain the difference between actual tactile texture and implied visual texture.',
        answerKey: 'Actual texture can be felt by touch (like collage sandpaper); implied texture looks textured on flat paper.',
      },
    ],
    criticalThinkingQuestions: [
      'How does curving your texture strokes over a round surface strengthen both texture and 3D form at the same time?',
      'Which space cue works better for flat graphic posters: overlap or atmospheric haze? Why?',
    ],
    homework: {
      title: 'Four-Texture & Three-Depth Landscape Thumbnail',
      instructions: 'Create one small 5×7 inch graphite landscape combining organic plant shapes with clear foreground, middleground, and background separation.',
      deliverables: ['4 labeled implied-texture squares', '1 tonal landscape thumbnail showing 3 distinct depth layers'],
      estimatedMinutes: 20,
    },
    reviewCheck: {
      question: 'Which technique makes distant mountain ridges appear miles away in a landscape drawing?',
      options: [
        'Outlining them with thick black marker',
        'Atmospheric perspective (lighter value and reduced detail)',
        'Drawing them larger than foreground trees',
        'Adding sharp stippled pebbles across the horizon',
      ],
      correctIndex: 1,
      explanation: 'Atmospheric perspective lowers contrast and detail in distant layers to mimic air haze.',
    },
    assessmentItems: [
      {
        question: 'Which technique makes distant mountain ridges appear miles away in a landscape drawing?',
        options: [
          'Outlining them with thick black marker',
          'Atmospheric perspective (lighter value and reduced detail)',
          'Drawing them larger than foreground trees',
          'Adding sharp stippled pebbles across the horizon',
        ],
        correctIndex: 1,
        explanation: 'Atmospheric perspective lowers contrast and detail in distant layers to mimic air haze.',
      },
      {
        question: 'A sculpture made of rough driftwood and smooth glass demonstrates:',
        options: ['Actual texture', 'Atmospheric perspective', 'Monochromatic tinting', 'Blind contour'],
        correctIndex: 0,
        explanation: 'Real physical materials you can feel with your hands exhibit actual tactile texture.',
      },
      {
        question: 'What distinguishes a form from a shape?',
        options: [
          'Forms always contain curved edges',
          'Forms possess three dimensions (height, width, depth)',
          'Shapes only appear in oil paintings',
          'Forms never cast shadows',
        ],
        correctIndex: 1,
        explanation: 'Shapes are flat (2D), while forms possess height, width, and depth (3D).',
      },
    ],
    lessonSummary:
      'Combining geometric and organic shapes with spatial depth cues and curved implied textures transforms flat paper into believable environments.',
  }),

  defineGrade7Lesson({
    id: 'art-lesson-3',
    subjectId: 'art',
    unitId: 'art-elements',
    topicId: 'topic-art-principles',
    topicTitle: 'Principles of Design & Composition',
    subtopicId: 'sub-art-balance-focal',
    subtopicTitle: 'Balance, Contrast & Focal Emphasis',
    sequenceOrder: 3,
    progressionStage: 'intermediate',
    standards: ['NCAS.VA.Cr2'],
    title: 'Balance, Contrast & Focal Emphasis',
    summary:
      'Organize artworks using symmetrical, asymmetrical, and radial balance while directing attention with high-contrast focal points.',
    difficulty: 'grade-level',
    estimatedMinutes: 14,
    learningObjectives: [
      'Differentiate symmetrical, asymmetrical, and radial balance in compositions.',
      'Build a strong focal point using contrast in value, color, scale, or detail.',
      'Test layout options rapidly with thumbnail sketches before committing to final paper.',
    ],
    prerequisiteKnowledge: [
      'Ability to apply value contrast and complementary color pairs.',
      'Familiarity with foreground and background spatial arrangement.',
    ],
    keyVocabulary: [
      { term: 'Asymmetrical Balance', definition: 'Balancing unequal objects—such as one large quiet shape against a small bright focal accent—so the layout feels stable.' },
      { term: 'Radial Balance', definition: 'Elements radiating outward evenly from a central hub, like spokes or flower petals.' },
      { term: 'Emphasis', definition: 'Creating a dominant area of visual interest so the viewer knows where to look first.' },
      { term: 'Thumbnail Sketch', definition: 'A quick 2-inch planning sketch used to test compositional balance before drawing full scale.' },
    ],
    sections: [
      {
        heading: 'Visual Weight & Three Ways to Balance',
        paragraphs: [
          'Principles of design govern how you arrange the elements of art on a page. Symmetrical balance mirrors left and right sides evenly for calm formality. Radial balance radiates around a center point (mandalas, stained-glass rose windows).',
          'Asymmetrical balance is dynamic and surprising: a large soft-toned tree on the left can be balanced cleanly by a small, bright red lantern or bold dark silhouette on the right because contrast and brightness carry high visual weight.',
        ],
      },
      {
        heading: 'Directing the Eye with Focal Emphasis',
        paragraphs: [
          'If every corner of an artwork has identical high contrast and detail, viewers feel lost. Placing the sharpest contrast (brightest light beside deepest shadow) or a single saturated hue at one strategic point establishes clear hierarchy.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Balancing an Asymmetrical Still-Life Layout',
        problem: 'You place a tall dark vase on the far left third of a wide paper. How do you avoid leaving the right side feeling empty?',
        steps: [
          'Notice the strong vertical weight on the left.',
          'Place a small bright cluster of oranges or a diagonal cast shadow extending toward the lower right.',
          'Squint at the layout to verify neither side feels tipped over.',
        ],
        finalAnswer: 'A small high-brightness element or directional shadow on the right restores asymmetrical equilibrium.',
      },
    ],
    realWorldApplications: [
      'Editorial layout designers balance large portrait photos with clean blocks of headline typography and whitespace.',
      'Cinematographers frame movie shots asymmetrically so viewers notice an incoming clue before the character does.',
    ],
    commonMistakes: [
      {
        mistake: 'Placing the main subject dead-center every single time without testing alternatives.',
        correction: 'Sketch three tiny thumbnails first—off-center compositions often create stronger visual movement.',
      },
      {
        mistake: 'Making every object equally detailed and saturated so there is no resting area for the eye.',
        correction: 'Keep secondary areas simpler so the focal area commands attention effortlessly.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Draw two 2×3 inch thumbnail boxes: design Box A with strict symmetrical balance and Box B with asymmetrical balance using one large light circle and one small dark square.',
        hint: 'Place the small dark square farther from the center to counterbalance the large light circle.',
        solution: 'Box A mirrors shapes evenly; Box B offsets size with dark contrast for equilibrium.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Give an everyday object or architectural example of radial balance.',
        answerKey: 'Bicycle wheel spokes, kaleidoscopes, sunflower heads, or ceiling domes.',
      },
      {
        prompt: 'Explain two distinct ways to make one apple stand out inside a bowl of ten apples.',
        answerKey: 'Make it the brightest/warmest complement (e.g., bright red among muted greens) or place the sharpest spotlight contrast and detail on it.',
      },
      {
        prompt: 'Why is squinting at a drawing a quick test of focal emphasis?',
        answerKey: 'Squinting blurs fine details and reveals immediately which light/dark contrast area pops out first.',
      },
    ],
    criticalThinkingQuestions: [
      'Why does pure symmetry often look peaceful or ceremonial while asymmetry creates energy or tension?',
      'Can empty negative space carry visual weight? Explain with an example.',
    ],
    homework: {
      title: 'Three-Thumbnail Composition Sheet',
      instructions: 'Pick three simple household items (spoon, apple, cup) and sketch three completely different compositional arrangements focusing on balance and emphasis.',
      deliverables: ['3 labeled 3×4 inch thumbnail sketches (Symmetrical, Asymmetrical, High-Contrast Focal)'],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'Which arrangement illustrates asymmetrical balance?',
      options: [
        'Identical candleholders mirrored on both sides of a centerpiece',
        'A large soft-gray hill on the left balanced by a small bright crimson barn on the right',
        'A snowflake repeating identically around a hub',
        'Random stickers scattered without regard for edge spacing',
      ],
      correctIndex: 1,
      explanation: 'Asymmetrical balance uses unequal elements whose visual weights (size vs. bright contrast) stabilize the frame.',
    },
    assessmentItems: [
      {
        question: 'Which arrangement illustrates asymmetrical balance?',
        options: [
          'Identical candleholders mirrored on both sides of a centerpiece',
          'A large soft-gray hill on the left balanced by a small bright crimson barn on the right',
          'A snowflake repeating identically around a hub',
          'Random stickers scattered without regard for edge spacing',
        ],
        correctIndex: 1,
        explanation: 'Asymmetrical balance uses unequal elements whose visual weights stabilize the frame.',
      },
      {
        question: 'Why do studio artists draw miniature thumbnail sketches before starting a large artwork?',
        options: [
          'To test compositional balance and focal placement quickly',
          'To avoid ever using an eraser later',
          'To make colors brighter',
          'Because erasers do not work on large paper',
        ],
        correctIndex: 0,
        explanation: 'Thumbnails let you iterate layout ideas in seconds before investing hours in final rendering.',
      },
      {
        question: 'How does contrast most effectively support emphasis?',
        options: [
          'By making every object identical in value',
          'By pairing bright light or saturated color beside quiet dark/neutral tones at the focal zone',
          'By erasing shadows',
          'By cutting the paper in half',
        ],
        correctIndex: 1,
        explanation: 'Strong difference between adjacent tones or hues naturally pulls human attention first.',
      },
    ],
    lessonSummary:
      'Balancing visual weight symmetrically, radially, or asymmetrically—while concentrating sharpest contrast at a chosen focal point—anchors every compelling layout.',
  }),

  defineGrade7Lesson({
    id: 'art-lesson-4',
    subjectId: 'art',
    unitId: 'art-elements',
    topicId: 'topic-art-principles',
    topicTitle: 'Principles of Design & Composition',
    subtopicId: 'sub-art-rhythm-unity',
    subtopicTitle: 'Rhythm, Unity, Rule of Thirds & Unit 1 Revision',
    sequenceOrder: 4,
    progressionStage: 'revision',
    standards: ['NCAS.VA.Cr1', 'NCAS.VA.Cr2'],
    title: 'Rhythm, Unity, Rule of Thirds & Unit 1 Revision',
    summary:
      'Connect compositions with visual rhythm, repetition, unity, and the rule of thirds while reviewing all Unit 1 Elements and Principles.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Apply regular, alternating, and flowing visual rhythm to guide viewer movement.',
      'Place focal subjects cleanly along rule-of-thirds intersections.',
      'Synthesize Unit 1 elements and principles into a cohesive cohesive design plan.',
    ],
    prerequisiteKnowledge: [
      'Mastery of the 7 elements of art and balance/emphasis principles from Lessons 1–3.',
    ],
    keyVocabulary: [
      { term: 'Visual Rhythm', definition: 'Repeating elements (colors, lines, or motifs) at intervals to create a sense of motion or beat.' },
      { term: 'Unity', definition: 'The feeling that every part of an artwork belongs together through shared color, style, or motif.' },
      { term: 'Rule of Thirds', definition: 'Dividing a frame with two horizontal and two vertical lines and placing key focal points near the intersections.' },
      { term: 'Variety', definition: 'Intentional differences in size, hue, or texture that prevent repetition from feeling monotonous.' },
    ],
    sections: [
      {
        heading: 'Visual Rhythm, Unity & Variety',
        paragraphs: [
          'Like musical tempo, repeating shapes across a page creates visual rhythm: regular rhythm repeats evenly (fence posts), alternating rhythm swaps two motifs (dark-light-dark-light), and progressive rhythm gradually changes size or angle to lead into depth.',
          'Great artworks balance unity and variety. Repeating a single accent hue in three places unifies a piece, while changing sizes and textures supplies variety.',
        ],
      },
      {
        heading: 'Rule of Thirds & Unit 1 Review Checklist',
        paragraphs: [
          'Imagine a tic-tac-toe grid over your drawing. Placing the horizon line on the upper or lower third line and tucking your focal point near one of the four intersections immediately feels dynamic and natural.',
          'Unit 1 Revision Summary: Elements = tools (Line, Shape, Form, Value, Color, Texture, Space). Principles = how you arrange them (Balance, Contrast, Emphasis, Rhythm, Movement, Pattern, Unity, Variety).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Fixing a Static Landscape with Rule of Thirds & Rhythm',
        problem: 'A student drew a horizon dead-center and five identical fence posts straight across.',
        steps: [
          'Move the horizon down to the lower third line to emphasize dramatic sky clouds.',
          'Angle the fence diagonally from the foreground corner toward a background intersection (progressive rhythm).',
          'Vary spacing slightly and repeat a warm rust color on both the fence latch and distant barn roof for unity.',
        ],
        finalAnswer: 'Off-center horizon + diminishing fence posts + repeated warm accent create unified depth.',
      },
    ],
    realWorldApplications: [
      'Photographers enable the 3×3 camera grid overlay to align portraits and horizons cleanly.',
      'Textile and wallpaper designers combine alternating rhythm with unified color palettes.',
    ],
    commonMistakes: [
      {
        mistake: 'Confusing repetitive clutter with visual unity.',
        correction: 'Unity needs clear focal hierarchy plus intentional variety—not overcrowding the frame.',
      },
      {
        mistake: 'Cutting a composition directly across the exact vertical or horizontal midpoint.',
        correction: 'Shift horizons or dividing lines closer to the top third or bottom third.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Draw a light 3×3 grid inside a 4×6 rectangle and place a sailboat focal point at one intersection.',
        hint: 'Put the waterline along the lower horizontal line and align the mast near a vertical third.',
        solution: 'Boat sits naturally off-center leaving open water ahead of the bow for directional movement.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Sort these 6 terms into Elements vs. Principles: Texture, Emphasis, Value, Unity, Space, Rhythm.',
        answerKey: 'Elements: Texture, Value, Space. Principles: Emphasis, Unity, Rhythm.',
      },
      {
        prompt: 'Name one way a painter builds unity across two separate sides of a painting.',
        answerKey: 'Repeating a shared color echo, brushstroke style, or directional line pattern.',
      },
      {
        prompt: 'Describe progressive rhythm in nature.',
        answerKey: 'Ripples expanding outward on water or diminishing mountain ridges fading into distance.',
      },
    ],
    criticalThinkingQuestions: [
      'Why do artists need both unity AND variety in the same piece? What happens when one completely overpowers the other?',
    ],
    homework: {
      title: 'Unit 1 Mastery Composition Poster',
      instructions: 'Create a mini geometric/organic design using the Rule of Thirds, progressive rhythm, 3 unified colors, and a high-contrast focal point.',
      deliverables: ['1 completed 6×8 inch design with light 3×3 grid guide marks visible at the margins'],
      estimatedMinutes: 25,
    },
    reviewCheck: {
      question: 'According to the Rule of Thirds, where should a primary focal subject usually sit?',
      options: [
        'At the exact dead center of the rectangle',
        'Touch-cropped right against the top border edge',
        'Near one of the four intersections of a 3×3 grid',
        'Hidden completely off the paper',
      ],
      correctIndex: 2,
      explanation: 'Placing focal elements near grid intersections creates dynamic, balanced asymmetry.',
    },
    assessmentItems: [
      {
        question: 'According to the Rule of Thirds, where should a primary focal subject usually sit?',
        options: [
          'At the exact dead center of the rectangle',
          'Touch-cropped right against the top border edge',
          'Near one of the four intersections of a 3×3 grid',
          'Hidden completely off the paper',
        ],
        correctIndex: 2,
        explanation: 'Placing focal elements near grid intersections creates dynamic, balanced asymmetry.',
      },
      {
        question: 'Repeating arches along a bridge that shrink as they move into the distance creates:',
        options: ['Progressive rhythm and spatial depth', 'Radial confusion', 'Complimentary blindness', 'Flat symmetry only'],
        correctIndex: 0,
        explanation: 'Gradually changing repeated intervals produce progressive rhythm and strong perspective movement.',
      },
      {
        question: 'Which pair lists ONLY Principles of Design (no Elements of Art)?',
        options: ['Color & Value', 'Unity & Emphasis', 'Texture & Line', 'Shape & Balance'],
        correctIndex: 1,
        explanation: 'Unity and Emphasis are organizational principles; Color, Value, Texture, Line, and Shape are elements.',
      },
    ],
    lessonSummary:
      'Unit 1 integrates the seven visual elements with composition principles—balance, contrast, rhythm, unity, and the rule of thirds—to structure deliberate artworks.',
  }),

  defineGrade7Lesson({
    id: 'art-lesson-2',
    subjectId: 'art',
    unitId: 'art-observation',
    topicId: 'topic-art-drawing-persp',
    topicTitle: 'Observational Drawing & Linear Perspective',
    subtopicId: 'sub-art-obs-sketch',
    subtopicTitle: 'Observational Sketching, Balance & Everyday Materials',
    sequenceOrder: 5,
    progressionStage: 'intermediate',
    standards: ['NCAS.VA.Pr4'],
    title: 'Observational Sketching & Reading an Artwork',
    summary:
      'Train your eye to draw what you actually see using negative space, sighting proportions, and contour observation rather than guessed symbols.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Use negative space and pencil-sighting proportions to draw everyday objects accurately.',
      'Practice blind contour and gesture warm-ups to sharpen eye-hand coordination.',
      'Measure height-to-width ratios before adding fine details.',
    ],
    prerequisiteKnowledge: [
      'Understanding of contour lines, shapes, and tonal value shading from Unit 1.',
    ],
    keyVocabulary: [
      { term: 'Negative Space', definition: 'The empty space around and between the solid main subjects of an artwork.' },
      { term: 'Gesture Sketch', definition: 'A quick 30-to-60 second loose sketch capturing overall posture, tilt, and energy rather than outlines.' },
      { term: 'Proportion', definition: 'The accurate size relationship between one part of an object or figure and another.' },
      { term: 'Sighting', definition: 'Using an outstretched pencil and thumb to compare relative widths, heights, and angles of a live subject.' },
    ],
    sections: [
      {
        heading: 'Drawing What You See vs. Memory Symbols',
        paragraphs: [
          'Our brains love visual shortcuts: ask someone to draw a coffee mug or human eye from memory and they often sketch a generic icon. Observational drawing slows you down so you notice true curves, tilted ellipses, and overlapping edges.',
          'Checking negative space—such as the D-shaped window of air inside a mug handle or triangles between chair legs—forces your brain out of symbol mode because air spaces have no preset cartoon stereotype.',
        ],
      },
      {
        heading: 'Contour Warm-Ups & Sighting Ratios',
        paragraphs: [
          'Start drawing sessions with a 60-second blind contour (keeping your eyes glued to the object while never peeking at the paper) to build sensitivity. Then switch to sighting: hold your pencil straight at arm’s length, align the tip with the top of a bottle, slide your thumb to the bottom, and compare height vs. width before drawing.',
        ],
        calloutTitle: 'Creative Prompt: 60-Second Blind Contour Hand Study',
        calloutBody:
          'Place your non-drawing hand loosely on the desk. Look only at the creases and edge of your fingers for one full minute while gliding your pen continuously without lifting it.',
        calloutTone: 'creative',
      },
    ],
    workedExamples: [
      {
        title: 'Sighting a Kitchen Pitcher Before Shading',
        problem: 'Measure a tall pitcher so your sketch does not accidentally turn out too wide and squat.',
        steps: [
          'Lock one elbow straight and measure the full width of the pitcher with your pencil tip and thumb.',
          'Rotate your hand vertically without bending your elbow and count how many widths fit into the pitcher’s height (e.g., 2.5 widths tall).',
          'Draw a faint 1 : 2.5 bounding rectangle on your paper first, then block in curves inside it.',
        ],
        finalAnswer: 'A light bounding box matching the observed 1 : 2.5 ratio keeps proportions true.',
      },
    ],
    realWorldApplications: [
      'Botanical illustrators and forensic sketch artists rely on strict proportion sighting to document accurate forms.',
      'Animators warm up daily with rapid 30-second gesture studies to keep characters lively rather than stiff.',
    ],
    commonMistakes: [
      {
        mistake: 'Drawing an upturned coffee cup opening as a pointed football shape instead of a smooth rounded ellipse.',
        correction: 'Keep both left and right corners of circular rims smoothly curved, never sharp points.',
      },
      {
        mistake: 'Spending 20 minutes shading a small detail before checking whether the whole object fits on the paper.',
        correction: 'Block in the overall bounding box and largest proportions lightly in the first 2 minutes.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Set a pair of scissors partially open on your desk and draw ONLY the negative space triangles inside and around the handles.',
        hint: 'Shade the empty tabletop shapes first and watch the solid scissors emerge untouched!',
        solution: 'Accurate negative shapes automatically lock handle loops and blade angles into right proportion.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Describe how pencil sighting prevents a tall vase from looking squashed.',
        answerKey: 'You compare width directly to height at arm’s length and draw a matching ratio box first.',
      },
      {
        prompt: 'Why should an artist begin a figure or animal drawing with loose gesture lines instead of eyelashes or fingernails?',
        answerKey: 'Gesture locks weight, tilt, and action first; tiny details on a stiff frame cannot fix poor proportions.',
      },
      {
        prompt: 'True or False: Looking closely at a still life helps even digital illustrators.',
        answerKey: 'True—observational training improves proportions and lighting accuracy in any medium.',
      },
    ],
    criticalThinkingQuestions: [
      'Why do blind contour drawings look distorted yet still look unmistakably alive and observant?',
    ],
    homework: {
      title: 'Negative Space & Sighted Shoe Sketch',
      instructions: 'Place one athletic sneaker at a slight angle on a desk. Sketch one 60-second gesture, then draw a sighted contour study paying attention to shoelace negative spaces.',
      deliverables: ['1 quick gesture study + 1 careful observational sneaker contour drawing'],
      estimatedMinutes: 22,
    },
    reviewCheck: {
      question: 'Why do artists check negative space while sketching an object like a chair or mug?',
      options: [
        'To fill the entire paper with dark black ink',
        'To compare the shapes of empty gaps so proportions stay accurate',
        'To avoid drawing any shadows or textures',
        'To erase the main subject completely',
      ],
      correctIndex: 1,
      explanation: 'Observing empty negative shapes stops your brain from relying on guessed cartoon symbols.',
    },
    assessmentItems: [
      {
        question: 'Why do artists check negative space while sketching an object like a chair or mug?',
        options: [
          'To fill the entire paper with dark black ink',
          'To compare the shapes of empty gaps so proportions stay accurate',
          'To avoid drawing any shadows or textures',
          'To erase the main subject completely',
        ],
        correctIndex: 1,
        explanation: 'Observing empty negative shapes stops your brain from relying on guessed cartoon symbols.',
      },
      {
        question: 'Which drawing warm-up requires looking strictly at your subject rather than your paper?',
        options: ['Grid enlargement', 'Blind contour drawing', 'Two-point perspective', 'Stipple shading'],
        correctIndex: 1,
        explanation: 'Blind contour trains simultaneous visual tracking and pencil control without self-editing.',
      },
      {
        question: 'When sighting height-to-width proportions with a pencil, what must stay constant?',
        options: [
          'Keeping your arm locked straight at the same distance from your eyes',
          'Standing closer after every mark',
          'Using a red marker',
          'Closing both eyes',
        ],
        correctIndex: 0,
        explanation: 'Changing your elbow distance alters the apparent ruler scale of the pencil.',
      },
    ],
    lessonSummary:
      'Observational accuracy grows from blind contours, arm-length proportion sighting, and checking negative space before polishing details.',
  }),

  defineGrade7Lesson({
    id: 'art-lesson-5',
    subjectId: 'art',
    unitId: 'art-observation',
    topicId: 'topic-art-drawing-persp',
    topicTitle: 'Observational Drawing & Linear Perspective',
    subtopicId: 'sub-art-perspective',
    subtopicTitle: 'One-Point & Two-Point Linear Perspective',
    sequenceOrder: 6,
    progressionStage: 'intermediate',
    standards: ['NCAS.VA.Pr4'],
    title: 'One-Point & Two-Point Linear Perspective',
    summary:
      'Construct mathematically convincing 3D streets, interiors, and corners using horizon lines, vanishing points, and orthogonal receding lines.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Define horizon line (eye level), vanishing point, and orthogonal lines in linear perspective.',
      'Draw cubes and street scenes in accurate one-point perspective using a ruler.',
      'Differentiate one-point perspective (facing a flat front wall) from two-point perspective (looking at an exterior corner).',
    ],
    prerequisiteKnowledge: [
      'Confident ruler measurement and distinguishing vertical, horizontal, and diagonal lines.',
    ],
    keyVocabulary: [
      { term: 'Horizon Line', definition: 'A horizontal line across the scene matching the viewer’s exact eye level.' },
      { term: 'Vanishing Point (VP)', definition: 'A point on the horizon line where parallel receding edges appear to converge.' },
      { term: 'Orthogonal Lines', definition: 'Diagonal construction lines connecting box corners back to a vanishing point.' },
      { term: 'Two-Point Perspective', definition: 'Using two vanishing points on the horizon line when viewing a building or box from a corner angle.' },
    ],
    sections: [
      {
        heading: 'Rules of One-Point Perspective',
        paragraphs: [
          'Developed during the Renaissance and taught across Grade 7 art studios, linear perspective translates 3D depth onto flat paper mathematically. In one-point perspective, you face the flat front surface of a box or hallway: vertical lines stay straight vertical, horizontal lines stay straight horizontal, and depth edges aim cleanly toward a single Vanishing Point (VP) on the Horizon Line.',
          'Boxes drawn BELOW the horizon line show their top roof surfaces; boxes ABOVE the horizon line reveal their underside!',
        ],
      },
      {
        heading: 'When to Switch to Two-Point Perspective',
        paragraphs: [
          'When you stand facing the corner of a street building rather than flat against its doorway, BOTH left and right walls angle away into distance. Two-point perspective places VP Left and VP Right near opposite sides of the horizon line: vertical lines remain strictly vertical, while all left-wall edges aim to VP Left and right-wall edges aim to VP Right.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Drawing a One-Point Floating Box Above Eye Level',
        problem: 'Draw a 3D rectangular prism sitting above the horizon line in one-point perspective.',
        steps: [
          'Draw a crisp horizontal Horizon Line across the middle of your paper and mark one dot VP in the center.',
          'Draw a small flat rectangle above and slightly right of VP.',
          'Connect the lower-left, lower-right, and upper-left corners lightly to VP with a ruler.',
          'Draw one horizontal line and one vertical line cutting off the back edges, then erase excess guide rays.',
        ],
        finalAnswer: 'A crisp worm’s-eye view box revealing its front, left side, and bottom faces.',
      },
    ],
    realWorldApplications: [
      'Architects and interior designers draft 3D room concepts quickly in perspective before CAD modeling.',
      'Comic book and storyboard artists build city alleys and sci-fi corridors consistently with vanishing points.',
    ],
    commonMistakes: [
      {
        mistake: 'Tilting vertical wall edges sideways in perspective drawings.',
        correction: 'In both 1-point and 2-point perspective, building corners and door frames stay strictly parallel to the left/right edges of your page (90° vertical).',
      },
      {
        mistake: 'Placing two vanishing points too close together on small paper, causing distorted fish-eye angles.',
        correction: 'Space VP Left and VP Right wide near the far edges of the page (or beyond on scrap tape).',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Draw a Horizon Line with 1 VP and sketch three small squares: one above the horizon, one crossing through it, and one below it, then pull orthogonals from each.',
        hint: 'You only see the top of the bottom box, the bottom of the top box, and neither top nor bottom of the horizon-straddling box!',
        solution: 'Three consistent cubes demonstrating bird’s-eye, eye-level, and worm’s-eye views.',
      },
    ],
    independentPractice: [
      {
        prompt: 'If you can see the roof of a shed in a perspective drawing, is the shed above or below your horizon line?',
        answerKey: 'Below the horizon line (your eye level is higher than the roof).',
      },
      {
        prompt: 'In two-point perspective, how many vanishing points are placed on the horizon line, and which set of lines stays vertical?',
        answerKey: 'Two vanishing points; vertical wall edges remain strictly vertical.',
      },
      {
        prompt: 'What geometric term describes the diagonal guide rays connecting corners back to the vanishing point?',
        answerKey: 'Orthogonal lines.',
      },
    ],
    criticalThinkingQuestions: [
      'If a photographer crouches down close to a sidewalk vs. stands on a balcony, how does the Horizon Line shift in the resulting drawing?',
    ],
    homework: {
      title: '1-Point Bedroom Wall or 2-Point City Corner Sketch',
      instructions: 'Using a ruler and pencil, draft either a simple hallway/bedroom in 1-point perspective OR two adjacent street buildings in 2-point perspective.',
      deliverables: ['1 clean linear perspective drawing with visible horizon line, VP label(s), and vertical edges intact'],
      estimatedMinutes: 25,
    },
    reviewCheck: {
      question: 'In a one-point perspective drawing of a hallway, toward what point do the ceiling and baseboard side edges converge?',
      options: ['The focal corner', 'The Vanishing Point on the horizon line', 'The top margin edge', 'The lightest highlight'],
      correctIndex: 1,
      explanation: 'All parallel edges moving straight away from the viewer converge cleanly toward the Vanishing Point.',
    },
    assessmentItems: [
      {
        question: 'In a one-point perspective drawing of a hallway, toward what point do the ceiling and baseboard side edges converge?',
        options: ['The focal corner', 'The Vanishing Point on the horizon line', 'The top margin edge', 'The lightest highlight'],
        correctIndex: 1,
        explanation: 'All parallel edges moving straight away from the viewer converge cleanly toward the Vanishing Point.',
      },
      {
        question: 'Which sets of lines stay straight up-and-down (90° perpendicular to the horizon) in BOTH 1-point and 2-point perspective?',
        options: ['Roof pitches', 'Vertical edges', 'Sidewalk tiles', 'Orthogonal depth rays'],
        correctIndex: 1,
        explanation: 'Vertical edges do not tilt toward left or right horizon vanishing points.',
      },
      {
        question: 'When drawing a cereal box angled so its front corner points directly toward your nose, which perspective system fits best?',
        options: ['Zero-point aerial', 'One-point perspective', 'Two-point perspective', 'Blind contour'],
        correctIndex: 2,
        explanation: 'Two receding side planes meeting at a front vertical corner require two vanishing points.',
      },
    ],
    lessonSummary:
      'Linear perspective uses eye-level horizon lines, vanishing points, and orthogonal rays to translate believable three-dimensional spaces onto flat paper.',
  }),

  defineGrade7Lesson({
    id: 'art-lesson-6',
    subjectId: 'art',
    unitId: 'art-observation',
    topicId: 'topic-art-media-critique',
    topicTitle: 'Mixed Media, Art History & Critique',
    subtopicId: 'sub-art-media-port',
    subtopicTitle: 'Portraiture Proportions, Still Life & Mixed Media',
    sequenceOrder: 7,
    progressionStage: 'advanced',
    standards: ['NCAS.VA.Pr4'],
    title: 'Portraiture Proportions, Still Life & Mixed Media',
    summary:
      'Map foundational human facial proportions accurately and combine layered media such as collage, ink, colored pencil, and wash cleanly.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Apply average front-view head and facial proportion landmarks (eye line halfway down, feature spacing).',
      'Compose a layered still life combining overlapping planes and directional lighting.',
      'Combine dry and wet materials safely in mixed-media layering (dry over cured wet layers).',
    ],
    prerequisiteKnowledge: [
      'Ability to shade 3D rounded spheres/cylinders and check ratios via sighting.',
    ],
    keyVocabulary: [
      { term: 'Facial Proportion Landmarks', definition: 'Guiding alignments such as eyes placed halfway down the vertical height of the skull.' },
      { term: 'Mixed Media', definition: 'An artwork created by combining more than one medium—such as ink, watercolor wash, and paper collage.' },
      { term: 'Underpainting / Base Layer', definition: 'A broad initial tone or collage layer established before adding crisp detail on top.' },
      { term: 'Cast Shadow', definition: 'The shadow blocked onto a nearby table or face plane by an adjacent form.' },
    ],
    sections: [
      {
        heading: 'Core Facial Proportions for Grade 7',
        paragraphs: [
          'The biggest beginner portrait surprise is where the eyes sit: people draw eyes near the forehead because hair gets ignored! Measuring from crown to chin, the eyes actually sit halfway down the head.',
          'Space the eyes roughly one eye-width apart (five eye-widths across the whole face width). The bottom of the nose sits halfway between the eye line and chin, and the mouth line sits about one-third down from nose to chin—always remembering real faces vary gently around these guidelines.',
        ],
      },
      {
        heading: 'Smart Mixed-Media Layering Order',
        paragraphs: [
          'Mixed media blends textured paper scraps, watercolor or coffee washes, colored pencil, and permanent ink pen. Follow the "wet first, wait to dry, waxy/ink last" rule: water washes smear marker ink unless ink is waterproof or added last, and wax colored pencils resist water layers painted over them.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Building a Layered Mixed-Media Still Life',
        problem: 'Combine recycled newspaper strips, diluted ink wash, and charcoal/colored pencil into one lemon still-life study.',
        steps: [
          'Glue torn paper collage accents lightly for background texture and let glue dry completely.',
          'Paint a pale cool shadow wash behind the bowl.',
          'Once crisp dry, layer rich yellow/ochre colored pencil over the lemon and draw crisp waterproof ink contours only on focal shadow edges.',
        ],
        finalAnswer: 'Glued collage → dry watercolor/wash → dense colored pencil → selective waterproof ink accents.',
      },
    ],
    realWorldApplications: [
      'Editorial portrait illustrators mix torn paper texture, gouache, and ink pens for magazine profiles.',
      'Concept artists combine quick marker washes with white gel-pen highlights to render glass and fabrics rapidly.',
    ],
    commonMistakes: [
      {
        mistake: 'Drawing eyes too high in the upper quarter of the oval head, shrinking the forehead.',
        correction: 'Measure from the very top of the skull (including hair crown) to chin and put eyes right at the midpoint.',
      },
      {
        mistake: 'Brushing watery paint directly on top of water-soluble felt marker outlines, causing muddy bleeding.',
        correction: 'Use waterproof India ink last, or test marker solubility on scrap paper first.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Draw a light egg-shaped oval, bisect it horizontally and vertically, and lightly place the eye line, nose base, and mouth line.',
        hint: 'Check: Eye line = 1/2 height; Nose = halfway from eye line to chin; Mouth = 1/3 down from nose to chin.',
        solution: 'Balanced facial landmark grid leaving realistic space for the skull/forehead above the eyebrows.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Approximately how many eye-widths wide is the average front-facing head across the cheekbones?',
        answerKey: 'Five eye-widths wide (with one eye-width spacing between the two eyes).',
      },
      {
        prompt: 'In mixed media, why should wax colored pencils generally be layered AFTER watercolor washes have dried?',
        answerKey: 'Wax repels water (wax resist), preventing smooth watercolor absorption if applied underneath.',
      },
      {
        prompt: 'Where do human ears generally align vertically on a straight-on portrait?',
        answerKey: 'Roughly between the brow/eye line at the top and the base of the nose at the bottom.',
      },
    ],
    criticalThinkingQuestions: [
      'Why are proportion guidelines treated as flexible starting landmarks rather than rigid stamps when drawing real portraits?',
    ],
    homework: {
      title: 'Proportion Map Self-Portrait or Mixed-Media Collage',
      instructions: 'Sketch a light facial proportion study with subtle shading OR assemble a 6×8 inch mixed-media collage fruit study.',
      deliverables: ['1 completed study labeling at least 2 combined media or facial proportion guide lines'],
      estimatedMinutes: 25,
    },
    reviewCheck: {
      question: 'When mapping an average human head from crown to chin, where is the eye line located?',
      options: [
        'One-quarter down from the top',
        'Halfway down the vertical height of the head',
        'Two-thirds down near the jaw',
        'Right below the chin',
      ],
      correctIndex: 1,
      explanation: 'Measuring from top of skull to chin places eyes cleanly at the vertical midpoint.',
    },
    assessmentItems: [
      {
        question: 'When mapping an average human head from crown to chin, where is the eye line located?',
        options: [
          'One-quarter down from the top',
          'Halfway down the vertical height of the head',
          'Two-thirds down near the jaw',
          'Right below the chin',
        ],
        correctIndex: 1,
        explanation: 'Measuring from top of skull to chin places eyes cleanly at the vertical midpoint.',
      },
      {
        question: 'Which layering sequence avoids smearing water-soluble ink during mixed-media work?',
        options: [
          'Washable marker first, heavy water wash second',
          'Wet paper/paint wash first, allow full drying, then ink line details last',
          'Wet glue and charcoal wet together',
          'Heavy oil pastel under light watercolor',
        ],
        correctIndex: 1,
        explanation: 'Allowing wet collage and paint washes to dry before detailed ink preserves sharp clean edges.',
      },
      {
        question: 'About how wide is the space between a person’s two eyes in standard front-view proportion guides?',
        options: ['Half an eye width', 'One eye width', 'Three eye widths', 'No space'],
        correctIndex: 1,
        explanation: 'The classic five-eye rule places one eye width cleanly between the inner corners.',
      },
    ],
    lessonSummary:
      'Accurate facial landmarks and planned mixed-media layering sequence allow Grade 7 artists to combine confident structure with expressive surfaces.',
  }),

  defineGrade7Lesson({
    id: 'art-lesson-7',
    subjectId: 'art',
    unitId: 'art-observation',
    topicId: 'topic-art-media-critique',
    topicTitle: 'Mixed Media, Art History & Critique',
    subtopicId: 'sub-art-critique-hist',
    subtopicTitle: 'Art Critique Protocol, Art Traditions & Unit 2 Revision',
    sequenceOrder: 8,
    progressionStage: 'revision',
    standards: ['NCAS.VA.Re7'],
    title: 'Art Critique Protocol, Art Traditions & Unit 2 Revision',
    summary:
      'Analyze artworks objectively using the four-step Describe–Analyze–Interpret–Evaluate critique protocol and connect American and global artistic traditions.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Apply the 4-step art critique sequence (Describe, Analyze, Interpret, Evaluate) respectfully and evidence-based.',
      'Compare purposes of art across American traditions (muralism, folk craft, Hudson River landscapes, Harlem Renaissance) and global traditions.',
      'Review Unit 2 observational drawing, perspective, mixed media, and critique principles.',
    ],
    prerequisiteKnowledge: [
      'Complete vocabulary of Elements of Art, Principles of Design, perspective, and drawing media.',
    ],
    keyVocabulary: [
      { term: 'Art Criticism (4-Step)', definition: 'A structured process: Describe literal facts, Analyze elements/principles, Interpret mood/meaning, Evaluate craftsmanship.' },
      { term: 'Narrative Art', definition: 'Artwork created specifically to tell a story, celebrate community history, or record events.' },
      { term: 'Craftsmanship', definition: 'The skill, care, and intentional neatness shown in handling materials and finish.' },
      { term: 'Harlem Renaissance', definition: 'The vibrant 1920s–1930s African American cultural movement celebrating music, community, and visual storytelling.' },
    ],
    sections: [
      {
        heading: 'The 4-Step Art Critique Protocol',
        paragraphs: [
          'Critiquing art is not simply saying "I like it" or "looks weird." Following Edmund Feldman’s widely used four-step sequence keeps discussion evidence-based: (1) Describe only literal visual facts (medium, figures, colors, setting). (2) Analyze how the artist arranged Elements & Principles (where is the emphasis, balance, perspective?).',
          '(3) Interpret what story, emotion, or cultural idea the visual clues support. (4) Evaluate the piece’s effectiveness and craftsmanship fairly.',
        ],
      },
      {
        heading: 'American & Global Art Traditions in Context',
        paragraphs: [
          'Across US and world history, visual art preserves community stories and landscapes: Indigenous North American basketry and ceramics blend geometric pattern with everyday utility; 19th-century Hudson River painters used atmospheric perspective to celebrate vast landscapes; Harlem Renaissance artists like Jacob Lawrence used bold flat shapes and visual rhythm to document migration and community resilience.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Critiquing a Community Mural Step by Step',
        problem: 'Apply Describe → Analyze → Interpret to a mural showing interlocking gears, books, and green leaves behind neighborhood runners.',
        steps: [
          'Describe: Bright teal, gold, and terracotta paint showing athletes, open books, and gears across a brick wall.',
          'Analyze: Diagonal rhythm of runners guides the eye to the bright sunlit book at the lower-right rule-of-thirds intersection.',
          'Interpret: The imagery connects physical perseverance, education, and teamwork powering neighborhood growth.',
        ],
        finalAnswer: 'Evidence from color, diagonal rhythm, and symbols backs up a reasoned interpretation.',
      },
    ],
    realWorldApplications: [
      'Museum curators write wall placards helping visitors observe literal details before jumping to historical interpretations.',
      'Creative teams give constructive peer feedback during portfolio reviews using specific visual vocabulary instead of vague opinions.',
    ],
    commonMistakes: [
      {
        mistake: 'Jumping straight to judgment ("I think it is boring") in Step 1 before noticing literal details.',
        correction: 'Begin strictly with neutral factual observation during the Describe step.',
      },
      {
        mistake: 'Confusing artistic abstraction with lack of skill.',
        correction: 'Artists like Jacob Lawrence simplified shapes intentionally to boost rhythmic storytelling and emotional clarity.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Write one neutral "Describe" sentence and one "Analyze" sentence about a hypothetical ink drawing showing a lone umbrella in empty white snow.',
        hint: 'Describe names objects/colors only; Analyze names contrast, negative space, or focal placement.',
        solution: 'Describe: A dark curved umbrella stands in wide pale negative space. Analyze: High dark-against-white value contrast and generous asymmetry create lonely emphasis.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Put the 4 critique steps in the correct sequence: Evaluate, Describe, Interpret, Analyze.',
        answerKey: '1. Describe → 2. Analyze → 3. Interpret → 4. Evaluate.',
      },
      {
        prompt: 'How do museums distinguish cultural storytelling murals from pure commercial logos?',
        answerKey: 'Murals preserve community heritage, shared struggles, and cultural symbols in public spaces rather than selling one product.',
      },
      {
        prompt: 'Review Unit 2: Name the perspective clue used when drawing two sides of a street corner.',
        answerKey: 'Two-point linear perspective with Horizon Line and VP Left / VP Right.',
      },
    ],
    criticalThinkingQuestions: [
      'Can two thoughtful viewers look at the exact same artwork and arrive at slightly different Interpretations while respecting the same factual Description? Why?',
    ],
    homework: {
      title: 'Four-Step Artwork Reflection Card',
      instructions: 'Choose one famous American artwork (or your favorite self-made Grade 7 drawing) and write 1–2 sentences for each step: Describe, Analyze, Interpret, Evaluate.',
      deliverables: ['1 completed 4-step critique paragraph card citing at least 3 Elements/Principles'],
      estimatedMinutes: 20,
    },
    reviewCheck: {
      question: 'In the 4-step art critique process, what happens during Step 1 (Describe)?',
      options: [
        'Stating whether you would hang the piece in your room',
        'Listing only the literal objects, colors, and medium you observe without judging',
        'Guessing the artist’s childhood memories',
        'Scoring the painting out of 10 points',
      ],
      correctIndex: 1,
      explanation: 'Description begins with neutral, factual visual inventory before analysis, interpretation, or evaluation.',
    },
    assessmentItems: [
      {
        question: 'In the 4-step art critique process, what happens during Step 1 (Describe)?',
        options: [
          'Stating whether you would hang the piece in your room',
          'Listing only the literal objects, colors, and medium you observe without judging',
          'Guessing the artist’s childhood memories',
          'Scoring the painting out of 10 points',
        ],
        correctIndex: 1,
        explanation: 'Description begins with neutral, factual visual inventory before analysis, interpretation, or evaluation.',
      },
      {
        question: 'Which critique step examines how the artist used balance, focal emphasis, and value contrast?',
        options: ['Describe', 'Analyze', 'Interpret', 'Frame'],
        correctIndex: 1,
        explanation: 'Analysis focuses specifically on how Elements of Art and Principles of Design are organized.',
      },
      {
        question: 'Which American art movement of the 1920s–30s used rhythmic geometric narrative paintings to celebrate community history?',
        options: ['Harlem Renaissance', 'Cave Painting', 'Classical Roman Mosaic', 'Art Nouveau Glass'],
        correctIndex: 0,
        explanation: 'Harlem Renaissance visual artists such as Jacob Lawrence championed bold rhythmic storytelling.',
      },
    ],
    lessonSummary:
      'Unit 2 unites observational proportion, linear perspective, mixed-media craft, and the four-step critique framework so Grade 7 students can both create and interpret visual art thoughtfully.',
  }),
];
