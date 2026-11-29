import type { Lesson } from '../../types/study';
import { defineGrade7Lesson } from './lessonBuilder';

export const PE_GRADE7_LESSONS: Lesson[] = [
  // ================= UNIT 1: PHYSICAL FITNESS =================
  defineGrade7Lesson({
    id: 'pe-lesson-1',
    subjectId: 'pe',
    unitId: 'pe-fitness',
    topicId: 'topic-pe-fit-components',
    topicTitle: 'Fitness Components, FITT & Conditioning Safety',
    subtopicId: 'sub-pe-warmup-basics',
    subtopicTitle: 'Physical Fitness: Warm-Up, Hydration & Safe Bodyweight Form',
    sequenceOrder: 1,
    progressionStage: 'beginner',
    standards: ['SHAPE.S3.M7'],
    title: 'Physical Fitness: Warm-Ups, Hydration & Safe Conditioning',
    summary:
      'Build lifelong active habits through structured dynamic warm-ups, proactive hydration, and clean posture across foundational bodyweight exercises.',
    difficulty: 'foundational',
    estimatedMinutes: 13,
    learningObjectives: [
      'Explain why 5-minute dynamic warm-ups prepare cold muscles and joints better than static holding stretches.',
      'Practice smart hydration habits before, during, and after moderate-to-vigorous PE activity.',
      'Execute bodyweight squats, planks, and push-ups with neutral spine and safe knee/hip alignment.',
    ],
    prerequisiteKnowledge: [
      'Ability to follow clear safety boundaries in gym or open outdoor spaces.',
    ],
    keyVocabulary: [
      { term: 'Dynamic Warm-Up', definition: 'Controlled moving drills (high knees, arm circles, walking lunges) gradually raising muscle warmth and heart rate.' },
      { term: 'Cool-Down', definition: 'Slowing movement at the end of exercise paired with calm breathing and gentle static stretching.' },
      { term: 'Neutral Spine', definition: 'Keeping head, upper back, and hips stacked evenly without arching or rounding sharply.' },
      { term: 'Electrolytes & Hydration', definition: 'Replenishing fluids lost through sweat so muscles contract cleanly and body temperature stays regulated.' },
    ],
    sections: [
      {
        heading: 'Warm Up First, Cool Down Last',
        paragraphs: [
          'Spend 5 minutes warming up dynamically before running or playing sports so synovial fluid lubricates joints and warm blood reaches working muscles. Save static 20–30 second stretches for the cool-down phase afterward, when muscles are already warm and pliable.',
          'Drink small sips of water consistently before and during PE rather than waiting until dizziness or dry-mouth thirst sets in.',
        ],
        calloutTitle: 'Safety & Adult Supervision Notice',
        calloutBody:
          'Exercise on non-slip surfaces wearing laced athletic shoes, stop immediately if sharp joint pain or lightheadedness strikes, and follow teacher or parent/guardian supervision.',
        calloutTone: 'safety',
      },
      {
        heading: 'Clean Bodyweight Mechanics',
        paragraphs: [
          'Quality movement always beats rushed counts: in squats, hinge hips back while keeping knees tracking over toes rather than caving inward; in planks, brace your core gently so hips neither sag toward the floor nor pike up into a tent.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Sequencing a Safe 25-Minute Conditioning Session',
        problem: 'Order these segments safely: Static Hamstring Stretch, 15-Minute Circuit, 5-Minute Arm Circles & Light Jog.',
        steps: [
          'Start with 5-minute dynamic movement (arm circles + light jog) to warm tissues.',
          'Perform 15-minute bodyweight circuit focusing on posture.',
          'Finish with slow walking + static hamstring stretches during cool-down.',
        ],
        finalAnswer: 'Dynamic Warm-Up → Main Activity → Cool-Down & Static Stretch.',
      },
    ],
    realWorldApplications: [
      'Varsity athletes, dancers, and firefighters all use 5–10 minute dynamic warm-ups to slash muscle strain injuries.',
      'Steady water intake maintains focus and reaction speed during hot afternoon PE or soccer games.',
    ],
    commonMistakes: [
      {
        mistake: 'Dropping into deep cold hamstring holds right before a sprint.',
        correction: 'Use dynamic leg swings first; reserve long static holds for cool-down.',
      },
      {
        mistake: 'Letting knees collapse inward or heels lift off the ground during bodyweight squats.',
        correction: 'Keep heels flat, chest proud, and knees aligned with your second toes.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Design a 3-move dynamic warm-up lasting 3 minutes inside a small bedroom or gym lane.',
        hint: 'Mix upper-body, core/hip, and light cardio steps.',
        solution: '60s brisk march + arm circles, 60s alternating toy-soldier kicks/inchworms, 60s jumping jacks or high knees.',
      },
    ],
    independentPractice: [
      {
        prompt: 'When is static stretching safest and most effective during a workout?',
        answerKey: 'At the end during the cool-down, when muscles are warm.',
      },
      {
        prompt: 'What posture check fixes sagging hips in a forearm plank?',
        answerKey: 'Tightening core abdominal muscles and glutes to hold a straight line from ears to heels.',
      },
      {
        prompt: 'Why should you hydrate BEFORE feeling intensely thirsty during PE?',
        answerKey: 'Thirst lags behind actual fluid loss; early water sips prevent overheating and fatigue.',
      },
    ],
    criticalThinkingQuestions: [
      'Why does performing 10 slow, crisp push-ups build strength more safely than 25 fast half-reps with bent backs?',
    ],
    homework: {
      title: 'Personal Warm-Up & Form Check Log',
      instructions: 'Practice one 5-minute dynamic warm-up + 2 rounds of clean wall/knee push-ups and squats, logging posture and water breaks.',
      deliverables: ['1 completed safety & hydration reflection log'],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'Which activity is best at the very start of a PE session before playing a sport?',
      options: [
        'Sprinting at maximum speed immediately',
        'A 5-minute dynamic warm-up with light jogging and arm circles',
        'Holding extreme stretches on cold muscles for 3 minutes',
        'Skipping water until the next morning',
      ],
      correctIndex: 1,
      explanation: 'Dynamic warm-ups raise muscle temperature and prepare joints smoothly.',
    },
    assessmentItems: [
      {
        question: 'Which activity is best at the very start of a PE session before playing a sport?',
        options: [
          'Cold sprints',
          'A 5-minute dynamic warm-up with light jogging and arm circles',
          'Extreme cold splits',
          'Skipping hydration',
        ],
        correctIndex: 1,
        explanation: 'Active dynamic movement prepares joints and raises heart rate smoothly.',
      },
      {
        question: 'What is the safest posture cue for a plank?',
        options: [
          'Drop hips low toward the floor',
          'Keep a straight line from head through shoulders, hips, and heels',
          'Hold breath tightly',
          'Arch lower back sharply',
        ],
        correctIndex: 1,
        explanation: 'Neutral braced alignment protects the lower spine.',
      },
      {
        question: 'When should slow static stretching (holding 20–30 seconds) primarily occur?',
        options: ['Immediately after waking up before running', 'During the cool-down after exercise', 'Instead of water breaks', 'Only on rainy days'],
        correctIndex: 1,
        explanation: 'Warm post-exercise muscles respond safely to static stretching.',
      },
    ],
    lessonSummary:
      'Safe PE training opens with dynamic warm-ups, protects posture during controlled bodyweight work, hydrates proactively, and concludes with calm cool-down stretches.',
  }),

  defineGrade7Lesson({
    id: 'pe-lesson-5',
    subjectId: 'pe',
    unitId: 'pe-fitness',
    topicId: 'topic-pe-fit-components',
    topicTitle: 'Fitness Components, FITT & Conditioning Safety',
    subtopicId: 'sub-pe-fitt-components',
    subtopicTitle: 'Five Health-Related Fitness Components & FITT Principle',
    sequenceOrder: 2,
    progressionStage: 'intermediate',
    standards: ['SHAPE.S3.M7'],
    title: 'Five Fitness Components & The FITT Training Principle',
    summary:
      'Classify activities across the 5 health-related fitness components and adjust workouts thoughtfully using Frequency, Intensity, Time, and Type (FITT).',
    difficulty: 'grade-level',
    estimatedMinutes: 14,
    learningObjectives: [
      'Define the 5 health-related fitness components: Cardiovascular Endurance, Muscular Strength, Muscular Endurance, Flexibility, and Body Composition.',
      'Distinguish muscular strength (max force) from muscular endurance (repeated contractions over time).',
      'Apply FITT (Frequency, Intensity, Time, Type) to build balanced weekly routines.',
    ],
    prerequisiteKnowledge: [
      'Basic familiarity with warm-ups, cool-downs, and aerobic vs. strength exercises.',
    ],
    keyVocabulary: [
      { term: 'Cardiovascular Endurance', definition: 'Heart and lung capacity to deliver oxygen during sustained brisk walking, jogging, cycling, or swimming.' },
      { term: 'Muscular Strength vs. Endurance', definition: 'Strength = peak force in one effort; Endurance = repeating contractions cleanly without early fatigue.' },
      { term: 'Flexibility', definition: 'Healthy range of motion around joints allowing smooth bending, reaching, and stroke reach.' },
      { term: 'FITT Principle', definition: 'Four dials for adjusting training: Frequency (days/week), Intensity (how hard), Time (minutes), Type (which activity).' },
    ],
    sections: [
      {
        heading: 'The Five Health-Related Fitness Pillars',
        paragraphs: [
          'SHAPE America standards highlight five pillars supporting lifelong health—not just sports trophies: Cardiovascular Endurance (jogging, jump rope, swim laps), Muscular Strength (heavy push or vertical jump power), Muscular Endurance (holding planks, 20 squats), Flexibility (shoulder mobility, sit-and-reach), and healthy Body Composition supported by active movement and balanced nourishment.',
        ],
      },
      {
        heading: 'Dialing Workouts with FITT',
        paragraphs: [
          'Avoid jumping abruptly from 0 workouts to daily extreme training! Adjust just one or two FITT dials gradually: Frequency (3–5 days/week), Intensity (moderate brisk talk-test vs. vigorous), Time (15–45 minutes), and Type (mixing cycling, badminton, and mobility so joints stay fresh).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Using FITT to Improve Mile Stamina Safely',
        problem: 'A Grade 7 student walks briskly 2 days a week for 15 minutes and wants to build 20-minute continuous jogging stamina.',
        steps: [
          'Keep Frequency steady at 3 days/week.',
          'Increase Time gently from 15 → 20 minutes first.',
          'Vary Intensity via walk-jog intervals (2 min jog / 1 min brisk walk) before continuous jogging.',
        ],
        finalAnswer: 'Adjust Frequency + Time smoothly before pushing intense speed.',
      },
    ],
    realWorldApplications: [
      'Physical therapists customize FITT schedules gently after sprains so tendons strengthen safely.',
      'Balancing cardio, strength, and mobility prevents repetitive-strain soreness in school sports.',
    ],
    commonMistakes: [
      {
        mistake: 'Confusing running 5 laps quickly with Muscular Strength instead of Cardiovascular Endurance.',
        correction: 'Sustained heart-lung effort measures Cardiovascular Endurance; peak force measures Strength.',
      },
      {
        mistake: 'Cranking up Frequency, Intensity, AND Time simultaneously in Week 1.',
        correction: 'Increase only ONE FITT dial slightly per week to avoid shin splints or burnout.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Match each activity to its primary fitness component: (a) 20-minute swim; (b) 25 sequential curl-ups; (c) shoulder stretch.',
        hint: 'Cardio vs. Endurance vs. Flexibility.',
        solution: '(a) Cardiovascular Endurance; (b) Muscular Endurance; (c) Flexibility.',
      },
    ],
    independentPractice: [
      {
        prompt: 'What do the 4 letters of FITT stand for?',
        answerKey: 'Frequency, Intensity, Time, Type.',
      },
      {
        prompt: 'Give one real-sport example comparing Muscular Strength vs. Muscular Endurance.',
        answerKey: 'Vertical jump / lifting a heavy box once = Strength; paddling a kayak steadily for 20 minutes = Muscular Endurance.',
      },
      {
        prompt: 'Which component helps a badminton player stretch smoothly into low corner lunges without strain?',
        answerKey: 'Flexibility (along with muscular control).',
      },
    ],
    criticalThinkingQuestions: [
      'Why does changing the "Type" of workout (e.g., swimming after track days) protect knees and ankles across a sports season?',
    ],
    homework: {
      title: 'My Weekly FITT Balance Table',
      instructions: 'Build a 4-day Grade 7 active plan labeling Frequency, Intensity, Time, and Type across cardio, strength/endurance, and flexibility.',
      deliverables: ['1 balanced FITT plan table covering all 5 health components'],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'In the FITT principle, what does the second "T" (Type) refer to?',
      options: [
        'Total heart beats per hour',
        'Specific mode or kind of physical activity chosen (e.g., swimming vs. cycling)',
        'Time spent stretching only',
        'Temperature of the gym',
      ],
      correctIndex: 1,
      explanation: 'Frequency = how often; Intensity = how hard; Time = how long; Type = which activity.',
    },
    assessmentItems: [
      {
        question: 'In the FITT principle, what does "Type" describe?',
        options: [
          'Total calories',
          'The specific kind of exercise chosen (jogging, badminton, yoga, swimming)',
          'Time per set',
          'Heart rate limit',
        ],
        correctIndex: 1,
        explanation: 'Type determines which fitness components the movement targets.',
      },
      {
        question: 'Holding a plank or completing 30 rhythmic push-ups primarily trains:',
        options: ['Muscular Endurance', 'Static lung capacity only', 'Reaction latency', 'Court lines'],
        correctIndex: 0,
        explanation: 'Sustained repeated muscular effort measures Muscular Endurance.',
      },
      {
        question: 'Why should athletes raise FITT variables gradually rather than all at once?',
        options: [
          'To let tendons, bones, and muscles adapt safely without overuse injury',
          'Because gyms restrict workouts to once monthly',
          'So warm-ups become unnecessary',
          'To eliminate cool-downs',
        ],
        correctIndex: 0,
        explanation: 'Progressive overload prevents sprains, shin splints, and fatigue.',
      },
    ],
    lessonSummary:
      'Understanding the five health-related fitness pillars and tuning Frequency, Intensity, Time, and Type empowers students to design balanced lifelong exercise.',
  }),

  defineGrade7Lesson({
    id: 'pe-lesson-6',
    subjectId: 'pe',
    unitId: 'pe-fitness',
    topicId: 'topic-pe-fit-wellness',
    topicTitle: 'Heart Rate Zones, Nutrition & Personal Fitness Planning',
    subtopicId: 'sub-pe-hr-nutrition',
    subtopicTitle: 'Target Heart Rate, Aerobic Endurance, Nutrition & Sleep',
    sequenceOrder: 3,
    progressionStage: 'intermediate',
    standards: ['SHAPE.S3.M7'],
    title: 'Target Heart Rate Zones, Fueling Nutrition & Sleep Recovery',
    summary:
      'Measure resting vs. exercise pulse, calculate safe aerobic Target Heart Rate zones (60%–85%), and pair balanced whole-food nutrition with 8–10 hours of Grade 7 sleep.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Measure radial (wrist) or carotid (neck) pulse accurately over 15 seconds and multiply by 4 for BPM.',
      'Estimate Maximum Heart Rate (~220 minus age) and Target Aerobic Zone (60%–85%) plus the Talk Test.',
      'Explain how complex carbohydrates, lean protein, hydration, and 8–10 hours of sleep rebuild active bodies.',
    ],
    prerequisiteKnowledge: [
      'Basic percent multiplication from Pre-Algebra and Fitness FITT concepts.',
    ],
    keyVocabulary: [
      { term: 'Resting Heart Rate (RHR)', definition: 'Beats per minute while sitting calmly; lowers smoothly as cardiovascular fitness improves.' },
      { term: 'Target Heart Rate Zone', definition: 'Safe moderate-to-vigorous aerobic effort range (roughly 60%–85% of 220 minus age).' },
      { term: 'Talk Test', definition: 'Simple intensity check: during moderate aerobic effort you can speak in full sentences, not sing effortlessly.' },
      { term: 'Recovery Sleep', definition: '8–10 hours nightly during Grade 7 growth when muscles repair fibers and brains lock motor memory.' },
    ],
    sections: [
      {
        heading: 'Measuring Pulse & Target Heart Rate Math',
        paragraphs: [
          'Place two fingertips gently (never your thumb, which has its own pulse!) on your wrist below the thumb base or along one side of your neck. Count beats for 15 seconds and multiply by 4 for Beats Per Minute (BPM). For a 13-year-old, estimated Maximum HR = 220 - 13 = 207 BPM; a healthy aerobic Target Zone (60%–80%) spans roughly 124 to 166 BPM.',
          'Prefer no stopwatch? Use the Talk Test: moderate intensity lets you converse comfortably in short sentences without gasping.',
        ],
      },
      {
        heading: 'Fueling Activity & Respecting Sleep Recovery',
        paragraphs: [
          'Fitness grows during recovery, NOT during the exhaustion itself! Complex carbohydrates (oats, brown rice, fruit, whole-grain toast) fuel energy evenly; proteins (beans, eggs, fish, yogurt, nuts) repair muscle fibers; colorful vegetables provide micronutrients; and 8–10 hours of steady sleep accelerates reaction speed, immunity, and growth.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Calculating 15-Second Pulse & Aerobic Target Zone',
        problem: 'A 12-year-old counts 34 beats in 15 seconds right after brisk stair climbing. What is their current BPM, and does it sit inside a 60%–85% aerobic zone?',
        steps: [
          'Current BPM = 34 × 4 = 136 BPM.',
          'Estimated Max HR = 220 - 12 = 208 BPM.',
          'Target Zone: 0.60 × 208 ≈ 125 BPM to 0.85 × 208 ≈ 177 BPM.',
        ],
        finalAnswer: '136 BPM sits cleanly inside the 125–177 BPM aerobic training zone!',
      },
    ],
    realWorldApplications: [
      'Smartwatches and school PE heart-rate monitors use these exact percentage zones to prevent overtraining.',
      'Middle school students who sleep 9+ hours regularly test stronger on memory and coordinate skills.',
    ],
    commonMistakes: [
      {
        mistake: 'Using your thumb to check carotid neck pulse, accidentally counting your own thumb beat.',
        correction: 'Always measure gently with index + middle fingertips on one side only.',
      },
      {
        mistake: 'Treating sugary energy drinks or soda as sports hydration.',
        correction: 'Plain water (plus whole-food fruit/snacks after heavy sweat) hydrates without caffeine jitters or sugar crashes.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Compute 60% and 80% target bounds for Max HR = 207 BPM (age 13).',
        hint: '0.6 × 207 and 0.8 × 207.',
        solution: '~124 BPM to ~166 BPM.',
      },
    ],
    independentPractice: [
      {
        prompt: 'If you count 18 resting heart beats in 15 seconds, what is your Resting Heart Rate in BPM?',
        answerKey: '72 BPM (18 × 4).',
      },
      {
        prompt: 'During a moderate Talk Test jog, should you be able to sing an opera aria OR speak in comfortable phrases?',
        answerKey: 'Speak in comfortable phrases (if you can sing easily, intensity is light; if you can barely say 2 words, intensity is vigorous).',
      },
      {
        prompt: 'Why is 8–10 hours of sleep vital for young athletes and students?',
        answerKey: 'Sleep repairs muscle tissue, supports growth hormones, and consolidates coordination and academic memory.',
      },
    ],
    criticalThinkingQuestions: [
      'Why does an aerobically fit swimmer often have a LOWER resting heart rate (say 56 BPM vs. 78 BPM) than a sedentary peer?',
    ],
    homework: {
      title: 'Heart-Rate & Wellness Log',
      instructions: 'Record your resting 15-second pulse sitting calmly, do 3 minutes of brisk jumping/stepping, measure active pulse immediately, and check against your 60%–85% zone.',
      deliverables: ['Resting BPM, Active BPM, and calculated 60%–85% zone verification'],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'If a Grade 7 student counts 32 beats in 15 seconds using two fingertips on their wrist, what is their heart rate in BPM?',
      options: ['64 BPM', '96 BPM', '128 BPM', '160 BPM'],
      correctIndex: 2,
      explanation: 'There are four 15-second intervals in 60 seconds, so 32 × 4 = 128 BPM.',
    },
    assessmentItems: [
      {
        question: 'If a student counts 32 beats in 15 seconds, what is their Beats Per Minute (BPM)?',
        options: ['64 BPM', '96 BPM', '128 BPM', '160 BPM'],
        correctIndex: 2,
        explanation: 'Multiply a 15-second pulse count by 4 to get beats per minute.',
      },
      {
        question: 'Which fingertips should measure pulse cleanly at the wrist or neck?',
        options: [
          'Your thumb pressing hard on both sides of the throat',
          'Index and middle fingertips pressed gently on one side',
          'All five fingers flat',
          'Palm heel only',
        ],
        correctIndex: 1,
        explanation: 'Index + middle fingertips avoid counting the thumb’s own pulse.',
      },
      {
        question: 'What is the recommended nightly sleep range for middle-school adolescents (Grade 7)?',
        options: ['4–5 hours', '6 hours', '8–10 hours', '14 hours'],
        correctIndex: 2,
        explanation: 'Pediatric guidelines recommend 8–10 hours nightly for middle-school growth and recovery.',
      },
    ],
    lessonSummary:
      'Tracking 15-second pulse BPM, pacing within safe 60%–85% target aerobic zones, eating balanced fuel, and prioritizing 8–10 hours of sleep build resilient fitness.',
  }),

  defineGrade7Lesson({
    id: 'pe-lesson-7',
    subjectId: 'pe',
    unitId: 'pe-fitness',
    topicId: 'topic-pe-fit-wellness',
    topicTitle: 'Heart Rate Zones, Nutrition & Personal Fitness Planning',
    subtopicId: 'sub-pe-fit-revision',
    subtopicTitle: 'Injury Prevention, Personal Plan & Unit 1 Revision',
    sequenceOrder: 4,
    progressionStage: 'revision',
    standards: ['SHAPE.S3.M7'],
    title: 'Injury Prevention, Personal Fitness Planning & Unit 1 Revision',
    summary:
      'Apply smart soreness vs. injury judgment, R.I.C.E. first-aid steps, SMART goal setting, and review all Grade 7 Unit 1 Physical Fitness concepts.',
    difficulty: 'grade-level',
    estimatedMinutes: 14,
    learningObjectives: [
      'Distinguish normal mild muscle fatigue/DOMS from sharp warning pain requiring rest and adult assessment.',
      'Explain standard mild-sprain care basics (Rest, Ice, Compression, Elevation — under adult/trainer care).',
      'Write a realistic SMART Grade 7 fitness goal combining Unit 1 components, FITT, and heart-rate pacing.',
    ],
    prerequisiteKnowledge: [
      'Mastery of warm-ups, FITT, 5 components, and heart rate zones from Unit 1 Lessons 1–3.',
    ],
    keyVocabulary: [
      { term: 'DOMS vs. Acute Pain', definition: 'Normal 24–48h mild soreness after new effort vs. sudden sharp joint/bone pain demanding immediate stop.' },
      { term: 'R.I.C.E. Care', definition: 'Initial adult-guided response to minor strains/sprains: Rest, Ice (wrapped), gentle Compression, Elevation.' },
      { term: 'SMART Goal', definition: 'Specific, Measurable, Achievable, Relevant, Time-bound physical target (e.g., jog 12 min smoothly by Month End).' },
      { term: 'Cross-Training', definition: 'Alternating varied activities (running, swimming, cycling) so no single joint bears nonstop repetitive impact.' },
    ],
    sections: [
      {
        heading: 'Preventing Overuse & Listening to Pain Signals',
        paragraphs: [
          'Healthy training distinguishes mild muscular fatigue ("burn") from sharp pinching in knees, ankles, or lower back. Ignoring sharp pain turns a minor tweak into a weeks-long injury. Stop immediately, alert a coach/teacher/parent, and support mild bumps calmly with Rest, wrapped Ice, light Compression, and Elevation while seeking medical advice if swelling persists.',
        ],
      },
      {
        heading: 'SMART Personal Fitness Planning & Unit 1 Recap',
        paragraphs: [
          'Swap vague wishes ("get fitter") for SMART goals: "Complete three 25-minute brisk walk-jog + bodyweight sessions per week for 4 weeks at 65%–75% Target Heart Rate." Review Unit 1 pillars: Warm-Up/Cool-Down, 5 Components, FITT, Pulse/BPM, Hydration, Nutrition, and Sleep.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Rewriting a Vague Fitness Wish into a SMART Goal',
        problem: 'Turn "I want to do more push-ups" into a clear 4-week SMART goal.',
        steps: [
          'Specific & Measurable: Build up to 15 clean chest-to-fist push-ups (or incline push-ups) in one set.',
          'Actionable FITT & Time-Bound: Practice 3 sets of clean reps every Monday, Wednesday, and Friday for 4 weeks.',
        ],
        finalAnswer: '"By Week 4, perform 15 clean-alignment push-ups by training 3 days/week after warm-ups."',
      },
    ],
    realWorldApplications: [
      'Youth sports leagues teach coaches R.I.C.E. and red-flag stop rules to protect growing joints.',
      'Cross-training schedules keep marathoners and school athletes fresh all season.',
    ],
    commonMistakes: [
      {
        mistake: 'Trying to "push through" sudden ankle or knee joint pain during a game.',
        correction: 'Stop play right away and report joint pain to your teacher or parent—muscles ache dully; joints signal injury cleanly.',
      },
      {
        mistake: 'Putting bare ice directly onto bare skin for 45 minutes.',
        correction: 'Wrap ice in a damp towel for 15–20 minutes max with adult supervision.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Identify which part of "Specific, Measurable, Achievable, Relevant, Time-bound" is missing from: "I will swim faster."',
        hint: 'Check numbers and deadlines!',
        solution: 'Missing Measurable target (distance/time), Action plan, and Time-bound deadline.',
      },
    ],
    independentPractice: [
      {
        prompt: 'What do the 4 letters of R.I.C.E. stand for?',
        answerKey: 'Rest, Ice, Compression, Elevation.',
      },
      {
        prompt: 'What is cross-training, and how does it prevent overuse soreness?',
        answerKey: 'Alternating different sports/movements across the week so specific joints and muscles get active recovery.',
      },
      {
        prompt: 'Unit 1 Check: Name all 5 Health-Related Components of Fitness.',
        answerKey: 'Cardiovascular Endurance, Muscular Strength, Muscular Endurance, Flexibility, Body Composition.',
      },
    ],
    criticalThinkingQuestions: [
      'Why is tracking consistent weekly workouts often more rewarding than comparing your pace to a classmate’s genetics?',
    ],
    homework: {
      title: 'Unit 1 Personal 4-Week SMART Fitness Blueprint',
      instructions: 'Write one personal SMART goal plus a sample 3-day cross-training weekly planner labeling Warm-Up, FITT details, and Cool-Down.',
      deliverables: ['1 SMART fitness goal + 3-day training layout'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which warning sign during PE means you should STOP exercising immediately and tell a teacher or parent?',
      options: [
        'Slightly faster breathing during a jog',
        'Sweating on your forehead',
        'Sudden sharp joint pain or feeling dizzy',
        'Smiling after finishing a warm-up',
      ],
      correctIndex: 2,
      explanation: 'Sharp joint pain or dizziness signals potential injury or dehydration/heat strain and requires stopping immediately.',
    },
    assessmentItems: [
      {
        question: 'Which warning sign during PE means you should STOP immediately and notify a supervising adult?',
        options: ['Steady sweat', 'Faster pulse', 'Sharp joint pain or dizziness', 'Warm muscles'],
        correctIndex: 2,
        explanation: 'Sharp joint pain and dizziness must never be pushed through.',
      },
      {
        question: 'In SMART goal setting, what does the "M" stand for?',
        options: ['Maximum intensity', 'Measurable', 'Muscular only', 'Morning'],
        correctIndex: 1,
        explanation: 'Measurable criteria let you track concrete progress objectively.',
      },
      {
        question: 'In Unit 1 review, which letter of FITT changes when switching from jogging to swimming twice a week?',
        options: ['Frequency', 'Intensity', 'Time', 'Type'],
        correctIndex: 3,
        explanation: 'Changing the chosen exercise mode alters Type.',
      },
    ],
    lessonSummary:
      'Unit 1 Physical Fitness equips Grade 7 students to warm up, pace heart-rate zones, fuel recovery, prevent injuries, and track personal SMART wellness plans safely.',
  }),

  // ================= UNIT 2: BADMINTON =================
  defineGrade7Lesson({
    id: 'pe-lesson-2',
    subjectId: 'pe',
    unitId: 'pe-badminton',
    topicId: 'topic-pe-bad-skills' === 'topic-pe-bad-skills' ? 'topic-pe-badminton-skills' : 'topic-pe-badminton-skills',
    topicTitle: 'Badminton Grips, Serves & Strokes',
    subtopicId: 'sub-pe-bad-basics',
    subtopicTitle: 'Badminton: Grip, Ready Stance, Serve & Overhead Clear',
    sequenceOrder: 5,
    progressionStage: 'beginner',
    standards: ['SHAPE.S1.M14'],
    title: 'Badminton: Grip, Ready Stance, Serve & Overhead Clear',
    summary:
      'Master the relaxed handshake forehand grip, balanced ready stance, legal underhand serve, and high deep overhead clears with court safety.',
    difficulty: 'foundational',
    estimatedMinutes: 14,
    learningObjectives: [
      'Hold a badminton racket comfortably using the relaxed "handshake" V-grip rather than a stiff pan grip.',
      'Demonstrate the balanced ready stance near mid-court with knees bent and racket head up.',
      'Execute a legal underhand serve below waist height and a high deep overhead clear safely.',
    ],
    prerequisiteKnowledge: [
      'Basic hand-eye tracking and dynamic shoulder warm-ups from Unit 1.',
    ],
    keyVocabulary: [
      { term: 'Shuttlecock (Birdie)', definition: 'Lightweight cone-shaped projectile designed to flip cork-first swiftly across the net.' },
      { term: 'Handshake (Forehand) Grip', definition: 'Holding the racket edgewise as if shaking hands, forming a clean "V" between thumb and index finger.' },
      { term: 'Ready Stance', definition: 'Feet shoulder-width apart, weight on the balls of the feet, racket up near chest height.' },
      { term: 'Overhead Clear', definition: 'A high, deep arc sending the shuttlecock toward the opponent’s back baseline to buy recovery time.' },
    ],
    sections: [
      {
        heading: 'The Relaxed Handshake Grip & Ready Stance',
        paragraphs: [
          'The #1 beginner habit to unlearn in badminton is holding the racket flat like a frying pan! Rotate the frame sideways and shake hands with the handle so thumb and index finger form a relaxed "V" along the top bevel. Relaxed fingers snap smoothly on contact, generating crisp power without stiff shoulder strain.',
          'Between shots, return cleanly to center-court ready stance: knees soft, heels light, racket raised in front.',
        ],
      },
      {
        heading: 'Legal Underhand Serve & Overhead Clear',
        paragraphs: [
          'Serves begin every rally diagonally across the net. Keep both feet stationary inside your service box and strike the shuttlecock cleanly BELOW waist height with an underhand motion (no bouncing!). On high balls, turn sideways, lift non-racket arm to track the cork, extend up high, and send a deep overhead clear all the way to the opponent’s back line.',
        ],
        calloutTitle: 'Court Safety Check',
        calloutBody:
          'Sweep stray shuttlecocks immediately off the floor so nobody twists an ankle, and communicate ("Mine!") during doubles so rackets never collide.',
        calloutTone: 'safety',
      },
    ],
    workedExamples: [
      {
        title: 'Diagnosing a Short Weak Overhead Clear',
        problem: 'A player swings face-on like a baseball bat and the birdie lands shallow near mid-court.',
        steps: [
          'Turn non-dominant shoulder toward the net instead of standing square.',
          'Reach high at contact directly above/slightly in front of the hitting shoulder.',
          'Follow through smoothly across your hip using wrist pronation.',
        ],
        finalAnswer: 'Sideways preparation + high contact point sends clears deep to the baseline.',
      },
    ],
    realWorldApplications: [
      'Badminton is one of the fastest racket sports in the world and an accessible lifelong backyard and gym activity.',
      'Sideways throwing mechanics transfer directly to volleyball spikes and tennis serves.',
    ],
    commonMistakes: [
      {
        mistake: 'Gripping the handle like a flat frying pan (limits backhand and overhead snap).',
        correction: 'Switch to the edgewise "handshake" bevel grip immediately.',
      },
      {
        mistake: 'Letting the shuttle bounce before serving or contacting above chest height.',
        correction: 'Hit strictly out of the air below waist height cleanly upward.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Check your grip alignment: when holding your racket out in front, should the string face point flat to the ceiling or edgewise like a handshake?',
        hint: 'Edgewise frame faces your body cleanly when shaking hands.',
        solution: 'Edgewise, forming a V between thumb and index knuckle along the handle.',
      },
    ],
    independentPractice: [
      {
        prompt: 'In which direction must every legal badminton serve travel across the net?',
        answerKey: 'Diagonally into the opposite service court.',
      },
      {
        prompt: 'What is the tactical goal of hitting a high deep overhead clear?',
        answerKey: 'Pushes the opponent back to their baseline and gives you time to return to center ready position.',
      },
      {
        prompt: 'Why must stray shuttlecocks never stay lying on the court during a rally?',
        answerKey: 'Stepping on a feather or plastic birdie causes sudden ankle sprains or slips.',
      },
    ],
    criticalThinkingQuestions: [
      'Why does returning to mid-court ready stance after hitting a corner shot make defending the next return much easier?',
    ],
    homework: {
      title: 'Badminton Fundamentals Self-Check',
      instructions: 'Practice 20 self-tossed shuttlecock taps using handshake grip (or shadow swings safely outdoors/clear space) and summarize the 3 cues of a legal serve.',
      deliverables: ['3 written legal serve cues + grip self-check note'],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'During a legal badminton serve, where must the racket make contact with the shuttlecock?',
      options: [
        'Above your head',
        'Behind your back',
        'Below waist height with an underhand motion',
        'After the shuttlecock bounces on the floor',
      ],
      correctIndex: 2,
      explanation: 'Badminton rules require an underhand serve struck cleanly below waist height without bouncing.',
    },
    assessmentItems: [
      {
        question: 'During a legal badminton serve, where must contact occur?',
        options: ['Overhead', 'Below waist height with an underhand motion', 'After one bounce', 'Behind the baseline jump'],
        correctIndex: 1,
        explanation: 'Serves strike cleanly below the waist without hitting the floor.',
      },
      {
        question: 'Which hand placement characterizes the correct badminton forehand grip?',
        options: ['Frying pan grip', 'Handshake "V" grip edgewise', 'Two-hand baseball bat grip', 'Fist near strings'],
        correctIndex: 1,
        explanation: 'The handshake grip allows rapid wrist rotation and clean clears.',
      },
      {
        question: 'Where should a player return after hitting a shot from the back corner?',
        options: ['Stand at the net post', 'Move back to center ready stance', 'Walk to the bleachers', 'Turn away from the net'],
        correctIndex: 1,
        explanation: 'Center base coverage keeps all four corners within equal reach.',
      },
    ],
    lessonSummary:
      'Relaxed handshake grip, agile mid-court ready stance, underhand diagonal serves, and high deep clears build the technical foundation for badminton.',
  }),

  defineGrade7Lesson({
    id: 'pe-lesson-8',
    subjectId: 'pe',
    unitId: 'pe-badminton',
    topicId: 'topic-pe-badminton-skills',
    topicTitle: 'Badminton Grips, Serves & Strokes',
    subtopicId: 'sub-pe-bad-net-drop',
    subtopicTitle: 'Backhand Grip, Drop Shots & Net Recovery',
    sequenceOrder: 6,
    progressionStage: 'intermediate',
    standards: ['SHAPE.S1.M14'],
    title: 'Backhand Thumb Grip, Drop Shots & Net Recovery',
    summary:
      'Switch seamlessly to the backhand thumb grip, disguise soft overhead drop shots, and recover smoothly with split-steps after delicate net lunges.',
    difficulty: 'grade-level',
    estimatedMinutes: 14,
    learningObjectives: [
      'Rotate from forehand handshake grip into the backhand thumb-brace grip cleanly.',
      'Execute soft overhead drop shots and delicate net hairpins so the birdie tumbles close to the net tape.',
      'Use a forward split-step lunge (dominant foot forward) to protect knees during net recovery.',
    ],
    prerequisiteKnowledge: [
      'Handshake forehand grip, ready stance, and overhead clear form.',
    ],
    keyVocabulary: [
      { term: 'Backhand Thumb Grip', definition: 'Rotating the handle slightly so your flat thumb pad presses against the wide back bevel for crisp leverage.' },
      { term: 'Drop Shot', definition: 'A disguised overhead stroke starting like a clear, then tapping softly so the shuttle drops sharply right past the net.' },
      { term: 'Split Step', definition: 'A quick tiny hop onto the balls of both feet just before the opponent strikes, priming directional push-off.' },
      { term: 'Lunge Recovery', definition: 'Reaching to the net with your racket-side foot pointed forward and knee aligned cleanly over the ankle.' },
    ],
    sections: [
      {
        heading: 'Switching Fast: Forehand to Backhand Thumb Grip',
        paragraphs: [
          'Trying to hit a backhand while stuck in a forehand grip bends the wrist awkwardly! Simply twist the handle a quarter-turn with relaxed fingers so your flat THUMB sits firmly along the wide bevel behind the string face. Pressing forward with the thumb delivers snappy backhand serves, net flicks, and drives effortlessly.',
        ],
      },
      {
        heading: 'Combining Clears with Drop Shots & Clean Footwork',
        paragraphs: [
          'The secret of an effective drop shot is disguise: raise your racket identically to an overhead clear so your opponent backs up—then ease your swing speed right before contact so the birdie glides steeply just over the white net tape! Lunge smoothly on your racket leg (heel first, knee never jutting past toes) and push right back to center base.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Using Clear + Drop Shot Combination',
        problem: 'How do high clears make soft drop shots twice as effective during a rally?',
        steps: [
          'Send 2 deep overhead clears pinning your opponent near the back line.',
          'Prepare identically overhead, then feather a soft drop shot dipping right past the net.',
        ],
        finalAnswer: 'Deep-then-short contrast forces the opponent to sprint the full court.',
      },
    ],
    realWorldApplications: [
      'Quick grip switches and lunging footwork train agility useful in basketball, tennis, and pickleball.',
      'Heel-to-toe lunge mechanics protect developing Grade 7 knees from twisting injuries.',
    ],
    commonMistakes: [
      {
        mistake: 'Tipping off a drop shot early with a tiny lazy arm poke so opponents sprint forward beforehand.',
        correction: 'Keep the exact same high preparation motion as an overhead clear until final deceleration.',
      },
      {
        mistake: 'Lunging straight onto toes with the knee collapsing inward.',
        correction: 'Land smoothly heel-first with toes pointing toward the shuttlecock.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Practice 10 quick grip switches between Forehand V-grip and Backhand Thumb-bevel grip without looking down at your hand.',
        hint: 'Use your non-racket fingers gently against the T-joint if needed while building feel.',
        solution: 'Smooth 0.5-second quarter-turn transitions cleanly felt by thumb bevel.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Which finger provides primary leverage on the wide back bevel during a backhand drive or short serve?',
        answerKey: 'The flat pad of the thumb.',
      },
      {
        prompt: 'Why should an overhead drop shot share the same early swing setup as an overhead clear?',
        answerKey: 'Disguise delays the opponent’s reaction until the shuttle drops near the net.',
      },
      {
        prompt: 'Which foot leads forward on a right-handed forehand net lunge?',
        answerKey: 'The right (racket-side) foot.',
      },
    ],
    criticalThinkingQuestions: [
      'Why is a tiny split-step hop just as your opponent swings faster than standing flat-footed?',
    ],
    homework: {
      title: 'Grip Switch & Footwork Drill Check',
      instructions: 'Shadow-practice 10 split-steps + dominant-foot net lunges safely on dry floor and write 3 cues separating clear vs. drop follow-through.',
      deliverables: ['3 technical cues comparing overhead clear vs. soft drop shot'],
      estimatedMinutes: 14,
    },
    reviewCheck: {
      question: 'Which finger rests flat against the wide rear bevel of the grip to add power and control on a badminton backhand?',
      options: ['Pinky finger', 'Thumb pad', 'Ring finger', 'Wristwatch'],
      correctIndex: 1,
      explanation: 'Placing the thumb flat on the rear bevel supplies natural push leverage for crisp backhands.',
    },
    assessmentItems: [
      {
        question: 'Which finger presses cleanly on the wide rear bevel during a badminton backhand grip?',
        options: ['Pinky', 'Thumb', 'Middle finger', 'Elbow'],
        correctIndex: 1,
        explanation: 'The thumb bevel grip turns awkward reaches into crisp backhand strikes.',
      },
      {
        question: 'What is the purpose of a subtle split-step hop right as your opponent contacts the birdie?',
        options: [
          'Show off jumping height',
          'Pre-load leg muscles to push rapidly in any direction',
          'Touch the net',
          'Switch hands',
        ],
        correctIndex: 1,
        explanation: 'Elastic pre-loading speeds first-step court reaction.',
      },
      {
        question: 'Where should a skilled badminton drop shot travel after clearing the net tape?',
        options: [
          'Deep past the back baseline',
          'Steeply downward into the opponent’s front forecourt near the net',
          'Out over the sideline',
          'Straight up to the ceiling rafters',
        ],
        correctIndex: 1,
        explanation: 'Drops land swiftly in the short front court behind the net.',
      },
    ],
    lessonSummary:
      'Thumb-grip transitions, disguised drop shots, and heel-safe split-step lunges elevate Grade 7 badminton from stationary hitting to dynamic court control.',
  }),

  defineGrade7Lesson({
    id: 'pe-lesson-9',
    subjectId: 'pe',
    unitId: 'pe-badminton',
    topicId: 'topic-pe-badminton-tactics',
    topicTitle: 'Badminton Singles/Doubles Rules & Tactics',
    subtopicId: 'sub-pe-bad-tactics',
    subtopicTitle: 'Doubles Rotation, Rally Scoring & Unit 2 Revision',
    sequenceOrder: 7,
    progressionStage: 'revision',
    standards: ['SHAPE.S1.M14'],
    title: 'Singles vs. Doubles Boundaries, Rotation Tactics & Unit 2 Revision',
    summary:
      'Apply official 21-point rally scoring, compare singles vs. doubles court lines, rotate cleanly between attacking front-back and defending side-by-side formations, and review Unit 2.',
    difficulty: 'grade-level',
    estimatedMinutes: 14,
    learningObjectives: [
      'Score rallies accurately under official 21-point rally scoring (win by 2, cap at 30) and odd/even service court rules.',
      'Differentiate singles boundaries ("long and narrow") from doubles play ("full sidelines, shorter doubles service line on serve only").',
      'Rotate smoothly in doubles between Attacking (Front-and-Back) and Defending (Side-by-Side) positions.',
    ],
    prerequisiteKnowledge: [
      'Forehand/backhand grips, legal underhand serves, clears, and drop shots.',
    ],
    keyVocabulary: [
      { term: 'Rally Scoring (to 21)', definition: 'A point is scored on EVERY rally regardless of who served; must win by 2 (capped at 30–29).' },
      { term: 'Doubles Side-by-Side', definition: 'Defensive formation after lifting a high clear, splitting left and right halves evenly to block smashes.' },
      { term: 'Doubles Front-and-Back', definition: 'Attacking formation where one partner covers front net kills while the back partner attacks clears and drops.' },
      { term: 'Singles Long & Narrow', definition: 'Singles play uses the inner sidelines during rallies and the full back baseline.' },
    ],
    sections: [
      {
        heading: 'Scoring & Boundaries Made Simple',
        paragraphs: [
          'Modern badminton uses 21-point rally scoring: whoever wins the rally gets 1 point AND serves next! Serve from the RIGHT box when your score is EVEN (0, 2, 4...), and the LEFT box when your score is ODD (1, 3, 5...). Notice boundary lines: Singles is "long and narrow" (inner sidelines, back baseline); Doubles uses outer sidelines during rallies, while ONLY the serve uses the shorter back doubles service line!',
        ],
      },
      {
        heading: 'Doubles Teamwork & Unit 2 Revision',
        paragraphs: [
          'Great doubles partners dance like one unit: when you hit UP (clear/lift), slide SIDE-BY-SIDE to defend both alleys against a smash. As soon as you hit DOWN (drop/smash), move FRONT-AND-BACK—front partner raises racket at the T to cut off weak replies while back partner attacks!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Checking Server Side & Doubles Boundary Call',
        problem: 'Your team score is 7–5 in singles. Which box do you serve from? And in doubles rallies after the serve, is a birdie landing between the back two boundary lines IN or OUT?',
        steps: [
          'Score 7 is ODD → stand inside the LEFT service box.',
          'After the serve is returned in doubles, the ENTIRE outer perimeter counts—so between the back two lines is IN during rally play (it’s only short on the initial serve)!',
        ],
        finalAnswer: 'Serve from Left box (score 7); back doubles strip is IN once the rally starts.',
      },
    ],
    realWorldApplications: [
      'Clear doubles communication ("Yours!", "Mine!", "Switch!") builds teamwork useful in volleyball, group projects, and emergencies.',
      'Accurate self-officiating develops honesty and sportsmanship during PE tournaments.',
    ],
    commonMistakes: [
      {
        mistake: 'Calling the back alley OUT during live doubles rallies just because it was short on the serve.',
        correction: 'The shorter back doubles line applies ONLY to the serve; once returned, doubles uses the entire back baseline!',
      },
      {
        mistake: 'Both doubles partners chasing the middle seam silently and clashing rackets.',
        correction: 'Call loudly early ("Mine!") and stay in clear Front-Back or Side-by-Side lanes.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'You just lifted a high clear to your opponents in doubles. Should you and your partner stand Front-Back or Side-by-Side?',
        hint: 'Who has the downward attack right now?',
        solution: 'Move into Side-by-Side defensive formation so each partner guards half the court against a smash.',
      },
    ],
    independentPractice: [
      {
        prompt: 'When your score is 14 in badminton, which service box do you serve from?',
        answerKey: 'Right service box (14 is even).',
      },
      {
        prompt: 'If a game ties at 29–29 in badminton, what is the sudden-death winning score?',
        answerKey: '30 (whoever wins the 30th point wins 30–29).',
      },
      {
        prompt: 'Unit 2 Check: Which sidelines are OUT during singles play?',
        answerKey: 'The narrow outer alleys outside the inner singles sidelines.',
      },
    ],
    criticalThinkingQuestions: [
      'Why does badminton shorten the back boundary line ONLY for doubles serves instead of keeping singles depth?',
    ],
    homework: {
      title: 'Badminton Court Diagram & Doubles Strategy Card',
      instructions: 'Sketch a neat badminton half-court shading Singles vs. Doubles serve box and write 2 rules for switching Side-by-Side vs. Front-Back.',
      deliverables: ['1 shaded singles/doubles boundary sketch', '2 clear doubles rotation rules'],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'In badminton doubles, which formation should partners take immediately after hitting a high defensive clear?',
      options: [
        'Front-and-back tandem',
        'Side-by-side covering left and right halves',
        'Both players crowding the net post',
        'Leaving the court',
      ],
      correctIndex: 1,
      explanation: 'Hitting high gives opponents an attack, so moving side-by-side splits defensive court coverage evenly.',
    },
    assessmentItems: [
      {
        question: 'In doubles, which formation defends against an opponent’s downward smash after you hit a high clear?',
        options: ['Side-by-side', 'Front-and-back', 'Single file at net', 'Standing still'],
        correctIndex: 0,
        explanation: 'Side-by-side covers both left and right sidelines evenly.',
      },
      {
        question: 'Your score is 9 (odd). Which box do you serve from?',
        options: ['Right service court', 'Left service court', 'Either box', 'Center line'],
        correctIndex: 1,
        explanation: 'Even scores serve from Right; odd scores serve from Left.',
      },
      {
        question: 'In Unit 2 review, what grip enables powerful backhand pushes and flick serves?',
        options: ['Frying pan', 'Backhand thumb-bevel grip', 'Two-handed grip', 'Fingertip pinch'],
        correctIndex: 1,
        explanation: 'Pressing the flat thumb along the rear bevel creates sharp backhand snap.',
      },
    ],
    lessonSummary:
      'Unit 2 badminton blends official odd/even rally scoring, singles/doubles line rules, and smooth Attack (Front-Back) vs. Defense (Side-by-Side) team coordination.',
  }),

  // ================= UNIT 3: TABLE TENNIS =================
  defineGrade7Lesson({
    id: 'pe-lesson-3',
    subjectId: 'pe',
    unitId: 'pe-table-tennis',
    topicId: 'topic-pe-tt-basics',
    topicTitle: 'Table Tennis Grips, Legal Serve & Rallies',
    subtopicId: 'sub-pe-tt-grips',
    subtopicTitle: 'Table Tennis: Grip, Footwork & Forehand/Backhand Rallies',
    sequenceOrder: 8,
    progressionStage: 'beginner',
    standards: ['SHAPE.S2.M7'],
    title: 'Table Tennis: Grip, Footwork & Forehand/Backhand Rallies',
    summary:
      'Master the balanced shakehand grip, legal open-palm service toss, and crisp controlled forehand drives and backhand pushes across the net.',
    difficulty: 'foundational',
    estimatedMinutes: 13,
    learningObjectives: [
      'Hold a table tennis paddle cleanly using a natural shakehand grip with index finger along the back blade.',
      'Execute a legal open-palm vertical serve behind the end line with one bounce per side.',
      'Control paddle angle on forehand drives and backhand pushes while maintaining light side-to-side footwork.',
    ],
    prerequisiteKnowledge: [
      'Basic tracking of light moving balls and dynamic wrist/foot warm-ups.',
    ],
    keyVocabulary: [
      { term: 'Shakehand Grip', definition: 'Holding the handle naturally as if shaking hands, resting the index finger smoothly along the back rubber edge.' },
      { term: 'Open-Palm Toss', definition: 'Official serving requirement: ball rests motionless on a flat open palm behind the end line and is tossed nearly vertically (~16 cm).' },
      { term: 'Let', definition: 'A serve clipping the top net cord yet landing legally in the receiver’s court—replayed with zero point loss.' },
      { term: 'Paddle Angle', definition: 'Tilting the hitting face slightly downward (closed) for drives or slightly upward (open) against backspin.' },
    ],
    sections: [
      {
        heading: 'Control Comes Before Wild Power',
        paragraphs: [
          'Stand about an arm’s length behind the white end line with knees soft and heels slightly off the floor for agile side-steps. Rest your index finger calmly along the bottom edge of the backhand rubber in a shakehand grip so your blade angle stays steady without wobbling.',
          'For reliable forehand drives, tilt the paddle face slightly forward and brush upward-and-forward smoothly from hip toward opposite eyebrow. On backhand pushes, keep a compact stroke right in front of your stomach.',
        ],
      },
      {
        heading: 'Legal Serving & Table Safety',
        paragraphs: [
          'Do NOT drop the ball straight out of pinched fingers onto the bat! Rest the ball visibly on an open flat palm behind the end line, toss it upward at least 6 inches (16 cm), and strike it so it bounces ONCE on your side first and ONCE on your opponent’s side.',
        ],
        calloutTitle: 'Equipment & Space Safety',
        calloutBody:
          'Check clear floor space behind the table before stepping back for deep loops, and handle paddles carefully under teacher or parent supervision.',
        calloutTone: 'safety',
      },
    ],
    workedExamples: [
      {
        title: 'Fixing Shots That Fly Long Past the End Line',
        problem: 'A player’s forehand drives keep sailing off the far end of the table. Which paddle adjustment fixes it immediately?',
        steps: [
          'Inspect paddle tilt: facing flat toward the ceiling launches balls upward and long.',
          'Close the paddle slightly (tilt top edge forward toward the net) and brush upward gently instead of swatting flat.',
        ],
        finalAnswer: 'Closing the paddle angle + gentle upward brush brings drives dipping cleanly onto the table.',
      },
    ],
    realWorldApplications: [
      'Table tennis sharpens eye-hand reaction timing, visual focus, and bilateral coordination indoors with minimal space.',
      'Understanding angle-of-reflection physics shows up live on every table bounce.',
    ],
    commonMistakes: [
      {
        mistake: 'Tossing the ball out of closed fingers or blocking it with your free hand during the serve.',
        correction: 'Keep palm open flat behind the end line and pull your free arm cleanly away immediately after tossing.',
      },
      {
        mistake: 'Standing pressed right up against the end edge where fast balls jam your torso.',
        correction: 'Step 1.5 to 2 feet back in balanced ready stance.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Check the 3 mandatory conditions of a legal table tennis serve toss.',
        hint: 'Palm shape, position relative to end line, and toss height.',
        solution: '1. Ball on flat open palm; 2. Behind end line above playing surface; 3. Vertical upward toss (~16 cm) with 1 bounce on each side.',
      },
    ],
    independentPractice: [
      {
        prompt: 'What happens if a legal serve clips the net cord and lands squarely on the opponent’s half?',
        answerKey: 'It is called a "let" and replayed without penalty (even multiple lets in a row!).',
      },
      {
        prompt: 'Where does your index finger sit in a standard shakehand grip?',
        answerKey: 'Stretched neatly along the bottom edge of the backhand rubber for blade stability.',
      },
      {
        prompt: 'True or False: In a regular rally AFTER the serve, may you hit the ball before it bounces on your side (volley)?',
        answerKey: 'False—you must always let the ball bounce once on your side before returning it.',
      },
    ],
    criticalThinkingQuestions: [
      'Why does table tennis require the ball to stay visible above table level on an open palm during the serve?',
    ],
    homework: {
      title: 'Shakehand Grip & Wall/Self-Bounce Control Challenge',
      instructions: 'Practice 25 consecutive calm forehand bounces on your paddle (or clean shadow drives) and write 3 checkpoints for a legal serve.',
      deliverables: ['Self-control log + 3 legal service checkpoints'],
      estimatedMinutes: 13,
    },
    reviewCheck: {
      question: 'What happens if a table tennis serve clips the top of the net and still lands legally in the receiver’s court?',
      options: [
        'The server immediately loses the point.',
        'The receiver gets two points.',
        'It is called a "let" and the server replays the serve.',
        'The game ends immediately.',
      ],
      correctIndex: 2,
      explanation: 'A serve touching the net and landing legally triggers a "let" replay.',
    },
    assessmentItems: [
      {
        question: 'What happens if a table tennis serve clips the net and still lands legally in the receiver’s court?',
        options: ['Server loses point', 'Receiver gets 2 points', 'Called a "let" and replayed', 'Match ends'],
        correctIndex: 2,
        explanation: 'There is no limit on "let" replays during valid serves.',
      },
      {
        question: 'How must the ball start on a legal table tennis serve?',
        options: [
          'Pinched between thumb and fingers',
          'Resting on a flat open palm behind the end line, tossed vertically upward',
          'Bounced off the floor first',
          'Dropped directly from your elbow',
        ],
        correctIndex: 1,
        explanation: 'Open-palm vertical toss guarantees a fair unhidden serve.',
      },
      {
        question: 'Why must a player NEVER volley (hit in mid-air before bouncing) during table tennis rallies?',
        options: [
          'Every shot in table tennis must bounce once on your side first—or it counts as an out/obstruction point loss if hit over the table before bouncing',
          'Because balls break easily',
          'Only serves require bounces',
          'Paddles lose spin',
        ],
        correctIndex: 0,
        explanation: 'Unlike badminton or tennis, every legal table tennis return requires one bounce on your side.',
      },
    ],
    lessonSummary:
      'Shakehand blade stability, open-palm legal service, patient single-bounce timing, and paddle angle adjustments anchor controlled Grade 7 table tennis rallies.',
  }),

  defineGrade7Lesson({
    id: 'pe-lesson-10',
    subjectId: 'pe',
    unitId: 'pe-table-tennis',
    topicId: 'topic-pe-tt-basics',
    topicTitle: 'Table Tennis Grips, Legal Serve & Rallies',
    subtopicId: 'sub-pe-tt-spin-rules',
    subtopicTitle: 'Topspin vs. Backspin, 11-Point Scoring & Unit 3 Revision',
    sequenceOrder: 9,
    progressionStage: 'revision',
    standards: ['SHAPE.S2.M7'],
    title: 'Topspin vs. Backspin Physics, 11-Point Rules & Unit 3 Revision',
    summary:
      'Read opponent wrist direction to counter topspin and backspin, officiate official 11-point matches (2 serves each), and review all Unit 3 Table Tennis rules.',
    difficulty: 'grade-level',
    estimatedMinutes: 14,
    learningObjectives: [
      'Distinguish topspin (brushing low-to-high, ball dips quickly forward) from backspin/underspin (chopping high-to-low, ball floats and drops onto your paddle).',
      'Adjust paddle tilt safely to return heavy topspin (close blade downward) vs. backspin (open blade slightly upward).',
      'Score official 11-point sets with alternating 2-serve turns (1 each at 10–10 deuce) and doubles rotation.',
    ],
    prerequisiteKnowledge: [
      'Shakehand grip, legal open-palm serve, and single-bounce rally control.',
    ],
    keyVocabulary: [
      { term: 'Topspin', definition: 'Forward spin created by brushing upward over the ball, curving downward fast onto the table and kicking forward.' },
      { term: 'Backspin (Chop)', definition: 'Backward spin created by slicing underneath the ball, floating high and rebounding downward off a flat paddle.' },
      { term: '11-Point Set (2-Serve Rule)', definition: 'Players alternate serving 2 points each until 11 (win by 2; alternate 1 serve each starting at 10–10 deuce).' },
      { term: 'Doubles Alternate Hits', definition: 'In table tennis doubles, partners MUST alternate hitting every shot (Player A → Opponent X → Partner B → Opponent Y).' },
    ],
    sections: [
      {
        heading: 'Reading & Adjusting for Spin',
        paragraphs: [
          'Spin is what makes table tennis chess at lightning speed! Watch your opponent’s racket tip at contact: if it brushes UPWARD, that creates TOPSPIN—the ball dips sharply and rebounds UP/LONG off your paddle unless you angle your paddle slightly CLOSED (downward). If their blade slices DOWNWARD underneath the ball, that creates BACKSPIN—the ball dives straight into the net unless you angle your blade slightly OPEN (upward) and lift gently!',
        ],
      },
      {
        heading: 'Official 11-Point Rules & Unit 3 Recap',
        paragraphs: [
          'Modern sets play to 11 points, switching servers every 2 total points! At 10–10 ("deuce"), players alternate 1 serve each until someone leads by 2. Bonus rule check: touching the table with your free hand during play loses the point, and in doubles both partners must take alternating hits while serves always go from right box to receiver’s right box!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Diagnosing Why Returns Dive Into the Net',
        problem: 'Every time your partner slices a low backspin push, your normal flat block drops straight into the bottom of the net. Why and how do you fix it?',
        steps: [
          'Backspin spins the top surface toward the server and drags downward when striking a vertical rubber sheet.',
          'Open your paddle slightly (face tipped upward ~30°) and push smoothly forward-and-under the ball.',
        ],
        finalAnswer: 'Open paddle angle + upward lift offsets downward backspin bite.',
      },
    ],
    realWorldApplications: [
      'Topspin curving downward relies on the aerodynamic Magnus Effect—the exact physics behind soccer free kicks and baseball curveballs!',
      'Quick mental scorekeeping (switching serves every 2 points, checking odd/even totals) reinforces fair play without an umpire.',
    ],
    commonMistakes: [
      {
        mistake: 'Playing to 21 with 5 serves each when official modern school/Olympic rules use 11 points and 2 serves each.',
        correction: 'Play official 11-point games alternating every 2 points (and 1 each from 10–10 onward).',
      },
      {
        mistake: 'Letting your non-paddle hand lean onto the green table surface for balance.',
        correction: 'Touching the table surface with your free hand during a live rally forfeits the point immediately!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'The score is 6–4 (total 10 points). Whose turn is it to serve, and what happens if the score reaches 10–10?',
        hint: 'Servers swap every even total (2, 4, 6, 8, 10...); at 10–10 switch to 1 serve each.',
        solution: 'At total = 10, serve switches cleanly to the other player; at 10–10 switch every single point until a 2-point lead.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Which spin requires closing/tilting your paddle slightly DOWNWARD when blocking?',
        answerKey: 'Topspin.',
      },
      {
        prompt: 'In table tennis doubles, what happens if Player A hits two consecutive returns without letting Partner B take turns?',
        answerKey: 'Loss of point—doubles partners must alternate shots strictly.',
      },
      {
        prompt: 'Unit 3 Check: What happens if you brace your non-paddle hand against the tabletop during a lunge?',
        answerKey: 'Your opponent wins the point immediately (free hand may not touch playing surface).',
      },
    ],
    criticalThinkingQuestions: [
      'Why does brushing lightly across the ball generate far more spin than slapping the ball straight dead-center?',
    ],
    homework: {
      title: 'Table Tennis Spin & Referee Cheat Sheet',
      instructions: 'Create a compact reference guide comparing Topspin vs. Backspin paddle adjustments plus 4 core 11-point match/doubles rules.',
      deliverables: ['1 spin adjustment table', '4 accurate official scoring/doubles rules'],
      estimatedMinutes: 14,
    },
    reviewCheck: {
      question: 'Under official modern table tennis rules, how many points win a standard game (and how often do serves switch)?',
      options: [
        '21 points, switching every 5 serves',
        '11 points (win by 2), switching every 2 serves',
        '15 points, switching every 3 serves',
        '7 points, switching only when losing a rally',
      ],
      correctIndex: 1,
      explanation: 'Official games run to 11 points (must lead by 2) with servers alternating every 2 points.',
    },
    assessmentItems: [
      {
        question: 'Under official modern table tennis rules, how many points win a standard game?',
        options: ['21 points (5 serves)', '11 points (win by 2, 2 serves each)', '10 points', '25 points'],
        correctIndex: 1,
        explanation: 'Sets run to 11 (switching every 2 serves, then 1 each at 10–10).',
      },
      {
        question: 'Your opponent slices downward underneath the ball (backspin). Which paddle angle counters it best?',
        options: [
          'Slightly OPEN (tilted gently upward) lifting forward',
          'Tilted completely face-down at the floor',
          'Edgewise sideways',
          'Behind your back',
        ],
        correctIndex: 0,
        explanation: 'An open blade lifts against backspin’s downward pull off the rubber.',
      },
      {
        question: 'Which action causes an automatic point loss during a rally?',
        options: [
          'Letting the ball bounce once on your side',
          'Touching the playing surface with your free hand',
          'Stepping backward behind the end line',
          'Saying "Nice shot!"',
        ],
        correctIndex: 1,
        explanation: 'Touching the tabletop with the free hand forfeits the point immediately.',
      },
    ],
    lessonSummary:
      'Unit 3 completes Grade 7 Table Tennis by linking topspin/backspin blade angles with 11-point match scoring and doubles alternating rules.',
  }),

  // ================= UNIT 4: SWIMMING =================
  defineGrade7Lesson({
    id: 'pe-lesson-4',
    subjectId: 'pe',
    unitId: 'pe-swimming',
    topicId: 'topic-pe-swim-safety',
    topicTitle: 'Water Safety, Survival & Swim Strokes',
    subtopicId: 'sub-pe-swim-basics',
    subtopicTitle: 'Swimming: Water Safety, Breathing & Stroke Fundamentals',
    sequenceOrder: 10,
    progressionStage: 'beginner',
    standards: ['SHAPE.S4.M7'],
    title: 'Swimming: Water Safety, Breathing & Stroke Fundamentals',
    summary:
      'Practice non-negotiable pool safety rules under lifeguard and qualified adult supervision while building streamlined body position, bubble breathing, and flutter kicks.',
    difficulty: 'foundational',
    estimatedMinutes: 14,
    learningObjectives: [
      'Follow non-negotiable water safety rules—including never swimming without a certified lifeguard or actively supervising adult.',
      'Practice calm rhythmic underwater exhales ("bubble-blowing") and low side-breath turning.',
      'Hold a long streamlined body glide with relaxed hip-driven flutter kicks.',
    ],
    prerequisiteKnowledge: [
      'Respect for safety rules and dynamic shoulder/ankle warm-ups.',
    ],
    keyVocabulary: [
      { term: 'Certified Supervision', definition: 'Active watching by a certified lifeguard, qualified swim instructor, or responsible adult—mandatory before entering water.' },
      { term: 'Streamline', definition: 'Arms stretched tight overhead, ears tucked gently between biceps, body long and flat to minimize water drag.' },
      { term: 'Rhythmic Breathing', definition: 'Exhaling steadily underwater through mouth/nose and rotating head smoothly sideways—never lifting the chin high.' },
      { term: 'Flutter Kick', definition: 'Small, steady alternating kicks initiated from the hips with soft ankles rather than stiff bicycle knees.' },
    ],
    sections: [
      {
        heading: 'Water Safety Always Comes First',
        paragraphs: [
          'Swimming is outstanding full-body cardiovascular exercise, and discipline makes every session safe. Never enter any pool, lake, river, or ocean alone—even confident swimmers rely on certified lifeguards, trained swim coaches, and direct adult supervision.',
          'Walk—never run—on wet pool decks, check depth markers carefully before jumping, and NEVER dive headfirst into shallow water or murky open water.',
        ],
        calloutTitle: 'Important Water Safety Notice',
        calloutBody:
          'Study guides NEVER replace a certified lifeguard, qualified swim instructor, or direct adult supervision. Only enter water when responsible, qualified supervision is actively watching.',
        calloutTone: 'safety',
      },
      {
        heading: 'Streamline Balance & Rhythmic Breathing',
        paragraphs: [
          'The secret to effortless gliding is horizontal balance: look straight down at the black pool lane line so your hips float lightly near the surface! Lifting your forehead up to peek forward sinks your hips and legs like an anchor. Exhale calm continuous bubbles underwater so when you rotate your ear onto the water to breathe, you only need a relaxed quick inhale!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Fixing Sinking Hips & Breathlessness',
        problem: 'A swimmer lifts their head high forward to breathe and feels their legs dropping fast while getting out of breath.',
        steps: [
          'Return eyes straight downward at the pool bottom rather than forward at the wall.',
          'Exhale steadily underwater during strokes instead of holding stale breath until breathing time.',
          'Rotate ear gently onto your extended shoulder/arm rather than lifting chin out of water.',
        ],
        finalAnswer: 'Downward gaze + continuous underwater exhale keep hips buoyant and breaths calm.',
      },
    ],
    realWorldApplications: [
      'Drowning prevention courses emphasize lifeguard-only zones, buddy systems, and calm breathing control.',
      'Competitive swimmers gain more speed from crisp wall push-off streamlines than wild splashing.',
    ],
    commonMistakes: [
      {
        mistake: 'Trying to inhale AND exhale during the brief half-second your head turns sideways for air.',
        correction: 'Exhale calmly underwater FIRST; turn sideways ONLY to inhale cleanly!',
      },
      {
        mistake: 'Bending knees 90 degrees like riding an underwater bicycle.',
        correction: 'Keep legs long and supple, fluttering rapidly from the hips.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Practice a dry-land streamline posture standing safely by a wall: raise arms overhead, squeeze ears gently, and keep ribs tucked.',
        hint: 'Long narrow pencil shape reduces drag.',
        solution: 'Tall narrow posture aligning fingertips, shoulders, hips, and heels cleanly.',
      },
    ],
    independentPractice: [
      {
        prompt: 'What is the #1 non-negotiable condition before entering ANY swimming pool or lake?',
        answerKey: 'Active supervision by a certified lifeguard, qualified instructor, or responsible adult (never swim alone!).',
      },
      {
        prompt: 'Why does lifting your chin up to look at the far wall slow down your freestyle swim?',
        answerKey: 'Raising the head pushes the hips and legs downward into the water, creating massive drag.',
      },
      {
        prompt: 'When should a swimmer exhale while swimming front crawl?',
        answerKey: 'Steadily while the face is submerged in the water between breaths.',
      },
    ],
    criticalThinkingQuestions: [
      'Why do fast swimmers wear goggles and focus on long narrow glides instead of splashing furiously?',
    ],
    homework: {
      title: 'Pool Safety Pledge & Dry-Land Streamline Checklist',
      instructions: 'Write down 5 essential pool/open-water safety rules plus 3 cues explaining proper underwater breathing and streamline posture.',
      deliverables: ['5 water safety rules', '3 breathing & streamline alignment cues'],
      estimatedMinutes: 13,
    },
    reviewCheck: {
      question: 'Which rule is essential before practicing any swimming skill?',
      options: [
        'Practice alone early in the morning when the pool is quiet',
        'Only swim when a qualified lifeguard, instructor, or actively supervising adult is present',
        'Dive headfirst into shallow water to warm up',
        'Hold your breath continuously without ever exhaling',
      ],
      correctIndex: 1,
      explanation: 'Never swim alone—lifeguards, instructors, and direct adult supervision are mandatory.',
    },
    assessmentItems: [
      {
        question: 'Which rule is essential before practicing any swimming skill?',
        options: [
          'Swim early alone',
          'Only swim with a qualified lifeguard, instructor, or actively supervising adult present',
          'Dive into shallow water',
          'Never exhale underwater',
        ],
        correctIndex: 1,
        explanation: 'Active qualified supervision is non-negotiable for water safety.',
      },
      {
        question: 'Where should a swimmer’s eyes look during normal freestyle stroking between breaths?',
        options: ['Straight down at the pool floor', 'High up at the roof', 'Sideways constantly', 'Backward toward feet'],
        correctIndex: 0,
        explanation: 'Looking straight down keeps the spine neutral and hips floating high.',
      },
      {
        question: 'When should a swimmer exhale air during rhythmic breathing?',
        options: ['Smoothly underwater before turning for air', 'Only while standing on deck', 'Never', 'Right after climbing out'],
        correctIndex: 0,
        explanation: 'Exhaling smoothly underwater allows quick relaxed inhales to the side.',
      },
    ],
    lessonSummary:
      'Lifeguard/adult supervision, calm underwater exhaling, downward eye focus, and sleek streamlines build safe aquatic confidence.',
  }),

  defineGrade7Lesson({
    id: 'pe-lesson-11',
    subjectId: 'pe',
    unitId: 'pe-swimming',
    topicId: 'topic-pe-swim-safety',
    topicTitle: 'Water Safety, Survival & Swim Strokes',
    subtopicId: 'sub-pe-swim-survival',
    subtopicTitle: 'Treading Water, Safe Reach-or-Throw Assists & Floating',
    sequenceOrder: 11,
    progressionStage: 'intermediate',
    standards: ['SHAPE.S4.M7'],
    title: 'Survival Floating, Treading Water & Reach-or-Throw Safety Assists',
    summary:
      'Build calm energy-saving survival habits—back floating, sculling, treading water—and learn why "Reach or Throw, Don’t Go" saves lives in water emergencies.',
    difficulty: 'grade-level',
    estimatedMinutes: 14,
    learningObjectives: [
      'Describe calm back-floating mechanics (ears in water, gentle belly/chest lift, relaxed breathing) to conserve energy.',
      'Explain how eggbeater/scissor kicks paired with horizontal hand sculling keep the chin comfortably above water while treading.',
      'Apply the Red Cross "Reach or Throw, Don’t Go" assist rule instead of jumping in unsafely.',
    ],
    prerequisiteKnowledge: [
      'Lifeguard/adult supervision requirements and calm breathing fundamentals.',
    ],
    keyVocabulary: [
      { term: 'Survival Back Float', definition: 'Relaxing face-up with ears submerged, chest buoyant, and gentle steady breaths to rest safely in water.' },
      { term: 'Sculling', definition: 'Sweeping flat hands calmly back and forth sideways just beneath the surface to generate upward lift.' },
      { term: 'Reach or Throw, Don’t Go', definition: 'Helping a struggling person safely from shore/deck by extending a pole/towel or throwing a float—NEVER jumping in untrained.' },
      { term: 'Cold Water Shock', definition: 'Sudden involuntary gasp reflex when entering very cold lakes/rivers—controlled by pausing and keeping head above water first.' },
    ],
    sections: [
      {
        heading: 'Floating & Treading Without Panic',
        paragraphs: [
          'In unexpected deep water, panic wastes oxygen rapidly! Calm survival starts by rolling onto your back: tilt your chin slightly upward so your EARS sit submerged in the water (keeping ears high sinks your legs!), fill your lungs smoothly, and press gentle horizontal sculling palms softly outward-and-inward. While treading upright, wide alternating whip/eggbeater or smooth scissor kicks combined with sideways hand sculling hold you vertically effortlessly for minutes.',
        ],
      },
      {
        heading: 'Helping Safely: Reach or Throw, Don’t Go',
        paragraphs: [
          'A panicked swimmer grabbing a rescuer instinctively pushes both people underwater! Unless you are a trained certified lifeguard carrying rescue equipment, NEVER jump into the water after someone struggling. First shout for a lifeguard/call 911; second LIE LOW on deck/dock so you aren’t pulled in and REACH with a shepherd’s hook, broom, paddle, or towel; or THROW a buoyant ring, cooler, or sealed empty jug tied to rope.',
        ],
        calloutTitle: 'Critical Water Rescue Boundary',
        calloutBody:
          'Never jump in to grab a panicked swimmer. Follow "Reach or Throw, Don’t Go" while summoning a certified lifeguard or emergency help immediately.',
        calloutTone: 'safety',
      },
    ],
    workedExamples: [
      {
        title: 'Responding to a Struggling Swimmer Near the Pool Edge',
        problem: 'Your classmate slips beyond the shallow rope drop-off and panics 4 feet from the wall while the lifeguard is across the deck.',
        steps: [
          'Shout loudly for the lifeguard immediately.',
          'Lie flat on your chest along the deck edge (center of gravity low) and extend a pool noodle, kickboard, or towel cleanly within reach.',
          'Pull calmly toward the wall once they grip the object—never lean standing upright or jump on top of them.',
        ],
        finalAnswer: 'Alert lifeguard → Stay low on deck → Extend pole/towel safely.',
      },
    ],
    realWorldApplications: [
      'U.S. Coast Guard and American Red Cross water-safety campaigns teach "Reach or Throw, Don’t Go" to families nationwide.',
      'Wearing properly buckled US Coast Guard-approved life jackets on boats and cold lakes prevents over 80% of boating fatalities.',
    ],
    commonMistakes: [
      {
        mistake: 'Trying to hold both ears dry above the surface while attempting a back float.',
        correction: 'Submerging your ears lets the natural pillow of water support your heavy head so your body floats level.',
      },
      {
        mistake: 'Reaching out while standing tall on the edge of a slippery pool deck.',
        correction: 'Drop low onto knees or stomach away from the drop-off so a panicked tug cannot pull you into deep water.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Explain why throwing an empty capped plastic gallon jug or sealed cooler works as an emergency flotation throw.',
        hint: 'Sealed trapped air creates strong upward buoyancy.',
        solution: 'Trapped air inside a sturdy sealed container floats reliably, giving a struggling person immediate buoyancy until help arrives.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Explain in one phrase what "Reach or Throw, Don’t Go" teaches.',
        answerKey: 'Extend an object or toss a float from safe solid ground rather than entering the water to wrestle a panicked person.',
      },
      {
        prompt: 'Where should your ears rest during a relaxed back float?',
        answerKey: 'Underwater (submerged lightly to keep hips and legs floating smoothly).',
      },
      {
        prompt: 'How do your hands move during calm upright sculling?',
        answerKey: 'Sweeping smoothly side-to-side horizontally just under the surface with slight thumb-up/thumb-down tilt.',
      },
    ],
    criticalThinkingQuestions: [
      'Why do bright calm backyard pools with zero lifeguard require just as strict adult "Water Watcher" supervision as ocean beaches?',
    ],
    homework: {
      title: 'Emergency Water Safety Action Plan',
      instructions: 'List 4 non-swimming items around a pool deck or dock usable for a Reach/Throw assist and describe calm back-float body alignment.',
      deliverables: ['4 Reach/Throw rescue objects list', '3 back-float & sculling posture notes'],
      estimatedMinutes: 14,
    },
    reviewCheck: {
      question: 'According to standard water safety training, what should an untrained bystander do FIRST when someone struggles near a pool edge?',
      options: [
        'Dive immediately onto them to grab their shoulders',
        'Shout for the lifeguard/adult and Reach with a pole/towel or Throw a float from safety',
        'Wait quietly for 5 minutes',
        'Swim underneath their feet',
      ],
      correctIndex: 1,
      explanation: '"Reach or Throw, Don’t Go" keeps the helper safe from being pulled under while alerting professionals.',
    },
    assessmentItems: [
      {
        question: 'What does "Reach or Throw, Don’t Go" instruct untrained helpers to do?',
        options: [
          'Jump in immediately without flotation',
          'Shout for help and extend a pole/towel or toss a float from safe footing',
          'Take off shoes and dive fast',
          'Ignore the situation',
        ],
        correctIndex: 1,
        explanation: 'Staying out of the water prevents a single-victim incident from becoming a double drowning.',
      },
      {
        question: 'Why does submerging your ears help a back float stay effortless?',
        options: [
          'Keeps the head supported by water so chest and legs remain level',
          'Blocks water pressure',
          'Makes kicks harder',
          'Is only for diving',
        ],
        correctIndex: 0,
        explanation: 'Raising the head out of water pushes the center of buoyancy backward and sinks the legs.',
      },
      {
        question: 'Which kind of life jacket fits safely on lakes, kayaks, or powerboats?',
        options: [
          'Inflatable beach pool toy donut',
          'Snug US Coast Guard–approved personal flotation device (PFD)',
          'Folded foam kickboard only',
          'Heavy winter coat',
        ],
        correctIndex: 1,
        explanation: 'Pool toys deflate or slip off; only properly sized Coast Guard–approved life jackets are safety rated.',
      },
    ],
    lessonSummary:
      'Calm back floats, smooth horizontal sculling, Coast Guard–approved life jackets, and "Reach or Throw, Don’t Go" make water preparedness lifesaving and practical.',
  }),

  defineGrade7Lesson({
    id: 'pe-lesson-12',
    subjectId: 'pe',
    unitId: 'pe-swimming',
    topicId: 'topic-pe-swim-safety',
    topicTitle: 'Water Safety, Survival & Swim Strokes',
    subtopicId: 'sub-pe-swim-strokes',
    subtopicTitle: 'Freestyle, Backstroke, Elementary Backstroke & Unit 4 Revision',
    sequenceOrder: 12,
    progressionStage: 'revision',
    standards: ['SHAPE.S4.M7'],
    title: 'Freestyle, Backstroke, Elementary Backstroke & Unit 4 Revision',
    summary:
      'Coordinate alternating arm-pull catch, body roll, backstroke posture, and resting "Chicken–Airplane–Soldier" elementary backstroke while reviewing all Grade 7 Aquatics & PE.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Coordinate Freestyle (Front Crawl) long reach, S-sweep pull, hip rotation, and side breathing.',
      'Execute Backstroke alternating windmill arms ("pinky-in entry") with calm ceiling gaze and steady flutter kick.',
      'Perform Elementary Backstroke ("Chicken – Airplane – Soldier") glide phases while consolidating all Unit 4 water safety rules.',
    ],
    prerequisiteKnowledge: [
      'Mandatory lifeguard/adult supervision, streamline gliding, and survival floating.',
    ],
    keyVocabulary: [
      { term: 'Pinky-First Backstroke Entry', definition: 'Rotating the arm overhead so the little finger slices cleanly into the water first, easing shoulder stress.' },
      { term: 'Elementary Backstroke ("Chicken-Airplane-Soldier")', definition: 'Energy-saving resting stroke on your back: slide hands up ribs ("Chicken"), sweep wide ("Airplane"), snap straight ("Soldier") + glide.' },
      { term: 'Body Roll', definition: 'Gentle side-to-side hip/shoulder rotation in freestyle & backstroke making pulls deeper and side-breathing natural.' },
      { term: 'Catch & Push', definition: 'Hooking forearm backward in freestyle to press water toward your feet rather than slapping straight down.' },
    ],
    sections: [
      {
        heading: 'Freestyle & Backstroke Coordination',
        paragraphs: [
          'Both freestyle and backstroke share rhythmic flutter kicks and long alternating arm strokes with gentle shoulder rotation. In Freestyle, slide fingertips gently forward above shoulder line, catch water backward past your hip ("thumb brushes thigh"), and rotate calmly every 2–3 strokes to breathe. In Backstroke, watch the ceiling calmly, brush ear overhead, and turn your palm outward so your PINKY enters the water cleanly behind you!',
        ],
      },
      {
        heading: 'Elementary Backstroke & Unit 4 Review',
        paragraphs: [
          'For long distances or resting survival swims, Elementary Backstroke lets you breathe freely face-up: (1) "Chicken" — slide hands quietly up your sides to armpits while heels drop gently; (2) "Airplane" — open arms straight out wide like wings + flex knees out; (3) "Soldier" — sweep arms & whip-kick legs crisp together to your sides and GLIDE silently for 2 seconds!',
          'Unit 4 Review: Never swim unsupervised, check depth markers, "Reach or Throw, Don’t Go," hold streamlines, and pace strokes calmly.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Fixing Choppy Non-Gliding Elementary Backstroke',
        problem: 'A student rushes Chicken-Airplane-Soldier non-stop like frantic flapping and gets exhausted after 15 yards.',
        steps: [
          'Notice they skipped the Glide phase at the end of "Soldier".',
          'Pause with straight legs and arms pressed smoothly against thighs counting "1-Mississippi, 2-Mississippi" after every kick.',
        ],
        finalAnswer: 'A crisp 2-second Soldier glide turns rushing into effortless distance swimming.',
      },
    ],
    realWorldApplications: [
      'Lifesaving endurance swim tests routinely include resting elementary backstroke and treading water alongside freestyle.',
      'Body-roll rotation protects shoulders across decades of lap swimming.',
    ],
    commonMistakes: [
      {
        mistake: 'Bringing knees straight up OUT of the water surface during elementary backstroke kick.',
        correction: 'Drop heels gently downward beneath the surface while keeping thighs level!',
      },
      {
        mistake: 'Entering the thumb first behind your head in backstroke, twisting the shoulder socket.',
        correction: 'Always reach straight past your ear and turn hand so the PINKY enters cleanly first.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Walk through the 3 cue words + pause of Elementary Backstroke aloud with dry-land arm motions.',
        hint: 'Chicken → Airplane → Soldier → Glide!',
        solution: 'Hands glide up ribs (Chicken) → extend wide out (Airplane) → snap briskly straight to sides (Soldier) → rest and GLIDE!',
      },
    ],
    independentPractice: [
      {
        prompt: 'Which finger enters the water first overhead during Backstroke?',
        answerKey: 'The pinky (little finger) slices in first at roughly 11 o’clock and 1 o’clock.',
      },
      {
        prompt: 'Why is the "Glide" at the end of Elementary Backstroke so valuable?',
        answerKey: 'You coast forward smoothly on momentum while muscles rest and breathe freely face-up.',
      },
      {
        prompt: 'Unit 4 Check: Combine safety + strokes—list 3 mandatory pool safety rules you would teach a younger sibling.',
        answerKey: '1. Never enter water without lifeguard/qualified adult watching; 2. Walk on decks / never dive shallow; 3. Reach or Throw, Don’t Go.',
      },
    ],
    criticalThinkingQuestions: [
      'How does gentle body-roll rotation in freestyle simultaneously improve pulling power AND make breathing less tiring?',
    ],
    homework: {
      title: 'Unit 4 Stroke Mechanics & Water Safety Mastery Summary',
      instructions: 'Compare Freestyle, Backstroke, and Elementary Backstroke side-by-side (body position, kick, breathing, key cue) plus a 3-rule water safety pledge.',
      deliverables: ['3-stroke comparison table', '3-rule supervised water safety pledge'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'In standard Backstroke, which part of the hand should slice into the water overhead first behind you?',
      options: ['Thumb edge', 'Flat palm slap', 'Pinky (little finger) edge', 'Closed fist'],
      correctIndex: 2,
      explanation: 'Pinky-first entry aligns the arm smoothly for the underwater catch without twisting the shoulder.',
    },
    assessmentItems: [
      {
        question: 'In standard Backstroke, which edge of the hand enters the water overhead first?',
        options: ['Thumb edge', 'Pinky edge', 'Knuckles', 'Wristwatch'],
        correctIndex: 1,
        explanation: 'Pinky-first placement protects shoulders and sets up a strong catch.',
      },
      {
        question: 'In Elementary Backstroke ("Chicken – Airplane – Soldier"), what crucial phase should follow "Soldier"?',
        options: [
          'A calm 2-second GLIDE resting horizontally on momentum',
          'Immediate backflip',
          'Holding breath underwater',
          'Standing vertically',
        ],
        correctIndex: 0,
        explanation: 'Gliding maximizes distance per stroke while conserving energy.',
      },
      {
        question: 'Across Unit 4 Swimming, which safeguard must ALWAYS be present before practicing strokes?',
        options: [
          'Pool noodles',
          'Certified lifeguard, swim instructor, or actively supervising responsible adult',
          'Music speaker',
          'Stopwatch',
        ],
        correctIndex: 1,
        explanation: 'Active qualified supervision is non-negotiable whenever anyone is near or in water.',
      },
    ],
    lessonSummary:
      'Unit 4 integrates lifeguard-supervised safety and Reach-or-Throw awareness with streamlined Freestyle, pinky-entry Backstroke, and energy-saving Elementary Backstroke.',
  }),
];
