import type { Lesson } from '../../types/study';
import { defineGrade7Lesson } from './lessonBuilder';

export const BIBLE_GRADE7_LESSONS: Lesson[] = [
  defineGrade7Lesson({
    id: 'bible-lesson-1',
    subjectId: 'bible',
    unitId: 'bible-texts-genres',
    topicId: 'topic-bible-canon-geo',
    topicTitle: 'Canon Structure, Ancient Geography & Interpretation',
    subtopicId: 'sub-bible-literacy',
    subtopicTitle: 'Biblical Literacy: Structure, Literary Genres & Careful Reading',
    sequenceOrder: 1,
    progressionStage: 'beginner',
    standards: ['BIBLE.LIT.1', 'BIBLE.LIT.2'],
    title: 'Understanding Biblical Texts: Structure, Genres & Summary vs. Interpretation',
    summary:
      'Learn how the Bible is structured as a multi-genre library and practice separating objective textual summary from diverse religious and literary interpretations.',
    difficulty: 'foundational',
    estimatedMinutes: 14,
    learningObjectives: [
      'Distinguish historical narrative, poetry, wisdom literature, prophecy, Gospels, and letters (epistles).',
      'Separate objective textual summary ("what happens in the verses") from interpretation ("meaning drawn by traditions").',
      'Compare how Jewish, Protestant, Catholic, and Orthodox canons organize books respectfully.',
    ],
    prerequisiteKnowledge: [
      'Basic familiarity with reading different text genres (story, poetry, letters) in English class.',
    ],
    keyVocabulary: [
      { term: 'Textual Summary', definition: 'Describing objectively who, what, where, and when appear explicitly in a passage without adding bias.' },
      { term: 'Interpretation', definition: 'Explaining what meaning, lesson, or theological significance readers draw beyond bare plot details.' },
      { term: 'Canon', definition: 'The recognized collection of sacred books arranged by a specific religious tradition.' },
      { term: 'Epistle', definition: 'A formal letter written to guide or encourage an early community.' },
    ],
    sections: [
      {
        heading: 'A Library Spanning Centuries & Genres',
        paragraphs: [
          'Rather than one book written in a single style, the Bible is an anthology spanning over a thousand years across Hebrew, Aramaic, and Koine Greek. Readers encounter historical narrative (Genesis, Ruth, Acts), lyric poetry (Psalms), wisdom sayings (Proverbs, Ecclesiastes), prophetic speeches (Isaiah, Amos), Gospels (Matthew, Mark, Luke, John), and letters (Epistles).',
          'Recognizing genre prevents misreading: poetry relies on vivid metaphor rather than literal engineering blueprints, while epistles address specific community questions.',
        ],
      },
      {
        heading: 'Textual Summary vs. Interpretation Across Traditions',
        paragraphs: [
          'Academic biblical literacy separates two disciplined steps: First, summary asks "What is explicitly written here?" Second, interpretation asks "How do faith communities and scholars understand its message?"',
          'Canons vary thoughtfully too: the Hebrew Bible (Tanakh) arranges 24 books into Torah (Law), Nevi’im (Prophets), and Ketuvim (Writings); Protestant Bibles number 66 books across Old and New Testaments; Catholic and Eastern Orthodox Bibles include additional deuterocanonical books.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Sorting Summary Statements from Interpretations',
        problem: 'Identify which sentence is an objective textual summary of Psalm 23 and which is an interpretation.',
        steps: [
          'Sentence A: "Psalm 23 uses pastoral images of green pastures, still waters, and a shepherd’s rod." → Sticks strictly to text.',
          'Sentence B: "Psalm 23 teaches students never to worry about final exams." → Applies a modern takeaway.',
        ],
        finalAnswer: 'Sentence A = objective textual summary; Sentence B = personal/traditional application.',
      },
    ],
    realWorldApplications: [
      'Literature, art history, and world history classes reference biblical idioms ("good Samaritan", "writing on the wall", "prodigal") accurately through cultural literacy.',
      'Respectful interfaith dialogue listens carefully to both shared texts and distinct community traditions.',
    ],
    commonMistakes: [
      {
        mistake: 'Reading Hebrew lyric poetry as if it were a literal modern science textbook.',
        correction: 'Respect poetic imagery and genre conventions (e.g., "trees clapping their hands" is joyful metaphor).',
      },
      {
        mistake: 'Assuming every tradition uses identical book ordering and counts.',
        correction: 'Note Tanakh, Protestant, Catholic, and Orthodox arrangements accurately and neutrally.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Explain why citing "Chapter:Verse" (e.g., Micah 6:8) helps readers verify textual summaries.',
        hint: 'Page numbers change by publisher, while chapter-and-verse coordinates match across editions.',
        solution: 'Universal chapter:verse notation lets anyone check exact wording regardless of Bible size or publisher.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Match genres to examples: (1) Proverbs; (2) Luke; (3) Psalms; (4) Romans.',
        answerKey: '1. Wisdom Literature; 2. Gospel; 3. Poetry/Songs; 4. Letter (Epistle).',
      },
      {
        prompt: 'Name the three main sections of the Hebrew Bible (Tanakh).',
        answerKey: 'Torah (Teaching/Law), Nevi’im (Prophets), Ketuvim (Writings).',
      },
      {
        prompt: 'Write one objective textual summary sentence about Jonah without adding interpretation.',
        answerKey: 'Example: "In the Book of Jonah, the title figure boards a ship toward Tarshish rather than traveling to Nineveh."',
      },
    ],
    criticalThinkingQuestions: [
      'Why does checking the original historical audience of an ancient letter improve both summary accuracy and fairness?',
    ],
    homework: {
      title: 'Genre Scavenger Classification Chart',
      instructions: 'Pick 4 biblical books across narrative, poetry, wisdom, and epistle and write one sentence describing each genre’s typical literary features.',
      deliverables: ['4 genre definitions + 1 book example per genre'],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'Which statement is a textual summary rather than an interpretation?',
      options: [
        'This story proves everyone should move to a new city.',
        'In Psalm 23, the speaker describes God using the image of a shepherd beside quiet waters.',
        'Every reader agrees this poem is strictly about modern leadership.',
        'This verse is more important than all other poetry.',
      ],
      correctIndex: 1,
      explanation: 'Stating the explicit speaker imagery summarizes the written text accurately without claiming one universal interpretation.',
    },
    assessmentItems: [
      {
        question: 'Which statement is a textual summary rather than an interpretation?',
        options: [
          'This story proves everyone must move to another country.',
          'In Psalm 23, the speaker uses the image of a shepherd beside quiet waters.',
          'Only modern leaders understand this chapter.',
          'This is the single best poem ever composed.',
        ],
        correctIndex: 1,
        explanation: 'A summary neutrally reports explicit details present on the page.',
      },
      {
        question: 'What is the difference between Tanakh book count (24) and Protestant Old Testament count (39)?',
        options: [
          'Tanakh groups books like Samuel, Kings, and Minor Prophets into combined scrolls rather than splitting them',
          'Protestants added 15 completely unrelated novels',
          'Jewish Bibles contain no Psalms',
          'Both contain identical New Testaments',
        ],
        correctIndex: 0,
        explanation: 'Hebrew scrolls combined books like 1–2 Samuel and the Twelve Minor Prophets, containing identical Hebrew books arranged differently.',
      },
      {
        question: 'Which literary genre is the Book of Proverbs?',
        options: ['Epistle', 'Wisdom Literature', 'Roman Law Code', 'Gospel'],
        correctIndex: 1,
        explanation: 'Proverbs collects short ethical sayings and contrasts in Wisdom Literature.',
      },
    ],
    lessonSummary:
      'Viewing the Bible as a multi-genre library and separating objective textual summary from tradition-specific interpretation establishes clear, respectful Grade 7 biblical literacy.',
  }),

  defineGrade7Lesson({
    id: 'bible-lesson-3',
    subjectId: 'bible',
    unitId: 'bible-texts-genres',
    topicId: 'topic-bible-canon-geo',
    topicTitle: 'Canon Structure, Ancient Geography & Interpretation',
    subtopicId: 'sub-bible-geography',
    subtopicTitle: 'Ancient Near East & Greco-Roman Historical Geography',
    sequenceOrder: 2,
    progressionStage: 'beginner',
    standards: ['BIBLE.LIT.1'],
    title: 'Ancient Near East & Greco-Roman Historical Geography',
    summary:
      'Locate biblical texts within real-world ancient geography—connecting Mesopotamia, Egypt, Canaan/Israel, and first-century Mediterranean trade routes.',
    difficulty: 'foundational',
    estimatedMinutes: 14,
    learningObjectives: [
      'Locate major Ancient Near Eastern regions (Fertile Crescent, Tigris/Euphrates, Nile, Jordan River, Jerusalem).',
      'Explain why Canaan acted as a strategic land bridge between empires in Egypt and Mesopotamia.',
      'Describe how Roman roads and Mediterranean sea routes shaped the setting of Acts and early letters.',
    ],
    prerequisiteKnowledge: [
      'Basic map reading (compass directions, rivers, Mediterranean Sea) from social studies.',
    ],
    keyVocabulary: [
      { term: 'Fertile Crescent', definition: 'Arc of watered farmland stretching from the Persian Gulf up the Tigris-Euphrates and down the Mediterranean coast toward Egypt.' },
      { term: 'Jordan Rift Valley', definition: 'The corridor linking the Sea of Galilee southward to the salty Dead Sea.' },
      { term: 'Diaspora', definition: 'Communities living across cities outside their ancestral homeland, such as Jewish communities in Alexandria and Rome.' },
      { term: 'Pax Romana Roads', definition: 'Paved Roman highway network and sea lanes connecting Antioch, Ephesus, Corinth, and Rome.' },
    ],
    sections: [
      {
        heading: 'The Land Bridge of the Ancient Near East',
        paragraphs: [
          'Old Testament narratives unfold across the Fertile Crescent—sandwiched between massive river civilizations along the Nile (Egypt) and Tigris-Euphrates (Babylon and Assyria). Positioned directly between them, the hilly Judean highlands and coastal trade highway saw frequent contact, trade, and imperial conflict.',
          'Water scarcity shaped daily imagery: green pastures, springs, cisterns, and "early and late rains" mattered deeply in a semi-arid landscape where the Jordan River feeds both freshwater Galilee and the hyper-salty Dead Sea.',
        ],
      },
      {
        heading: 'Mediterranean Cities in the First Century',
        paragraphs: [
          'By the New Testament era, the Roman Empire governed Judea and the entire Mediterranean rim. Greek served as a common trade language (lingua franca), while paved Roman roads and shipping lanes let letters travel swiftly from Jerusalem and Antioch across Asia Minor (Turkey) and Greece (Corinth, Athens, Philippi) all the way to Rome.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Tracing Geography Inside a Parable',
        problem: 'Why did the traveler in Luke 10 walk "down from Jerusalem to Jericho" and face steep danger?',
        steps: [
          'Jerusalem sits ~2,500 feet above sea level in limestone hills.',
          'Jericho sits ~800 feet BELOW sea level near the Jordan Valley—a steep 17-mile rocky descent through desert canyons!',
        ],
        finalAnswer: 'Knowing the elevation drop explains both the literal phrase "went down" and why narrow desert passes hid bandits.',
      },
    ],
    realWorldApplications: [
      'Historical archaeology at sites like Megiddo, Capernaum, and Pompeii illuminates daily ancient architecture, pottery, and coinage.',
      'World history units on Mesopotamia, Egypt, and Rome intersect directly with biblical geography.',
    ],
    commonMistakes: [
      {
        mistake: 'Imagining biblical cities as isolated deserts disconnected from world trade.',
        correction: 'Cities like Megiddo, Damascus, Corinth, and Rome sat on bustling international trade corridors.',
      },
      {
        mistake: 'Confusing the Sea of Galilee (freshwater lake in the north) with the Dead Sea (salty lowest basin in the south).',
        correction: 'Water flows SOUTH down the Jordan River from Galilee into the Dead Sea.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Trace which two great empires lay southwest and northeast of ancient Jerusalem.',
        hint: 'Nile River vs. Tigris-Euphrates.',
        solution: 'Egypt to the southwest; Assyria/Babylon (Mesopotamia) to the northeast.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Why did Greek serve as the written language of New Testament books even around Judea and Rome?',
        answerKey: 'Centuries of Hellenistic trade following Alexander the Great made Koine Greek the common cross-regional language of the eastern Mediterranean.',
      },
      {
        prompt: 'Name the freshwater northern lake linked by the Jordan River to the Dead Sea.',
        answerKey: 'The Sea of Galilee (Lake Kinneret).',
      },
      {
        prompt: 'How did Roman road systems affect communication between early Mediterranean churches?',
        answerKey: 'Well-maintained roads and sea shipping enabled messengers carrying letters (epistles) to travel reliably across provinces.',
      },
    ],
    criticalThinkingQuestions: [
      'Why do desert agricultural texts treat rain, springs, and shade trees as powerful poetic symbols of blessing and safety?',
    ],
    homework: {
      title: 'Geographic Context Reading Note',
      instructions: 'Draw a quick labeled sketch map placing Egypt (Nile), Mesopotamia (Euphrates), Jerusalem, Galilee, Dead Sea, and Rome in relative compass directions.',
      deliverables: ['1 clean directional sketch map + 3 sentences explaining why location mattered'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which river connects the freshwater Sea of Galilee southward down to the Dead Sea?',
      options: ['Nile River', 'Jordan River', 'Euphrates River', 'Tiber River'],
      correctIndex: 1,
      explanation: 'The Jordan River flows southward through the rift valley from Galilee to the Dead Sea.',
    },
    assessmentItems: [
      {
        question: 'Which river connects the freshwater Sea of Galilee southward down to the Dead Sea?',
        options: ['Nile River', 'Jordan River', 'Euphrates River', 'Tiber River'],
        correctIndex: 1,
        explanation: 'The Jordan River links both major bodies of water.',
      },
      {
        question: 'Why did the traveler "go down" from Jerusalem to Jericho in ancient geography?',
        options: [
          'Jericho lies nearly 3,300 feet lower in elevation near the Jordan Valley',
          'Ancient maps placed south at the top',
          'Jerusalem was an island',
          'It was strictly metaphorical',
        ],
        correctIndex: 0,
        explanation: 'Jerusalem sits on high hills while Jericho sits deep below sea level.',
      },
      {
        question: 'Which language functioned as the common trade language for New Testament writings across the eastern Mediterranean?',
        options: ['Latin only', 'Koine Greek', 'Old English', 'Sanskrit'],
        correctIndex: 1,
        explanation: 'Koine Greek was widely read across Egypt, Judea, Asia Minor, and Greece.',
      },
    ],
    lessonSummary:
      'Placing biblical books along the Fertile Crescent highlands and Roman Mediterranean trade routes reveals concrete elevation, climate, and cultural realities behind the texts.',
  }),

  defineGrade7Lesson({
    id: 'bible-lesson-4',
    subjectId: 'bible',
    unitId: 'bible-texts-genres',
    topicId: 'topic-bible-genres',
    topicTitle: 'Hebrew Poetry, Wisdom, Prophecy & Epistles',
    subtopicId: 'sub-bible-poetry-wis',
    subtopicTitle: 'Hebrew Parallelism, Poetry & Wisdom Literature',
    sequenceOrder: 3,
    progressionStage: 'intermediate',
    standards: ['BIBLE.LIT.2'],
    title: 'Hebrew Parallelism, Poetry & Wisdom Literature',
    summary:
      'Analyze synonymous, antithetic, and synthetic parallelism in Psalms and compare optimistic vs. questioning voices in Proverbs, Job, and Ecclesiastes.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Identify three patterns of Hebrew poetic parallelism: synonymous (echo), antithetic (contrast), and synthetic (build).',
      'Compare practical cause-and-effect proverbs with reflective questions explored in Job and Ecclesiastes.',
      'Explain why proverbs express general wisdom patterns rather than mechanical guarantees.',
    ],
    prerequisiteKnowledge: [
      'Understanding genre differences and separating summary from interpretation from Lesson 1.',
    ],
    keyVocabulary: [
      { term: 'Synonymous Parallelism', definition: 'Two lines expressing the same thought in slightly varied words (e.g., "Your word is a lamp / a light...").' },
      { term: 'Antithetic Parallelism', definition: 'Two lines sharpening meaning through direct contrast, common in Proverbs ("A gentle answer turns away wrath / but a harsh word stirs anger").' },
      { term: 'Synthetic Parallelism', definition: 'The second line advances, explains, or completes the thought opened by the first line.' },
      { term: 'Proverb', definition: 'A brief, memorable observation about wise versus foolish human habits.' },
    ],
    sections: [
      {
        heading: 'How Hebrew Poetry Rhymes Ideas Instead of End-Sounds',
        paragraphs: [
          'English poems often rhyme final syllables ("night/light"). Biblical Hebrew poetry rhymes IDEAS through paired lines called parallelism! In Synonymous Parallelism, Line B echoes Line A ("The heavens declare glory; the skies proclaim craftsmanship"). In Antithetic Parallelism, Line B contrasts Line A using "but" (ideal for Proverbs). In Synthetic Parallelism, Line B finishes the picture.',
        ],
      },
      {
        heading: 'Voices in Dialogue: Proverbs, Job & Ecclesiastes',
        paragraphs: [
          'Hebrew Wisdom Literature stages an honest three-book conversation: Proverbs teaches general patterns ("Honesty and diligence usually lead toward stability"). Job and Ecclesiastes balance that view by asking honestly what happens when honest people suffer unexpectedly or life feels fleeting ("To everything there is a season"). Together they warn readers against simplistic judging.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Classifying Parallelism Types',
        problem: 'Classify Psalm 119:105 ("Your word is a lamp for my feet, a light on my path") and Proverbs 15:1 ("A gentle answer turns away wrath, but a harsh word stirs up anger").',
        steps: [
          'Psalm 119:105 repeats the exact guidance metaphor (lamp for feet ≈ light on path) → Synonymous.',
          'Proverbs 15:1 contrasts "gentle answer" against "harsh word" with "but" → Antithetic.',
        ],
        finalAnswer: 'Psalm 119:105 = Synonymous; Proverbs 15:1 = Antithetic.',
      },
    ],
    realWorldApplications: [
      'Famous speeches by leaders like Abraham Lincoln and Martin Luther King Jr. weave biblical parallelism for rhythmic persuasion.',
      'Recognizing proverbial generalizations vs. absolute promises builds nuanced critical reading skills.',
    ],
    commonMistakes: [
      {
        mistake: 'Expecting ancient Hebrew poetry in English translation to use AABB end-rhymes.',
        correction: 'Parallelism translates across any language smoothly because it pairs ideas rather than sound endings.',
      },
      {
        mistake: 'Treating a single short proverb as a universal guarantee with zero exceptions.',
        correction: 'Even the Bible pairs Proverbs right alongside Job to examine exceptions and mysteries.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Write two original paired lines showing Antithetic Parallelism about patience vs. haste.',
        hint: 'Use "but" between contrasting outcomes.',
        solution: 'Careful preparation steadies the traveler’s feet, / but rushed shortcuts leave the task unfinished.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Which type of parallelism appears heavily throughout Proverbs Chapters 10–15 using the word "but"?',
        answerKey: 'Antithetic parallelism.',
      },
      {
        prompt: 'Which biblical wisdom book famously explores "To everything there is a season, and a time to every purpose"?',
        answerKey: 'Ecclesiastes (Chapter 3).',
      },
      {
        prompt: 'Why is "idea-rhyme" helpful when translating poetry from Hebrew into English or French?',
        answerKey: 'Meaningful contrasts and echoes survive translation clearly even when original sound rhymes cannot.',
      },
    ],
    criticalThinkingQuestions: [
      'Why do you think both optimistic Proverbs and tough-questioning Job sit inside the exact same Wisdom section?',
    ],
    homework: {
      title: 'Wisdom & Parallelism Study Card',
      instructions: 'Write 1 example of Synonymous and 1 example of Antithetic parallelism, then explain in 3 sentences how Proverbs and Job complement one another.',
      deliverables: ['2 original or quoted parallel couplets', '3-sentence comparison of Proverbs & Job'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which poetic technique describes pairing two lines that sharpen an idea through direct contrast ("A gentle answer..., but a harsh word...")?',
      options: ['Alliteration', 'Antithetic parallelism', 'Hyperbole', 'Prologue'],
      correctIndex: 1,
      explanation: 'Antithetic parallelism contrasts opposite behaviors or outcomes across two balanced lines.',
    },
    assessmentItems: [
      {
        question: 'Which poetic technique pairs two lines that contrast opposite outcomes?',
        options: ['Alliteration', 'Antithetic parallelism', 'Onomatopoeia', 'Epilogue'],
        correctIndex: 1,
        explanation: 'Antithetic pairs contrast two opposing ideas.',
      },
      {
        question: 'Why does Hebrew poetry translate well into other languages?',
        options: [
          'It relies primarily on parallel ideas rather than end-word sound rhymes',
          'It uses no metaphors',
          'Every word sounds identical in English',
          'It uses alphabetical codes only',
        ],
        correctIndex: 0,
        explanation: 'Idea-based parallelism preserves poetic structure across translation.',
      },
      {
        question: 'Which book balances Proverbs by questioning why good people sometimes face unfair hardship?',
        options: ['The Book of Job', 'Obadiah', 'Philemon', 'Numbers'],
        correctIndex: 0,
        explanation: 'Job investigates suffering and justice in poetic dialogues.',
      },
    ],
    lessonSummary:
      'Hebrew poetry constructs beauty by pairing echoing or contrasting ideas, while Wisdom Literature pairs practical Proverbs with deeper questions in Job and Ecclesiastes.',
  }),

  defineGrade7Lesson({
    id: 'bible-lesson-5',
    subjectId: 'bible',
    unitId: 'bible-texts-genres',
    topicId: 'topic-bible-genres',
    topicTitle: 'Hebrew Poetry, Wisdom, Prophecy & Epistles',
    subtopicId: 'sub-bible-proph-rev',
    subtopicTitle: 'Prophetic Literature, Epistles & Unit 1 Revision',
    sequenceOrder: 4,
    progressionStage: 'revision',
    standards: ['BIBLE.LIT.1', 'BIBLE.LIT.2'],
    title: 'Prophetic Literature, Epistles & Unit 1 Revision',
    summary:
      'Examine the social-ethics focus of biblical prophetic books, trace standard ancient letter structure in New Testament epistles, and review all of Unit 1.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Define the role of ancient biblical prophets as covenant conscience-speakers calling for justice and mercy.',
      'Identify the parts of a Greco-Roman letter (Sender, Recipient, Greeting, Body, Closing) in Epistles.',
      'Synthesize Unit 1 canon structure, geography, summary vs. interpretation, and literary genres.',
    ],
    prerequisiteKnowledge: [
      'Completion of Unit 1 Lessons 1–3 covering canon, geography, and poetic/wisdom genres.',
    ],
    keyVocabulary: [
      { term: 'Prophetic Literature', definition: 'Books like Isaiah, Amos, and Micah addressing covenant ethics, fair treatment of the vulnerable, and hope.' },
      { term: 'Micah 6:8 Summary', definition: 'A famous prophetic summary verse pairing justice, mercy, and humility ("to act justly, love mercy, walk humbly").' },
      { term: 'Epistle Structure', definition: 'Ancient letter pattern opening with sender + recipient before practical instruction and greetings.' },
      { term: 'Exile', definition: 'Historical displacement of Judean communities to Babylon (6th century BCE) that shaped many prophetic writings.' },
    ],
    sections: [
      {
        heading: 'Prophets: Ethics & Courage in Historical Crisis',
        paragraphs: [
          'Contrary to modern stereotypes that prophecy only predicts distant calendars, biblical prophets spent most of their messages speaking truth to kings and communities about present ethics: protecting widows, orphans, strangers, and honest weights in the marketplace (Amos 5:24; Micah 6:8). Major prophets (longer scrolls: Isaiah, Jeremiah, Ezekiel) and Minor prophets (shorter scrolls: Amos, Jonah, Micah) span periods before, during, and after Babylonian exile.',
        ],
      },
      {
        heading: 'Reading Epistles & Unit 1 Recap',
        paragraphs: [
          'Twenty-one New Testament books are actual letters (epistles) sent to early communities like Corinth, Philippi, and Rome. Notice how ancient letters put the sender and recipient right at line 1 ("Paul... to the saints in Philippi")—opposite modern letters that sign the sender’s name at the bottom!',
          'Unit 1 Review: Check genre first, locate historical geography, separate literal summary from tradition-specific interpretation, and verify references accurately.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Spotting Sender & Audience in an Ancient Letter',
        problem: 'Read Philippians 1:1–2: "Paul and Timothy, servants of Christ Jesus, to all God’s holy people in Christ Jesus at Philippi..." Identify sender, recipient, and setting.',
        steps: [
          'Sender appears in the very first words: Paul and Timothy.',
          'Recipient city: the Christian community at Philippi (in northern Greece).',
        ],
        finalAnswer: 'Sender: Paul & Timothy; Recipients: congregation at Philippi.',
      },
    ],
    realWorldApplications: [
      'Famous speeches in American civil rights history draw repeatedly on Amos 5:24 ("Let justice roll down like waters") and Micah 6:8.',
      'Analyzing intended audience in historical letters applies directly to primary-source analysis in middle-school history.',
    ],
    commonMistakes: [
      {
        mistake: 'Thinking "Minor Prophets" means less important.',
        correction: '"Major" vs. "Minor" refers purely to the physical scroll length—long books vs. twelve shorter scrolls combined onto one scroll!',
      },
      {
        mistake: 'Ignoring who a New Testament letter was addressed to when interpreting advice.',
        correction: 'Context shapes letters—asking what problem occurred in Corinth or Rome clarifies why specific guidance was written.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Explain the historical difference between "Major" and "Minor" prophets.',
        hint: 'Check length, not spiritual value.',
        solution: 'Major prophets (Isaiah, Jeremiah, Ezekiel) are long scrolls; Minor prophets are twelve shorter works grouped together.',
      },
    ],
    independentPractice: [
      {
        prompt: 'What three qualities are paired in Micah 6:8?',
        answerKey: 'Acting justly, loving mercy/kindness, and walking humbly.',
      },
      {
        prompt: 'Where do sender names appear in ancient Mediterranean letters compared to modern English letters?',
        answerKey: 'At the very opening lines rather than signed at the bottom.',
      },
      {
        prompt: 'Unit 1 Check: Name 4 distinct biblical literary genres studied in Unit 1.',
        answerKey: 'Narrative, Poetry, Wisdom, Prophecy, Gospel, Epistle (any 4).',
      },
    ],
    criticalThinkingQuestions: [
      'Why do ancient prophets frequently emphasize fair treatment of vulnerable citizens rather than elaborate outward rituals alone?',
    ],
    homework: {
      title: 'Unit 1 Genre & Structure Synthesis Sheet',
      instructions: 'Write a 1-paragraph summary comparing how you read a Psalm differently from a Prophetic speech and an Epistle.',
      deliverables: ['1 structured 5-sentence comparison paragraph citing 3 Unit 1 terms'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Why are twelve prophetic books called the "Minor Prophets"?',
      options: [
        'They were written by teenagers',
        'Their scrolls are shorter in length than Major Prophets like Isaiah and Jeremiah',
        'They are excluded from all Bibles',
        'They contain only personal letters',
      ],
      correctIndex: 1,
      explanation: '"Minor" designates shorter book length, not lesser literary or religious value.',
    },
    assessmentItems: [
      {
        question: 'Why are twelve prophetic books called the "Minor Prophets"?',
        options: [
          'They are less important',
          'Their scrolls are shorter in length than Isaiah, Jeremiah, and Ezekiel',
          'They contain no poetry',
          'They were written in Rome',
        ],
        correctIndex: 1,
        explanation: 'Length determined the Major vs. Minor scroll grouping.',
      },
      {
        question: 'Which central theme dominates prophets like Amos and Micah?',
        options: [
          'Building pyramids',
          'Calling leaders and communities toward justice, honesty, and care for the vulnerable',
          'Roman road engineering',
          'Greek astronomy',
        ],
        correctIndex: 1,
        explanation: 'Ethical justice and covenant faithfulness lie at the core of prophetic speeches.',
      },
      {
        question: 'In a New Testament epistle, where is the author typically named?',
        options: ['In the first sentence alongside the recipient', 'Only on the back page', 'Nowhere', 'In Chapter 10'],
        correctIndex: 0,
        explanation: 'Greco-Roman letters opened immediately with "[Sender] to [Recipient], greetings."',
      },
    ],
    lessonSummary:
      'Unit 1 unites canon structure, Ancient Near Eastern and Greco-Roman geography, poetry, wisdom, prophecy, and epistles under disciplined objective reading.',
  }),

  defineGrade7Lesson({
    id: 'bible-lesson-6',
    subjectId: 'bible',
    unitId: 'bible-stories-wisdom',
    topicId: 'topic-bible-ot-stories',
    topicTitle: 'Old Testament Narratives & Psalms',
    subtopicId: 'sub-bible-creation-exodus',
    subtopicTitle: 'Creation, Covenant & Exodus Narratives',
    sequenceOrder: 5,
    progressionStage: 'intermediate',
    standards: ['BIBLE.NAR.1'],
    title: 'Creation, Covenant & Exodus Narratives',
    summary:
      'Trace narrative themes of stewardship, promise/covenant, and liberation across Genesis and Exodus while preserving literary and historical context.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Summarize core narrative arcs in Genesis (Creation stewardship, Abraham’s journey, Joseph in Egypt) and Exodus.',
      'Explain the biblical concept of "covenant" (solemn mutual commitment) across ancient traditions.',
      'Examine how the Exodus liberation narrative and Passover memory influenced later history and literature.',
    ],
    prerequisiteKnowledge: [
      'Geographic familiarity with Mesopotamia, Canaan, and Nile-centered Egypt.',
    ],
    keyVocabulary: [
      { term: 'Stewardship', definition: 'Responsibility to care carefully for the world and living things rather than exploiting them (Genesis 1–2).' },
      { term: 'Covenant', definition: 'A formal enduring relationship or solemn promise involving commitments by both parties.' },
      { term: 'Exodus / Passover', definition: 'The narrative of the Israelites’ departure from slavery in Egypt and its annual remembrance.' },
      { term: 'Decalogue (Ten Commandments)', definition: 'Foundational ethical and religious principles presented at Sinai in Exodus 20.' },
    ],
    sections: [
      {
        heading: 'Genesis: Origins, Journeys & Reconciliation',
        paragraphs: [
          'Genesis opens with structured poetic rhythms portraying an ordered world entrusted to human stewardship ("to work it and take care of it," Genesis 2:15). Chapters 12–50 shift from cosmic beginnings to family stories: Abraham and Sarah leaving Mesopotamia on trust, and Joseph transforming betrayal into forgiveness that feeds both Egypt and his brothers during famine.',
        ],
      },
      {
        heading: 'Exodus: Freedom, Covenant & Law',
        paragraphs: [
          'The Book of Exodus moves from forced labor under Pharaoh to liberation and ethical responsibility at Mount Sinai. Textually, the Decalogue links freedom directly to community duties: honoring parents, truthfulness, respect for neighbors’ property, and weekly rest (Sabbath) extending even to servants and animals.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Tracing Character Growth in the Joseph Narrative',
        problem: 'Compare Joseph’s relationship with his brothers in Genesis 37 versus Genesis 45–50.',
        steps: [
          'Genesis 37: Jealousy over favoritism leads his brothers to sell Joseph into Egypt.',
          'Genesis 45 & 50: Now governor during famine, Joseph tests their honesty, protects youngest Benjamin, and forgives rather than seeking vengeance.',
        ],
        finalAnswer: 'The arc moves from family division to unexpected reconciliation.',
      },
    ],
    realWorldApplications: [
      'Environmental ethics discussions frequently cite Genesis 2:15’s dual call to "till and keep" (steward) the earth.',
      'American history—including Harriet Tubman ("Moses") and spirituals ("Go Down, Moses")—drew liberation hope directly from Exodus.',
    ],
    commonMistakes: [
      {
        mistake: 'Reading ancient law codes without noting how rest applied equally to workers and foreigners.',
        correction: 'Exodus 20 and 23 repeatedly protect rest and fair justice for resident foreigners and laborers.',
      },
      {
        mistake: 'Missing how imperfect heroes are portrayed honestly in Genesis.',
        correction: 'Biblical narrative consistently shows human flaws alongside growth rather than spotless superheroes.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Identify one way Genesis 1–2 frames humanity’s responsibility toward nature.',
        hint: 'Look at the word "stewardship" ("keep/care for").',
        solution: 'Humanity is placed as a caretaker responsible for cultivating and safeguarding creation.',
      },
    ],
    independentPractice: [
      {
        prompt: 'How do traditional Jewish Passover Seders connect directly to the Book of Exodus?',
        answerKey: 'The Seder retells the Exodus liberation story through symbolic foods, questions, and blessings.',
      },
      {
        prompt: 'Explain in one sentence what a biblical "covenant" means.',
        answerKey: 'A solemn enduring promise establishing mutual loyalty and ethical responsibilities.',
      },
      {
        prompt: 'Name two historical figures or movements in US history inspired by Exodus imagery.',
        answerKey: 'Harriet Tubman / Abolitionist spirituals and the American Civil Rights Movement.',
      },
    ],
    criticalThinkingQuestions: [
      'Why do the Exodus stories repeatedly tell readers: "Do not mistreat a stranger, because you were strangers in Egypt"?',
    ],
    homework: {
      title: 'Narrative Arc Reflection: Exodus & Stewardship',
      instructions: 'Write a 5-sentence textual summary of either Joseph’s reconciliation (Genesis 45) or Moses at Sinai (Exodus 19–20) highlighting one clear ethical theme.',
      deliverables: ['1 objective 5-sentence summary + 1 cultural connection note'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which term best describes a solemn mutual commitment between parties in Genesis and Exodus?',
      options: ['Epistle', 'Covenant', 'Hyperbole', 'Acrostic'],
      correctIndex: 1,
      explanation: 'A covenant defines an enduring pledged relationship with shared commitments.',
    },
    assessmentItems: [
      {
        question: 'Which term best describes a solemn mutual commitment between parties in Genesis and Exodus?',
        options: ['Epistle', 'Covenant', 'Hyperbole', 'Acrostic'],
        correctIndex: 1,
        explanation: 'Biblical covenants bind parties through enduring pledges.',
      },
      {
        question: 'In Genesis 2:15, placing humanity in the garden "to cultivate and care for it" teaches which principle?',
        options: ['Environmental neglect', 'Stewardship', 'Isolation', 'Roman law'],
        correctIndex: 1,
        explanation: 'Stewardship emphasizes responsible care of what is entrusted.',
      },
      {
        question: 'Which narrative celebrates liberation from slavery in Egypt and gives meaning to Passover?',
        options: ['Exodus', 'Proverbs', 'Philemon', 'Ecclesiastes'],
        correctIndex: 0,
        explanation: 'The Book of Exodus recounts the departure from Egypt and Passover remembrance.',
      },
    ],
    lessonSummary:
      'Genesis and Exodus weave narratives of stewardship, human flaws, forgiveness, liberation, and ethical covenant obligations that echo across world literature.',
  }),

  defineGrade7Lesson({
    id: 'bible-lesson-2',
    subjectId: 'bible',
    unitId: 'bible-stories-wisdom',
    topicId: 'topic-bible-ot-stories',
    topicTitle: 'Old Testament Narratives & Psalms',
    subtopicId: 'sub-bible-ruth-psalms',
    subtopicTitle: 'Key Stories & Wisdom: Ruth, Psalms & Parables in Context',
    sequenceOrder: 6,
    progressionStage: 'intermediate',
    standards: ['BIBLE.NAR.1', 'BIBLE.ETH.1'],
    title: 'Reading Ruth, Psalms & Wisdom Narratives in Context',
    summary:
      'Explore the Book of Ruth, emotional breadth of the Psalms (praise and lament), and historical customs like gleaning with balanced perspective.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Summarize the four-chapter arc of the Book of Ruth and ancient gleaning customs.',
      'Compare Psalms of Praise/Thanksgiving with Psalms of Lament.',
      'Observe how Jewish and Christian traditions read Ruth and Psalms in distinct seasonal/liturgical contexts.',
    ],
    prerequisiteKnowledge: [
      'Understanding of poetic parallelism and textual summary vs. interpretation.',
    ],
    keyVocabulary: [
      { term: 'Gleaning', definition: 'Ancient custom in Leviticus and Ruth leaving field edges and dropped grain for widows, poor neighbors, and travelers.' },
      { term: 'Chesed (Steadfast Kindness)', definition: 'Hebrew word for loyal, courageous kindness shown beyond mere obligation (central to Ruth and Naomi).' },
      { term: 'Psalm of Lament', definition: 'A candid prayer expressing grief, frustration, or confusion honestly while holding onto hope.' },
      { term: 'Bethlehem', definition: 'Judean hill town south of Jerusalem central to the stories of Ruth, David, and the Gospels.' },
    ],
    sections: [
      {
        heading: 'Ruth: Loyalty & Community Care in Bethlehem',
        paragraphs: [
          'In the Book of Ruth (Chapters 1–4), Moabite widow Ruth refuses to abandon her grieving mother-in-law Naomi, returning with her to Bethlehem during the spring barley harvest. Because ancient Mosaic law instructed harvesters not to pick field corners bare, Ruth gathers leftover stalks (gleaning) in Boaz’s fields.',
          'Jewish communities traditionally read Ruth at Shavuot (Festival of Weeks) celebrating kindness (chesed) and welcome, while Christian readers also trace Ruth 4’s closing genealogy linking Ruth directly to King David and later the Gospel lineage of Jesus.',
        ],
      },
      {
        heading: 'The Emotional Honesty of Psalms (Praise & Lament)',
        paragraphs: [
          'The 150 Psalms cover the entire emotional spectrum: joyful Hymns of Praise (Psalm 100, 150) alongside honest Psalms of Lament (Psalm 13, 22, 42) asking "How long?" before turning toward trust. Both ancient and modern readers find permission in Psalms to speak candidly during hardship.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Spotting the Pivot Inside a Psalm of Lament',
        problem: 'How does Psalm 13 move from struggle to trust across just six short verses?',
        steps: [
          'Verses 1–2 open with four urgent questions ("How long... will I wrestle with sorrow?").',
          'Verses 3–4 voice an honest plea for light and help.',
          'Verses 5–6 pivot deliberately: "But I trust in your unfailing love..."',
        ],
        finalAnswer: 'Honest complaint → earnest petition → deliberate turn toward hope.',
      },
    ],
    realWorldApplications: [
      'Modern community food banks and gleaning charities borrow the very word "gleaning" from Ruth and Leviticus to rescue surplus farm crops.',
      'Choral and orchestral composers from Handel to Leonard Bernstein set Psalms to music.',
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Psalms are ONLY happy upbeat celebration songs.',
        correction: 'Over a third of the Book of Psalms are honest Laments expressing sorrow, fear, and longing for justice.',
      },
      {
        mistake: 'Thinking Ruth begged without any legal dignity.',
        correction: 'Gleaning was an established legal provision protecting the dignity of anyone gathering grain through their own labor.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Name two reasons Ruth’s action in Bethlehem showed remarkable chesed (loyal kindness).',
        hint: 'Consider leaving her homeland and feeding Naomi.',
        solution: 'She left her own country and security to stand beside bereaved Naomi, then worked all day harvesting barley for both of them.',
      },
    ],
    independentPractice: [
      {
        prompt: 'During which Jewish holiday is the Book of Ruth traditionally chanted?',
        answerKey: 'Shavuot (Festival of Weeks / Harvest).',
      },
      {
        prompt: 'What separates a Psalm of Lament from a simple complaint with zero hope?',
        answerKey: 'Lament voices real pain candidly while addressing prayer toward trust and future help.',
      },
      {
        prompt: 'Who is Ruth’s famous great-grandson named at the end of Ruth Chapter 4?',
        answerKey: 'King David.',
      },
    ],
    criticalThinkingQuestions: [
      'How did the ancient rule requiring farmers to leave field corners unharvested balance private property with community care?',
    ],
    homework: {
      title: 'Ruth & Psalms Comparative Reading Response',
      instructions: 'Compare Ruth 1:16–17 and Psalm 23 in 4–5 sentences focusing on loyalty, care, and poetic language.',
      deliverables: ['1 focused 5-sentence comparison highlighting literal context + meaning'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'In the Book of Ruth, why was Ruth able to gather leftover barley in Boaz’s fields?',
      options: [
        'She bought the farm using silver coins.',
        'Ancient gleaning practices allowed people in need to gather fallen grain behind harvesters.',
        'Boaz was a Roman governor.',
        'She planted the seeds herself the week before.',
      ],
      correctIndex: 1,
      explanation: 'Gleaning customs in ancient Israelite law allowed widows, travelers, and poor neighbors to gather leftover grain.',
    },
    assessmentItems: [
      {
        question: 'In the Book of Ruth, why was Ruth able to gather leftover barley in Boaz’s fields?',
        options: [
          'She bought the farm',
          'Ancient gleaning practices left edges and fallen grain for people in need',
          'She worked for Roman tax collectors',
          'No one else knew how to farm',
        ],
        correctIndex: 1,
        explanation: 'Textual context connects Ruth directly to Levitical gleaning provisions.',
      },
      {
        question: 'Roughly one-third of the Book of Psalms belong to which candid category expressing sorrow and pleading for help?',
        options: ['Psalms of Lament', 'Genealogies', 'Epistles', 'Legal codes'],
        correctIndex: 0,
        explanation: 'Lament psalms voice struggle honestly while turning toward hope.',
      },
      {
        question: 'Who does Boaz marry, placing a Moabite woman into the ancestral family line of King David?',
        options: ['Miriam', 'Ruth', 'Esther', 'Deborah'],
        correctIndex: 1,
        explanation: 'Ruth 4 concludes with Ruth and Boaz’s son Obed, grandfather of David.',
      },
    ],
    lessonSummary:
      'Ruth’s courageous loyalty (chesed), community gleaning laws, and the honest praise-and-lament range of Psalms illustrate human resilience and compassion in ancient Israelite literature.',
  }),

  defineGrade7Lesson({
    id: 'bible-lesson-7',
    subjectId: 'bible',
    unitId: 'bible-stories-wisdom',
    topicId: 'topic-bible-nt-ethics',
    topicTitle: 'Gospels, Parables & Practical Ethics',
    subtopicId: 'sub-bible-gospels-parables',
    subtopicTitle: 'Reading the Four Gospels & Parables in Context',
    sequenceOrder: 7,
    progressionStage: 'intermediate',
    standards: ['BIBLE.ETH.1'],
    title: 'Reading the Four Gospels & Parables in Context',
    summary:
      'Compare the four Gospel perspectives (Matthew, Mark, Luke, John) and analyze how memorable parables like the Good Samaritan and Sower spark ethical reflection.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Compare why there are four Gospels and distinguish the three Synoptic Gospels from the Gospel of John.',
      'Explain how a parable differs from an allegory or simple fable.',
      'Analyze key parables (Good Samaritan, Sower, Prodigal Son) within first-century cultural context.',
    ],
    prerequisiteKnowledge: [
      'Familiarity with Greco-Roman Judea and separating story summary from interpretation.',
    ],
    keyVocabulary: [
      { term: 'Synoptic Gospels', definition: 'Matthew, Mark, and Luke—called "seen together" because they share many parables, episodes, and structure.' },
      { term: 'Parable', definition: 'A vivid short story drawn from ordinary life (farming, travelers, banquets) to challenge assumptions and prompt moral insight.' },
      { term: 'Samaritan (Historical Context)', definition: 'Inhabitants of Samaria who shared deep historical religious rivalry with Judeans, making the "Good Samaritan" twist shocking.' },
      { term: 'Golden Rule', definition: 'Ethical reciprocity voiced across many traditions and in Matthew 7:12: treat others as you wish to be treated.' },
    ],
    sections: [
      {
        heading: 'Four Portraits, One Subject: Why Four Gospels?',
        paragraphs: [
          'The New Testament opens not with one biography, but four distinct portraits ("gospel" = good news): Mark moves briskly with fast action; Matthew highlights teaching blocks like the Sermon on the Mount for Jewish readers; Luke accents compassion toward outsiders, women, and the poor; and John reflects poetically using deep metaphors ("light", "bread", "vine").',
        ],
      },
      {
        heading: 'Reading Parables Without Flattening Their Twist',
        paragraphs: [
          'In Luke 10:25–37, when asked "Who is my neighbor?", Jesus tells the Parable of the Good Samaritan: two respected officials hurry past a robbed traveler on the steep Jericho road, while a despised Samaritan outsider bandages his wounds and pays an innkeeper for his care. Notice the ethical reversal: neighborliness is proved by active mercy crossing social barriers, not status.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Unpacking the Sower (Seeds & Soil) Parable',
        problem: 'Summarize what happens literally in Mark 4:1–9 before interpreting the four soil types.',
        steps: [
          'Literal summary: A farmer scatters seed broadly; some lands on a packed footpath (eaten by birds), rocky shallow ground (scorches), thorns (choked), and rich soil (yields 30-, 60-, 100-fold).',
          'Context meaning: Listeners’ daily openness and persistence determine how teaching takes root.',
        ],
        finalAnswer: 'Clear separation between literal agricultural details and ethical reflection.',
      },
    ],
    realWorldApplications: [
      'Numerous US states even name emergency medical help protections "Good Samaritan laws" directly after Luke 10.',
      'Comparing four overlapping eyewitness-style accounts develops strong source comparison skills for history essays.',
    ],
    commonMistakes: [
      {
        mistake: 'Assuming "Samaritan" originally meant "friendly helper" in the first century.',
        correction: 'The shock of the story came precisely because Judeans and Samaritans rarely helped each other—making the Samaritan’s kindness extraordinary!',
      },
      {
        mistake: 'Forcing every tiny background object in a parable (like two coins or an innkeeper’s keys) into hidden code.',
        correction: 'Parables usually aim at one or two big surprising turns rather than secret codes for every pebble.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Why is "Good Samaritan" a famous example of an inverted cultural expectation?',
        hint: 'Compare the roles of the two people who walked past versus the helper.',
        solution: 'Expected heroes walked away while a historical rival stepped up with costly kindness.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Which three Gospels share the label "Synoptic"?',
        answerKey: 'Matthew, Mark, and Luke.',
      },
      {
        prompt: 'In the Parable of the Lost (Prodigal) Son (Luke 15), what surprising reaction does the father show when the younger son returns?',
        answerKey: 'Running out to embrace him warmly and throwing a welcome feast rather than rejecting him.',
      },
      {
        prompt: 'Give one modern real-world phrase or law borrowed from Gospel parables.',
        answerKey: '"Good Samaritan law" (or "the eleventh hour", "prodigal").',
      },
    ],
    criticalThinkingQuestions: [
      'Why do stories like parables often persuade people to rethink fairness more effectively than blunt lectures?',
    ],
    homework: {
      title: 'Parable Context & Modern Analogy Sheet',
      instructions: 'Pick either the Good Samaritan or Prodigal Son, summarize its literal details in 3 sentences, and write 2 sentences showing how its theme applies in school life today.',
      deliverables: ['3-sentence objective summary + 2-sentence modern ethical reflection'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which three Gospels are grouped as the "Synoptic Gospels" because of their shared structure and stories?',
      options: [
        'Genesis, Exodus, Leviticus',
        'Matthew, Mark, and Luke',
        'Luke, John, and Romans',
        'Psalms, Proverbs, and Job',
      ],
      correctIndex: 1,
      explanation: 'Matthew, Mark, and Luke share closely aligned narratives and parables ("synoptic" = seen together).',
    },
    assessmentItems: [
      {
        question: 'Which three Gospels are called the "Synoptic Gospels"?',
        options: ['Matthew, Mark, Luke', 'Mark, John, Acts', 'Matthew, John, Romans', 'Luke, Jude, Revelation'],
        correctIndex: 0,
        explanation: 'Matthew, Mark, and Luke present parallel sequences.',
      },
      {
        question: 'Why was the Samaritan’s kindness surprising to first-century listeners in Luke 10?',
        options: [
          'Samaritans and Judeans held longstanding religious and social tension',
          'Samaritans lived in Rome',
          'Only kings knew how to bandage wounds',
          'Inns did not exist',
        ],
        correctIndex: 0,
        explanation: 'Crossing historical hostility underscored the call to treat anyone in need as a neighbor.',
      },
      {
        question: 'Which Gospel features the Sermon on the Mount (including the Beatitudes) heavily in Chapters 5–7?',
        options: ['Matthew', 'Mark', 'Jonah', 'Philemon'],
        correctIndex: 0,
        explanation: 'Matthew Chapters 5–7 collect the Sermon on the Mount.',
      },
    ],
    lessonSummary:
      'Comparing the four Gospel viewpoints and reading parables in their first-century social context unlocks both historical insight and timeless questions about mercy and inclusion.',
  }),

  defineGrade7Lesson({
    id: 'bible-lesson-8',
    subjectId: 'bible',
    unitId: 'bible-stories-wisdom',
    topicId: 'topic-bible-nt-ethics',
    topicTitle: 'Gospels, Parables & Practical Ethics',
    subtopicId: 'sub-bible-ethics-rev',
    subtopicTitle: 'Compassion, Integrity, Early Letters & Unit 2 Revision',
    sequenceOrder: 8,
    progressionStage: 'revision',
    standards: ['BIBLE.ETH.1', 'BIBLE.NAR.1'],
    title: 'Early Church Letters, Practical Ethics & Unit 2 Revision',
    summary:
      'Analyze ethical passages in early letters (Corinthians, Galatians, James, Philippians) and synthesize Grade 7 Biblical Literacy across both units.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Examine famous ethical passages on patience/love (1 Corinthians 13), integrity/words (James 3), and unity (Galatians/Philippians).',
      'Connect narrative ethics in Ruth/Exodus with practical instruction in Wisdom and New Testament letters.',
      'Demonstrate Grade 7 Biblical Literacy mastery across all genres, geography, and respectful objective reading.',
    ],
    prerequisiteKnowledge: [
      'Completion of Unit 1 genres/epistle form and Unit 2 OT/Gospel narratives.',
    ],
    keyVocabulary: [
      { term: 'Agape (Steadfast Love)', definition: 'Self-giving goodwill seeking another person’s good, celebrated poetically in 1 Corinthians 13.' },
      { term: 'Integrity', definition: 'Consistency between what a person says and what they actually practice ("actions alongside faith" in James).' },
      { term: 'Fruit of Character (Galatians 5)', definition: 'Virtues listed in Paul’s letter to Galatia: love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control.' },
      { term: 'Textual Context', definition: 'Surrounding verses, author’s situation, and historical setting ensuring fair, accurate reading.' },
    ],
    sections: [
      {
        heading: 'Community Ethics in the Epistles',
        paragraphs: [
          'New Testament letters turn big ideas into everyday community habits. Facing divisions in Corinth, Paul paints 1 Corinthians 13—defining love not as momentary emotion, but patient, unboastful kindness that "keeps no record of wrongs."',
          'Meanwhile, the Letter of James uses vivid metaphors (a tiny ship rudder steering a huge ship, a small spark igniting a forest) to warn readers about careless gossip and urge integrity—backing up kind words with real food and shelter for neighbors in need (James 2:15–17).',
        ],
      },
      {
        heading: 'Grade 7 Complete Bible Revision Synthesis',
        paragraphs: [
          'Looking back across the year: Old Testament Torah & Narratives (Genesis, Exodus, Ruth) establish stewardship, freedom, and loyal kindness; Poetry & Wisdom (Psalms, Proverbs, Job) embrace both praise and honest lament; Prophets (Amos, Micah) demand social fairness; Gospels present Jesus’ parables; and Epistles translate values into community life—all read respectfully across traditions.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Tracing Shared Ethics Across Genres',
        problem: 'Compare how Exodus 23, Micah 6:8, Luke 10 (Good Samaritan), and James 2 address treating outsiders and people in need.',
        steps: [
          'Exodus & Ruth: Care practically for strangers, widows, and gleaners.',
          'Micah 6:8: Act justly and love mercy.',
          'Luke 10 & James 2: Active compassion outweighs status or empty words alone.',
        ],
        finalAnswer: 'A continuous ethical thread links narrative law, prophetic speech, parable, and epistle.',
      },
    ],
    realWorldApplications: [
      '1 Corinthians 13 ("Love is patient, love is kind...") and the ship-rudder warning about careless words remain widely quoted in ethics, literature, and conflict mediation.',
      'Practicing context-aware reading prepares students cleanly for high-school world literature and AP world history.',
    ],
    commonMistakes: [
      {
        mistake: 'Pulling a single half-sentence out of context ("cherry-picking") to prove a point opposite the whole chapter.',
        correction: 'Read the full paragraph before and after any verse to respect original context.',
      },
      {
        mistake: 'Confusing "Paul’s Letters" (written to cities like Corinth and Rome) with "General Letters" (like James).',
        correction: 'Pauline epistles are mostly titled by the recipient city/person; general letters (James, 1 Peter) are titled by their author.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Explain the Letter of James’ metaphor comparing the human tongue to a ship’s tiny rudder.',
        hint: 'Small part controls massive direction.',
        solution: 'Though physically tiny, speech steers relationships toward peace or wreckage just as a small rudder steers an entire vessel.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Which famous chapter defines love through patience, kindness, and truthfulness ("Love never fails")?',
        answerKey: '1 Corinthians Chapter 13.',
      },
      {
        prompt: 'Give three character traits from Galatians 5’s list.',
        answerKey: 'Any three of: love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control.',
      },
      {
        prompt: 'Review: What is the golden rule of careful reading before interpreting any biblical passage?',
        answerKey: 'Identify its genre, check historical/surrounding context, and summarize what is explicitly written first.',
      },
    ],
    criticalThinkingQuestions: [
      'Why might reading multiple genres together (a law, a story, a lament psalm, and a letter) give a richer view of ethics than reading rulebooks alone?',
    ],
    homework: {
      title: 'Year-End Grade 7 Biblical Literacy Reflection',
      instructions: 'Pick one theme studied across both units (Stewardship, Justice, Loyalty/Kindness, or Honest Speech) and trace it briefly across 2 different biblical books.',
      deliverables: ['1 two-book synthesis paragraph citing genres accurately'],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'In James Chapter 3, what everyday mechanism does the author compare to the power of human speech?',
      options: ['A castle wall', 'A small ship’s rudder steering a giant vessel', 'A gold coin', 'A sundial'],
      correctIndex: 1,
      explanation: 'James compares speech to a tiny horse’s bit and ship’s rudder—small yet powerful in directing outcomes.',
    },
    assessmentItems: [
      {
        question: 'In James Chapter 3, what everyday mechanism does the author compare to the power of human speech?',
        options: ['A stone tower', 'A small ship’s rudder steering a huge vessel', 'A silver trumpet', 'An olive press'],
        correctIndex: 1,
        explanation: 'A tiny rudder turns massive ships, illustrating how careless or wise words shape whole communities.',
      },
      {
        question: 'Which epistle chapter contains the poetic portrait of love ("Love is patient, love is kind")?',
        options: ['1 Corinthians 13', 'Exodus 20', 'Ruth 1', 'Mark 4'],
        correctIndex: 0,
        explanation: '1 Corinthians 13 stands at the center of Paul’s first letter to Corinth.',
      },
      {
        question: 'What practice safeguards against taking single verses out of context?',
        options: [
          'Reading only three words at a time',
          'Checking genre, surrounding chapter verses, and historical audience',
          'Guessing based on chapter number',
          'Ignoring metaphors',
        ],
        correctIndex: 1,
        explanation: 'Genre, context, and summary-first habits ensure fair interpretation.',
      },
    ],
    lessonSummary:
      'Unit 2 completes Grade 7 Biblical Literacy by tracing compassion, ethical speech, and community responsibility from Ruth and Psalms through the Gospels and early letters.',
  }),
];
