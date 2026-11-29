import type { Lesson } from '../../types/study';
import { defineGrade7Lesson } from './lessonBuilder';

export const FRENCH_GRADE7_LESSONS: Lesson[] = [
  defineGrade7Lesson({
    id: 'fr-lesson-1',
    subjectId: 'french',
    unitId: 'fr-greetings-pronunciation',
    topicId: 'topic-fr-greetings-phon',
    topicTitle: 'Greetings, Courtesy & Phonetic Foundations',
    subtopicId: 'sub-fr-greetings',
    subtopicTitle: 'French Greetings, Courtesy & Pronunciation Guide',
    sequenceOrder: 1,
    progressionStage: 'beginner',
    standards: ['ACTFL.CM.1', 'ACTFL.CM.2'],
    title: 'French Greetings, Courtesy & Pronunciation Guide',
    summary:
      'Greet peers and adults politely in French using tu vs. vous registers, apply gentle sound guides, and read introductory dialogues fluently.',
    difficulty: 'foundational',
    estimatedMinutes: 14,
    learningObjectives: [
      'Choose appropriate French greetings for daytime, evening, friends, and teachers or adults.',
      'Use polite courtesy phrases (s’il vous plaît, merci beaucoup, pardon, de rien) naturally.',
      'Explain why English spelling approximations serve only as starting guides alongside listening to native voices.',
    ],
    prerequisiteKnowledge: [
      'Basic awareness of English vowels and syllables.',
      'Curiosity about polite everyday conversation in a world language.',
    ],
    keyVocabulary: [
      { term: 'Bonjour', definition: 'Hello / Good day (standard polite greeting during the day).', pronunciationHint: 'approx. "bohn-zhoor"' },
      { term: 'Merci beaucoup', definition: 'Thank you very much.', pronunciationHint: 'approx. "mehr-see boh-koo"' },
      { term: 'S’il vous plaît / S’il te plaît', definition: 'Please (formal/plural vous vs. informal friend tu).', pronunciationHint: 'approx. "seel voo pleh"' },
      { term: 'Comment t’appelles-tu ?', definition: 'What is your name? (informal to a peer).', pronunciationHint: 'approx. "koh-mahn tah-pel too"' },
    ],
    sections: [
      {
        heading: 'Polite Registers: Tu vs. Vous',
        paragraphs: [
          'In French, choosing how you address someone reflects social respect. Use Salut ! (Hi/Bye) and tu forms (Comment vas-tu ?) with classmates, friends, and family. Switch to Bonjour, Monsieur/Madame and vous forms (Comment allez-vous ?) with teachers, shopkeepers, and adults you do not know closely.',
          'Always use Bonjour when greeting anyone during daytime hours, switching to Bonsoir (Good evening) after dark.',
        ],
      },
      {
        heading: 'Pronunciation Guides & Introductory Dialogue',
        paragraphs: [
          'Notice how final consonants like -t (salut), -s (très), and -d are commonly silent at the ends of words. Written English guides give a helpful starting rhythm, while listening to varied Francophone speakers trains your ear for authentic French "r" and rounded "u" sounds.',
        ],
        calloutTitle: 'Dialogue: First Day of French Class',
        calloutBody:
          'Marie : « Bonjour ! Comment t’appelles-tu ? » (Hello! What is your name?)\nLéo : « Salut ! Je m’appelle Léo. Ça va ? » (Hi! My name is Léo. How are things?)\nMarie : « Ça va très bien, merci ! À demain ! » (Going very well, thanks! See you tomorrow!)',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Picking Formal vs. Informal Greetings',
        problem: 'Choose the right greeting when entering your French teacher’s classroom at 9:00 AM versus seeing your cousin at lunch.',
        steps: [
          'For your teacher (adult/formal, daytime): use "Bonjour, Madame/Monsieur ! Comment allez-vous ?"',
          'For your cousin (peer/family): use "Salut ! Ça va ?"',
        ],
        finalAnswer: 'Bonjour + vous for teachers/adults; Salut + tu for peers/family.',
      },
    ],
    realWorldApplications: [
      'Greeting bakery staff or librarians with "Bonjour" before asking a question is considered essential etiquette across Francophone countries.',
      'Knowing tu vs. vous helps learners navigate Quebec, France, Belgium, and West African French media naturally.',
    ],
    commonMistakes: [
      {
        mistake: 'Pronouncing the final "-t" in "Salut" or final "-s" in "très".',
        correction: 'Keep most final consonants silent ("sah-loo", "treh") unless followed immediately by a vowel liaison.',
      },
      {
        mistake: 'Using "Salut" to address a principal or unfamiliar adult.',
        correction: 'Reserve "Salut" for close friends; open politely with "Bonjour" for adults.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Translate into polite French: "Hello! Thank you very much. Please (to a teacher)."',
        hint: 'Use formal s’il vous plaît.',
        solution: 'Bonjour ! Merci beaucoup. S’il vous plaît.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Which evening greeting replaces "Bonjour" after sunset?',
        answerKey: 'Bonsoir.',
      },
      {
        prompt: 'How do you say "My name is ___" in French?',
        answerKey: 'Je m’appelle ___.',
      },
      {
        prompt: 'Why does "Comment t’appelles-tu ?" shift to "Comment vous appelez-vous ?" with an adult?',
        answerKey: 'Vous replaces tu to express formal politeness.',
      },
    ],
    criticalThinkingQuestions: [
      'English uses "you" for everyone—friends, teachers, and strangers alike. Why might having both tu and vous change how speakers signal social closeness?',
    ],
    homework: {
      title: 'Two-Character Greeting Comic Strip',
      instructions: 'Write a 4-line polite dialogue between a new Grade 7 student and a classmate plus one 2-line exchange with a teacher.',
      deliverables: ['6 French dialogue lines with accurate English translations'],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'Which phrase politely means "Thank you very much" in French?',
      options: ['S’il vous plaît', 'À bientôt', 'Merci beaucoup', 'Je suis désolé'],
      correctIndex: 2,
      explanation: '"Merci beaucoup" means "Thank you very much."',
    },
    assessmentItems: [
      {
        question: 'Which phrase politely means "Thank you very much" in French?',
        options: ['S’il vous plaît', 'À bientôt', 'Merci beaucoup', 'Je suis désolé'],
        correctIndex: 2,
        explanation: '"Merci beaucoup" translates directly to "Thank you very much."',
      },
      {
        question: 'You meet your school principal in the hallway at 10 AM. Which greeting fits best?',
        options: ['Salut ! Ça va ?', 'Bonjour, Madame/Monsieur !', 'Bonne nuit !', 'À plus !'],
        correctIndex: 1,
        explanation: 'Use "Bonjour" with formal title for daytime adult politeness.',
      },
      {
        question: 'How do you reply politely after someone says "Merci" to you?',
        options: ['De rien', 'Bonsoir', 'Comment ?', 'Enchanté'],
        correctIndex: 0,
        explanation: '"De rien" means "You’re welcome."',
      },
    ],
    lessonSummary:
      'French greetings balance polite register (tu vs. vous), silent ending pronunciation patterns, and courteous exchanges for classroom and community conversations.',
  }),

  defineGrade7Lesson({
    id: 'fr-lesson-3',
    subjectId: 'french',
    unitId: 'fr-greetings-pronunciation',
    topicId: 'topic-fr-greetings-phon',
    topicTitle: 'Greetings, Courtesy & Phonetic Foundations',
    subtopicId: 'sub-fr-phonetics',
    subtopicTitle: 'Accents, Silent Endings & Classroom Expressions',
    sequenceOrder: 2,
    progressionStage: 'beginner',
    standards: ['ACTFL.CM.1', 'ACTFL.CM.2'],
    title: 'French Accents, Silent Endings & Classroom Expressions',
    summary:
      'Decode the five French accent marks, trace liaison connections, and master essential French classroom expressions for everyday study.',
    difficulty: 'foundational',
    estimatedMinutes: 14,
    learningObjectives: [
      'Identify the five diacritical marks (é, è, ê, ç, ï/ë) and how they guide pronunciation.',
      'Recognize basic liaison (linking a normally silent final -s or -z to a following vowel).',
      'Use classroom phrases ("Répétez, s’il vous plaît", "Je ne comprends pas", "Comment dit-on... ?") confidently.',
    ],
    prerequisiteKnowledge: [
      'Familiarity with basic greetings and silent final consonants from Lesson 1.',
    ],
    keyVocabulary: [
      { term: 'Accent aigu (é)', definition: 'Slants up to the right on "e", sounding crisp like "ay" in café or élève.' },
      { term: 'Cédille (ç)', definition: 'A small tail beneath "c" forcing a soft "s" sound before a, o, or u (garçon, français).' },
      { term: 'Liaison', definition: 'Pronouncing an otherwise silent final consonant like "s" or "n" smoothly into the next vowel-initial word (les amis = "lay zah-mee").' },
      { term: 'Je ne comprends pas', definition: 'I do not understand.', pronunciationHint: 'approx. "zhuh nuh kohn-prahn pah"' },
    ],
    sections: [
      {
        heading: 'How Accents Change Sound & Meaning',
        paragraphs: [
          'French accents are never decorative—they change vowel sound or word meaning! Accent aigu (é) creates an "ay" sound (répétez, école). Accent grave (è) opens the vowel like "eh" in "bed" (frère, très), or distinguishes meanings (ou = "or" vs. où = "where").',
          'Cédille (ç) softens a hard "c" before a/o/u so "français" sounds like "s", not "k"!',
        ],
      },
      {
        heading: 'Classroom Survival Phrases',
        paragraphs: [
          'To keep a conversation in French when stuck, ask: « Comment dit-on “pencil” en français ? » (How do you say “pencil” in French?), « Pouvez-vous répéter, s’il vous plaît ? » (Could you repeat, please?), or « Je ne sais pas » (I don’t know).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Spotting Liaison & Cédille in One Phrase',
        problem: 'Explain how to read "les garçons ont un crayon" smoothly.',
        steps: [
          'Spot "ç" in garçons → soft "s" sound ("gahr-sohn").',
          'Spot final "-s" before vowel "ont" → optional gentle "z" link or clean separation; definitely pronounce liaison in "les amis" ("lay zah-mee").',
          'Keep final "-n" in crayon nasal rather than hard "n".',
        ],
        finalAnswer: 'Combine soft ç ("s") + clean nasal endings + smooth vowel linking.',
      },
    ],
    realWorldApplications: [
      'Typing accurate accents (é vs. è vs. ç) prevents spelling errors in French emails and essays (a = has vs. à = at/to).',
      'Classroom survival sentences allow Grade 7 students to communicate during full-immersion activities.',
    ],
    commonMistakes: [
      {
        mistake: 'Ignoring accent marks when typing French assignments.',
        correction: 'Missing an accent changes words completely—for example, ou ("or") vs. où ("where")!',
      },
      {
        mistake: 'Saying "français" with a hard "k" sound because of the letter c.',
        correction: 'The cédille tail (ç) always turns c into a soft "s" sound.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Translate what a student says when stuck: "Please repeat slowly. I don’t understand."',
        hint: 'Use Répétez + lentement + Je ne comprends pas.',
        solution: 'Répétez lentement, s’il vous plaît. Je ne comprends pas.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Which accent mark sits on "français" and "garçon" to soften the letter c?',
        answerKey: 'La cédille (ç).',
      },
      {
        prompt: 'What is the difference in meaning between "ou" and "où"?',
        answerKey: '"ou" means "or"; "où" means "where".',
      },
      {
        prompt: 'Translate: "Comment écrit-on... ?"',
        answerKey: 'How do you spell/write...?',
      },
    ],
    criticalThinkingQuestions: [
      'Why does French have three different accent shapes on the letter "e" (é, è, ê) when English uses none?',
    ],
    homework: {
      title: 'Accent Hunt & Classroom Mini-Poster',
      instructions: 'Find 2 French words for each mark (é, è, ê, ç) and write 3 classroom questions you can use with your teacher.',
      deliverables: ['8 labeled accent example words', '3 translated classroom expressions'],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'What does the cédille (ç) under the letter c do in words like "français" and "ça va"?',
      options: [
        'Makes it completely silent',
        'Changes it to a hard "k" sound',
        'Signals a soft "s" sound before a, o, or u',
        'Turns the word plural',
      ],
      correctIndex: 2,
      explanation: 'Without a cédille, c before a/o/u sounds like "k"; adding ç ensures a soft "s" sound.',
    },
    assessmentItems: [
      {
        question: 'What does the cédille (ç) under the letter c do in words like "français" and "ça va"?',
        options: ['Silent', 'Hard "k"', 'Soft "s" before a, o, or u', 'Plural marker'],
        correctIndex: 2,
        explanation: 'Cédille guarantees a soft "s" pronunciation.',
      },
      {
        question: 'Which phrase asks politely how to say a word in French?',
        options: [
          'Comment dit-on ... en français ?',
          'Quel âge as-tu ?',
          'Je m’appelle ...',
          'Il fait chaud.',
        ],
        correctIndex: 0,
        explanation: '"Comment dit-on ... en français ?" asks "How do you say ... in French?"',
      },
      {
        question: 'In "les amis" (the friends), pronouncing the s of "les" as a soft "z" sound before "amis" is called:',
        options: ['Cédille', 'Liaison', 'Negation', 'Apostrophe'],
        correctIndex: 1,
        explanation: 'Liaison connects a final consonant smoothly into a following vowel-initial word.',
      },
    ],
    lessonSummary:
      'Understanding accents, soft cédille, smooth liaison, and core classroom phrases builds pronunciation accuracy and confidence during French practice.',
  }),

  defineGrade7Lesson({
    id: 'fr-lesson-4',
    subjectId: 'french',
    unitId: 'fr-greetings-pronunciation',
    topicId: 'topic-fr-numbers-cal',
    topicTitle: 'Numbers, Time, Calendar & Weather',
    subtopicId: 'sub-fr-numbers-time',
    subtopicTitle: 'Numbers 0–100 & Telling Time (Quelle heure est-il ?)',
    sequenceOrder: 3,
    progressionStage: 'intermediate',
    standards: ['ACTFL.CM.2'],
    title: 'Numbers 0–100 & Telling Time in French',
    summary:
      'Count fluently from 0 to 100—including unique 70/80/90 math patterns—and ask or state the time using Quelle heure est-il ?.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Count and spell French numbers 0–69 cleanly using pattern rules (et un for 21, 31, etc.).',
      'Decode base-20 number constructions for 70–99 (soixante-dix, quatre-vingts, quatre-vingt-dix).',
      'Ask "Quelle heure est-il ?" and tell time using et quart, et demie, moins le quart, midi, and minuit.',
    ],
    prerequisiteKnowledge: [
      'Ability to sound out basic French syllables and silent endings.',
    ],
    keyVocabulary: [
      { term: 'Quelle heure est-il ?', definition: 'What time is it? Answered with "Il est ___ heure(s)."' },
      { term: 'soixante-dix (70)', definition: 'Literally "sixty-ten" (60 + 10 = 70); 71 = soixante et onze.' },
      { term: 'quatre-vingts (80)', definition: 'Literally "four twenties" (4 × 20 = 80); drops the s before extra digits (quatre-vingt-un = 81).' },
      { term: 'et demie / moins le quart', definition: 'Half past (:30) and quarter to (:45).' },
    ],
    sections: [
      {
        heading: 'Counting 0–100 Without Panic',
        paragraphs: [
          'Numbers 0–20 must be memorized (zéro, un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix, onze, douze, treize, quatorze, quinze, seize, dix-sept, dix-huit, dix-neuf, vingt). From 20 to 69, join tens and ones cleanly with a hyphen—adding "et" only on numbers ending in 1 (vingt et un = 21, trente et un = 31).',
          'For 70–99, traditional Metropolitan French uses base-20 math: 70 = soixante-dix (60+10), 80 = quatre-vingts (4×20), and 95 = quatre-vingt-quinze (80+15). (Note: in Belgium and Switzerland, speakers conveniently use septante = 70 and nonante = 90!)',
        ],
      },
      {
        heading: 'Telling Time (12-Hour & 24-Hour)',
        paragraphs: [
          'Ask « Quelle heure est-il ? » and answer « Il est [number] heure(s) »—keeping heure singular for "Il est une heure" (1:00) and adding -s for 2:00+. Use midi for noon and minuit for midnight. Add "et quart" (:15), "et demie" (:30), or subtract minutes from the next hour using "moins le quart" (2:45 = Il est trois heures moins le quart).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Translating 84 and 92 into French',
        problem: 'Write 84 and 92 cleanly in standard Metropolitan French.',
        steps: [
          '84 = 4 × 20 + 4 → quatre-vingt-quatre (note: -s drops from vingt when another digit follows!).',
          '92 = 4 × 20 + 12 → quatre-vingt-douze.',
        ],
        finalAnswer: '84 = quatre-vingt-quatre; 92 = quatre-vingt-douze.',
      },
    ],
    realWorldApplications: [
      'Train schedules, movie times, and school timetables across France and Quebec use both conversational expressions and official 24-hour clocks (14h30 = 2:30 PM).',
      'Shopping prices and phone numbers require instant recognition of numbers 0–99.',
    ],
    commonMistakes: [
      {
        mistake: 'Writing "Il est un heures" or forgetting the "-s" on "deux heures".',
        correction: 'Use singular "heure" ONLY for 1:00 (une heure), and plural "heures" for 2:00 through 11:00.',
      },
      {
        mistake: 'Keeping the final "-s" on quatre-vingts inside 82 ("quatre-vingts-deux").',
        correction: 'Drop the -s as soon as any unit digit follows: quatre-vingt-deux.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Express 3:15 PM and 7:30 AM in conversational French.',
        hint: 'Use "et quart" + "de l’après-midi" and "et demie" + "du matin".',
        solution: 'Il est trois heures et quart de l’après-midi. Il est sept heures et demie du matin.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Write these numbers in French: 16, 41, 75, 99.',
        answerKey: 'seize (16), quarante et un (41), soixante-quinze (75), quatre-vingt-dix-neuf (99).',
      },
      {
        prompt: 'Translate: "Il est midi et demie."',
        answerKey: 'It is 12:30 PM (half past noon).',
      },
      {
        prompt: 'What time is "Il est dix heures moins le quart" on a digital clock?',
        answerKey: '9:45 (10 minus a quarter hour).',
      },
    ],
    criticalThinkingQuestions: [
      'Why do French school timetables frequently use 15h00 or 18h45 instead of AM and PM?',
    ],
    homework: {
      title: 'My School-Day French Clock Schedule',
      instructions: 'Write 5 events from your daily schedule (wake up, first class, lunch, study block, dinner) with times written out completely in French words.',
      deliverables: ['5 French time sentences covering :00, :15, :30, :45, and midi'],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'Which French phrase expresses the number 73?',
      options: ['Soixante-trois', 'Soixante-treize', 'Quatre-vingt-trois', 'Septante-dix'],
      correctIndex: 1,
      explanation: '70–79 combines soixante (60) with 10–19: 60 + 13 = soixante-treize.',
    },
    assessmentItems: [
      {
        question: 'Which French phrase expresses the number 73?',
        options: ['Soixante-trois', 'Soixante-treize', 'Quatre-vingt-trois', 'Septante-dix'],
        correctIndex: 1,
        explanation: '60 + 13 = soixante-treize.',
      },
      {
        question: 'How do you say "It is 4:15" in French?',
        options: [
          'Il est quatre heures et quart.',
          'Il est quatre heures et demie.',
          'Il est cinq heures moins le quart.',
          'Il est quatorze heures.',
        ],
        correctIndex: 0,
        explanation: '"et quart" means quarter past (:15).',
      },
      {
        question: 'Which number drops the "et" when moving from 31 to 81?',
        options: ['31', '41', '81 (quatre-vingt-un)', '51'],
        correctIndex: 2,
        explanation: '21 through 71 use "et" (e.g., trente et un), while 81 uses hyphens without "et" (quatre-vingt-un).',
      },
    ],
    lessonSummary:
      'Counting 0–100 (including base-20 patterns) and telling time with Quelle heure est-il ? equips students to handle prices, schedules, and appointments in French.',
  }),

  defineGrade7Lesson({
    id: 'fr-lesson-5',
    subjectId: 'french',
    unitId: 'fr-greetings-pronunciation',
    topicId: 'topic-fr-numbers-cal',
    topicTitle: 'Numbers, Time, Calendar & Weather',
    subtopicId: 'sub-fr-cal-weather',
    subtopicTitle: 'Days, Months, Weather & Unit 1 Dialogue Revision',
    sequenceOrder: 4,
    progressionStage: 'revision',
    standards: ['ACTFL.CM.1', 'ACTFL.CM.2'],
    title: 'Days, Months, Weather & Unit 1 Dialogue Revision',
    summary:
      'Discuss dates, days, months, seasons, and weather expressions accurately—remembering lowercase conventions—and consolidate all Unit 1 conversational skills.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'List all seven days of the week and twelve months in lowercase French.',
      'Write complete French dates cleanly ("C’est le 14 juillet" / "le 1er mai").',
      'Describe daily weather using "Quel temps fait-il ?" ("Il fait beau", "Il pleut", "Il neige") and revise Unit 1 dialogues.',
    ],
    prerequisiteKnowledge: [
      'Numbers 1–31, greetings, and basic pronunciation guides from Lessons 1–3.',
    ],
    keyVocabulary: [
      { term: 'Quel jour sommes-nous ?', definition: 'What day is it? (lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche).' },
      { term: 'le premier (1er)', definition: 'Used ONLY for the first day of every month ("le 1er mai"); all other days use cardinal numbers (le 2, le 15).' },
      { term: 'Quel temps fait-il ?', definition: 'What is the weather like? Answered with "Il fait..." or "Il pleut / Il neige".' },
      { term: 'en hiver / au printemps', definition: 'In winter / in spring (seasons: le printemps, l’été, l’automne, l’hiver).' },
    ],
    sections: [
      {
        heading: 'Days, Months & Lowercase Convention',
        paragraphs: [
          'Unlike English, French days of the week (lundi through dimanche) and months (janvier through décembre) start with a LOWERCASE letter unless beginning a sentence! Notice also that French calendars typically begin the week on lundi (Monday).',
          'To write a date, use "le + number + month": le 12 octobre (October 12). Remember ONLY the 1st of the month uses an ordinal word: le premier (1er) janvier.',
        ],
      },
      {
        heading: 'Weather Expressions & Unit 1 Conversation Review',
        paragraphs: [
          'Weather mostly uses "Il fait + adjective": Il fait beau (nice), Il fait chaud (hot), Il fait froid (cold), Il fait du vent (windy). Rain and snow are action verbs: Il pleut (It’s raining) and Il neige (It’s snowing).',
          'Unit 1 Checkpoint: Combine greeting + name + date + weather into a 6-line smooth conversation!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Formatting French Dates Cleanly',
        problem: 'Write "Monday, March 1" and "Friday, November 29" in standard French format.',
        steps: [
          'Keep day and month lowercase.',
          'Use "1er" for March 1 and cardinal "29" for November 29.',
        ],
        finalAnswer: 'lundi 1er mars ; vendredi 29 novembre.',
      },
    ],
    realWorldApplications: [
      'Travel apps and French calendars list DD/MM/YYYY order ("14/07/2026" = 14 juillet).',
      'Small talk in French cafés or classrooms regularly opens with greetings plus weather ("Bonjour ! Il fait beau aujourd’hui !").',
    ],
    commonMistakes: [
      {
        mistake: 'Capitalizing "Lundi" or "Janvier" in the middle of a sentence by English habit.',
        correction: 'Keep days and months lowercase in French!',
      },
      {
        mistake: 'Saying "Il fait pleut" instead of "Il pleut".',
        correction: 'Pleuvoir (to rain) and neiger (to snow) are full verbs: say "Il pleut" directly without "fait".',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Write today’s hypothetical date "Saturday, July 14" and describe sunny warm weather in French.',
        hint: 'samedi 14 juillet + Il fait beau et il fait chaud.',
        solution: 'Nous sommes samedi 14 juillet. Il fait beau et il fait chaud !',
      },
    ],
    independentPractice: [
      {
        prompt: 'List all 4 seasons in French (spring, summer, autumn, winter).',
        answerKey: 'le printemps, l’été, l’automne, l’hiver.',
      },
      {
        prompt: 'Why is May 1 written "le 1er mai" while May 2 is "le 2 mai"?',
        answerKey: 'Only the 1st day of a month uses the ordinal "premier" (1er); dates 2–31 use standard cardinal numbers.',
      },
      {
        prompt: 'Translate: "Il neige en janvier et il fait très froid."',
        answerKey: 'It snows in January and it is very cold.',
      },
    ],
    criticalThinkingQuestions: [
      'In numeric French dates like "04/07/2026", why does a French speaker read July 4 rather than April 7?',
    ],
    homework: {
      title: 'Unit 1 Mini-Journal: Weather & Date Log',
      instructions: 'Write a 4-day mini weather diary using French days, dates, times, and weather sentences plus one greeting.',
      deliverables: ['4 dated French weather entries with complete greetings'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which sentence is punctuated and capitalized accurately in French?',
      options: [
        'Aujourd’hui, c’est Mardi 5 Avril.',
        'Aujourd’hui, c’est mardi 5 avril.',
        'Aujourd’hui, c’est Mardi 5 avril.',
        'Aujourd’hui, c’est mardi 5er avril.',
      ],
      correctIndex: 1,
      explanation: 'Days and months are lowercase in French, and 5 uses a standard cardinal number.',
    },
    assessmentItems: [
      {
        question: 'Which sentence is punctuated and capitalized accurately in French?',
        options: [
          'Aujourd’hui, c’est Mardi 5 Avril.',
          'Aujourd’hui, c’est mardi 5 avril.',
          'Aujourd’hui, c’est Mardi 5 avril.',
          'Aujourd’hui, c’est mardi 5er avril.',
        ],
        correctIndex: 1,
        explanation: 'Both days (mardi) and months (avril) remain lowercase.',
      },
      {
        question: 'How do you say "It is raining" in French?',
        options: ['Il fait pleut', 'Il pleut', 'Il est pluie', 'C’est neige'],
        correctIndex: 1,
        explanation: 'Il pleut uses the weather verb directly.',
      },
      {
        question: 'Which season translates to "spring"?',
        options: ['l’automne', 'l’hiver', 'le printemps', 'l’été'],
        correctIndex: 2,
        explanation: 'le printemps = spring.',
      },
    ],
    lessonSummary:
      'Lowercase calendar words, date order, weather verbs, and Unit 1 polite dialogues prepare students to converse comfortably about time and daily conditions.',
  }),

  defineGrade7Lesson({
    id: 'fr-lesson-6',
    subjectId: 'french',
    unitId: 'fr-vocab-grammar',
    topicId: 'topic-fr-everyday-vocab',
    topicTitle: 'Everyday French Vocabulary in Context',
    subtopicId: 'sub-fr-family-school',
    subtopicTitle: 'Family, Friends & School Subjects Vocabulary',
    sequenceOrder: 5,
    progressionStage: 'intermediate',
    standards: ['ACTFL.CT.1'],
    title: 'Family, Friends & School Subjects Vocabulary',
    summary:
      'Introduce family members with possessive adjectives (mon/ma/mes), describe classmates, and name Grade 7 school subjects and classroom supplies.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Name immediate family terms (la mère, le père, la sœur, le frère, les grands-parents) paired with gender.',
      'Select mon, ma, or mes accurately based on the gender/number of the noun possessed.',
      'Identify Grade 7 school subjects (les mathématiques, les sciences, l’anglais, l’art, l’EPS) and supplies.',
    ],
    prerequisiteKnowledge: [
      'Understanding that French nouns have grammatical gender.',
    ],
    keyVocabulary: [
      { term: 'mon / ma / mes', definition: 'Possessive adjectives for "my": masculine/vowel-singular (mon), feminine (ma), plural (mes).' },
      { term: 'la sœur / le frère', definition: 'Sister / brother (plural: les frères et sœurs).' },
      { term: 'les matières (f.)', definition: 'School subjects (les maths, l’histoire, la musique, l’informatique).' },
      { term: 'sympathique / travailleur(-euse)', definition: 'Friendly/kind and hardworking (adjectives agree with noun gender).' },
    ],
    sections: [
      {
        heading: 'Talking About Family & Friends',
        paragraphs: [
          'In French, possessive adjectives match the NOUN BEING OWNED—not the speaker! Whether a boy or girl says "my mother," it is ALWAYS "ma mère" (feminine); "my father" is ALWAYS "mon père" (masculine); "my parents" is "mes parents" (plural).',
          'Special pronunciation rule: use "mon" instead of "ma" before any feminine singular word starting with a vowel or mute h for smooth flow—so "my friend (girl)" is "mon amie" (not *ma amie*).',
        ],
      },
      {
        heading: 'School Subjects & Describing Classes',
        paragraphs: [
          'Express preferences smoothly using J’aime (I like), J’adore (I love), or Je préfère (I prefer): « J’aime l’art et l’informatique, mais je préfère les sciences ! » Notice how school subjects in French almost always keep their definite article (le français, la musique, l’EPS = PE).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Matching Mon / Ma / Mes Correctly',
        problem: 'Fill in "my" for: ____ sœur, ____ cahier (m.), ____ amie (f.), ____ livres (pl.).',
        steps: [
          'sœur is feminine → ma sœur.',
          'cahier (notebook) is masculine → mon cahier.',
          'amie is feminine BUT begins with vowel a → mon amie!',
          'livres is plural → mes livres.',
        ],
        finalAnswer: 'ma sœur, mon cahier, mon amie, mes livres.',
      },
    ],
    realWorldApplications: [
      'Writing host-family exchange letters requires introducing family members, ages, and favorite subjects clearly.',
      'Navigating school timetables in French-speaking regions uses "l’emploi du temps".',
    ],
    commonMistakes: [
      {
        mistake: 'Choosing "mon" or "ma" based on whether the speaker is a boy or girl.',
        correction: 'Match the grammatical gender of the noun itself: Marie says "mon frère", Léo says "ma sœur".',
      },
      {
        mistake: 'Dropping the article after aimer ("J’aime français").',
        correction: 'Keep the definite article with general likes: "J’aime le français."',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Write two French sentences naming one school subject you love and one family member’s personality trait.',
        hint: 'J’adore + definite article + subject; Mon/Ma + family noun + est + adjective.',
        solution: 'J’adore les mathématiques. Ma sœur est très créative et sympathique !',
      },
    ],
    independentPractice: [
      {
        prompt: 'Choose mon, ma, or mes: ____ école (f. starts with vowel), ____ stylo (m.), ____ copains (pl.).',
        answerKey: 'mon école, mon stylo, mes copains.',
      },
      {
        prompt: 'Name three school subjects in French with their articles.',
        answerKey: 'les sciences, l’histoire, l’art (or le français, la musique, les mathématiques).',
      },
      {
        prompt: 'How does the adjective "intelligent" change when describing "ma sœur"?',
        answerKey: 'Add -e for feminine agreement: intelligente.',
      },
    ],
    criticalThinkingQuestions: [
      'Why does French switch "ma amie" to "mon amie" when spoken aloud? How does that compare to English "a apple" vs. "an apple"?',
    ],
    homework: {
      title: 'My Family & Schedule Profile in French',
      instructions: 'Write 5 simple sentences introducing 2 family members and listing 3 of your Grade 7 classes using mon/ma/mes and aimer/préférer.',
      deliverables: ['5 grammatically matched French sentences with English translations'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which phrase correctly translates "my best friend (female)" smoothly in French?',
      options: ['ma amie', 'mon amie', 'mes amie', 'ton amie'],
      correctIndex: 1,
      explanation: 'Before feminine singular nouns beginning with a vowel, "mon" replaces "ma" to avoid an awkward vowel clash.',
    },
    assessmentItems: [
      {
        question: 'Which phrase correctly translates "my friend (female)" smoothly in French?',
        options: ['ma amie', 'mon amie', 'mes amie', 'ton amie'],
        correctIndex: 1,
        explanation: '"mon" is used before vowel-initial feminine singular nouns.',
      },
      {
        question: 'Which word correctly means "my notebooks" (plural)?',
        options: ['mon cahiers', 'ma cahiers', 'mes cahiers', 'le cahiers'],
        correctIndex: 2,
        explanation: 'All plural nouns use "mes" for "my".',
      },
      {
        question: 'Which sentence correctly expresses liking music in French?',
        options: ['J’aime musique.', 'J’aime la musique.', 'Je suis la musique.', 'J’ai la musique.'],
        correctIndex: 1,
        explanation: 'Verbs of preference (aimer, adorer) take le/la/l’/les before general nouns.',
      },
    ],
    lessonSummary:
      'Family and school subject vocabulary comes alive when paired with noun-matched possessives (mon/ma/mes) and definite articles after verbs of preference.',
  }),

  defineGrade7Lesson({
    id: 'fr-lesson-7',
    subjectId: 'french',
    unitId: 'fr-vocab-grammar',
    topicId: 'topic-fr-everyday-vocab',
    topicTitle: 'Everyday French Vocabulary in Context',
    subtopicId: 'sub-fr-food-hobbies',
    subtopicTitle: 'Food, Café Ordering, Sports & Hobbies',
    sequenceOrder: 6,
    progressionStage: 'intermediate',
    standards: ['ACTFL.CT.1'],
    title: 'Food, Café Ordering, Sports & Hobbies',
    summary:
      'Order snacks politely in a French café using "Je voudrais", talk about weekend hobbies with faire/jouer, and apply partitive articles (du, de la, de l’, des).',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Order food and drinks politely using "Je voudrais..." and "L’addition, s’il vous plaît."',
      'Use partitive articles (du, de la, de l’, des) for unspecified amounts of food ("some bread", "some water").',
      'Distinguish "jouer à" (team/racket sports) from "faire de" (individual sports/activities like swimming or art).',
    ],
    prerequisiteKnowledge: [
      'Gendered articles (le/la/l’/les) and polite French expressions (s’il vous plaît, merci).',
    ],
    keyVocabulary: [
      { term: 'Je voudrais...', definition: 'I would like... (the gold-standard polite ordering phrase in cafés).' },
      { term: 'du / de la / de l’ / des', definition: 'Partitive articles meaning "some" (du pain, de la confiture, de l’eau, des frites).' },
      { term: 'jouer à (au / à la / aux)', definition: 'To play a game or sport (jouer au badminton, jouer au tennis de table).' },
      { term: 'faire de (du / de la / de l’)', definition: 'To do an activity (faire de la natation, faire du vélo, faire de l’art).' },
    ],
    sections: [
      {
        heading: 'Ordering Politely & Saying "Some" (Partitives)',
        paragraphs: [
          'In a French bakery or café, replace blunt "Je veux" ("I want") with polite « Bonjour ! Je voudrais un croissant et du chocolat chaud, s’il vous plaît. » When expressing an unspecified amount of food or drink ("some water", "some cheese"), combine de + definite article: de + le = DU (du fromage), de + la = DE LA (de la salade), de + l’ = DE L’ (de l’eau), and de + les = DES (des fruits).',
        ],
      },
      {
        heading: 'Sports & Weekend Hobbies (Jouer à vs. Faire de)',
        paragraphs: [
          'Notice how French splits activities cleanly: games with balls, rackets, or boards mostly pair with JOUER À (je joue au badminton, je joue au football), whereas individual athletic or artistic pursuits pair with FAIRE DE (je fais de la natation = swimming, je fais de la musique = playing/practicing music).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Ordering Lunch & Asking the Bill',
        problem: 'Assemble a polite café order for one cheese sandwich, some water, and the bill.',
        steps: [
          'Open with "Bonjour, Monsieur/Madame !"',
          'Order politely: "Je voudrais un sandwich au fromage et de l’eau minérale, s’il vous plaît."',
          'Close after eating: "L’addition, s’il vous plaît. Merci beaucoup !"',
        ],
        finalAnswer: 'Warm greeting → Je voudrais + partitive/indefinite article + s’il vous plaît → L’addition.',
      },
    ],
    realWorldApplications: [
      'Ordering safely in French-speaking cafés requires knowing allergen nouns and polite "Je voudrais" requests.',
      'Grade 7 PE units (badminton, table tennis, swimming) translate straight into French hobby dialogues!',
    ],
    commonMistakes: [
      {
        mistake: 'Writing "de le pain" or "de les frites" without contracting.',
        correction: 'de + le MUST contract to "du", and de + les MUST contract to "des"!',
      },
      {
        mistake: 'Using "Je veux" at a café counter.',
        correction: '"Je veux" sounds demanding; always choose "Je voudrais" ("I would like").',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Choose the right "some" article: ___ pain (m.), ___ pomme (f. whole count? wait: use indefinite une! vs. ___ confiture f.), ___ eau (f. vowel).',
        hint: 'du (m.), de la (f.), de l’ (vowel).',
        solution: 'du pain, de la confiture, de l’eau.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Complete politely: "Bonjour ! ___ une limonade, ___."',
        answerKey: 'Je voudrais ... s’il vous plaît.',
      },
      {
        prompt: 'Which preposition pairs with "jouer" for sports like badminton or soccer?',
        answerKey: 'à (contracted to au before masculine sports: jouer au badminton).',
      },
      {
        prompt: 'Translate: "Le week-end, je fais de la natation."',
        answerKey: 'On the weekend, I go swimming.',
      },
    ],
    criticalThinkingQuestions: [
      'When do you ask for "une pomme" (indefinite article) vs. "de la confiture" (partitive article)?',
    ],
    homework: {
      title: 'Café Menu & Weekend Hobby Dialogue',
      instructions: 'Design a 4-item French café menu with Euro prices (€) and write a 4-line ordering dialogue plus 2 sentences about your favorite sport/hobby.',
      deliverables: ['1 mini French café menu', '4-line café script + 2 hobby sentences'],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'Which phrase is the most polite, natural way to order at a French bakery or café?',
      options: ['Donne-moi un pain.', 'Je voudrais un croissant, s’il vous plaît.', 'Je prends ça maintenant.', 'Combien croissant ?'],
      correctIndex: 1,
      explanation: '"Je voudrais ... s’il vous plaît" is the standard courteous way to place an order.',
    },
    assessmentItems: [
      {
        question: 'Which phrase is the most polite, natural way to order at a French bakery or café?',
        options: ['Donne-moi un pain.', 'Je voudrais un croissant, s’il vous plaît.', 'Moi un pain.', 'Je veux ça.'],
        correctIndex: 1,
        explanation: '"Je voudrais" ("I would like") + "s’il vous plaît" shows polite etiquette.',
      },
      {
        question: 'How do "de" and "le" contract when saying "some cheese" (fromage, m.)?',
        options: ['de le fromage', 'des fromage', 'du fromage', 'de l’ fromage'],
        correctIndex: 2,
        explanation: 'de + le always contracts to "du".',
      },
      {
        question: 'How do you ask for the check/bill at the end of a café meal?',
        options: ['L’addition, s’il vous plaît.', 'Au revoir !', 'Quel temps ?', 'C’est combien heures ?'],
        correctIndex: 0,
        explanation: '"L’addition, s’il vous plaît" politely requests the check.',
      },
    ],
    lessonSummary:
      'Polite café phrasing ("Je voudrais"), mandatory de-contractions (du/de la/de l’/des), and jouer à vs. faire de prepare students for authentic food and leisure conversations.',
  }),

  defineGrade7Lesson({
    id: 'fr-lesson-2',
    subjectId: 'french',
    unitId: 'fr-vocab-grammar',
    topicId: 'topic-fr-core-grammar',
    topicTitle: 'Articles, Present Tense Verbs & Questions',
    subtopicId: 'sub-fr-articles-etre',
    subtopicTitle: 'Everyday Vocabulary, Gendered Articles & Être / Avoir',
    sequenceOrder: 7,
    progressionStage: 'intermediate',
    standards: ['ACTFL.CT.1', 'ACTFL.LG.1'],
    title: 'Everyday Vocabulary, Gendered Articles & Être / Avoir',
    summary:
      'Master masculine/feminine definite and indefinite articles and conjugate French’s two powerhouse irregular verbs—être (to be) and avoir (to have)—across all pronouns.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Choose le, la, l’, les (definite) and un, une, des (indefinite) based on noun gender, starting sound, and number.',
      'Conjugate être (to be) and avoir (to have) accurately across je, tu, il/elle/on, nous, vous, ils/elles.',
      'Build accurate sentences stating identity, descriptions, belongings, and age.',
    ],
    prerequisiteKnowledge: [
      'Basic subject nouns and singular/plural meanings.',
    ],
    keyVocabulary: [
      { term: 'le / la / l’ / les', definition: 'Definite articles ("the"): masc., fem., vowel/mute h, and plural.' },
      { term: 'un / une / des', definition: 'Indefinite articles ("a/an/some"): masc., fem., and plural.' },
      { term: 'être (je suis, tu es, il est, nous sommes, vous êtes, ils sont)', definition: 'To be — used for identity, origin, adjectives, and professions.' },
      { term: 'avoir (j’ai, tu as, il a, nous avons, vous avez, ils ont)', definition: 'To have — used for ownership AND expressing age (J’ai treize ans).' },
    ],
    sections: [
      {
        heading: 'Definite vs. Indefinite Articles',
        paragraphs: [
          'Every French noun belongs to a grammatical gender: masculine (le livre = the book, un stylo = a pen) or feminine (la table = the table, une gomme = an eraser). Before any singular vowel or mute h, BOTH le and la drop their vowel to become l’ (l’école, l’ordinateur). In the plural, ALL genders share "les" (the) and "des" (some).',
        ],
      },
      {
        heading: 'Mastering Être & Avoir Across All Pronouns',
        paragraphs: [
          'Être (to be) and avoir (to have) appear in nearly every French conversation. Notice two critical idioms: French uses AVOIR—never être—to state age (« J’ai treize ans » = I am 13) and physical feelings like hunger/thirst (« J’ai faim » = I’m hungry). Meanwhile, use ÊTRE for personality traits and identity (« Nous sommes élèves »).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Selecting Between Être and Avoir',
        problem: 'Complete: (1) Tu ___ un sac à dos ? (2) Vous ___ très sympathiques. (3) Elle ___ douze ans.',
        steps: [
          '(1) Ownership of backpack → avoir (tu as).',
          '(2) Adjective description → être (vous êtes).',
          '(3) Age → ALWAYS avoir (elle a).',
        ],
        finalAnswer: '1. Tu as ; 2. Vous êtes ; 3. Elle a.',
      },
    ],
    realWorldApplications: [
      'Almost all French past-tense expressions later in Grade 8 use avoir or être as helper verbs—mastering them now unlocks intermediate French.',
      'Checking dictionary labels (n.m. / n.f.) ensures adjectives and articles match correctly.',
    ],
    commonMistakes: [
      {
        mistake: 'Translating "I am 13" literally as "Je suis treize ans."',
        correction: 'French expresses age with avoir: "J’ai treize ans."',
      },
      {
        mistake: 'Forgetting to shorten "je ai" into "j’ai".',
        correction: 'je ALWAYS contracts to j’ before a vowel sound!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Fill in plural forms: (a) ___ livres (the books); (b) Nous ___ prêts (we are ready); (c) Ils ___ deux sœurs (they have).',
        hint: 'les / sommes / ont.',
        solution: '(a) les livres ; (b) Nous sommes prêts ; (c) Ils ont deux sœurs.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Give the full 6-pronoun conjugation of être (je through ils/elles).',
        answerKey: 'je suis, tu es, il/elle/on est, nous sommes, vous êtes, ils/elles sont.',
      },
      {
        prompt: 'Which article means "a/an" before a feminine singular noun like "classe"?',
        answerKey: 'une (une classe).',
      },
      {
        prompt: 'Translate cleanly: "We have a math book." (livre = m.)',
        answerKey: 'Nous avons un livre de maths.',
      },
    ],
    criticalThinkingQuestions: [
      'Why do you think learning each noun WITH its article (saying "la table", not just "table") prevents grammar errors later?',
    ],
    homework: {
      title: 'Être & Avoir Mastery Grid + 6 Original Sentences',
      instructions: 'Write both verb charts completely from memory, then compose 3 sentences with être and 3 with avoir (including age).',
      deliverables: ['Complete être/avoir conjugation charts', '6 translated personal French sentences'],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'How do you say "I am thirteen years old" naturally in French?',
      options: ['Je suis treize ans.', 'J’ai treize ans.', 'Tu as treize ans.', 'Il est treize ans.'],
      correctIndex: 1,
      explanation: 'French uses avoir (j’ai = I have) to state age: "J’ai treize ans."',
    },
    assessmentItems: [
      {
        question: 'How do you say "I am thirteen years old" naturally in French?',
        options: ['Je suis treize ans.', 'J’ai treize ans.', 'Tu as treize ans.', 'Il est treize ans.'],
        correctIndex: 1,
        explanation: 'Age always uses avoir in French.',
      },
      {
        question: 'Which plural indefinite article translates "some pencils" (crayons, m. pl.)?',
        options: ['un crayons', 'les crayons', 'des crayons', 'l’ crayons'],
        correctIndex: 2,
        explanation: '"des" is the plural indefinite article ("some"), while "les" means "the".',
      },
      {
        question: 'What is the correct "nous" form of être?',
        options: ['nous avons', 'nous êtes', 'nous sommes', 'nous sont'],
        correctIndex: 2,
        explanation: 'nous sommes = we are.',
      },
    ],
    lessonSummary:
      'Gendered articles (le/la/l’/les and un/une/des) combined with complete mastery of être and avoir form the backbone of French sentence structure.',
  }),

  defineGrade7Lesson({
    id: 'fr-lesson-8',
    subjectId: 'french',
    unitId: 'fr-vocab-grammar',
    topicId: 'topic-fr-core-grammar',
    topicTitle: 'Articles, Present Tense Verbs & Questions',
    subtopicId: 'sub-fr-er-neg-rev',
    subtopicTitle: 'Regular -er Verbs, Negation (ne...pas) & Unit 2 Revision',
    sequenceOrder: 8,
    progressionStage: 'revision',
    standards: ['ACTFL.LG.1'],
    title: 'Regular -er Verbs, Negation & Unit 2 Revision',
    summary:
      'Conjugate hundreds of regular -er verbs in the present tense, build negative sentences using ne...pas, ask yes/no questions with est-ce que, and review Unit 2.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Drop -er and add the six present endings (-e, -es, -e, -ons, -ez, -ent) accurately.',
      'Wrap conjugated verbs cleanly in ne...pas (or n’...pas before vowels) to express negation.',
      'Form yes/no questions using rising intonation and "Est-ce que..." while consolidating all Unit 2 grammar.',
    ],
    prerequisiteKnowledge: [
      'Pronouns (je through ils/elles) and verb conjugations for être and avoir.',
    ],
    keyVocabulary: [
      { term: '-er Verb Endings', definition: '-e (je), -es (tu), -e (il/elle), -ons (nous), -ez (vous), -ent (ils/elles — always silent!).' },
      { term: 'ne ... pas', definition: 'The two-part negative sandwich placed tightly around the conjugated verb ("Je n’aime pas...").' },
      { term: 'Est-ce que... ?', definition: 'A handy question starter placed before a normal statement to turn it into a yes/no question.' },
      { term: 'Silent -ent Ending', definition: 'In third-person plural verbs ("ils parlent"), -ent is completely silent—never pronounced like an "nt"!' },
    ],
    sections: [
      {
        heading: 'The -er Verb Pattern Unlocks Hundreds of Verbs',
        paragraphs: [
          'Over 80% of French verbs end in -er (parler, aimer, écouter, étudier, chanter, jouer). Take the stem by removing -er (parl-) and attach: je parlE, tu parlES, il/elle parlE, nous parlONS, vous parlEZ, ils/elles parlENT. Notice that je, tu, il/elle, and ils/elles ALL sound identical aloud ("parl")!',
        ],
      },
      {
        heading: 'Ne...Pas Negation & Asking Questions',
        paragraphs: [
          'Wrap ne before the verb and pas right after it: « Marie parle français » becomes « Marie ne parle pas espagnol ». Before a vowel, ne contracts to n’: « Je n’étudie pas le dimanche ». Also note: after a negative verb, un/une/du/de la/des usually become simple "de" (« Je n’ai pas de stylo »).',
          'Ask clear questions easily by putting "Est-ce que" (or "Est-ce qu’" before a vowel) at the front: « Est-ce que tu joues au tennis ? »',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Transforming Affirmative → Negative → Question',
        problem: 'Take "Tu écoutes la radio." Make it negative AND turn it into an Est-ce que question.',
        steps: [
          'Negative: wrap ne (contracted to n’ before vowel é) + pas around écoutes → "Tu n’écoutes pas la radio."',
          'Question: place "Est-ce que" at the start → "Est-ce que tu écoutes la radio ?"',
        ],
        finalAnswer: 'Neg: Tu n’écoutes pas la radio. Q: Est-ce que tu écoutes la radio ?',
      },
    ],
    realWorldApplications: [
      'Learning one -er conjugation rule instantly lets students talk about studying, listening, eating, dancing, swimming, and playing.',
      'Correct negation prevents misunderstandings when ordering food or describing allergies ("Je ne mange pas de noix").',
    ],
    commonMistakes: [
      {
        mistake: 'Pronouncing "-ent" at the end of "ils parlent" or "elles aiment".',
        correction: 'In French verbs, the third-person plural "-ent" is 100% silent ("parl", "em").',
      },
      {
        mistake: 'Putting "pas" before the verb or forgetting "ne".',
        correction: 'In written standard French, both halves hug the conjugated verb: ne + [verb] + pas.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Conjugate "étudier" (to study) for je, nous, and ils.',
        hint: 'Stem = étudi-; keep i before -e, -ons, -ent!',
        solution: 'j’étudie, nous étudions, ils étudient.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Make negative: "J’ai un crayon." (Remember what happens to "un" after ne...pas!)',
        answerKey: 'Je n’ai pas de crayon.',
      },
      {
        prompt: 'Turn into a polite Est-ce que question: "Vous parlez français."',
        answerKey: 'Est-ce que vous parlez français ?',
      },
      {
        prompt: 'Which two pronouns add -ons and -ez to -er verbs?',
        answerKey: 'nous (-ons) and vous (-ez).',
      },
    ],
    criticalThinkingQuestions: [
      'Since je parle, tu parles, il parle, and ils parlent all sound identical when spoken aloud, why do subject pronouns NEVER get omitted in French?',
    ],
    homework: {
      title: 'Unit 2 Complete French Pen-Pal Letter',
      instructions: 'Write an 8-sentence Grade 7 pen-pal note using: greeting, name/age (avoir), description (être), 2 -er verbs, 1 negative sentence, and 1 question.',
      deliverables: ['1 cohesive 8-sentence French letter + English check key'],
      estimatedMinutes: 20,
    },
    reviewCheck: {
      question: 'Which sentence correctly turns "Elle aime les maths" into a negative sentence?',
      options: [
        'Elle aime ne pas les maths.',
        'Elle n’aime pas les maths.',
        'Elle ne pas aime les maths.',
        'Elle aime pas de maths.',
      ],
      correctIndex: 1,
      explanation: 'ne contracts to n’ before the vowel in "aime", and "pas" sits immediately after the conjugated verb.',
    },
    assessmentItems: [
      {
        question: 'Which sentence correctly turns "Elle aime les maths" into a negative sentence?',
        options: [
          'Elle aime ne pas les maths.',
          'Elle n’aime pas les maths.',
          'Elle ne pas aime les maths.',
          'Elle pas n’aime les maths.',
        ],
        correctIndex: 1,
        explanation: 'n’ + conjugated verb + pas forms standard negation.',
      },
      {
        question: 'What is the correct ending for regular -er verbs with "nous"?',
        options: ['-e', '-es', '-ons', '-ez'],
        correctIndex: 2,
        explanation: 'nous pairs with -ons (nous parlons).',
      },
      {
        question: 'In "Les élèves chantent", how is "-ent" pronounced at the end of "chantent"?',
        options: ['Like "ont"', 'Like "ent" in tent', 'Completely silent', 'Like "ay"'],
        correctIndex: 2,
        explanation: 'Third-person plural verb ending -ent is always silent.',
      },
    ],
    lessonSummary:
      'Unit 2 completes Grade 7 foundational French with regular -er conjugation, ne...pas negation, Est-ce que questions, and everyday family/food/hobby fluency.',
  }),
];
