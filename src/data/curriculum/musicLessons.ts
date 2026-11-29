import type { Lesson } from '../../types/study';
import { defineGrade7Lesson } from './lessonBuilder';

export const MUSIC_GRADE7_LESSONS: Lesson[] = [
  defineGrade7Lesson({
    id: 'music-lesson-1',
    subjectId: 'music',
    unitId: 'music-notation-rhythm',
    topicId: 'topic-music-pitch-staff',
    topicTitle: 'Pitch Reading, Clefs & Major Scales',
    subtopicId: 'sub-music-rhythm-meter',
    subtopicTitle: 'Rhythm, Meter & Notation Basics',
    sequenceOrder: 1,
    progressionStage: 'beginner',
    standards: ['NAfME.MU.Cr1', 'NAfME.MU.Pr4'],
    title: 'Rhythm, Meter & Notation Basics',
    summary:
      'Read whole, half, quarter, and eighth note durations, decode common time signatures, and name pitches smoothly on the treble clef staff.',
    difficulty: 'foundational',
    estimatedMinutes: 14,
    learningObjectives: [
      'Count whole, half, quarter, and eighth notes and rests accurately in 4/4, 3/4, and 2/4 time.',
      'Explain the meaning of both top and bottom numbers in a simple time signature.',
      'Identify notes across lines, spaces, and first ledger lines on the treble clef staff.',
    ],
    prerequisiteKnowledge: [
      'Ability to clap or tap along with a steady pulse.',
      'Familiarity with the musical alphabet repeating cleanly from A through G.',
    ],
    keyVocabulary: [
      { term: 'Time Signature', definition: 'Stacked numbers at the start of a piece: top = beats per measure; bottom = note value receiving one beat.' },
      { term: 'Measure (Bar)', definition: 'One rhythmic grouping bounded by vertical bar lines on a staff.' },
      { term: 'Treble Clef', definition: 'The G clef curving around the second line (G), used for higher voices and instruments like flute and violin.' },
      { term: 'Ledger Line', definition: 'Short horizontal extension lines added above or below the 5-line staff for extra notes like Middle C.' },
    ],
    sections: [
      {
        heading: 'Counting Beats & Reading Note Values',
        paragraphs: [
          'In 4/4 time (also called common time), each measure holds 4 beats and the quarter note equals 1 beat. A whole note sustains 4 beats, a half note lasts 2 beats, and two beamed eighth notes divide 1 beat evenly ("1-and").',
          'Equally important are rests—measured moments of silence matching each note duration. Counting quietly ("1, 2, 3, 4") keeps ensembles synchronized across both sound and silence.',
        ],
      },
      {
        heading: 'Navigating Pitch on the Treble Staff',
        paragraphs: [
          'A standard staff contains 5 lines and 4 spaces counted from bottom to top. In the treble clef, spaces spell F-A-C-E upward, while lines spell E-G-B-D-F. Stepping one ledger line below the staff lands squarely on Middle C.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Completing a 4/4 Rhythm Measure',
        problem: 'A 4/4 measure contains 1 half note and 2 eighth notes. What single rest finishes the measure cleanly?',
        steps: [
          'Half note = 2 beats.',
          'Two eighth notes = 1/2 + 1/2 = 1 beat.',
          'Total so far = 3 beats; 4 - 3 = 1 beat missing.',
        ],
        finalAnswer: '1 quarter rest (1 beat) completes the 4-beat measure.',
      },
      {
        title: 'Naming High & Low Treble Notes',
        problem: 'Identify the pitches sitting on Treble Space 3 and Treble Line 5.',
        steps: [
          'Count spaces from bottom: 1=F, 2=A, 3=C, 4=E → Space 3 is C.',
          'Count lines from bottom: 1=E, 2=G, 3=B, 4=D, 5=F → Line 5 is F.',
        ],
        finalAnswer: 'Space 3 = C; Line 5 = F.',
      },
    ],
    realWorldApplications: [
      'School band and choir sight-readers instantly convert time signatures and treble staves into sound during rehearsals.',
      'Digital Audio Workstations (DAWs) and beat sequencers divide bars into 4/4 grids directly modeled on staff notation.',
    ],
    commonMistakes: [
      {
        mistake: 'Treating the bottom number "4" in 3/4 time as meaning "4 beats per measure."',
        correction: 'The TOP number counts beats per measure (3); the bottom 4 identifies the quarter note as the 1-beat unit.',
      },
      {
        mistake: 'Counting staff lines from top to bottom instead of bottom to top.',
        correction: 'Always number lines 1 through 5 upward from the bottom line because higher positions represent higher pitches.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Write counting syllables under a 4/4 bar containing: Quarter, Two Eighths, Quarter, Quarter.',
        hint: 'Subdivide the second beat with "2 &".',
        solution: '1 | 2 & | 3 | 4.',
      },
    ],
    independentPractice: [
      {
        prompt: 'In 3/4 time, how many quarter-note beats fit inside every full measure?',
        answerKey: '3 quarter-note beats per measure.',
      },
      {
        prompt: 'Spell the 4 treble clef spaces from bottom to top.',
        answerKey: 'F - A - C - E.',
      },
      {
        prompt: 'How many eighth notes equal the duration of one whole note?',
        answerKey: '8 eighth notes (4 beats ÷ 0.5 beats each = 8).',
      },
    ],
    criticalThinkingQuestions: [
      'Why does the same rhythmic pattern feel different when barred in 3/4 waltz meter versus 4/4 march meter?',
    ],
    homework: {
      title: 'Two-Bar Treble Rhythm & Pitch Composition',
      instructions: 'Draw a 5-line treble staff in 4/4 time, compose two full measures using whole/half/quarter/eighth notes, and label every letter name beneath the notes.',
      deliverables: ['8 labeled beats across 2 valid measures on a treble staff'],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'In 4/4 time, how many quarter-note beats equal one half note plus two quarter notes?',
      options: ['2 beats', '3 beats', '4 beats', '6 beats'],
      correctIndex: 2,
      explanation: 'One half note (2 beats) + two quarter notes (1 + 1 = 2 beats) equals 4 beats.',
    },
    assessmentItems: [
      {
        question: 'In 4/4 time, how many quarter-note beats equal one half note plus two quarter notes?',
        options: ['2 beats', '3 beats', '4 beats', '6 beats'],
        correctIndex: 2,
        explanation: 'One half note (2 beats) + two quarter notes (2 beats) equals 4 beats.',
      },
      {
        question: 'Which pitch sits in the second space from the bottom of the treble clef staff?',
        options: ['F', 'A', 'C', 'E'],
        correctIndex: 1,
        explanation: 'Treble spaces from bottom to top spell F-A-C-E, making Space 2 equal to A.',
      },
      {
        question: 'In a 2/4 time signature, what does the top number 2 indicate?',
        options: [
          'Two lines on the staff',
          'Two beats in every measure',
          'Half note gets two beats',
          'Play twice as loud',
        ],
        correctIndex: 1,
        explanation: 'The top number always specifies how many beats belong in each measure.',
      },
    ],
    lessonSummary:
      'Understanding note/rest durations, simple time signatures, and treble clef line-space positions unlocks accurate rhythm counting and pitch reading.',
  }),

  defineGrade7Lesson({
    id: 'music-lesson-3',
    subjectId: 'music',
    unitId: 'music-notation-rhythm',
    topicId: 'topic-music-pitch-staff',
    topicTitle: 'Pitch Reading, Clefs & Major Scales',
    subtopicId: 'sub-music-bass-scales',
    subtopicTitle: 'Bass Clef, Accidentals, Intervals & Major Scales',
    sequenceOrder: 2,
    progressionStage: 'intermediate',
    standards: ['NAfME.MU.Cr1'],
    title: 'Bass Clef, Accidentals, Intervals & Major Scales',
    summary:
      'Read low-register bass clef pitches, apply sharps/flats/naturals, measure melodic intervals, and construct major scales with whole- and half-step formulas.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Identify lines (G-B-D-F-A) and spaces (A-C-E-G) cleanly on the bass clef staff.',
      'Explain how sharp (#), flat (♭), and natural (♮) accidentals alter pitch within a measure.',
      'Build C Major and G Major scales using the W-W-H-W-W-W-H step pattern.',
    ],
    prerequisiteKnowledge: [
      'Reading treble clef letter names A–G and knowing Middle C.',
    ],
    keyVocabulary: [
      { term: 'Bass Clef', definition: 'The F clef whose two dots straddle Line 4 (F), used for cello, tuba, bassoon, and left-hand piano.' },
      { term: 'Accidental', definition: 'A sharp (# = half step up), flat (♭ = half step down), or natural (♮) symbol placed before a note.' },
      { term: 'Half Step / Whole Step', definition: 'The smallest keyboard distance between two adjacent keys (half step), or two half steps combined (whole step).' },
      { term: 'Major Scale Formula', definition: 'The fixed sequence of intervals producing a bright Do-Re-Mi scale: Whole-Whole-Half-Whole-Whole-Whole-Half.' },
    ],
    sections: [
      {
        heading: 'Bass Clef & The Grand Staff',
        paragraphs: [
          'Bass instruments and low choir voices read the bass clef. From bottom to top, bass lines spell G-B-D-F-A ("Good Burritos Don’t Fall Apart") and spaces spell A-C-E-G ("All Cows Eat Grass"). When treble and bass staves join with a brace, Middle C sits squarely on the ledger line right between them.',
        ],
      },
      {
        heading: 'Accidentals & Building Major Scales',
        paragraphs: [
          'A sharp (#) raises a pitch one half step; a flat (♭) lowers it one half step; a natural (♮) cancels any prior sharp or flat. Accidentals stay active for the rest of that measure on the same line/space, then reset at the bar line.',
          'Every major scale follows W-W-H-W-W-W-H. Starting on C requires zero sharps or flats (C-D-E-F-G-A-B-C) because natural half steps already occur between E–F and B–C! Starting on G requires raising F to F# so the seventh step lands a half step below top G.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Constructing a G Major Scale',
        problem: 'Apply W-W-H-W-W-W-H starting on G to discover why G Major has one sharp.',
        steps: [
          'G + W = A; A + W = B; B + H = C.',
          'C + W = D; D + W = E.',
          'E + W must span two half steps: E → F is only 1 half step, so raise F to F#!',
          'F# + H = G cleanly.',
        ],
        finalAnswer: 'G - A - B - C - D - E - F# - G.',
      },
    ],
    realWorldApplications: [
      'Pianists read treble and bass clefs simultaneously across the Grand Staff.',
      'Songwriters transpose melodies higher or lower for different singers while preserving the identical W-W-H-W-W-W-H intervals.',
    ],
    commonMistakes: [
      {
        mistake: 'Using treble mnemonic F-A-C-E on a bass clef staff.',
        correction: 'Check the clef symbol at the start of every line first—bass spaces are A-C-E-G!',
      },
      {
        mistake: 'Forgetting to carry an accidental to the second identical note inside the same measure.',
        correction: 'An accidental governs the same staff line/space until the next bar line.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Find the bass clef note names for Space 2 and Line 4.',
        hint: 'Bass spaces = A-C-E-G; Bass lines = G-B-D-F-A.',
        solution: 'Space 2 = C; Line 4 = F (marked by the two clef dots).',
      },
    ],
    independentPractice: [
      {
        prompt: 'Between which two natural white-key letter pairs does a half step occur naturally without sharps or flats?',
        answerKey: 'Between E & F and between B & C.',
      },
      {
        prompt: 'List the pitches of an F Major scale (starting on F, using B♭ to satisfy W-W-H-W-W-W-H).',
        answerKey: 'F - G - A - B♭ - C - D - E - F.',
      },
      {
        prompt: 'What happens to a F# accidental once music crosses into the next measure?',
        answerKey: 'Unless F# is also in the key signature, the bar line cancels the accidental back to F natural.',
      },
    ],
    criticalThinkingQuestions: [
      'Why does C Major sound bright on any instrument yet use no black keys on a piano, while D Major needs two sharps?',
    ],
    homework: {
      title: 'Grand Staff & Major Scale Builder Worksheet',
      instructions: 'Write out all 5 bass lines and 4 bass spaces, plus construct C Major and G Major ascending scales labeled with W and H.',
      deliverables: ['1 labeled bass clef reference chart', '2 step-labeled Major scales (C and G)'],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'Which accidental must be added to build a true G Major scale?',
      options: ['B♭', 'C#', 'F#', 'G♭'],
      correctIndex: 2,
      explanation: 'Raising F to F# preserves the Whole step from E to step 7 and Half step from step 7 up to G.',
    },
    assessmentItems: [
      {
        question: 'Which accidental must be added to build a true G Major scale?',
        options: ['B♭', 'C#', 'F#', 'G♭'],
        correctIndex: 2,
        explanation: 'F# satisfies the W-W-H-W-W-W-H interval sequence from G.',
      },
      {
        question: 'What pitch sits on Bass Clef Line 4 between the two clef dots?',
        options: ['G', 'F', 'C', 'D'],
        correctIndex: 1,
        explanation: 'The bass clef is also called the F clef because its dots frame Line 4 (F).',
      },
      {
        question: 'Which accidental cancels a sharp or flat previously written in the same measure?',
        options: ['Natural (♮)', 'Double bar', 'Fermata', 'Slur'],
        correctIndex: 0,
        explanation: 'A natural sign restores the note to its unaltered letter pitch.',
      },
    ],
    lessonSummary:
      'Bass clef reading, accidentals, and the W-W-H-W-W-W-H major scale formula expand music literacy across low and high registers and keys.',
  }),

  defineGrade7Lesson({
    id: 'music-lesson-4',
    subjectId: 'music',
    unitId: 'music-notation-rhythm',
    topicId: 'topic-music-rhythm-sub',
    topicTitle: 'Subdivision, Compound Meter & Sight-Reading',
    subtopicId: 'sub-music-syncopation',
    subtopicTitle: 'Dotted Rhythms, Ties, Sixteenth Notes & Syncopation',
    sequenceOrder: 3,
    progressionStage: 'intermediate',
    standards: ['NAfME.MU.Pr4'],
    title: 'Dotted Rhythms, Ties, Sixteenth Notes & Syncopation',
    summary:
      'Subdivide beats into four sixteenth notes, calculate dotted note and tie durations, and feel rhythmic energy in syncopated grooves.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Calculate the exact value of dotted half, dotted quarter, and tied note values.',
      'Count four even sixteenth notes ("1 e & a") inside a single quarter-note beat.',
      'Recognize and clap syncopated rhythms accenting weak beats or off-beats.',
    ],
    prerequisiteKnowledge: [
      'Solid counting of quarter, half, whole, and eighth notes in 4/4 and 3/4 time.',
    ],
    keyVocabulary: [
      { term: 'Augmentation Dot', definition: 'A dot after a note that adds HALF of that note’s original duration (dotted half = 2 + 1 = 3 beats).' },
      { term: 'Tie', definition: 'A curved line connecting two notes of the SAME pitch to combine their durations into one unbroken sound.' },
      { term: 'Sixteenth Notes', definition: 'Notes with two beams/flags subdividing one quarter beat into four equal sounds ("1 e & a").' },
      { term: 'Syncopation', definition: 'Deliberately accenting an unexpected weak beat or "and" off-beat rather than beats 1 and 3.' },
    ],
    sections: [
      {
        heading: 'The Math of Dots & Ties',
        paragraphs: [
          'A dot ALWAYS adds half of the original note’s value. Since a half note equals 2 beats, a dotted half note equals 2 + 1 = 3 beats (filling one complete 3/4 measure!). Since a quarter note equals 1 beat, a dotted quarter note equals 1 + 0.5 = 1.5 beats, commonly paired with one single eighth note to complete 2 full beats.',
          'A tie joins two identical pitches smoothly across beats or even across a bar line—never confuse a tie (same pitch = add time) with a slur (different pitches = smooth legato!).',
        ],
      },
      {
        heading: 'Sixteenth-Note Subdivision & Syncopation',
        paragraphs: [
          'Four beamed sixteenth notes fit inside 1 quarter-note beat and are counted "1 e & a" (say "one-ee-and-uh"). Meanwhile, syncopation shifts emphasis onto weak upbeats like "1, 2-AND, (3), 4" or "eighth–quarter–eighth"—giving jazz, pop, and funk melodies their infectious bounce.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Counting a Syncopated Dotted-Quarter Measure',
        problem: 'Count a 4/4 bar containing: Dotted Quarter, Eighth, Two Eighths, Quarter.',
        steps: [
          'Dotted quarter spans Beat 1 and the first half of Beat 2 (hold "1 - (2)").',
          'Single eighth lands squarely on the off-beat "&" of Beat 2 ("&").',
          'Remaining beats are "3 &" and "4".',
        ],
        finalAnswer: '1 - (2) & | 3 & | 4.',
      },
    ],
    realWorldApplications: [
      'Drummers and percussionists lock tightly by subdividing "1 e & a" mentally during slow ballads as well as fast grooves.',
      'Syncopated melodies power march cadences, Latin percussion rhythms, and modern pop hooks.',
    ],
    commonMistakes: [
      {
        mistake: 'Thinking every dot simply adds "+1 beat" instead of "+half the note’s value."',
        correction: 'Half of a half note is 1, while half of a quarter note is 0.5 (an eighth)! Always divide the note value by 2.',
      },
      {
        mistake: 'Re-striking the second note under a tie.',
        correction: 'Only play the first tied note and sustain cleanly through both values.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Calculate total beats in 4/4 for: dotted quarter + eighth + four sixteenths + quarter.',
        hint: '1.5 + 0.5 + 1 + 1.',
        solution: '4.0 full beats (valid 4/4 measure!).',
      },
    ],
    independentPractice: [
      {
        prompt: 'How many beats does a quarter note tied to an eighth note last in 4/4 time?',
        answerKey: '1.5 beats (identical length to a dotted quarter note).',
      },
      {
        prompt: 'Write the standard verbal syllables for two quarter-note beats of continuous sixteenth notes.',
        answerKey: '1 e & a   2 e & a.',
      },
      {
        prompt: 'Does an Eighth – Quarter – Eighth pattern within two beats demonstrate syncopation? Explain briefly.',
        answerKey: 'Yes—the longest note falls on the weak "&" of Beat 1 across Beat 2, spotlighting the off-beat.',
      },
    ],
    criticalThinkingQuestions: [
      'Why would a composer write a tied quarter-to-quarter across a bar line instead of using a single half note?',
    ],
    homework: {
      title: 'Rhythmic Math & Syncopation Practice Sheet',
      instructions: 'Create 3 valid 4/4 measures: one using a dotted half note, one using a dotted quarter + eighth pair, and one using at least one group of 4 sixteenth notes.',
      deliverables: ['3 bars of notated rhythm with complete beat syllables underneath'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'In 4/4 time, how many beats does a dotted quarter note receive?',
      options: ['1 beat', '1.5 beats', '2 beats', '3 beats'],
      correctIndex: 1,
      explanation: 'A dot adds half the note’s value: 1 beat (quarter) + 0.5 beat (half of a quarter) = 1.5 beats.',
    },
    assessmentItems: [
      {
        question: 'In 4/4 time, how many beats does a dotted quarter note receive?',
        options: ['1 beat', '1.5 beats', '2 beats', '3 beats'],
        correctIndex: 1,
        explanation: '1 + (1 ÷ 2) = 1.5 beats.',
      },
      {
        question: 'How is a TIE visually identical to a slur yet musically different?',
        options: [
          'A tie joins two identical pitches to sustain one combined duration',
          'A tie tells musicians to stop breathing',
          'A tie only works on drums',
          'A tie lowers pitch by a half step',
        ],
        correctIndex: 0,
        explanation: 'Ties connect notes on the exact same pitch line/space to add their lengths; slurs connect different pitches smoothly.',
      },
      {
        question: 'Which rhythmic device shifts musical stress onto weak off-beats?',
        options: ['Syncopation', 'Fermata', 'Unison', 'Treble clef'],
        correctIndex: 0,
        explanation: 'Syncopation highlights unexpected beats or "&" subdivisions for rhythmic momentum.',
      },
    ],
    lessonSummary:
      'Dots multiply note duration by 1.5, ties sustain across beats and bars, sixteenth subdivisions sharpen internal timing, and syncopation energizes melodies.',
  }),

  defineGrade7Lesson({
    id: 'music-lesson-5',
    subjectId: 'music',
    unitId: 'music-notation-rhythm',
    topicId: 'topic-music-rhythm-sub',
    topicTitle: 'Subdivision, Compound Meter & Sight-Reading',
    subtopicId: 'sub-music-u1-rev',
    subtopicTitle: 'Compound Meter (6/8) & Unit 1 Sight-Reading Revision',
    sequenceOrder: 4,
    progressionStage: 'revision',
    standards: ['NAfME.MU.Cr1', 'NAfME.MU.Pr4'],
    title: 'Compound Meter (6/8) & Unit 1 Sight-Reading Revision',
    summary:
      'Contrast 6/8 compound duple meter with 3/4 simple triple meter and review Unit 1 sight-reading skills across treble/bass clefs and rhythms.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Explain why 6/8 groups six eighth notes into TWO dotted-quarter macro beats ("1-2-3  4-5-6").',
      'Contrast 6/8 ("ONE-2-3 TWO-2-3") with 3/4 ("ONE-& TWO-& THREE-&").',
      'Perform a 4-measure sight-reading checklist synthesizing clef, key/accidentals, time signature, and rhythm.',
    ],
    prerequisiteKnowledge: [
      'Simple meters (2/4, 3/4, 4/4), bass/treble note reading, dotted values, and major scales.',
    ],
    keyVocabulary: [
      { term: 'Compound Meter (6/8)', definition: 'A meter where each main beat splits naturally into THREE subdivisions (two dotted-quarter beats per bar).' },
      { term: 'Sight-Reading (STARS Check)', definition: 'Pre-reading a score before playing: Signature (key/time), Tempo, Accidentals, Rhythm, Starting pitch.' },
      { term: 'Dotted Quarter Macro Beat', definition: 'One group of three eighth notes in 6/8 time felt as a single swaying pulse.' },
      { term: 'Simple Meter', definition: 'Meters like 2/4, 3/4, and 4/4 where main beats split evenly into TWO eighth-note halves.' },
    ],
    sections: [
      {
        heading: 'Feeling 6/8 Compound Meter vs. 3/4',
        paragraphs: [
          'Wait—both 3/4 and 6/8 hold the equivalent of six eighth notes! How are they different? 3/4 is a waltz felt in THREE main pulses ("1-& 2-& 3-&"). 6/8 is a compound duple sway felt in TWO bigger beats grouped in threes ("ONE-2-3 FOUR-5-6"), just like "Row, Row, Row Your Boat" or marching jigs.',
          'Because groups of three eighths form one main beat in 6/8, a dotted quarter note equals 1 macro beat, and a dotted half note fills the entire 6-eighth measure.',
        ],
      },
      {
        heading: 'Unit 1 Sight-Reading Protocol',
        paragraphs: [
          'Before singing or clapping a new excerpt in Unit 1 revision, run a 15-second scan: check Clef & Key/Accidentals, confirm Time Signature (simple vs. 6/8), scan the trickiest dotted or sixteenth bar first, and lock in a steady internal pulse before starting.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Grouping Eighth Notes in 3/4 vs. 6/8',
        problem: 'How should beams connect six consecutive eighth notes inside a 3/4 bar versus a 6/8 bar?',
        steps: [
          'In 3/4, beam eighths in THREE pairs of two: [♫] [♫] [♫] (groups of 2).',
          'In 6/8, beam eighths in TWO triplets of three: [♬] [♬] (groups of 3).',
        ],
        finalAnswer: '3/4 beams 2+2+2; 6/8 beams 3+3.',
      },
    ],
    realWorldApplications: [
      'Traditional Celtic jigs, slow 6/8 ballads, and Hollywood adventure themes rely on compound meter’s flowing triple subdivisions.',
      'All-state honor band auditions test candidates immediately on sight-reading excerpts in both 4/4 and 6/8.',
    ],
    commonMistakes: [
      {
        mistake: 'Conducting fast 6/8 music in six choppy slow pulses instead of two smooth triple-subdivided beats.',
        correction: 'Listen for the heavy accents on counts 1 and 4—feel the swooping 2-beat sway!',
      },
      {
        mistake: 'Starting a sight-reading test too fast and stumbling on the sixteenth-note measure.',
        correction: 'Always set tempo by scanning the fastest notes in the piece first.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Chant "1-2-3 4-5-6" tapping only on counts 1 and 4 to feel 6/8’s two compound beats.',
        hint: 'Each tap spans 3 fast eighth counts.',
        solution: 'Steady two-tap pulse per bar with natural triple lilt.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Which note value receives ONE dotted macro-beat (3 eighth notes) in 6/8 time?',
        answerKey: 'A dotted quarter note.',
      },
      {
        prompt: 'Which bar has 3 pairs of two eighth notes vs. 2 groups of three eighth notes?',
        answerKey: '3/4 has 3 pairs of two; 6/8 has 2 groups of three.',
      },
      {
        prompt: 'What 3 things should you inspect FIRST before sight-reading a line of music?',
        answerKey: 'Clef, Time Signature, and Key Signature/Accidentals (plus hardest rhythm).',
      },
    ],
    criticalThinkingQuestions: [
      'Why do rhythmic beams help musicians sight-read faster than unconnected flagged notes?',
    ],
    homework: {
      title: 'Unit 1 Notation & Compound Meter Review',
      instructions: 'Write one 2-measure 6/8 rhythm and one 4-note C Major melody in Bass Clef, and label every note name and beat count.',
      deliverables: ['1 6/8 rhythm line (2 bars)', '1 Bass Clef scale/melody snippet with full note labels'],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'How are six eighth notes typically beamed together inside one measure of 6/8 time?',
      options: [
        'Three pairs of 2 eighth notes',
        'Two groups of 3 eighth notes',
        'One connected chain of 6 eighth notes',
        'Six separate un-beamed flags only',
      ],
      correctIndex: 1,
      explanation: '6/8 is compound duple meter, beaming six eighth notes as two groups of 3 (beats 1-2-3 and 4-5-6).',
    },
    assessmentItems: [
      {
        question: 'How are six eighth notes typically beamed together inside one measure of 6/8 time?',
        options: ['Three pairs of 2', 'Two groups of 3', 'Four plus two', 'Five plus one'],
        correctIndex: 1,
        explanation: 'Grouping into two triplets reflects the two main dotted-quarter pulses.',
      },
      {
        question: 'Which single note fills an entire 6/8 measure (all 6 eighth-note counts)?',
        options: ['Whole note', 'Dotted half note', 'Half note', 'Quarter note'],
        correctIndex: 1,
        explanation: 'A half note holds 4 eighths, and its dot adds 2 more eighths = 6 eighths total.',
      },
      {
        question: 'In Unit 1 review, which scale uses F# to preserve the major scale W-W-H-W-W-W-H pattern?',
        options: ['C Major', 'F Major', 'G Major', 'A Minor'],
        correctIndex: 2,
        explanation: 'G Major raises F to F# on the seventh scale degree.',
      },
    ],
    lessonSummary:
      'Unit 1 finishes with compound 6/8 meter and full sight-reading fluency across treble/bass clefs, major scales, dotted subdivisions, and syncopation.',
  }),

  defineGrade7Lesson({
    id: 'music-lesson-2',
    subjectId: 'music',
    unitId: 'music-expression-listening',
    topicId: 'topic-music-expr-harmony',
    topicTitle: 'Tempo, Dynamics, Texture & Harmony',
    subtopicId: 'sub-music-dyn-form',
    subtopicTitle: 'Tempo, Dynamics, Instruments & Musical Form',
    sequenceOrder: 5,
    progressionStage: 'intermediate',
    standards: ['NAfME.MU.Re7'],
    title: 'Tempo, Dynamics, Instrument Families & Active Listening',
    summary:
      'Interpret Italian tempo and dynamic expressions, classify orchestral instruments by sound production, and track AB, ABA, and Rondo forms.',
    difficulty: 'grade-level',
    estimatedMinutes: 14,
    learningObjectives: [
      'Define standard dynamics (pp, p, mp, mf, f, ff, crescendo, diminuendo) and tempo terms (adagio, andante, allegro).',
      'Classify instruments into Strings, Woodwinds, Brass, and Percussion based on how they produce sound.',
      'Track repeating and contrasting musical sections (AB, ABA, ABACA Rondo) during active listening.',
    ],
    prerequisiteKnowledge: [
      'Ability to follow a steady pulse and identify pitch movement up or down.',
    ],
    keyVocabulary: [
      { term: 'Dynamics', definition: 'Volume levels and gradual shifts, such as piano (p = soft), forte (f = loud), and crescendo (<).' },
      { term: 'Tempo', definition: 'The speed of the beat, ranging from adagio (slow) and andante (walking pace) to allegro (fast).' },
      { term: 'Timbre (Tone Color)', definition: 'The distinctive voice quality that separates a clarinet from a trumpet even on the same pitch.' },
      { term: 'Ternary Form (ABA)', definition: 'A three-part musical structure where an opening A theme contrasts with B and then returns.' },
    ],
    sections: [
      {
        heading: 'Expressive Control: Tempo & Dynamics',
        paragraphs: [
          'Two ensembles playing the exact same notes sound completely different when tempo and dynamics transform the mood. Soft piano passages at a gentle andante speed invite stillness; bold forte brass at allegro speed radiates excitement. Gradual climbs (crescendo) build suspense toward dramatic peaks.',
        ],
      },
      {
        heading: 'Instrument Families & Musical Form',
        paragraphs: [
          'Acoustic instruments fall into four families by how vibrations start: Strings (plucked/bowed strings like violin, cello), Woodwinds (air blown across holes or wooden reeds like flute, clarinet, bassoon), Brass (buzzed lips into metal mouthpieces like trumpet, horn, trombone), and Percussion (struck/shaken surfaces like timpani, snare, marimba).',
          'As you listen, trace Form using capital letters: AB (Binary), ABA (Ternary return), or ABACA (Rondo where a catchy A refrain keeps returning after new episodes).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Classifying Tricky Instruments by Vibration Method',
        problem: 'Why is a silver metal flute classified as a Woodwind while a brass-colored saxophone is ALSO a Woodwind?',
        steps: [
          'Instruments are grouped by sound production & history, not shiny outer metal.',
          'Flutes blow air across an edge (traditionally wood); saxophones blow air past a single wooden reed!',
          'Neither uses buzzed lips into a cup mouthpiece (which defines Brass).',
        ],
        finalAnswer: 'Both flute and saxophone belong to the Woodwind family.',
      },
    ],
    realWorldApplications: [
      'Film composers swap tempo and instrument timbre to turn a friendly leitmotif into a suspenseful chase theme.',
      'Conductors read Italian dynamics and tempo cues cleanly to unify 70 musicians simultaneously.',
    ],
    commonMistakes: [
      {
        mistake: 'Assuming saxophone is Brass just because its body is shiny gold metal.',
        correction: 'Check the mouthpiece! Saxophones use a single cane reed, making them Woodwinds.',
      },
      {
        mistake: 'Confusing crescendo (<, getting louder) with accelerando (getting faster).',
        correction: 'Crescendo adjusts VOLUME; accelerando adjusts SPEED.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Order these four dynamics from softest to loudest: f, mp, pp, mf.',
        hint: 'pianissimo → mezzo-piano → mezzo-forte → forte.',
        solution: 'pp (very soft) → mp (medium soft) → mf (medium loud) → f (loud).',
      },
    ],
    independentPractice: [
      {
        prompt: 'Which family includes timpani, marimba, triangle, and bass drum?',
        answerKey: 'Percussion (struck, shaken, or scraped instruments).',
      },
      {
        prompt: 'What musical form has a main A refrain returning around contrasting B and C sections (A-B-A-C-A)?',
        answerKey: 'Rondo form.',
      },
      {
        prompt: 'What Italian term describes a steady "walking pace" tempo?',
        answerKey: 'Andante.',
      },
    ],
    criticalThinkingQuestions: [
      'Why does ABA (ternary) form feel so satisfying to human ears compared to playing endless unrelated melodies A-B-C-D-E?',
    ],
    homework: {
      title: 'Listening Map for a Favorite Piece',
      instructions: 'Listen to any 2–3 minute instrumental track (or song instrumental) and log its tempo, main instrument families heard, and section changes (e.g., Intro – A – B – A).',
      deliverables: ['1 Listening Log listing Tempo, Dynamic Peaks, 3+ Instruments, and Form diagram'],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'Which Italian musical term tells performers to play at a brisk, lively, fast tempo?',
      options: ['Adagio', 'Piano', 'Allegro', 'Diminuendo'],
      correctIndex: 2,
      explanation: 'Allegro means bright and fast; adagio is slow, piano means soft, and diminuendo means getting softer.',
    },
    assessmentItems: [
      {
        question: 'Which Italian musical term tells performers to play at a brisk, lively, fast tempo?',
        options: ['Adagio', 'Piano', 'Allegro', 'Diminuendo'],
        correctIndex: 2,
        explanation: 'Allegro denotes a lively fast tempo.',
      },
      {
        question: 'Why does a clarinet belong to the Woodwind family?',
        options: [
          'It is painted black',
          'Sound starts by vibrating a wooden reed with breath',
          'It is hit with mallets',
          'It has 4 violin strings',
        ],
        correctIndex: 1,
        explanation: 'Clarinets generate sound via a single cane reed.',
      },
      {
        question: 'What does "diminuendo" (decrescendo) instruct musicians to do?',
        options: ['Speed up quickly', 'Gradually play softer', 'Repeat from the start', 'Stop instantly'],
        correctIndex: 1,
        explanation: 'Diminuendo reduces volume smoothly over a phrase.',
      },
    ],
    lessonSummary:
      'Italian tempo and dynamic directions shape musical emotion, instrument families define timbre, and letters like ABA and ABACA map large-scale form.',
  }),

  defineGrade7Lesson({
    id: 'music-lesson-6',
    subjectId: 'music',
    unitId: 'music-expression-listening',
    topicId: 'topic-music-expr-harmony',
    topicTitle: 'Tempo, Dynamics, Texture & Harmony',
    subtopicId: 'sub-music-harmony-tex',
    subtopicTitle: 'Major/Minor Triads & Musical Texture',
    sequenceOrder: 6,
    progressionStage: 'intermediate',
    standards: ['NAfME.MU.Re7'],
    title: 'Major/Minor Triads & Musical Texture',
    summary:
      'Build three-note major and minor chords (triads) and identify monophonic, homophonic, and polyphonic textures in music.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Construct basic C Major (C-E-G) and A Minor (A-C-E) triads using Root, 3rd, and 5th.',
      'Explain how lowering the middle note (3rd) shifts a bright major triad into a reflective minor triad.',
      'Distinguish monophonic, homophonic, and polyphonic textures when listening to ensembles.',
    ],
    prerequisiteKnowledge: [
      'Familiarity with treble clef letter names and major scale half/whole steps.',
    ],
    keyVocabulary: [
      { term: 'Triad', definition: 'A three-note chord built by stacking every other letter (Root – 3rd – 5th), such as C–E–G.' },
      { term: 'Monophonic', definition: 'A single melodic line sung or played in unison without accompaniment.' },
      { term: 'Homophonic', definition: 'One clear lead melody supported by accompanying chords or strumming underneath.' },
      { term: 'Polyphonic', definition: 'Two or more independent melodies weaving together at the same time (like rounds or fugues).' },
    ],
    sections: [
      {
        heading: 'Stacking Snowmen: Major & Minor Triads',
        paragraphs: [
          'Harmony happens when pitches sound simultaneously. A basic triad stacks three notes skipping every other letter: Root, 3rd, 5th—forming a neat "snowman" of three lines or three spaces on the staff! C Major is C–E–G (bright, stable), while A Minor is A–C–E (thoughtful, gentle).',
          'Changing C Major (C–E–G) into C Minor (C–E♭–G) requires changing just ONE pitch—lowering the middle 3rd by one half step.',
        ],
      },
      {
        heading: 'Listening for Musical Texture',
        paragraphs: [
          'Imagine fabric layers: a solo flute playing alone (or an entire crowd singing "Happy Birthday" on identical notes) is MONOPHONIC (one layer). A singer accompanied by guitar chords is HOMOPHONIC (melody + harmony). Singing "Row, Row, Row Your Boat" as a staggered 3-part canon creates POLYPHONIC texture with weaving independent lines.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Converting G Major Triad to G Minor',
        problem: 'Given G Major triad (G - B - D), modify one note to form G Minor.',
        steps: [
          'Identify the Root (G), 3rd (B), and 5th (D).',
          'Lower the 3rd (B) by one half step to B♭.',
        ],
        finalAnswer: 'G - B♭ - D is a G Minor triad.',
      },
    ],
    realWorldApplications: [
      'Guitarists and ukulele players strum homophonic triads beneath vocal melodies.',
      'Choir arrangements weave polyphonic countermelodies near the final chorus to raise excitement.',
    ],
    commonMistakes: [
      {
        mistake: 'Confusing loud unison singing by 50 people with polyphony.',
        correction: 'Even 100 voices singing the EXACT same pitch contour is still monophonic—texture counts independent musical parts, not headcount!',
      },
      {
        mistake: 'Trying to spell a triad with adjacent consecutive letters like C-D-E.',
        correction: 'Triads always skip every other alphabet letter: Root (C), skip D → 3rd (E), skip F → 5th (G).',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Spell two triads: one built on F (F Major) and one built on D (D Minor).',
        hint: 'Skip every other letter upward from the root.',
        solution: 'F - A - C (F Major); D - F - A (D Minor).',
      },
    ],
    independentPractice: [
      {
        prompt: 'Label texture: (a) Solo trumpet bugle call; (b) Choir singing "Frère Jacques" in a 3-group round; (c) Solo vocalist with piano chords.',
        answerKey: '(a) Monophonic; (b) Polyphonic; (c) Homophonic.',
      },
      {
        prompt: 'Which single member of a major triad changes to make it minor?',
        answerKey: 'The middle note (the 3rd), lowered by one half step.',
      },
      {
        prompt: 'On a staff, if a triad’s root sits in a space, where do its 3rd and 5th sit?',
        answerKey: 'All three notes sit on adjacent spaces (stacked neatly like a snowman).',
      },
    ],
    criticalThinkingQuestions: [
      'Why do most pop songs switch from homophonic verse accompaniment to adding countermelodies in the bridge?',
    ],
    homework: {
      title: 'Triad Snowman & Texture Identification',
      instructions: 'Notate C Major, F Major, G Major, and A Minor triads on a treble staff and describe two real songs demonstrating homophonic vs. polyphonic sections.',
      deliverables: ['4 neatly stacked staff triads', '2 real-world song texture comparisons'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which texture describes one main melody accompanied by supporting chords underneath?',
      options: ['Monophonic', 'Homophonic', 'Polyphonic', 'Dissonant'],
      correctIndex: 1,
      explanation: 'Homophonic music pairs one dominant melody with chordal accompaniment.',
    },
    assessmentItems: [
      {
        question: 'Which texture describes one main melody accompanied by supporting chords underneath?',
        options: ['Monophonic', 'Homophonic', 'Polyphonic', 'Dissonant'],
        correctIndex: 1,
        explanation: 'Homophonic texture centers on one lead melody + chord support.',
      },
      {
        question: 'Which three notes correctly spell a C Major triad?',
        options: ['C - D - E', 'C - E - G', 'C - F - G', 'C - E♭ - G'],
        correctIndex: 1,
        explanation: 'Root C, Major 3rd E, Perfect 5th G.',
      },
      {
        question: 'A 40-member stadium choir singing the exact same single melody line with no instruments creates:',
        options: ['Monophonic texture', 'Polyphonic texture', 'Homophonic texture', 'Ternary form'],
        correctIndex: 0,
        explanation: 'Unison without accompaniment remains one single melodic layer (monophonic).',
      },
    ],
    lessonSummary:
      'Triads stack Roots, 3rds, and 5ths into bright major or poignant minor harmonies, while texture classifies how melodies and chords weave together.',
  }),

  defineGrade7Lesson({
    id: 'music-lesson-7',
    subjectId: 'music',
    unitId: 'music-expression-listening',
    topicId: 'topic-music-american-form',
    topicTitle: 'American Music Heritage & Listening Critique',
    subtopicId: 'sub-music-blues-jazz',
    subtopicTitle: 'American Musical Roots: Folk, Blues & Jazz',
    sequenceOrder: 7,
    progressionStage: 'advanced',
    standards: ['NAfME.MU.Cn11'],
    title: 'American Musical Roots: Folk, Blues & Jazz',
    summary:
      'Explore how African American traditions, spirituals, folk ballads, 12-bar blues, and New Orleans jazz shaped American and global music.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Identify call-and-response, blue notes, and the AAB 12-bar blues lyric/chord structure.',
      'Trace how ragtime and blues blended with brass ensembles in New Orleans to birth jazz.',
      'Explain improvisation and swing feel in American ensemble performance.',
    ],
    prerequisiteKnowledge: [
      'Recognition of syncopation, dynamics, instrument families, and basic I–IV–V chords.',
    ],
    keyVocabulary: [
      { term: '12-Bar Blues', definition: 'A foundational American chord cycle spanning 12 measures (I–IV–I–V–IV–I) paired with AAB call-and-response lyrics.' },
      { term: 'Improvisation', definition: 'Composing melodic variations spontaneously in real time while honoring the song’s chord structure.' },
      { term: 'Call and Response', definition: 'A musical conversation where a solo leader sings or plays a phrase and the group answers back.' },
      { term: 'Swing Rhythm', definition: 'Uneven long–short eighth-note phrasing giving jazz its buoyant forward bounce.' },
    ],
    sections: [
      {
        heading: 'Spirituals, Work Songs, Folk & The 12-Bar Blues',
        paragraphs: [
          'American music grew through cultural crossroads. African rhythmic traditions and call-and-response spirituals fused with Appalachian and European folk ballads across rural communities. Out of the Mississippi Delta came the 12-bar blues—using expressive bent "blue notes" and an AAB stanza (state a feeling in Line 1, repeat Line 2 for emphasis, answer it in Line 3).',
        ],
      },
      {
        heading: 'From Ragtime & Brass Bands to Jazz',
        paragraphs: [
          'In lively early 1900s New Orleans, syncopated piano ragtime, blues harmony, and parade brass bands merged into jazz. Artists like Louis Armstrong, Duke Ellington, and Ella Fitzgerald elevated collective improvisation, swing feel, and solo scat singing into one of America’s signature art forms.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Mapping an AAB 12-Bar Blues Verse',
        problem: 'Structure three lyric lines across 12 bars of C Major blues chords (4 bars per line).',
        steps: [
          'Bars 1–4 (I chord, C): State line A ("Woke up early with my homework done too slow").',
          'Bars 5–8 (IV to I, F → C): Repeat line A with subtle variation.',
          'Bars 9–12 (V–IV–I, G → F → C): Deliver rhyming resolution B ("Then the school bus pulled away right down the road").',
        ],
        finalAnswer: 'Three 4-bar phrases create the classic 12-bar AAB storytelling arc.',
      },
    ],
    realWorldApplications: [
      'Rock and roll, R&B, country, and hip-hop sampling directly inherit 12-bar blues chords, backbeat grooves, and improvisation.',
      'School jazz bands rehearse improvised 4-bar solos using blues scales.',
    ],
    commonMistakes: [
      {
        mistake: 'Thinking jazz improvisation means playing totally random unrelated notes without listening.',
        correction: 'Great jazz soloists track the steady beat, chord changes, and teammate cues closely.',
      },
      {
        mistake: 'Writing an ABC rhyme instead of the traditional AAB repetition for classic blues.',
        correction: 'Repeating Line A gives singers and bands breathing room to answer musically.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Write an original humorous school-themed AAB 3-line blues stanza.',
        hint: 'Line 1 & Line 2 nearly identical; Line 3 rhymes and flips the punchline.',
        solution: 'A: My backpack zipper busted on the hallway stair / A: Yes my backpack zipper busted right there on the stair / B: Now forty Pre-Algebra worksheets are flying through the air!',
      },
    ],
    independentPractice: [
      {
        prompt: 'How many total measures make up one complete chorus of standard blues?',
        answerKey: '12 measures (three phrases of 4 measures each).',
      },
      {
        prompt: 'Name two defining features that separate jazz from strictly written classical notation.',
        answerKey: 'Spontaneous live improvisation and swung eighth-note feel.',
      },
      {
        prompt: 'Which instrument family led New Orleans early jazz frontlines alongside clarinet and trombone?',
        answerKey: 'Brass (specifically trumpet / cornet).',
      },
    ],
    criticalThinkingQuestions: [
      'Why is call-and-response effective both for keeping community energy high and for shaping solos in modern music?',
    ],
    homework: {
      title: '12-Bar Blues Lyric & Heritage Mini-Profile',
      instructions: 'Compose one school-friendly AAB blues stanza and write 4 sentences explaining one innovation from Louis Armstrong, Duke Ellington, or Ella Fitzgerald.',
      deliverables: ['1 complete AAB stanza + 4-sentence historical highlight'],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'Which structural pattern defines a classic 12-bar blues lyric verse?',
      options: ['AAA with no rhyme', 'AAB (statement, repeat, rhyming answer)', 'Strict 14-line sonnet', 'Monophonic chant only'],
      correctIndex: 1,
      explanation: 'Classic blues verses repeat line A twice across bars 1–8 and resolve with line B across bars 9–12.',
    },
    assessmentItems: [
      {
        question: 'Which structural pattern defines a classic 12-bar blues lyric verse?',
        options: ['AAA', 'AAB (statement, repeat, rhyming answer)', 'ABCAB', 'Rondo'],
        correctIndex: 1,
        explanation: 'AAB pairs repetition with expressive call-and-response phrasing.',
      },
      {
        question: 'What does "improvisation" mean in jazz performance?',
        options: [
          'Reading every note strictly without changing anything',
          'Creating melodies spontaneously within a song’s chord structure and beat',
          'Turning off the amplifier',
          'Playing faster every measure',
        ],
        correctIndex: 1,
        explanation: 'Jazz musicians invent fresh solos live over shared chords.',
      },
      {
        question: 'Which American city is widely celebrated as the birthplace where blues, ragtime, and brass bands fused into early jazz?',
        options: ['New Orleans', 'Seattle', 'Boston', 'Denver'],
        correctIndex: 0,
        explanation: 'New Orleans’ unique cultural crossroads produced early jazz at the turn of the 20th century.',
      },
    ],
    lessonSummary:
      'American folk, blues, and jazz demonstrate how call-and-response storytelling, the 12-bar blues structure, and collective improvisation reshaped modern music.',
  }),

  defineGrade7Lesson({
    id: 'music-lesson-8',
    subjectId: 'music',
    unitId: 'music-expression-listening',
    topicId: 'topic-music-american-form',
    topicTitle: 'American Music Heritage & Listening Critique',
    subtopicId: 'sub-music-u2-rev',
    subtopicTitle: 'Ensemble Analysis, Listening Critique & Unit 2 Revision',
    sequenceOrder: 8,
    progressionStage: 'revision',
    standards: ['NAfME.MU.Re7', 'NAfME.MU.Cn11'],
    title: 'Ensemble Analysis, Listening Critique & Unit 2 Revision',
    summary:
      'Compare band, orchestra, and choir ensembles, write evidence-based listening critiques, and review all Unit 2 concepts for Grade 7 mastery.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Contrast instrumentation across symphony orchestra, concert band, string quartet, and SATB choir.',
      'Critique musical performances constructively using accurate tempo, dynamic, timbre, texture, and form terms.',
      'Synthesize Unit 2 knowledge across rhythm, harmony, American heritage, and active listening.',
    ],
    prerequisiteKnowledge: [
      'All Unit 2 vocabulary covering tempo, dynamics, instrument families, triads, texture, form, and jazz/blues.',
    ],
    keyVocabulary: [
      { term: 'Symphony Orchestra', definition: 'A large ensemble featuring all four instrument families: Strings, Woodwinds, Brass, and Percussion.' },
      { term: 'Concert (Wind) Band', definition: 'An ensemble consisting primarily of Woodwinds, Brass, and Percussion (no violin/viola/cello section).' },
      { term: 'SATB Choir', definition: 'Four standard choral voice ranges: Soprano (high), Alto, Tenor, Bass (low).' },
      { term: 'Articulation', definition: 'How individual notes begin and connect, such as crisp separated staccato or smooth connected legato.' },
    ],
    sections: [
      {
        heading: 'Comparing Ensembles & Articulation',
        paragraphs: [
          'Knowing which instruments sit on stage lets you predict the sound world immediately: a Symphony Orchestra blends warm bowed Strings with winds/brass/percussion; a Concert Band highlights sparkling Woodwinds, powerful Brass, and Percussion; an SATB Choir balances Soprano, Alto, Tenor, and Bass voices.',
          'Listen also for articulation: staccato notes pop brightly like raindrops, while legato phrases sing smoothly in long connected arches.',
        ],
      },
      {
        heading: 'Writing an Evidence-Based Music Critique & Unit 2 Review',
        paragraphs: [
          'Great music reviews avoid vague praise ("cool song") and point to audible craft: cite exact tempo shifts, crescendo builds, instrument solo handoffs, homophonic vs. polyphonic textures, or ABA/12-bar structure.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Diagnosing an Ensemble Audio Clip',
        problem: 'A recording features woodwinds trading fast staccato melodies over crisp snare rimshots with zero violins or voices. Which ensemble is playing?',
        steps: [
          'Check for bowed strings (absent).',
          'Verify woodwinds + brass/percussion presence (present).',
        ],
        finalAnswer: 'Concert (Wind) Band playing staccato phrasing.',
      },
    ],
    realWorldApplications: [
      'Middle school band/orchestra judges score ensembles at festivals using clear criteria: tone, intonation, rhythm, articulation, and expression.',
      'Music critics and playlist curators explain why certain arrangements evoke excitement or reflection.',
    ],
    commonMistakes: [
      {
        mistake: 'Confusing staccato (short separated articulation) with allegro (fast tempo).',
        correction: 'You can play short staccato notes at a slow adagio tempo OR smooth legato notes at a fast tempo!',
      },
      {
        mistake: 'Saying a symphony orchestra and concert band have identical instruments.',
        correction: 'Concert bands omit the core bowed string section (violins, violas, cellos).',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Order the four standard SATB choir voice parts from highest pitch to lowest pitch.',
        hint: 'S → A → T → B.',
        solution: 'Soprano (highest), Alto, Tenor, Bass (lowest).',
      },
    ],
    independentPractice: [
      {
        prompt: 'Which large ensemble contains bowed Strings alongside Woodwinds, Brass, and Percussion?',
        answerKey: 'Symphony Orchestra.',
      },
      {
        prompt: 'What Italian term tells players to play notes short and detached?',
        answerKey: 'Staccato.',
      },
      {
        prompt: 'Review: Lowering the middle note of an F Major triad (F-A-C) produces what triad?',
        answerKey: 'F Minor (F - A♭ - C).',
      },
    ],
    criticalThinkingQuestions: [
      'How might swapping a clarinet solo for a muted trumpet change the emotional character of an identical jazz melody?',
    ],
    homework: {
      title: 'Unit 2 Complete Music Critique Essay',
      instructions: 'Write a 6-sentence Unit 2 review comparing one orchestral/band piece and one jazz/blues piece using at least 5 terms from Unit 2.',
      deliverables: ['1 concise comparison critique citing tempo, dynamics, ensemble/timbre, texture, and form'],
      estimatedMinutes: 20,
    },
    reviewCheck: {
      question: 'Which ensemble features Woodwinds, Brass, and Percussion without a large bowed string section?',
      options: ['String Quartet', 'Symphony Orchestra', 'Concert Band', 'A Cappella Choir'],
      correctIndex: 2,
      explanation: 'Concert bands pair woodwinds, brass, and percussion; symphony orchestras add full bowed string sections.',
    },
    assessmentItems: [
      {
        question: 'Which ensemble features Woodwinds, Brass, and Percussion without a large bowed string section?',
        options: ['String Quartet', 'Symphony Orchestra', 'Concert Band', 'A Cappella Choir'],
        correctIndex: 2,
        explanation: 'Concert (wind) bands combine woodwinds, brass, and percussion.',
      },
      {
        question: 'What does "legato" instruct performers to do?',
        options: ['Play notes smoothly connected', 'Play short spiky notes', 'Play progressively softer', 'Tap foot louder'],
        correctIndex: 0,
        explanation: 'Legato marks smooth, connected melodic phrasing.',
      },
      {
        question: 'In SATB choral scores, which voice sings the lowest pitch line?',
        options: ['Soprano', 'Alto', 'Tenor', 'Bass'],
        correctIndex: 3,
        explanation: 'Bass covers the lowest vocal range.',
      },
    ],
    lessonSummary:
      'Unit 2 prepares Grade 7 listeners to analyze expressive tempo, dynamics, triads, texture, ensembles, American roots, and performance craft with precise musical vocabulary.',
  }),
];
