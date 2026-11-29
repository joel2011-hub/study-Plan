import type { Lesson } from '../../types/study';
import { defineGrade7Lesson } from './lessonBuilder';

export const ENGLISH_GRADE7_LESSONS: Lesson[] = [
  // ================= UNIT 1: LITERATURE =================
  defineGrade7Lesson({
    id: 'eng-lit-lesson-0',
    subjectId: 'english',
    unitId: 'eng-literature',
    topicId: 'topic-eng-narrative-craft',
    topicTitle: 'Narrative Structure, Character & Point of View',
    subtopicId: 'sub-eng-plot-setting',
    subtopicTitle: 'Plot Elements, Conflict, Setting & Mood',
    sequenceOrder: 1,
    progressionStage: 'beginner',
    standards: ['CCSS.RL.7.3'],
    title: 'Plot Architecture, Conflict Types, Setting & Mood',
    summary:
      'Analyze how story elements—setting, atmospheric mood, internal/external conflict, and plot stages—interact to drive Grade 7 fiction forward.',
    difficulty: 'foundational',
    estimatedMinutes: 15,
    learningObjectives: [
      'Identify exposition, inciting incident, rising action, climax, falling action, and resolution.',
      'Distinguish internal conflict (character vs. self) from external conflicts (character vs. character/nature/society).',
      'Explain how time, place, and sensory setting details create mood and shape character choices.',
    ],
    prerequisiteKnowledge: [
      'Basic familiarity with beginning, middle, and ending of fictional stories.',
    ],
    keyVocabulary: [
      { term: 'Inciting Incident', definition: 'The key event kicking off the central conflict and disrupting normal daily life.' },
      { term: 'Climax', definition: 'The emotional and narrative turning point where the main conflict reaches peak tension.' },
      { term: 'Setting vs. Mood', definition: 'Setting = physical time and place; Mood = the emotional atmosphere felt by the reader (e.g., eerie, hopeful).' },
      { term: 'Internal Conflict', definition: 'A struggle inside a character’s own heart or mind between competing values, fear, or duty.' },
    ],
    sections: [
      {
        heading: 'How Story Elements Interact (CCSS RL.7.3)',
        paragraphs: [
          'In Grade 7 literature, setting is never mere wallpaper! Imagine changing a story’s setting from a sunlit Saturday park to a frozen flooded mountain trail at dusk—suddenly every decision becomes urgent. Authors combine sensory details (weather, sound, light) to evoke Mood while driving Plot stages from Exposition through Rising Action toward the Climax.',
        ],
      },
      {
        heading: 'Internal & External Conflict',
        paragraphs: [
          'Memorable stories weave external obstacles (a fierce storm, rival team, unfair rule) tightly with internal dilemmas ("Should I tell the truth and risk disqualification, or keep quiet?"). Look for the exact moment a character makes an irreversible choice—that signals the Climax!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Tracing Element Interaction in a Short Scene',
        problem: 'In a scene where a nervous violin soloist steps onto a creaking auditorium stage during a power outage, how does setting trigger both conflicts?',
        steps: [
          'Physical setting (dark silent hall + storm outside) creates tense suspenseful mood.',
          'External conflict: the stage lights die right before her audition piece.',
          'Internal conflict: conquering panic to begin playing acoustic strings anyway by memory.',
        ],
        finalAnswer: 'Stormy power-outage setting creates external disruption and forces courageous internal resolve.',
      },
    ],
    realWorldApplications: [
      'Screenwriters and game designers use plot pyramids and mood palettes to pace mysteries cleanly.',
      'Understanding conflict dynamics sharpens reading comprehension across historical biographies too.',
    ],
    commonMistakes: [
      {
        mistake: 'Picking the very final dramatic line of the book as the "Climax" instead of the decisive turning point.',
        correction: 'The climax resolves the central question; falling action and resolution wrap up aftermath calmly.',
      },
      {
        mistake: 'Confusing Mood (reader’s emotional atmosphere) with Author’s Tone (narrator’s attitude).',
        correction: 'Setting details generate Mood for readers; diction/word choice reveals Author Tone.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Classify these conflicts: (a) Climber caught in a sudden blizzard; (b) Student debating whether to confess breaking a lab beaker.',
        hint: 'External nature vs. internal conscience.',
        solution: '(a) External: Character vs. Nature; (b) Internal: Character vs. Self.',
      },
    ],
    independentPractice: [
      {
        prompt: 'What plot stage immediately follows the climax as tension begins unwinding?',
        answerKey: 'Falling Action.',
      },
      {
        prompt: 'Explain how a cramped clock-tower setting might raise tension in a mystery story.',
        answerKey: 'Narrow stairs, ticking echoes, and height restrict escape and intensify urgency.',
      },
      {
        prompt: 'Identify all 6 stages of a classic narrative plot arc in order.',
        answerKey: 'Exposition → Inciting Incident → Rising Action → Climax → Falling Action → Resolution.',
      },
    ],
    criticalThinkingQuestions: [
      'How would a familiar school story change completely if moved back in time 150 years without smartphones or paved roads?',
    ],
    homework: {
      title: 'Six-Stage Plot & Setting Interaction Map',
      instructions: 'Pick any short story, chapter book, or animated short film and chart all 6 plot stages plus 2 ways the setting shaped the conflict.',
      deliverables: ['6-stage plot arc list', '2 specific setting-to-plot cause explanations'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which statement accurately describes the Climax of a narrative?',
      options: [
        'Introduces characters and everyday routines at the start',
        'The decisive turning point where the main conflict reaches peak tension',
        'Lists the publication copyright date',
        'Always occurs in the very first paragraph',
      ],
      correctIndex: 1,
      explanation: 'The climax marks peak conflict tension and turns the direction toward resolution.',
    },
    assessmentItems: [
      {
        question: 'Which stage represents the turning point where main conflict peaks?',
        options: ['Exposition', 'Climax', 'Rising Action', 'Setting'],
        correctIndex: 1,
        explanation: 'The climax pivots the story’s central tension toward outcome.',
      },
      {
        question: 'A Grade 7 captain debating whether to speak up against unfair teasing is experiencing:',
        options: ['Character vs. Self (internal conflict)', 'Character vs. Nature', 'Exposition', 'Flashback'],
        correctIndex: 0,
        explanation: 'Inner moral struggle inside one’s conscience is internal conflict.',
      },
      {
        question: 'What creates a story’s atmospheric Mood most directly?',
        options: [
          'Page count',
          'Sensory setting details (weather, lighting, sound, pace)',
          'Font typeface only',
          'Alphabetical index',
        ],
        correctIndex: 1,
        explanation: 'Sensory imagery establishes emotional atmosphere for readers.',
      },
    ],
    lessonSummary:
      'Setting shapes mood and drives external/internal conflict across the six stages of plot architecture.',
  }),

  defineGrade7Lesson({
    id: 'eng-lit-lesson-2',
    subjectId: 'english',
    unitId: 'eng-literature',
    topicId: 'topic-eng-narrative-craft',
    topicTitle: 'Narrative Structure, Character & Point of View',
    subtopicId: 'sub-eng-char-pov',
    subtopicTitle: 'Character Development & Contrasting Point of View',
    sequenceOrder: 2,
    progressionStage: 'intermediate',
    standards: ['CCSS.RL.7.3', 'CCSS.RL.7.6'],
    title: 'Literature: Character, Point of View & Contrasting Perspectives',
    summary:
      'Analyze how narrators reveal character indirectly through STEAL clues and how authors develop and contrast different characters’ points of view.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Compare first-person ("I"), third-person limited, and third-person omniscient narrators.',
      'Infer character traits using Indirect Characterization (Speech, Thoughts, Effect on others, Actions, Looks — STEAL).',
      'Explain how an author contrasts two characters’ differing perspectives on the exact same event (CCSS RL.7.6).',
    ],
    prerequisiteKnowledge: [
      'Basic distinction between main protagonist and supporting characters.',
    ],
    keyVocabulary: [
      { term: 'Point of View (POV)', definition: 'The vantage point from which a narrator tells the story (first-person "I", third-person limited, third-person omniscient).' },
      { term: 'Indirect Characterization (STEAL)', definition: 'Revealing traits subtly through Speech, Thoughts, Effect on others, Actions, and Looks rather than flat telling.' },
      { term: 'Dynamic vs. Static Character', definition: 'Dynamic characters undergo genuine inner growth or change; static characters remain unchanged.' },
      { term: 'Contrasting Perspectives', definition: 'Showing how two characters interpret the same room, rule, or event differently based on age, fear, or goals.' },
    ],
    sections: [
      {
        heading: 'How Point of View & Contrasting Perspectives Work',
        paragraphs: [
          'In first-person POV ("I crept down the stairs"), readers share one narrator’s exact emotions AND blind spots—we don’t know what rivals secretly think! Third-person limited tracks closely over one shoulder ("Maya frowned"), whereas third-person omniscient steps inside multiple characters’ heads.',
          'Grade 7 CCSS RL.7.6 asks: HOW does the author contrast points of view? Often an eager younger sibling sees an old attic trunk as pirate treasure, while an exhausted parent sees only dusty chores! Comparing those reactions exposes values and misunderstandings.',
        ],
      },
      {
        heading: 'Reading Character Clues (STEAL) & Figurative Comparison',
        paragraphs: [
          'Notice subtle action verbs: saying "Devon pushed the bruised apple into his little brother’s lunchbox and pretended he wasn’t hungry" shows generosity far better than bluntly writing "Devon was kind." Alongside actions, metaphors and personification ("The morning fog curled its cool fingers around the racks") enrich character perception.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Contrasting Two Points of View at One Event',
        problem: 'Sam misses a routine pop-fly catch in inning 7. How do Sam’s POV and Coach Lee’s POV contrast?',
        steps: [
          'Sam’s POV: Embarrassment, replaying the glove drop, assuming teammates resent him.',
          'Coach Lee’s POV: Sees Sam sprint 40 yards bravely into the sun glare and praises effort immediately.',
        ],
        finalAnswer: 'Contrasting internal guilt vs. external coach pride creates empathy and dramatic irony.',
      },
    ],
    realWorldApplications: [
      'Historical primary-source analysis contrasts eyewitness letters from two sides of the same event.',
      'Empathy in daily friendships starts by stepping out of first-person blind spots to examine another’s viewpoint.',
    ],
    commonMistakes: [
      {
        mistake: 'Confusing pronoun "I" INSIDE dialogue quotes (`He shouted, "I won!"`) with First-Person narration.',
        correction: 'Check the NARRATOR’S voice outside quotation marks: `"I won!"` inside `"he shouted"` is still Third-Person narration!',
      },
      {
        mistake: 'Calling every villain a "static flat character" without checking if they evolve or hold complex motives.',
        correction: 'Test any character directly against textual evidence from start to finish.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Identify POV: "Lena stared at the locked science drawer, wondering why Jonas had left so abruptly—unaware that Jonas was already racing downstairs for the spare key."',
        hint: 'Notice we know BOTH Lena’s wonder AND Jonas’s secret errand!',
        solution: 'Third-person omniscient (reveals both Lena’s inner thought and Jonas’s off-stage action).',
      },
    ],
    independentPractice: [
      {
        prompt: 'Turn Direct ("Jordan was impatient") into Indirect Characterization using an action.',
        answerKey: 'Example: "Jordan tapped his pencil staccato against the desk every three seconds while staring at the wall clock."',
      },
      {
        prompt: 'Give one strength and one limitation of First-Person ("I") narration.',
        answerKey: 'Strength: intimate emotional voice; Limitation: narrator cannot know unspoken thoughts in other rooms.',
      },
      {
        prompt: 'Identify Dynamic vs. Static: A cautious character who learns courage by the final chapter.',
        answerKey: 'Dynamic character.',
      },
    ],
    criticalThinkingQuestions: [
      'When can a first-person narrator become "unreliable," and what clues tip careful Grade 7 readers off?',
    ],
    homework: {
      title: 'Dual-Perspective Locker Room Scene',
      instructions: 'Write two short 3-sentence paragraphs showing the exact same dropped-backpack hallway moment from two students’ contrasting points of view.',
      deliverables: ['2 contrasting 3-sentence POV paragraphs showing distinct attitudes'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Why might an author choose First-Person ("I") narration instead of Third-Person Omniscient?',
      options: [
        'To reveal every secret thought of ten different characters simultaneously',
        'To immerse readers closely in one character’s voice, bias, and blind spots',
        'To avoid using quotation marks in dialogue',
        'Because third-person is illegal in short stories',
      ],
      correctIndex: 1,
      explanation: 'First-person creates intimate voice and realistic blind spots that fuel suspense.',
    },
    assessmentItems: [
      {
        question: 'Which statement illustrates Indirect Characterization rather than Direct telling?',
        options: [
          'Nora was extremely generous.',
          'Nora quietly slipped half of her lunch sandwich onto the new student’s tray without waiting for thanks.',
          'Nora is twelve years old.',
          'The narrator called Nora kind.',
        ],
        correctIndex: 1,
        explanation: 'Showing concrete actions lets readers infer generosity.',
      },
      {
        question: 'Look at: `Elena gripped her umbrella tightly as the bus zoomed past, splashing Marcus’s shoes.` If we read ONLY Elena’s internal worry, the POV is:',
        options: ['First-person', 'Third-person limited', 'Second-person', 'Omniscient dictionary'],
        correctIndex: 1,
        explanation: 'Third-person pronouns focused on Elena’s inner awareness mark third-person limited.',
      },
      {
        question: 'What creates "dramatic irony" when an author contrasts two characters’ points of view?',
        options: [
          'Readers know crucial facts that one character does not yet realize',
          'Both characters use identical dialogue',
          'The story stops abruptly',
          'Every sentence rhymes',
        ],
        correctIndex: 0,
        explanation: 'Knowing what a character misses creates tense dramatic irony.',
      },
    ],
    lessonSummary:
      'POV selection shapes information flow, STEAL clues reveal traits dynamically, and contrasting character viewpoints deepen conflict and empathy.',
  }),

  defineGrade7Lesson({
    id: 'eng-lit-lesson-1',
    subjectId: 'english',
    unitId: 'eng-literature',
    topicId: 'topic-eng-theme-figurative',
    topicTitle: 'Textual Evidence, Theme & Figurative Language',
    subtopicId: 'sub-eng-evidence-theme',
    subtopicTitle: 'Plot, Theme, Figurative Language & Textual Evidence',
    sequenceOrder: 3,
    progressionStage: 'intermediate',
    standards: ['CCSS.RL.7.1', 'CCSS.RL.7.2'],
    title: 'Literature: Theme, Objective Summary & Citing Textual Evidence',
    summary:
      'Support literary inferences with multiple pieces of strong textual evidence, separate a single-word topic from full universal theme, and draft objective summaries.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Cite several distinct pieces of relevant textual evidence to justify explicit claims and inferences (CCSS RL.7.1).',
      'Distinguish a 1-word topic ("honesty") from a full statement of central theme and write an objective summary free from opinion (CCSS RL.7.2).',
      'Use RACES/CER reasoning to weave direct quotes smoothly into analytical sentences.',
    ],
    prerequisiteKnowledge: [
      'Identifying plot stages and character traits from Lessons 1–2.',
    ],
    keyVocabulary: [
      { term: 'Theme vs. Topic', definition: 'Topic = broad subject ("responsibility"); Theme = the text’s full message about life ("Facing a mistake takes honest action").' },
      { term: 'Objective Summary', definition: 'A brief neutral recap of essential characters, conflict, and resolution—zero "I think" or personal judgment.' },
      { term: 'Textual Evidence', definition: 'Exact quoted lines or concrete story details cited to prove an inference.' },
      { term: 'Inference', definition: 'A logical conclusion blending explicit text clues with real-world background knowledge.' },
    ],
    sections: [
      {
        heading: 'Original Passage: "The Lantern in the Greenhouse"',
        paragraphs: [
          'Read carefully: How do Maya’s internal temptation and physical action establish central theme?',
        ],
        calloutTitle: 'Short Reading Passage',
        calloutBody:
          'Rain drummed against the glass roof of Aunt Clara’s cedar greenhouse. Maya gripped the brass watering can, staring at the rows of drooping violet seedlings. Earlier that afternoon, she had forgotten to close the roof vent before the sudden autumn chill. Now her fingers trembled, tempted to slip back inside the house and blame the wind. Instead, Maya lit the small storm lantern, pulled the sash tight, and began wrapping each clay pot in burlap—one quiet rescue at a time.',
        calloutTone: 'passage',
      },
      {
        heading: 'Proving Theme with Multiple Pieces of Evidence',
        paragraphs: [
          'Notice CCSS RL.7.1 asks for SEVERAL pieces of evidence—not just one vague hunch! In Maya’s scene, the topic is "responsibility," whereas a theme statement is: "True accountability means repairing harm honestly even when nobody watches."',
          'Evidence 1: Maya admits privately "she had forgotten to close the roof vent." Evidence 2: She resists the impulse "to slip back inside... and blame the wind." Evidence 3: She chooses laborious physical action, "wrapping each clay pot in burlap." Together those three clues cement the theme!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Weaving Quotes Smoothly Inside CER Analysis',
        problem: 'Prove that Maya feels anxious before choosing courage, embedding exact text clues seamlessly.',
        steps: [
          'Claim: Maya initially feels intense guilt and anxiety about ruining the seedlings.',
          'Evidence + Reasoning: Staring at the "drooping violet seedlings," her "fingers trembled" as she weighed "tempted to slip back inside." Rather than dropping the scene, she channels anxiety into steady burlap wrapping.',
        ],
        finalAnswer: 'Smooth embedded phrases keep quotes integrated grammatically inside analytical claims.',
      },
    ],
    realWorldApplications: [
      'Lawyers, scientists, and journalists substantiate every conclusion using multiple primary pieces of verifiable evidence.',
      'Objective summaries mirror executive briefs in civic and workplace writing.',
    ],
    commonMistakes: [
      {
        mistake: 'Writing a 1-word "theme" like "Friendship" or "Responsibility".',
        correction: 'Always write theme as a complete claim about human behavior—never a single noun or command like "Don’t lie!"',
      },
      {
        mistake: 'Slipping personal reviews ("This was an awesome cool chapter!") inside an Objective Summary.',
        correction: 'Keep objective summaries strictly focused on factual plot movement.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Write a 2-sentence Objective Summary of "The Lantern in the Greenhouse."',
        hint: 'Somebody – Wanted/Problem – Choice – Outcome, with zero personal opinions.',
        solution: 'After forgetting to shut a greenhouse roof vent before a cold rainstorm, Maya feels tempted to blame the wind for drooping violet seedlings. Instead, she lights a lantern, closes the sash, and wraps every pot in burlap to save the plants.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Explain why "Courage" is a TOPIC while "Courage grows when you stay to repair an honest mistake" is a THEME.',
        answerKey: 'A topic is just a broad category word; a theme states a complete universal observation revealed by character outcomes.',
      },
      {
        prompt: 'Quote two distinct phrases from the Maya passage showing both her fear and her resolve.',
        answerKey: '"fingers trembled" (fear) and "pulled the sash tight, and began wrapping each clay pot" (resolve).',
      },
      {
        prompt: 'Spot the biased sentence that breaks Objective Summary rules: (a) Maya forgets the vent. (b) Aunt Clara was unfair to leave her alone. (c) Maya wraps each pot.',
        answerKey: '(b) injects unsupported personal opinion.',
      },
    ],
    criticalThinkingQuestions: [
      'Why do literary rubrics ask for multiple separate quotes rather than relying on one single word?',
    ],
    homework: {
      title: 'RACES Evidence Paragraph on Theme',
      instructions: 'Write one crisp 5-sentence RACES paragraph answering what theme "The Lantern in the Greenhouse" conveys, citing at least 2 embedded quotes.',
      deliverables: ['1 polished 5-sentence evidence paragraph + 1 two-sentence objective summary'],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'Which sentence best expresses a theme supported by "The Lantern in the Greenhouse"?',
      options: [
        'Greenhouses are expensive to repair in autumn.',
        'True responsibility means fixing your mistakes rather than making excuses.',
        'Violet seedlings grow fastest during heavy rainstorms.',
        'Lanterns are brighter than electric lights.',
      ],
      correctIndex: 1,
      explanation: 'Maya rejects blaming the wind and takes quiet action to protect the seedlings.',
    },
    assessmentItems: [
      {
        question: 'Which sentence best expresses a theme supported by "The Lantern in the Greenhouse"?',
        options: [
          'Greenhouses break in autumn.',
          'True responsibility means fixing your mistakes rather than making excuses.',
          'Violets thrive in frost.',
          'Brass watering cans are best.',
        ],
        correctIndex: 1,
        explanation: 'A universal human insight supported across text actions defines theme.',
      },
      {
        question: 'Which addition would make an Objective Summary INCORRECT according to CCSS RL.7.2?',
        options: [
          'Stating who the main character is',
          'Inserting "I personally loved Maya’s boring decision"',
          'Summarizing the ending conflict resolution',
          'Keeping events in logical order',
        ],
        correctIndex: 1,
        explanation: 'Objective summaries exclude personal judgments and opinions.',
      },
      {
        question: 'Why does CCSS RL.7.1 emphasize citing "several pieces of textual evidence"?',
        options: [
          'To fill extra pages quickly',
          'Because one isolated phrase can be misleading, whereas multiple clues prove a consistent pattern',
          'Because themes only appear in footnotes',
          'To replace topic sentences',
        ],
        correctIndex: 1,
        explanation: 'Multiple converging clues demonstrate reliable pattern-based inference.',
      },
    ],
    lessonSummary:
      'Strong literary analysis turns topics into full theme statements, keeps summaries objective, and proves every claim with several smoothly embedded text quotes.',
  }),

  defineGrade7Lesson({
    id: 'eng-lit-lesson-3',
    subjectId: 'english',
    unitId: 'eng-literature',
    topicId: 'topic-eng-theme-figurative',
    topicTitle: 'Textual Evidence, Theme & Figurative Language',
    subtopicId: 'sub-eng-fig-tone',
    subtopicTitle: 'Figurative Language, Word Choice & Tone',
    sequenceOrder: 4,
    progressionStage: 'intermediate',
    standards: ['CCSS.RL.7.4'],
    title: 'Figurative Language, Connotation, Nuance & Author Tone',
    summary:
      'Decode similes, metaphors, personification, hyperbole, and allusions while measuring how word connotation shifts author tone.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Identify and interpret simile, metaphor, personification, hyperbole, idiom, and allusion in Grade 7 texts.',
      'Contrast neutral dictionary denotation with positive/negative emotional connotation.',
      'Analyze how deliberate word choice builds humorous, solemn, hopeful, or ironic tone (CCSS RL.7.4).',
    ],
    prerequisiteKnowledge: [
      'Basic recognition of similes and metaphors from earlier reading.',
    ],
    keyVocabulary: [
      { term: 'Denotation vs. Connotation', definition: 'Denotation = literal dictionary meaning; Connotation = emotional shades attached to a word ("curious" vs. "nosy").' },
      { term: 'Tone', definition: 'The speaker’s or author’s attitude toward the subject (e.g., admiring, playful, urgent, sarcastic).' },
      { term: 'Personification & Hyperbole', definition: 'Personification gives human traits to non-humans; hyperbole uses intentional dramatic exaggeration.' },
      { term: 'Allusion', definition: 'A brief indirect reference to well-known history, mythology, or literature ("her Achilles’ heel").' },
    ],
    sections: [
      {
        heading: 'Figurative Comparisons & Allusions',
        paragraphs: [
          'Writers stretch imagination beyond literal facts using comparisons: Similes use "like" or "as" ("her laugh rang like silver bells"); Metaphors assert direct identity ("the hallway was a river of backpacks"); Personification breathes human will into things ("the rusted locker groaned in protest"); Hyperbole exaggerates vividly ("my backpack weighed three tons"); and Allusions tap shared culture ("opening Pandora’s box" or "being a Good Samaritan").',
        ],
      },
      {
        heading: 'How Word Connotation Shapes Tone',
        paragraphs: [
          'Even synonyms with identical denotations carry distinct emotional weight! Compare "thrifty" (wise/careful — positive connotation), "economical" (neutral), and "stingy" (selfish — negative). Swapping one verb—saying a runner "sprinted", "glided", or "stumbled"—immediately transforms tone.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Diagnosing Connotation & Tone Shift',
        problem: 'Compare Version A: "The vintage house had cozy wood walls." vs. Version B: "The crumbling shack had cramped timber planks." Explain how tone changes.',
        steps: [
          'Both sentences share the denotation of an older small wooden dwelling.',
          'Version A pairs "vintage" + "cozy" → warm, nostalgic admiring tone.',
          'Version B pairs "crumbling" + "shack" + "cramped" → gloomy, critical tone.',
        ],
        finalAnswer: 'Replacing connotative adjectives flipped tone from nostalgic warmth to decay.',
      },
    ],
    realWorldApplications: [
      'Advertisers, journalists, and speechwriters select positive or alarming connotations intentionally to steer audience reaction.',
      'Spotting hyperbole prevents reading sarcastic humor too literally.',
    ],
    commonMistakes: [
      {
        mistake: 'Calling every sentence containing the word "like" a simile (`I like swimming`).',
        correction: 'Similes MUST compare two unlike objects figuratively—not express a preference!',
      },
      {
        mistake: 'Describing Tone as "sad word choice" instead of naming a precise attitude.',
        correction: 'Use exact tone words: solemn, bitter, celebratory, skeptical, tender, suspenseful.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Rank these three synonyms for "confident" by connotation (Positive / Neutral / Negative): confident, assertive, arrogant.',
        hint: 'Check which feels admiring vs. overbearing.',
        solution: 'confident (Positive), assertive (Neutral/Positive), arrogant (Negative).',
      },
    ],
    independentPractice: [
      {
        prompt: 'Classify the figure of speech: "Solving that puzzle felt like climbing Mount Everest in flip-flops."',
        answerKey: 'Simile paired with vivid hyperbole.',
      },
      {
        prompt: 'Identify the allusion: "Fixing that harmless software bug accidentally opened Pandora’s box of ten new crashes."',
        answerKey: 'Greek mythological allusion to Pandora’s box (unleashing unexpected troubles).',
      },
      {
        prompt: 'Change one negative-connotation word in "The sneaky toddler stared" to sound positive.',
        answerKey: '"curious toddler" or "observant toddler".',
      },
    ],
    criticalThinkingQuestions: [
      'Why do careful readers inspect connotative verbs and adjectives before trusting an opinion column online?',
    ],
    homework: {
      title: 'Connotation Rewrite & Figurative Hunt',
      instructions: 'Write one neutral 3-sentence description of a school cafeteria, then rewrite it using vivid figurative language and shifted positive vs. negative connotations.',
      deliverables: ['1 neutral scene + 1 warm/humorous rewrite identifying 2 figurative devices'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which phrase is an example of personification?',
      options: [
        'Her backpack was as heavy as a sack of bricks.',
        'The classroom clock glared impatiently at the daydreaming students.',
        'The library was a treasure chest of mysteries.',
        'He ran swiftly toward the bus stop.',
      ],
      correctIndex: 1,
      explanation: '"Glared impatiently" assigns human facial action and emotion to a non-human clock.',
    },
    assessmentItems: [
      {
        question: 'Which phrase is an example of personification?',
        options: [
          'As heavy as bricks',
          'The classroom clock glared impatiently at the daydreaming students.',
          'The library was a treasure chest.',
          'He ran swiftly.',
        ],
        correctIndex: 1,
        explanation: 'Inanimate clocks cannot glare impatiently unless personified.',
      },
      {
        question: 'Which word carries the most POSITIVE connotation for someone saving money carefully?',
        options: ['Miserly', 'Stingy', 'Thrifty', 'Cheap'],
        correctIndex: 2,
        explanation: 'Thrifty conveys wise financial care positively.',
      },
      {
        question: 'A passing reference to "my Achilles’ heel" in a sports article is an example of:',
        options: ['Allusion', 'Onomatopoeia', 'Stage direction', 'Simile'],
        correctIndex: 0,
        explanation: 'Referencing a well-known mythological story indirectly is an allusion.',
      },
    ],
    lessonSummary:
      'Figurative comparisons and subtle word connotations shape tone, emotional subtext, and lively style across literature and essays.',
  }),

  defineGrade7Lesson({
    id: 'eng-lit-lesson-4',
    subjectId: 'english',
    unitId: 'eng-literature',
    topicId: 'topic-eng-theme-figurative',
    topicTitle: 'Textual Evidence, Theme & Figurative Language',
    subtopicId: 'sub-eng-poetry-drama',
    subtopicTitle: 'Poetry Structure, Sound Devices & Drama Elements',
    sequenceOrder: 5,
    progressionStage: 'intermediate',
    standards: ['CCSS.RL.7.4', 'CCSS.RL.7.3'],
    title: 'Poetry Structure, Sound Devices & Drama Elements',
    summary:
      'Analyze how poetic forms (haiku, sonnet, free verse), rhyme schemes, meter, alliteration, and drama dialogue/stage directions shape meaning.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Map end-rhyme schemes (ABAB, AABB) and count stanzas, lines, and deliberate line breaks/enjambment.',
      'Spot sound devices: alliteration, consonance, assonance, repetition, and onomatopoeia (CCSS RL.7.4).',
      'Compare how written Drama relies on Dialogue + Stage Directions to reveal action and emotion without a prose narrator.',
    ],
    prerequisiteKnowledge: [
      'Figurative language recognition and tone vocabulary from Lesson 4.',
    ],
    keyVocabulary: [
      { term: 'Rhyme Scheme', definition: 'Letter pattern tracking matching end-sounds across a stanza (e.g., AABB or ABAB).' },
      { term: 'Alliteration vs. Onomatopoeia', definition: 'Alliteration repeats initial consonant sounds ("silver sailboats sigh"); onomatopoeia imitates real sounds ("hiss", "clang").' },
      { term: 'Stanza & Enjambment', definition: 'Stanza = grouped poetic paragraph; Enjambment = wrapping one grammatical sentence across a line break without punctuation.' },
      { term: 'Stage Directions', definition: 'Bracketed/italicized script cues instructing actors’ movement, tone, lighting, and props in drama.' },
    ],
    sections: [
      {
        heading: 'Musicality & Form in Grade 7 Poetry',
        paragraphs: [
          'Poets organize rhythm deliberately—from crisp 5-7-5 Haiku snapshots and 14-line rhymed Sonnets to musical Free Verse lacking fixed rhyme yet packed with imagery and repetition! Notice how sound devices match meaning: sharp repeating "t" and "k" consonants create crisp tension, while rolling "s" and "l" sounds mimic gentle waves.',
        ],
      },
      {
        heading: 'How Scripts Work in Drama',
        paragraphs: [
          'Unlike short stories where a narrator tells readers inside thoughts, a Play tells its story almost completely through Character Dialogue and italicized [Stage Directions]. Look closely at stage cues like `[MARA pauses, folds the letter slowly, and turns toward the window]`—missing those silent cues misses half the tension!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Mapping Rhyme Scheme & Sound Devices',
        problem: 'Label the rhyme scheme and spot sound devices in: "Swift silver swallows sweep the summer sky (A) / Bright blossoms burst beneath the golden glare (B) / Soft breezes whisper as the sailboats glide (C?) — wait: sky / fly, glare / air!"',
        steps: [
          'Line 1 ends in "sky" (A), Line 2 "glare" (B), Line 3 "fly" (matches A!), Line 4 "air" (matches B!) → ABAB.',
          '"Swift silver swallows sweep" repeats crisp initial "s" sounds → Alliteration.',
        ],
        finalAnswer: 'Rhyme scheme = ABAB; repeated "s" = Alliteration.',
      },
    ],
    realWorldApplications: [
      'Song lyrics, spoken-word slam poetry, and theater scripts use rhyme patterns, enjambment pauses, and stage cues daily.',
      'School readers-theater performances depend on interpreting stage directions accurately.',
    ],
    commonMistakes: [
      {
        mistake: 'Pausing awkwardly at the end of EVERY poetic line even when there is no comma or period (ignoring enjambment).',
        correction: 'Read punctuation cleanly rather than stopping robotically at line ends.',
      },
      {
        mistake: 'Skipping italicized stage directions while reading a play aloud in class.',
        correction: 'Read stage directions silently so you understand physical posture and vocal emotion!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Write two short lines demonstrating BOTH onomatopoeia and alliteration.',
        hint: 'Add a real sound word + matching starting letters.',
        solution: 'Crackling campfires crack through the crisp autumn cold.',
      },
    ],
    independentPractice: [
      {
        prompt: 'What rhyme scheme marks a 4-line stanza whose lines end with: bright / night / stream / dream?',
        answerKey: 'AABB.',
      },
      {
        prompt: 'Name the two primary components printed inside a dramatic play script.',
        answerKey: 'Spoken Dialogue (with character labels) and Stage Directions.',
      },
      {
        prompt: 'Why might a free-verse poem omit regular rhyme yet remain rich poetry?',
        answerKey: 'It uses imagery, metaphor, deliberate line breaks, alliteration, and natural rhythmic cadence.',
      },
    ],
    criticalThinkingQuestions: [
      'How does watching a live play differ from reading a short story covering identical plot events?',
    ],
    homework: {
      title: 'Two-Genre Creative Craft: Stanza + Mini-Scene',
      instructions: 'Write one 4-line ABAB poem (using alliteration) AND rewrite a 4-line moment from a familiar story as a mini Drama script with stage directions.',
      deliverables: ['4-line labeled ABAB stanza', '4-line drama dialogue snippet with bracketed cues'],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'In a drama script, what is the primary job of italicized notes like `[He slams the locker shut without looking back]`?',
      options: [
        'Spoken dialogue read aloud to the audience by actors',
        'Stage directions describing movement, tone, setting, and physical emotion',
        'Bibliography citations',
        'Rhyme scheme labels',
      ],
      correctIndex: 1,
      explanation: 'Stage directions guide actors’ physical movement, props, lighting, and vocal tone without being spoken.',
    },
    assessmentItems: [
      {
        question: 'In a drama script, italicized cues inside brackets are called:',
        options: ['Soliloquy rhymes', 'Stage directions', 'Enjambment', 'Stanzas'],
        correctIndex: 1,
        explanation: 'Stage directions specify physical movement, setting, and expression.',
      },
      {
        question: 'Repeating initial consonant sounds across nearby words ("bold blue banners") is:',
        options: ['Alliteration', 'Onomatopoeia', 'Metaphor', 'Stage cue'],
        correctIndex: 0,
        explanation: 'Repeated starting consonant sounds form alliteration.',
      },
      {
        question: 'What rhyme scheme ends lines with: tree / snow / free / go?',
        options: ['AABB', 'ABAB', 'ABBA', 'AAAA'],
        correctIndex: 1,
        explanation: 'tree/free (A) alternates cleanly with snow/go (B).',
      },
    ],
    lessonSummary:
      'Poetic form, rhyme patterns, sound musicality, and dramatic stage directions expand how writers compress meaning into verse and live performance.',
  }),

  defineGrade7Lesson({
    id: 'eng-lit-lesson-5',
    subjectId: 'english',
    unitId: 'eng-literature',
    topicId: 'topic-eng-info-writing',
    topicTitle: 'Informational Text, Rhetoric & Grade 7 Writing',
    subtopicId: 'sub-eng-info-struct',
    subtopicTitle: 'Informational Text Structures & Central Ideas',
    sequenceOrder: 6,
    progressionStage: 'intermediate',
    standards: ['CCSS.RI.7.5'],
    title: 'Informational Text Structures, Central Ideas & Author Purpose',
    summary:
      'Decode how nonfiction authors organize essays and articles—chronological, cause/effect, compare/contrast, and problem/solution—and trace central ideas.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Identify the 5 core nonfiction text structures using signal words (RI.7.5).',
      'Analyze how one paragraph or section contributes logically to developing the whole article’s central idea.',
      'Distinguish author purposes: to Inform, Persuade, Entertain, or Explain.',
    ],
    prerequisiteKnowledge: [
      'Finding main ideas and objective summarizing from Lesson 3.',
    ],
    keyVocabulary: [
      { term: 'Text Structure', definition: 'Organizational framework used in nonfiction: Chronological, Cause/Effect, Compare/Contrast, Problem/Solution, or Description.' },
      { term: 'Signal Words', definition: 'Clue words revealing organizational structure ("however/similarly" = compare/contrast; "as a result" = cause/effect).' },
      { term: 'Central Idea', definition: 'The overarching core point an entire informational text develops across its sections.' },
      { term: 'Author’s Purpose', definition: 'The writer’s primary aim (Inform/Explain neutrally, Persuade toward a claim, or Entertain).' },
    ],
    sections: [
      {
        heading: 'Five Blueprints of Nonfiction Structure',
        paragraphs: [
          'Authors choose text architecture intentionally to fit their goal (CCSS RI.7.5): Chronological/Sequence traces steps or timelines ("first, next, in 1969"); Cause & Effect connects triggers to outcomes ("because, therefore, leads to"); Compare & Contrast weighs similarities and differences ("whereas, on the other hand"); Problem & Solution introduces an issue and tests practical remedies; Description builds a clear portrait with examples.',
        ],
      },
      {
        heading: 'How Individual Sections Build the Central Idea',
        paragraphs: [
          'Standardized reading assessments love asking: "Why did the author include Section 2?" Never summarize Section 2 blindly—ask what JOB it performs! Maybe Paragraph 1 hooks interest with an anecdote, Section 2 explains scientific cause, and Section 3 proposes policy solutions.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Diagnosing Text Structure by Signal Clues',
        problem: 'Read: "Urban heat islands form because dark asphalt roofs absorb solar radiation; consequently, afternoon street temperatures rise 5°F higher. To counter this surge, cities paint cool white roofs and plant shade canopies." Name BOTH structures used.',
        steps: [
          'Sentence 1 uses "because... consequently" → Cause and Effect.',
          'Sentence 2 uses "To counter this surge" → Problem and Solution!',
        ],
        finalAnswer: 'Moves cleanly from Cause & Effect diagnosis into Problem & Solution remedies.',
      },
    ],
    realWorldApplications: [
      'Science textbooks, history articles, and news explainers blend Chronological + Cause/Effect + Problem/Solution patterns.',
      'Recognizing structure boosts reading speed and note-taking clarity across all school subjects.',
    ],
    commonMistakes: [
      {
        mistake: 'Listing only a one-word topic ("Bees") when asked for the text’s Central Idea.',
        correction: 'Write a complete factual claim capturing what the text teaches about the topic.',
      },
      {
        mistake: 'Assuming an informational article can ONLY use one single text structure from start to finish.',
        correction: 'Longer articles frequently switch structures paragraph by paragraph to accomplish different sections’ purposes.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Identify the text structure signaled by: "Whereas freshwater aquifers take centuries to refill, rainwater cisterns capture storms overnight."',
        hint: 'Notice the contrast marker "Whereas".',
        solution: 'Compare and Contrast.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Give 3 signal words typical of Cause & Effect writing.',
        answerKey: 'Because, therefore, as a result, consequently, due to.',
      },
      {
        prompt: 'If a Science Magazine opens with a historical timeline of telescopes, then explains mirror optics, what two purposes/structures combine?',
        answerKey: 'Chronological background followed by informational Description/Explanation.',
      },
      {
        prompt: 'How do headings and graphics help readers analyze RI.7.5 text structure?',
        answerKey: 'They signal shifts between sub-claims, definitions, causes, and remedies.',
      },
    ],
    criticalThinkingQuestions: [
      'Why might a city safety brochure choose Problem & Solution structure instead of strict Chronological history?',
    ],
    homework: {
      title: 'Nonfiction Text Structure Architect Sheet',
      instructions: 'Write two short 3-sentence informational paragraphs on any science/school topic: one using Compare/Contrast, one using Problem/Solution.',
      deliverables: ['2 short labeled nonfiction paragraphs highlighting signal words'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which pair of signal words most strongly indicates a Compare and Contrast text structure?',
      options: [
        'First, finally',
        'Similarly, whereas',
        'Because, as a result',
        'Challenge, remedy',
      ],
      correctIndex: 1,
      explanation: '"Similarly" highlights likenesses and "whereas" flags differences.',
    },
    assessmentItems: [
      {
        question: 'Which pair of signal words points toward Compare and Contrast structure?',
        options: ['First, finally', 'Similarly, whereas', 'Because, therefore', 'In 1920, by 1950'],
        correctIndex: 1,
        explanation: 'Compare/contrast relies on likeness and contrast markers.',
      },
      {
        question: 'Under CCSS RI.7.5, what question best explains how a paragraph contributes to the whole article?',
        options: [
          'How many letters does it have?',
          'What structural job does this section perform to develop the central idea?',
          'Does it include dialogue quotes?',
          'Who printed the paper?',
        ],
        correctIndex: 1,
        explanation: 'RI.7.5 focuses on how parts fit structurally into the whole argument or explanation.',
      },
      {
        question: 'An article explaining why plastic accumulates in rivers and testing filter boom barriers uses mainly:',
        options: ['Problem and Solution', 'Sonnet rhyme', 'Stage directions', 'Timeline biography only'],
        correctIndex: 0,
        explanation: 'Defining an ecological problem followed by engineering remedies uses Problem and Solution.',
      },
    ],
    lessonSummary:
      'Recognizing chronological, causal, comparative, descriptive, and problem-solution structures lets readers see how nonfiction sections work together to build central ideas.',
  }),

  defineGrade7Lesson({
    id: 'eng-lit-lesson-6',
    subjectId: 'english',
    unitId: 'eng-literature',
    topicId: 'topic-eng-info-writing',
    topicTitle: 'Informational Text, Rhetoric & Grade 7 Writing',
    subtopicId: 'sub-eng-arg-writing',
    subtopicTitle: 'Argumentative Writing, Claims, Counterclaims & Research',
    sequenceOrder: 7,
    progressionStage: 'advanced',
    standards: ['CCSS.W.7.1', 'CCSS.RI.7.5'],
    title: 'Argumentative Writing: Claims, Evidence, Counterclaims & Research',
    summary:
      'Craft persuasive Grade 7 arguments backed by credible evidence and formal tone, acknowledge counterclaims fairly, and rebut them clearly.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Write a clear debatable Claim supported by logical Reasons and credible Evidence (CCSS W.7.1).',
      'Acknowledge an opposing Counterclaim fairly ("Critics rightly point out...") and respond with a strong Rebuttal.',
      'Maintain formal objective academic style, clear transitions, and credible source citations without emotional insults.',
    ],
    prerequisiteKnowledge: [
      'Separating facts from opinions and citing textual evidence smoothly.',
    ],
    keyVocabulary: [
      { term: 'Claim (Thesis)', definition: 'A debatable central assertion ("Middle schools should shift start times slightly later")—neither a bare fact nor vague wish.' },
      { term: 'Counterclaim & Rebuttal', definition: 'Addressing a reasonable opposing argument respectfully, then explaining why your evidence remains stronger.' },
      { term: 'Credible Evidence', definition: 'Verifiable statistics, peer-reviewed studies, expert testimony, or primary historical records.' },
      { term: 'Ethos / Logos / Pathos', definition: 'Classic persuasive appeals: credibility/fairness (ethos), logic/data (logos), and emotional connection (pathos).' },
    ],
    sections: [
      {
        heading: 'Building Unshakeable Arguments (CCSS W.7.1)',
        paragraphs: [
          'Grade 7 marks the leap from simple Opinion Writing ("I think lunch should be longer") to formal Argumentative Writing! Start with a precise, debatable Claim. Support each Reason with concrete evidence (scientific studies, cost figures, expert findings) rather than personal anecdotes alone, connected by smooth transitions ("Furthermore," "In addition," "Consequently").',
        ],
      },
      {
        heading: 'The Secret Weapon: Fair Counterclaims & Rebuttals',
        paragraphs: [
          'Ignoring obvious objections weakens your essay because readers wonder if you noticed them! Dedicate one paragraph to stating the strongest opposing view honestly ("Some administrators worry later bells disrupt bus routes...") BEFORE rebutting cleanly with evidence ("However, staggered district routes in three neighboring counties solved transit timing while boosting first-period attendance").',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Turning an Opinion into a Claim + Counterclaim + Rebuttal',
        problem: 'Draft a mini-argument supporting community bike lanes outside middle schools.',
        steps: [
          'Claim: Adding protected bike lanes along neighborhood school corridors improves student fitness and cuts morning traffic.',
          'Counterclaim: Opponents note bike lanes reduce curbside car drop-off curb space.',
          'Rebuttal: However, shifting even 15% of short solo car trips onto safe bikes decreases drop-off queue wait times overall.',
        ],
        finalAnswer: 'Debatable Claim + fair Counterclaim + data-grounded Rebuttal.',
      },
    ],
    realWorldApplications: [
      'Student council proposals, mock trials, science fair funding pitches, and civic letters rely on calm evidence + counterclaim reasoning.',
      'Evaluating arguments helps readers spot weak slogans lacking factual data.',
    ],
    commonMistakes: [
      {
        mistake: 'Creating a "strawman" counterclaim ("Only lazy people disagree with me") instead of answering the strongest real objection.',
        correction: 'Always state your opponent’s most sensible objection respectfully so your rebuttal earns real trust.',
      },
      {
        mistake: 'Using casual slang ("In my opinion this is super dumb") in formal argument essays.',
        correction: 'Maintain poised, third-person academic tone ("Research indicates...", "This evidence demonstrates...").',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Evaluate these thesis claims—which one is genuinely debatable? A: "Public libraries exist in cities." B: "Expanding evening library study hours strengthens student equity."',
        hint: 'Fact vs. debatable policy claim.',
        solution: 'B is debatable and arguable; A is simply a verifiable encyclopedia fact.',
      },
    ],
    independentPractice: [
      {
        prompt: 'What 3 parts make up a complete body reasoning cycle after stating a Claim?',
        answerKey: 'Reason + Credible Evidence + Explanation linking evidence back to claim.',
      },
      {
        prompt: 'Write two smooth transition phrases introducing a Counterclaim and a Rebuttal.',
        answerKey: 'Counterclaim: "Admittedly, some critics contend..." Rebuttal: "Nevertheless, closer data reveals..."',
      },
      {
        prompt: 'Why should writers prefer academic/government data or peer-reviewed studies over random anonymous blogs?',
        answerKey: 'Verified expertise, transparent methodology, and higher factual accuracy strengthen Logos and Ethos.',
      },
    ],
    criticalThinkingQuestions: [
      'Why does acknowledging an opposing point fairly actually make YOUR own argument MORE persuasive to undecided readers?',
    ],
    homework: {
      title: 'Mini Argumentative Paragraph with Counterclaim',
      instructions: 'Write a formal 6-sentence argument paragraph on a school policy (e.g., recess/study breaks, school gardens, or screen-free dining) containing Claim, Evidence, Counterclaim, and Rebuttal.',
      deliverables: ['1 polished 6-sentence formal argumentative paragraph'],
      estimatedMinutes: 20,
    },
    reviewCheck: {
      question: 'In Grade 7 argumentative writing, why should a writer include a Counterclaim paragraph?',
      options: [
        'To admit their original thesis was totally wrong',
        'To address a thoughtful opposing viewpoint fairly and strengthen credibility with a rebuttal',
        'To add informal jokes to a formal essay',
        'To avoid citing any research',
      ],
      correctIndex: 1,
      explanation: 'Refuting real counterarguments calmly builds credibility and shows thorough reasoning.',
    },
    assessmentItems: [
      {
        question: 'In Grade 7 argumentative writing, what does a Counterclaim paragraph accomplish?',
        options: [
          'Changes topics completely',
          'Acknowledges an opposing view fairly before answering it with a stronger rebuttal',
          'Replaces the thesis with questions',
          'Avoids evidence',
        ],
        correctIndex: 1,
        explanation: 'Addressing counterclaims strengthens logical persuasion and ethos.',
      },
      {
        question: 'Which sentence works best as an arguable formal Claim?',
        options: [
          'Water boils at 100°C.',
          'Schools should integrate 15 minutes of daily outdoor movement to improve afternoon focus.',
          'I kinda like recess a lot.',
          'Gym is held on Tuesdays.',
        ],
        correctIndex: 1,
        explanation: 'A formal debatable position avoids casual "I like" phrasing and bare trivia.',
      },
      {
        question: 'Which rhetorical appeal focuses on statistics, clear causes, and verifiable evidence?',
        options: ['Logos', 'Pathos', 'Plot', 'Alliteration'],
        correctIndex: 0,
        explanation: 'Logos appeals directly to logic, data, and sound reasoning.',
      },
    ],
    lessonSummary:
      'Strong Grade 7 arguments combine debatable formal claims, verified research evidence, and fair counterclaim rebuttals without losing poised academic tone.',
  }),

  defineGrade7Lesson({
    id: 'eng-lit-lesson-7',
    subjectId: 'english',
    unitId: 'eng-literature',
    topicId: 'topic-eng-info-writing',
    topicTitle: 'Informational Text, Rhetoric & Grade 7 Writing',
    subtopicId: 'sub-eng-lit-revision',
    subtopicTitle: 'Literature & Writing Workshop Revision Prep',
    sequenceOrder: 8,
    progressionStage: 'revision',
    standards: ['CCSS.RL.7.1', 'CCSS.RL.7.2', 'CCSS.W.7.1'],
    title: 'Literature & Writing Workshop Revision Prep',
    summary:
      'Compare narrative, informative, and argumentative writing modes, practice substantive revision ("ARMS" & "CUPS"), and synthesize all Unit 1 ELA reading and writing standards.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Compare structural expectations across Narrative, Informative/Explanatory, and Argumentative essays.',
      'Apply substantive ARMS revision (Add evidence, Remove fluff, Move ideas for flow, Substitute sharp verbs) before surface editing.',
      'Synthesize Unit 1 Reading Literature, Reading Informational Text, and Writing skills smoothly.',
    ],
    prerequisiteKnowledge: [
      'Completion of Unit 1 Literature, Figurative Language, Informational Structure, and Argument lessons.',
    ],
    keyVocabulary: [
      { term: 'ARMS Revision', definition: 'Big-picture rewriting: Add detail/evidence, Remove repetition, Move paragraphs for flow, Substitute vivid words.' },
      { term: 'CUPS Editing', definition: 'Surface-level proofreading last: Capitalization, Usage, Punctuation, Spelling.' },
      { term: 'Cohesion & Transitions', definition: 'Logical glue words guiding readers smoothly from one claim or scene to the next.' },
      { term: 'Elaboration (Analysis)', definition: 'Explaining HOW or WHY your cited quote proves your topic sentence—never dropping naked quotes alone!' },
    ],
    sections: [
      {
        heading: 'Revising Content First (ARMS Before CUPS)',
        paragraphs: [
          'Professional writers know revising is NOT merely fixing misspelled commas! First run ARMS on structure and ideas: Do topic sentences align with the thesis? Did I drop a "quote bomb" without explaining how it proves my claim? Can weak verbs ("went fast") become sharp ("bolted")? Only AFTER paragraphs shine logically do you run CUPS on punctuation and spelling.',
        ],
      },
      {
        heading: 'Three Modes & Unit 1 Mastery Review',
        paragraphs: [
          'Match craft to mode: Narratives unfold scenes with plot, POV, sensory setting, and STEAL character action; Informative essays teach objectively using structured headings and neutral tone; Arguments advance a debatable claim backed by evidence and counterclaim rebuttal.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Fixing a "Naked Quote" Using Elaboration',
        problem: 'Revise this choppy draft: `Maya is responsible. "Instead, Maya lit the small storm lantern and wrapped each pot."`',
        steps: [
          'Introduce the context cleanly before the quote.',
          'Add 1–2 sentences of Elaboration explaining WHAT the quote demonstrates.',
        ],
        finalAnswer: 'Maya proves quiet responsibility under pressure. Although tempted to blame the wind, she "lit the small storm lantern" and protected each seedling—showing character defined by action when nobody watches.',
      },
    ],
    realWorldApplications: [
      'ARMS-before-CUPS workflow transforms rushed first drafts into confident essays across middle and high school.',
      'Avoiding naked quotes strengthens history DBQs and science lab conclusions.',
    ],
    commonMistakes: [
      {
        mistake: 'Treating "editing spelling" as complete revision without checking weak arguments or missing transitions.',
        correction: 'Always review thesis alignment, evidence, and logical order first.',
      },
      {
        mistake: 'Dropping a quotation as its own standalone sentence with zero setup or follow-up explanation.',
        correction: 'Sandwich every quote with Context setup before + Analytical commentary afterward.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Explain the difference between revising (ARMS) and proofreading/editing (CUPS).',
        hint: 'Meaning/structure vs. surface mechanics.',
        solution: 'Revision reshapes ideas, clarity, evidence, and order; editing corrects surface capitalization, grammar usage, punctuation, and spelling.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Substitute stronger verbs for: "walked quietly" and "said loudly".',
        answerKey: 'Example: "crept / tiptoed" and "exclaimed / roared".',
      },
      {
        prompt: 'Which writing mode prioritizes Objective Summaries & neutral Cause/Effect explanations without taking a controversial side?',
        answerKey: 'Informative / Explanatory writing.',
      },
      {
        prompt: 'Unit 1 Check: Name the 4 steps of the Quote Sandwich (or CER/RACES) strategy.',
        answerKey: 'Claim/Context setup → Embedded Quote/Evidence → Reasoning/Elaboration.',
      },
    ],
    criticalThinkingQuestions: [
      'Why does reading your own essay aloud slowly reveal awkward leaps and missing transitions that silent skimming misses?',
    ],
    homework: {
      title: 'Unit 1 Self-Revision Workshop',
      instructions: 'Take any paragraph written earlier this unit, run an ARMS polish (upgrade 2 verbs + ensure every quote has explanation), and highlight your best transition.',
      deliverables: ['Original draft snippet + revised polished paragraph noting 2 ARMS upgrades'],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'Which change belongs to substantive ARMS Revision rather than surface CUPS Editing?',
      options: [
        'Changing lowercase "tuesday" to "Tuesday"',
        'Adding two sentences explaining how a direct quote supports your thesis claim',
        'Adding a missing period at the end of a line',
        'Fixing the spelling of "separate"',
      ],
      correctIndex: 1,
      explanation: 'Adding analysis and evidence strengthens argument content (ARMS), whereas punctuation/spelling fixes are surface CUPS edits.',
    },
    assessmentItems: [
      {
        question: 'Which task belongs to content-level Revision (ARMS) rather than surface Editing (CUPS)?',
        options: [
          'Capitalizing a proper noun',
          'Adding analytical commentary linking a quote back to your claim',
          'Fixing a misspelled word',
          'Adding a closing period',
        ],
        correctIndex: 1,
        explanation: 'Reworking depth of evidence and commentary is substantive revision.',
      },
      {
        question: 'What is a "naked quote" error in literary essays?',
        options: [
          'Using single quotation marks',
          'Dropping a direct quote into a paragraph with zero introduction or follow-up explanation',
          'Paraphrasing a poem',
          'Quoting dialogue from a play',
        ],
        correctIndex: 1,
        explanation: 'Every quote needs smooth context before and explanation afterward.',
      },
      {
        question: 'In Unit 1 review, which reading standard distinguishes factual plot summary from personal review opinions?',
        options: ['Objective summary (CCSS RL.7.2)', 'Hyperbole', 'Onomatopoeia', 'Stage cues'],
        correctIndex: 0,
        explanation: 'Objective summaries exclude personal judgment while capturing core meaning.',
      },
    ],
    lessonSummary:
      'Unit 1 unites literary reading, nonfiction structure analysis, formal argumentative writing, and ARMS-before-CUPS workshop revision.',
  }),

  // ================= UNIT 2: GRAMMAR =================
  defineGrade7Lesson({
    id: 'eng-gram-lesson-2',
    subjectId: 'english',
    unitId: 'eng-grammar',
    topicId: 'topic-eng-parts-phrases',
    topicTitle: 'Parts of Speech, Verbals & Prepositional Phrases',
    subtopicId: 'sub-eng-pos-verbs',
    subtopicTitle: 'Nouns, Pronouns & Consistent Verb Tense/Voice',
    sequenceOrder: 9,
    progressionStage: 'beginner',
    standards: ['CCSS.L.7.1'],
    title: 'Grammar: Parts of Speech, Agreement, Verb Tense & Active Voice',
    summary:
      'Master all eight parts of speech in context, keep subject-verb agreement razor sharp across intervening phrases, and maintain consistent verb tense and active voice.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Identify nouns, pronouns, verbs, adjectives, adverbs, prepositions, conjunctions, and interjections by function.',
      'Maintain strict subject-verb and pronoun-antecedent agreement even when prepositional phrases intervene.',
      'Keep verb tenses consistent and favor energetic active voice over wordy passive voice unless deliberate.',
    ],
    prerequisiteKnowledge: [
      'Recognizing singular/plural subjects and basic past/present/future verb forms.',
    ],
    keyVocabulary: [
      { term: 'Subject-Verb Agreement', definition: 'Matching singular subjects with singular verbs even when plural nouns sit inside nearby prepositional phrases.' },
      { term: 'Active vs. Passive Voice', definition: 'Active: subject performs action ("Maya wrapped the pots"); Passive: subject receives action ("The pots were wrapped by Maya").' },
      { term: 'Antecedent', definition: 'The specific earlier noun that a pronoun replaces and must agree with in number ("Every musician tuned HIS OR HER instrument").' },
      { term: 'Apostrophe Ownership', definition: 'Contractions use apostrophes ("it’s = it is"); possessive pronouns ("its, their, your") NEVER take apostrophes!' },
    ],
    sections: [
      {
        heading: 'Parts of Speech & Tricky Subject-Verb Agreement',
        paragraphs: [
          'Words earn their part of speech from their job inside a sentence: adjectives describe nouns ("bright lantern"), adverbs adjust verbs/adjectives ("worked carefully"), and prepositions map space or time ("under the desk", "before lunch").',
          'Watch out for distractor phrases! Cross out prepositional phrases mentally before picking the verb: in "The crate [of fragile violins] belongs on stage," the core subject is singular CRATE—not violins—so write "belongs." Same with collective nouns like "team" or "jury" acting as one unit ("The team celebrates").',
        ],
      },
      {
        heading: 'Tense Consistency, Active Voice & Commonly Confused Words',
        paragraphs: [
          'Keep verb tenses anchored cleanly: never jump randomly from past tense ("opened") to present ("runs") mid-sentence unless time actually shifts! Favor active verbs ("Scientists discovered") over passive clutter unless highlighting the receiver ("The bridge was repaired overnight"). Finally, lock down homophones cleanly: it’s = it is vs. its = belonging to it; they’re = they are vs. there = place vs. their = belonging to them.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Solving Agreement & Voice in One Pass',
        problem: 'Fix BOTH errors: `The stack of old newspapers sit on the porch, and a note was left by Dad.`',
        steps: [
          'Cross out prepositional phrase "of old newspapers" → singular subject "stack" requires singular verb "sits".',
          'Convert passive "a note was left by Dad" to punchy active voice: "Dad left a note."',
        ],
        finalAnswer: 'The stack of old newspapers sits on the porch, and Dad left a note.',
      },
    ],
    realWorldApplications: [
      'Clear subject-verb agreement and active verbs immediately elevate science reports and journalism.',
      'Avoiding its/it’s and their/there/they’re slips builds polished credibility in emails and resumes.',
    ],
    commonMistakes: [
      {
        mistake: 'Matching a verb to the closest plural word inside a prepositional phrase ("The list of supplies ARE ready").',
        correction: 'Temporarily cover "of supplies" → "The list IS ready."',
      },
      {
        mistake: 'Putting an apostrophe inside possessive "its" ("The cat chased it’s tail").',
        correction: 'Test by expanding to "it is": since "chased it is tail" sounds absurd, drop the apostrophe ("its tail")!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Choose right option: "Each of the eighth-grade violins (has / have) new strings; (they’re / their) sound is warm."',
        hint: '"Each" is always singular; second slot needs possessive.',
        solution: '"has" (singular Each) and "their" (or better: "its" to match singular Each!).',
      },
    ],
    independentPractice: [
      {
        prompt: 'Convert passive to active voice: "The winning goal was kicked by Liam in the final minute."',
        answerKey: 'Liam kicked the winning goal in the final minute.',
      },
      {
        prompt: 'Fix the verb-tense shift: "Yesterday I walked into the library and see my friend waving."',
        answerKey: 'Change "see" to past tense "saw".',
      },
      {
        prompt: 'Choose the right word: "(Your / You’re) going to love (there / their / they’re) art show over (there / their)."',
        answerKey: 'You’re ... their ... there.',
      },
    ],
    criticalThinkingQuestions: [
      'When IS passive voice actually the smartest choice in a lab report or news headline?',
    ],
    homework: {
      title: 'Agreement, Voice & Homophone Polish Lab',
      instructions: 'Correct 5 sentences with prepositional agreement distractors, passive voice, or confused homophones (provided or self-created practice examples).',
      deliverables: ['5 corrected polished sentences explaining each fix'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Choose the sentence with both correct subject-verb agreement and correct word usage.',
      options: [
        'The stack of library books are waiting on there table.',
        'The stack of library books is waiting on their table.',
        'The stack of library books is waiting on they’re table.',
        'The stack of library books are waiting on its table.',
      ],
      correctIndex: 1,
      explanation: 'Singular "stack" pairs with "is," and possessive "their" shows ownership cleanly.',
    },
    assessmentItems: [
      {
        question: 'Choose the sentence with both correct subject-verb agreement and correct word usage.',
        options: [
          'The stack of library books are waiting on there table.',
          'The stack of library books is waiting on their table.',
          'The stack of library books is waiting on they’re table.',
          'The stack of library books are waiting on its table.',
        ],
        correctIndex: 1,
        explanation: 'Core subject "stack" is singular -> "is"; possessive "their" -> belonging to them.',
      },
      {
        question: 'Which rewrite transforms passive voice into crisp active voice?',
        options: [
          'The science poster was painted by Priya.',
          'Priya painted the science poster.',
          'The science poster had been being painted.',
          'By Priya, the poster existed.',
        ],
        correctIndex: 1,
        explanation: 'Active voice puts the doer (Priya) squarely in the subject slot.',
      },
      {
        question: 'Which sentence uses apostrophes accurately?',
        options: [
          'The robot folded it’s solar panels before dusk.',
          'Its battery runs all day when it’s charged.',
          'The students checked they’re homework.',
          'Your the captain today.',
        ],
        correctIndex: 1,
        explanation: 'Possessive "Its" needs no apostrophe; contraction "it’s" = "it is".',
      },
    ],
    lessonSummary:
      'Ignoring intervening phrases keeps agreement steady, consistent tenses anchor timelines, active voice energizes verbs, and quick tests eliminate its/their slips.',
  }),

  defineGrade7Lesson({
    id: 'eng-gram-lesson-3',
    subjectId: 'english',
    unitId: 'eng-grammar',
    topicId: 'topic-eng-parts-phrases',
    topicTitle: 'Parts of Speech, Verbals & Prepositional Phrases',
    subtopicId: 'sub-eng-phrases-mods',
    subtopicTitle: 'Adjectival/Adverbial Phrases & Misplaced Modifiers',
    sequenceOrder: 10,
    progressionStage: 'intermediate',
    standards: ['CCSS.L.7.1'],
    title: 'Phrases, Verbal Modifiers & Fixing Misplaced/Dangling Modifiers',
    summary:
      'Distinguish adjective vs. adverb prepositional phrases, recognize verbals (gerunds, participles, infinitives), and repair hilarious misplaced and dangling modifiers (CCSS L.7.1).',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Classify prepositional phrases by job: adjectival (modifying nouns) vs. adverbial (modifying verbs/adjectives).',
      'Spot introductory participial phrases and place the modified noun immediately after the comma.',
      'Repair misplaced modifiers and dangling modifiers cleanly.',
    ],
    prerequisiteKnowledge: [
      'Identifying nouns, verbs, adjectives, adverbs, and prepositions.',
    ],
    keyVocabulary: [
      { term: 'Adjectival vs. Adverbial Phrase', definition: 'Adjectival prepositional phrases answer "which one?" ("the girl in the green coat"); adverbial phrases answer "where/when/how?" ("practiced until dusk").' },
      { term: 'Misplaced Modifier', definition: 'A descriptive phrase sitting too far from its target word, accidentally describing the wrong noun.' },
      { term: 'Dangling Modifier', definition: 'An opening modifying phrase whose intended doer is completely MISSING from the main clause!' },
      { term: 'Participle / Gerund', definition: 'Verb forms ending in -ing or -ed acting as an adjective ("barking dog") vs. as a noun ("Swimming builds stamina").' },
    ],
    sections: [
      {
        heading: 'How Prepositional & Participial Phrases Function',
        paragraphs: [
          'Grade 7 CCSS L.7.1 places special focus on how phrases behave in sentences! Take "on the wooden shelf": in "The globe ON THE WOODEN SHELF spun cleanly," it acts like an adjective telling WHICH globe. In "Set the globe ON THE WOODEN SHELF," it acts like an adverb telling WHERE to set it.',
          'Similarly, participial phrases ("Glowing beneath the storm lantern, the seedlings revived") act like rich adjectives describing the noun right beside them.',
        ],
      },
      {
        heading: 'Rescuing Sentences from Misplaced & Dangling Modifiers',
        paragraphs: [
          'Ever laughed at "Walking into the gym, the bleachers looked huge"? Because "the bleachers" sits right after the comma, the sentence literally claims BLEACHERS were walking into the gym! Fix dangling modifiers by placing the real doer immediately after the introductory comma: "Walking into the gym, WE noticed the bleachers looked huge." Fix misplaced phrases by sliding them right beside what they modify ("She served sandwiches ON PAPER PLATES to the children"—not "to the children on paper plates"!).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Repairing Misplaced & Dangling Modifiers',
        problem: 'Fix BOTH: (1) "I found a silver coin jogging through the park." (2) "Covered in powdered sugar, Maya ate the warm donut."',
        steps: [
          '(1) Misplaced modifier makes the coin seem to jog! Move phrase next to "I": "While jogging through the park, I found a silver coin."',
          '(2) Introductory phrase claims MAYA was covered in powdered sugar! Move "the warm donut" right after the comma: "Covered in powdered sugar, the warm donut tasted delicious to Maya."',
        ],
        finalAnswer: 'Place every descriptive modifier directly beside the noun it actually describes.',
      },
    ],
    realWorldApplications: [
      'Technical manuals, news headlines, and standardized grammar tests (ACT/SAT/Grade 7 benchmarks) test modifier placement heavily.',
      'Revising misplaced phrases stops unintended comedy in serious essays.',
    ],
    commonMistakes: [
      {
        mistake: 'Leaving a passive main clause after an active `-ing` opening phrase ("Finishing the math test, the bell rang").',
        correction: 'Who finished the test? Put THAT person immediately after the comma: "Finishing the math test, Marcus heard the bell ring."',
      },
      {
        mistake: 'Confusing a Gerund noun ("Running is fun") with a Participial modifier ("Running down the hall, she waved").',
        correction: 'Test if you can replace the `-ing` phrase with "IT" ("IT is fun" = Gerund noun; modifier = Participle).',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Classify the italicized phrase AND fix any dangling error: "Exhausted after soccer practice, the couch felt wonderful."',
        hint: 'Can a couch feel exhausted after practice?',
        solution: 'Dangling participial modifier! Fix: "Exhausted after soccer practice, I thought the couch felt wonderful."',
      },
    ],
    independentPractice: [
      {
        prompt: 'Tell whether "from her backpack" acts as an Adjective or Adverb in: "She pulled a compass from her backpack."',
        answerKey: 'Adverbial phrase (tells WHERE she pulled it).',
      },
      {
        prompt: 'Fix the misplaced modifier: "Noah spotted a hawk using binoculars."',
        answerKey: 'Using binoculars, Noah spotted a hawk.',
      },
      {
        prompt: 'Is "Sketching" a Gerund or Participle in: "Sketching outdoors trains careful observation"?',
        answerKey: 'Gerund (acts as the noun subject of the verb "trains").',
      },
    ],
    criticalThinkingQuestions: [
      'Why do modifier errors survive quick spell-checkers even though readers laugh or get confused immediately?',
    ],
    homework: {
      title: 'Modifier Rescue Comedy-to-Clarity Sheet',
      instructions: 'Write 3 silly misplaced/dangling modifier sentences and rewrite each cleanly, plus identify 2 adjectival and 2 adverbial prepositional phrases.',
      deliverables: ['3 before/after repaired modifier sentences', '4 labeled prepositional phrase examples'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which revision fixes the dangling modifier in: "Opening the wooden gate, the garden smelled like fresh mint"?',
      options: [
        'Opening the wooden gate, fresh mint was smelled by the garden.',
        'As I opened the wooden gate, the garden smelled like fresh mint.',
        'The garden smelled like fresh mint, opening the wooden gate.',
        'Smelling fresh mint, the wooden gate opened.',
      ],
      correctIndex: 1,
      explanation: 'Naming the human doer ("As I opened...") removes the illogical implication that the garden opened the gate.',
    },
    assessmentItems: [
      {
        question: 'Which sentence correctly avoids a misplaced or dangling modifier?',
        options: [
          'Running down the street, my hat blew into a puddle.',
          'While I was running down the street, my hat blew into a puddle.',
          'The hat blew into a puddle, running down the street.',
          'My hat, running down the street, blew away.',
        ],
        correctIndex: 1,
        explanation: 'Hats cannot run; adding the subject "I" fixes the dangling phrase.',
      },
      {
        question: 'In "The blue notebook on the top shelf belongs to Marie," how does "on the top shelf" function?',
        options: [
          'Adjectival phrase modifying "notebook"',
          'Adverbial phrase modifying "Marie"',
          'Verb phrase',
          'Dangling modifier',
        ],
        correctIndex: 0,
        explanation: 'It specifies WHICH notebook, so it works as an adjective.',
      },
      {
        question: 'In "Baking bread fills the kitchen with warmth," what grammatical role does "Baking bread" play?',
        options: ['Gerund phrase acting as the noun subject', 'Dangling participle', 'Preposition', 'Conjunction'],
        correctIndex: 0,
        explanation: 'The `-ing` verbal phrase functions as the noun subject of "fills".',
      },
    ],
    lessonSummary:
      'Knowing adjectival vs. adverbial phrases and placing modifiers immediately beside their real subjects eliminates awkward misplaced and dangling errors.',
  }),

  defineGrade7Lesson({
    id: 'eng-gram-lesson-1',
    subjectId: 'english',
    unitId: 'eng-grammar',
    topicId: 'topic-eng-clauses-mechanics',
    topicTitle: 'Clauses, Sentence Craft, Punctuation & Word Roots',
    subtopicId: 'sub-eng-sentence-craft',
    subtopicTitle: 'Grammar: Sentence Craft, Clauses, Commas & Tense Consistency',
    sequenceOrder: 11,
    progressionStage: 'intermediate',
    standards: ['CCSS.L.7.1', 'CCSS.L.7.2'],
    title: 'Grammar: Clauses, Sentence Types & Eliminating Fragments/Run-Ons',
    summary:
      'Distinguish independent and dependent clauses cleanly to craft varied Simple, Compound, Complex, and Compound-Complex sentences while fixing fragments and comma splices.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Identify independent clauses vs. dependent (subordinate) clauses introduced by AWHITEBUS/relative words.',
      'Build Simple, Compound, Complex, and Compound-Complex sentences purposefully (CCSS L.7.1b).',
      'Repair sentence fragments, run-ons (fused sentences), and comma splices reliably.',
    ],
    prerequisiteKnowledge: [
      'Parts of speech and basic clause subjects/predicates from Lessons 9–10.',
    ],
    keyVocabulary: [
      { term: 'Independent Clause', definition: 'Subject + verb expressing a complete thought able to stand alone as a sentence.' },
      { term: 'Dependent Clause', definition: 'Subject + verb opened by a subordinator ("because, although, when, if, while")—CANNOT stand alone!' },
      { term: 'Coordinating Conjunction (FANBOYS)', definition: 'For, And, Nor, But, Or, Yet, So—joins two independent clauses when preceded by a comma.' },
      { term: 'Comma Splice', definition: 'Error of joining two complete independent clauses with ONLY a comma and no FANBOYS conjunction or semicolon.' },
    ],
    sections: [
      {
        heading: 'Four Sentence Architectures in Grade 7 Craft',
        paragraphs: [
          'Varying sentence structure gives essays natural musical flow: Simple = 1 independent clause ("Léo tuned his guitar"). Compound = 2+ independent clauses joined by `, FANBOYS` or a `;` ("I packed my flute, and Maya packed her sketchbook"). Complex = 1 independent + 1+ dependent clause ("Although rain started early, we walked to the library"). Compound-Complex = 2+ independent + 1+ dependent clauses!',
        ],
      },
      {
        heading: 'Destroying Fragments, Fused Run-Ons & Comma Splices',
        paragraphs: [
          'A Dependent Clause left alone ("Because the bus arrived late.") is a FRAGMENT—attach it to a main thought! Two complete sentences glued together with nothing or only a comma ("Nora finished her essay, she checked every comma") form a COMMA SPLICE. Fix splices three ways: add `, FANBOYS`, use a semicolon `;`, or turn one half into a dependent clause with "after/because"!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Diagnosing & Classifying Sentence Types',
        problem: 'Classify and fix if needed: (A) "When the bell rang." (B) "Although we felt tired, we finished the map, and Mr. Diaz cheered."',
        steps: [
          '(A) Opens with subordinator "When" and never finishes the thought → Dependent Fragment! Attach: "When the bell rang, students closed notebooks."',
          '(B) Dependent ("Although we felt tired") + Indep ("we finished...") + Indep ("Mr. Diaz cheered") → Compound-Complex sentence!',
        ],
        finalAnswer: '(A) Fixed fragment; (B) Complete Compound-Complex sentence.',
      },
    ],
    realWorldApplications: [
      'Mixing short punchy simple sentences with flowing complex explanations keeps magazine features and narratives engaging.',
      'Fixing comma splices removes one of the top middle-school writing errors.',
    ],
    commonMistakes: [
      {
        mistake: 'Using a comma before EVERY occurrence of "and" even when the second half has NO subject ("She opened the drawer and found a key").',
        correction: 'Only put a comma before FANBOYS when BOTH sides are complete independent clauses with their own subject + verb!',
      },
      {
        mistake: 'Putting a comma between an introductory "Because" clause and omitting the main clause ("Because I studied hard.").',
        correction: 'Subordinators always make a clause dependent—attach a complete independent clause right after the comma.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Repair this comma splice in TWO distinct ways: "The science fair opens at noon, our volcano model is already ready."',
        hint: 'Try `, so` or a semicolon `;`.',
        solution: '1. "...noon, and our volcano..." 2. "...noon; our volcano..." 3. "Because the science fair opens at noon, our volcano model is ready."',
      },
    ],
    independentPractice: [
      {
        prompt: 'What 7 words form the acronym FANBOYS?',
        answerKey: 'For, And, Nor, But, Or, Yet, So.',
      },
      {
        prompt: 'Does "Although the clouds looked dark" form an independent or dependent clause?',
        answerKey: 'Dependent clause (begins with subordinating conjunction "Although").',
      },
      {
        prompt: 'Classify: "Solar panels generate clean electricity, yet battery storage remains essential overnight."',
        answerKey: 'Compound sentence (two independent clauses linked by ", yet").',
      },
    ],
    criticalThinkingQuestions: [
      'Why does putting a short 4-word Simple sentence right after two long Complex sentences make that short line pack extra dramatic punch?',
    ],
    homework: {
      title: 'Sentence Variety & Comma-Splice Repair Workshop',
      instructions: 'Write 1 original example each of Simple, Compound, Complex, and Compound-Complex sentences about any hobby, then fix 2 comma splices.',
      deliverables: ['4 labeled distinct sentence types', '2 repaired comma-splice examples'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which sentence is punctuated correctly as a compound sentence?',
      options: [
        'Nora finished her essay, she still checked every comma.',
        'Nora finished her essay, yet she still checked every comma.',
        'Because Nora finished her essay, and she checked every comma.',
        'Nora finished her essay yet she still checked, every comma.',
      ],
      correctIndex: 1,
      explanation: 'Two independent clauses join cleanly with a comma plus coordinating conjunction ("yet").',
    },
    assessmentItems: [
      {
        question: 'Which sentence is punctuated cleanly as a true compound sentence?',
        options: [
          'Nora finished her essay, she checked commas.',
          'Nora finished her essay, yet she still checked every comma.',
          'Because Nora finished her essay, and she checked.',
          'Nora finished, yet checked.',
        ],
        correctIndex: 1,
        explanation: 'A comma + FANBOYS conjunction connects two complete independent clauses.',
      },
      {
        question: 'Identify the sentence type: "Because the wind picked up, we packed the kite and headed indoors."',
        options: ['Fragment', 'Simple', 'Compound', 'Complex'],
        correctIndex: 3,
        explanation: 'One dependent clause ("Because...") plus one independent clause ("we packed... and headed...") equals Complex (a compound predicate doesn’t make a compound sentence!).',
      },
      {
        question: 'What punctuation error occurs in: "Liam loves photography, his sister prefers ceramics"?',
        options: ['Fragment', 'Comma splice', 'Misplaced modifier', 'Dangling participle'],
        correctIndex: 1,
        explanation: 'Joining two full independent sentences with only a comma creates a comma splice.',
      },
    ],
    lessonSummary:
      'Distinguishing independent from dependent clauses lets writers deliberately weave Simple, Compound, Complex, and Compound-Complex craft while banishing fragments and comma splices.',
  }),

  defineGrade7Lesson({
    id: 'eng-gram-lesson-4',
    subjectId: 'english',
    unitId: 'eng-grammar',
    topicId: 'topic-eng-clauses-mechanics',
    topicTitle: 'Clauses, Sentence Craft, Punctuation & Word Roots',
    subtopicId: 'sub-eng-punctuation',
    subtopicTitle: 'Commas, Semicolons, Colons & Dialogue Mechanics',
    sequenceOrder: 12,
    progressionStage: 'intermediate',
    standards: ['CCSS.L.7.2'],
    title: 'Precision Punctuation: Coordinate Adjectives, Semicolons, Colons & Dialogue',
    summary:
      'Master Grade 7’s signature comma rule—coordinate vs. cumulative adjectives—plus semicolons, colons introducing lists, and crisp dialogue quotation mechanics.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Apply the "AND / SWAP" test to separate coordinate adjectives with a comma while leaving cumulative adjectives unseparated (CCSS L.7.2a).',
      'Use semicolons cleanly between closely linked independent clauses and colons after complete sentences introducing lists.',
      'Punctuate split and direct dialogue quotes accurately (new speaker = new paragraph, punctuation inside closing quotes).',
    ],
    prerequisiteKnowledge: [
      'Understanding independent clauses, adjectives, and quotation basics.',
    ],
    keyVocabulary: [
      { term: 'Coordinate Adjectives', definition: 'Equal adjectives modifying the same noun that pass the AND/SWAP test and require a comma ("a cold, windy evening").' },
      { term: 'Cumulative Adjectives', definition: 'Adjectives building in strict order that fail AND/SWAP and take NO comma ("a bright green wooden canoe").' },
      { term: 'Semicolon (;)', definition: 'Links two closely related independent clauses OR clarifies complex items in a list that already contain internal commas.' },
      { term: 'Colon (:)', definition: 'Follows a COMPLETE independent clause to introduce a list, example, or explanation ("Bring three tools: a compass, map, and canteen").' },
    ],
    sections: [
      {
        heading: 'The Famous Grade 7 Rule: Coordinate vs. Cumulative Adjectives',
        paragraphs: [
          'CCSS L.7.2a specifically spotlights comma placement between adjectives! Use the 2-second AND/SWAP test: can you insert "AND" between them AND reverse their order cleanly? Look at "warm, generous friend" → "warm AND generous" / "generous, warm" BOTH sound natural → USE A COMMA! Now test "two rusty iron gates" → *"iron AND rusty AND two gates"* sounds broken → Cumulative adjectives, NO COMMA!',
        ],
      },
      {
        heading: 'Semicolons, Colons & Dialogue Formatting',
        paragraphs: [
          'A semicolon joins two complete independent thoughts closely related in meaning (`Rain hammered the roof; Maya kept wrapping`). A colon MUST stand after a complete sentence (`The kit contained four items: twine, matches, gauze, and tape`—never write `The kit contained: ...`!). In narrative dialogue, keep periods and commas neatly INSIDE closing quotation marks (`"Wait," Leo whispered, "check the map."`) and start a new indented line whenever a new speaker talks.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Testing Adjective Commas & Fixing Colon Placement',
        problem: 'Punctuate accurately: (1) "a loud energetic cheerful choir" vs. (2) "a classic red brick schoolhouse"; and fix "My top hobbies are: chess, drawing, and biking."',
        steps: [
          '(1) loud AND energetic AND cheerful (swappable!) → "a loud, energetic, cheerful choir".',
          '(2) "brick red classic" sounds weird → cumulative → "a classic red brick schoolhouse" (no commas).',
          'Colon fix: "My top hobbies include three pursuits: chess, drawing, and biking." (or drop the colon directly after "are"!).',
        ],
        finalAnswer: 'Use AND/SWAP for adjectives; keep full clause before a colon.',
      },
    ],
    realWorldApplications: [
      'Clean dialogue punctuation lets narrative stories flow naturally without reader confusion over who spoke.',
      'Mastery of coordinate adjectives and colons aligns directly with state Grade 7 writing rubrics.',
    ],
    commonMistakes: [
      {
        mistake: 'Dropping a colon immediately after a linking verb ("We packed: snacks, water, and hats").',
        correction: 'Ensure a full complete sentence precedes the colon ("We packed three items: snacks, water, and hats") or drop the colon!',
      },
      {
        mistake: 'Putting dialogue commas OUTSIDE quotation marks ("Hold on", she said.) in American English.',
        correction: 'Place periods and commas inside American closing quotes: `"Hold on," she said.`',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Pass/Fail AND-SWAP Test: Insert commas ONLY where needed: "the cramped dusty attic" vs. "several small wooden boxes".',
        hint: 'Can you say "wooden small several"?',
        solution: '"the cramped, dusty attic" (comma!); "several small wooden boxes" (no commas!).',
      },
    ],
    independentPractice: [
      {
        prompt: 'Punctuate accurately: `did you remember your compass asked Nadia I packed it right beside the lantern replied Sam`',
        answerKey: '`"Did you remember your compass?" asked Nadia.` (new paragraph) `"I packed it right beside the lantern," replied Sam.`',
      },
      {
        prompt: 'Why is a semicolon needed in: `Our trip stops in Portland, Maine; Burlington, Vermont; and Albany, New York`?',
        answerKey: 'Super-comma use: each city-state item already contains an internal comma, so semicolons cleanly separate the three destinations.',
      },
      {
        prompt: 'Fix the colon error: `In art class we used: charcoal, ink, and watercolor.`',
        answerKey: 'Drop the colon (`...used charcoal, ink, and watercolor.`) OR complete the clause (`...used three materials: charcoal, ink, and watercolor.`).',
      },
    ],
    criticalThinkingQuestions: [
      'Why does American English almost always tuck commas and periods inside dialogue quotes even when the tag follows?',
    ],
    homework: {
      title: 'Adjective & Dialogue Mechanics Check',
      instructions: 'Write 2 coordinate adjective phrases, 2 cumulative adjective phrases, 1 valid colon sentence, and a 3-line dialogue conversation correctly punctuated.',
      deliverables: ['4 labeled adjective examples', '1 colon sentence + 3-line dialogue exchange'],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'Which sentence correctly punctuates coordinate adjectives using the AND/SWAP rule?',
      options: [
        'She carried a heavy, blue, leather backpack.',
        'The patient, thoughtful coach explained every drill clearly.',
        'Three, curious students raised hands.',
        'We saw an old, stone bridge.',
      ],
      correctIndex: 1,
      explanation: '"Patient AND thoughtful" / "thoughtful, patient" passes cleanly; numbers/colors/materials ("heavy blue leather", "three curious", "old stone") are cumulative without commas.',
    },
    assessmentItems: [
      {
        question: 'Which sentence correctly uses commas with coordinate adjectives?',
        options: [
          'A bright, green frog',
          'The calm, patient lifeguard watched closely.',
          'Five, tiny acorns',
          'Old, brick wall',
        ],
        correctIndex: 1,
        explanation: '"calm and patient" swaps cleanly, requiring a comma.',
      },
      {
        question: 'Which sentence uses a colon accurately?',
        options: [
          'Our supplies are: pencils, paper, and tape.',
          'Remember: to bring your notebook.',
          'Pack three essentials for the hike: water, sunscreen, and a map.',
          'She went to: Boston.',
        ],
        correctIndex: 2,
        explanation: 'A complete independent clause stands cleanly before the colon.',
      },
      {
        question: 'How is split dialogue punctuated correctly in American English?',
        options: [
          '"Look", Marie pointed, "at those clouds".',
          '"Look," Marie pointed, "at those clouds."',
          '"Look," Marie pointed "at those clouds."',
          '"Look" Marie pointed, "at those clouds."',
        ],
        correctIndex: 1,
        explanation: 'Commas and closing periods sit inside quotation marks, with commas flanking the dialogue tag.',
      },
    ],
    lessonSummary:
      'Applying the AND/SWAP coordinate adjective test, pairing complete clauses cleanly with semicolons/colons, and formatting inside-quote dialogue elevate mechanical polish.',
  }),

  defineGrade7Lesson({
    id: 'eng-gram-lesson-5',
    subjectId: 'english',
    unitId: 'eng-grammar',
    topicId: 'topic-eng-clauses-mechanics',
    topicTitle: 'Clauses, Sentence Craft, Punctuation & Word Roots',
    subtopicId: 'sub-eng-roots-revision',
    subtopicTitle: 'Greek/Latin Roots, Word Nuance & Grammar Revision',
    sequenceOrder: 13,
    progressionStage: 'revision',
    standards: ['CCSS.L.7.4', 'CCSS.L.7.2'],
    title: 'Greek/Latin Affixes & Roots, Context Clues & Unit 2 Grammar Revision',
    summary:
      'Unlock unfamiliar Grade 7 science, math, and literature vocabulary using high-utility Greek and Latin roots, context clues, analogies, and complete Unit 2 Grammar mastery.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Break unfamiliar words into Prefix + Root + Suffix using high-frequency Greek/Latin roots (chron, bio, geo, spec/spect, scrib/script, tele, aud, port, dict).',
      'Infer unfamiliar vocabulary from sentence-level context clues (definition, synonym, contrast antonym, example — CCSS L.7.4).',
      'Consolidate all Unit 2 Grammar skills: agreement, modifiers, clauses, coordinate adjectives, and punctuation.',
    ],
    prerequisiteKnowledge: [
      'Unit 2 Lessons 9–12 on agreement, modifiers, clauses, and mechanics.',
    ],
    keyVocabulary: [
      { term: 'Morpheme (Prefix / Root / Suffix)', definition: 'Meaningful word building blocks: Prefix adjusts start (`un-`, `sub-`), Root carries core meaning (`scrib`), Suffix shifts part of speech (`-tion`).' },
      { term: 'Greek Roots (geo, chron, bio, tele)', definition: 'Earth (`geology`), Time (`chronological`), Life (`biosphere`), Far (`telescope`).' },
      { term: 'Latin Roots (spect, port, dict, scrib)', definition: 'Look (`inspect`), Carry (`transport`), Speak (`contradict`), Write (`manuscript`).' },
      { term: 'Context Clues (IDEAS)', definition: 'Inference, Definition, Example, Antonym/Contrast, Synonym clues inside nearby text.' },
    ],
    sections: [
      {
        heading: 'Decoding Academic Vocabulary via Roots & Affixes',
        paragraphs: [
          'Over 60% of academic English vocabulary—and nearly 90% in Science and Social Studies!—grows from Greek and Latin roots. Knowing just 15 roots unlocks hundreds of words: see `chron` (time) inside chronological, synchronize, and chronic; `bene/mal` (good/bad) inside benevolent vs. malicious; `contra` + `dict` ("against" + "speak") = contradict!',
        ],
      },
      {
        heading: 'Context Clues & Unit 2 Complete Grammar Review',
        paragraphs: [
          'Combine root clues with local context clues ("IDEAS": Inference, Definition commas, Examples, Antonym words like "unlike", Synonym restatements). And across Unit 2 Grammar: check core subjects past prepositional phrases, keep modifiers beside their real targets, link clauses cleanly without comma splices, test adjective commas with AND/SWAP, and decode roots fearlessly.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Decoding "Inaudible" & "Subterranean" by Parts',
        problem: 'Break apart `inaudible` and `subterranean` without a dictionary.',
        steps: [
          '`in-` (not) + `aud` (hear) + `-ible` (able to be) = unable to be heard.',
          '`sub-` (under) + `terra` (earth/ground) + `-an` (pertaining to) = underground!',
        ],
        finalAnswer: 'Prefix + Root + Suffix decoding mirrors Earth Science and Literature terms seamlessly.',
      },
    ],
    realWorldApplications: [
      'Earth Science (`lithosphere`, `hydrosphere`, `anthropogenic`), Pre-Algebra (`perimeter`, `equilateral`, `bisect`), and Music (`polyphonic`) become instantly transparent with roots!',
      'Context-clue strategies speed reading comprehension on every grade-level assessment.',
    ],
    commonMistakes: [
      {
        mistake: 'Confusing `in-` meaning "not" (`inactive`) with `in-` meaning "into" (`inject`, `insert`).',
        correction: 'Double-check context clues in the sentence to confirm which sense of `in-` applies.',
      },
      {
        mistake: 'Skipping context clues after guessing one familiar syllable inside a word.',
        correction: 'Always plug your root definition back into the full sentence to verify it fits logically.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Use Greek/Latin roots to match: (a) `biography`; (b) `chronometer`; (c) `circumscribe`.',
        hint: 'bio+graph; chron+meter; circum+scrib.',
        solution: '(a) life-writing; (b) time-measuring watch; (c) draw a circle around/limit.',
      },
    ],
    independentPractice: [
      {
        prompt: 'What does the root `spect` mean across `inspect`, `spectator`, and `perspective`?',
        answerKey: 'To look, see, or observe.',
      },
      {
        prompt: 'Infer the bold word from contrast clue: "Unlike her usually **gregarious** twin who chatted with everyone, Nina preferred quiet corners alone."',
        answerKey: 'Sociable, outgoing, enjoying company.',
      },
      {
        prompt: 'Unit 2 Grammar Check: Fix BOTH mistakes in: "Walking onto stage, the spotlight blinded the cool, metal microphone stand, however Noah smiled."',
        answerKey: 'Example: "Walking onto the stage, Noah squinted past the cool metal microphone stand under the spotlight; however, he smiled." (fixed dangling modifier, dropped comma between cumulative "cool metal", replaced comma splice with semicolon before "however").',
      },
    ],
    criticalThinkingQuestions: [
      'Why do scientists inventing brand-new technology (`telegraph`, `biosphere`, `microchip`) consistently borrow ancient Greek and Latin roots?',
    ],
    homework: {
      title: 'Unit 2 Root Tree & Grammar Mastery Edit',
      instructions: 'Build word families (3 derivatives each) for `port`, `geo`, and `scrib`, plus write 1 perfectly punctuated complex sentence using one derivative word.',
      deliverables: ['9 derivative words across 3 root families', '1 complex polished sentence'],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'Using Latin root clues (`contra` = against, `dict` = speak), what does "contradict" mean?',
      options: [
        'To whisper quietly in agreement',
        'To speak against or assert the opposite of a claim',
        'To write down a story accurately',
        'To carry luggage overseas',
      ],
      correctIndex: 1,
      explanation: '`contra` (against) + `dict` (speak/say) literally means to speak against or oppose.',
    },
    assessmentItems: [
      {
        question: 'Using `contra` (against) + `dict` (speak), what does "contradict" mean?',
        options: ['Speak in agreement', 'Speak against or oppose', 'Copy neatly', 'Travel far'],
        correctIndex: 1,
        explanation: 'Root parts combine cleanly to mean stating the opposite.',
      },
      {
        question: 'In "The arid climate, lacking rain for months, parched the crops," which type of context clue defines "arid"?',
        options: ['Antonym', 'Embedded appositive/definition phrase', 'Rhyme scheme', 'Hyperbole'],
        correctIndex: 1,
        explanation: '"lacking rain for months" defines "arid" right beside commas.',
      },
      {
        question: 'Across Unit 2 Grammar review, which sentence is 100% error-free?',
        options: [
          'Sitting by the window, the rain fell heavily on there books.',
          'The basket of fresh apples sits on the old wooden table; however, its handle feels loose.',
          'Each of the players brought their own shiny, new bat.',
          'My favorite subjects are: Art, Music, and PE.',
        ],
        correctIndex: 1,
        explanation: 'Singular "basket sits", cumulative "old wooden", valid semicolon before "however,", and "its" without apostrophe!',
      },
    ],
    lessonSummary:
      'Greek and Latin roots decode academic vocabulary across every school subject, capping Unit 2 Grammar mastery across sentence variety, modifiers, agreement, and punctuation.',
  }),
];
