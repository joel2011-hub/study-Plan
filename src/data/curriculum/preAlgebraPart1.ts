import type { Lesson } from '../../types/study';
import { defineGrade7Lesson } from './lessonBuilder';

export const PRE_ALGEBRA_PART1_LESSONS: Lesson[] = [
  defineGrade7Lesson({
    id: 'math-lesson-u1-1',
    subjectId: 'pre-algebra',
    unitId: 'math-expressions-integers',
    topicId: 'topic-math-num-lines',
    topicTitle: 'Rational Numbers & Absolute Value',
    subtopicId: 'sub-math-neg-lines',
    subtopicTitle: 'Positive, Negative Numbers & Number Lines',
    sequenceOrder: 1,
    progressionStage: 'beginner',
    standards: ['CCSS.7.NS.1'],
    title: 'Positive, Negative Numbers & Number Lines',
    summary:
      'Represent real-world quantities below zero, locate signed numbers on horizontal and vertical number lines, and model directional movement.',
    difficulty: 'foundational',
    estimatedMinutes: 14,
    learningObjectives: [
      'Represent temperatures, elevations, and account balances using positive and negative integers and rational numbers.',
      'Plot positive numbers, negative numbers, and zero accurately on both horizontal and vertical number lines.',
      'Interpret the meaning of zero in real-world measurement contexts.',
    ],
    prerequisiteKnowledge: [
      'Understanding of whole numbers, fractions, and decimals greater than or equal to zero.',
      'Experience reading basic thermometers and elevation charts from Grade 6 math.',
    ],
    keyVocabulary: [
      { term: 'Integer', definition: 'Any whole number, its negative opposite, or zero (..., -3, -2, -1, 0, 1, 2, 3, ...).' },
      { term: 'Origin (Zero)', definition: 'The reference point dividing positive values from negative values on a number line.' },
      { term: 'Opposite Numbers', definition: 'Two numbers located the exact same distance from 0 on opposite sides, such as -6 and +6.' },
      { term: 'Rational Number', definition: 'Any number that can be written as a ratio a/b where a and b are integers and b is not zero.' },
    ],
    sections: [
      {
        heading: 'Seeing Signed Numbers on Horizontal & Vertical Lines',
        paragraphs: [
          'On a horizontal number line, numbers increase as you move right and decrease as you move left. Moving from 0 to -4 travels four units left; moving from -4 to -1 travels three units right because -1 is greater than -4.',
          'On a vertical number line—such as a thermometer, elevator shaft, or ocean depth gauge—positive values sit above zero and negative values sit below zero. While state curricula vary in pacing across the United States, CCSS.7.NS.1 treats number-line direction as the core foundation for signed arithmetic.',
        ],
      },
      {
        heading: 'Zero as a Contextual Reference Point',
        paragraphs: [
          'Zero does not always mean "nothing." In sea-level measurement, 0 feet marks the ocean surface: +250 ft is a hilltop, and -120 ft is a submarine depth. In banking, $0 means an even balance, while -$18.50 represents an overdrawn balance owed to the bank.',
        ],
        calloutTitle: 'Rule of Direction',
        calloutBody:
          'Left or down decreases value; right or up increases value. Always ask where zero sits before reading scale tick marks.',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Tracking Elevation Changes on a Vertical Number Line',
        problem: 'A diver starts at -18 ft below sea level, rises 12 ft, then dives 9 ft. What is her final elevation?',
        steps: [
          'Start at -18 on the vertical number line (18 units below 0).',
          'Rising 12 ft means moving up 12 units toward zero: -18 + 12 = -6 ft.',
          'Diving 9 ft means moving down 9 units from -6: -6 - 9 = -15 ft.',
        ],
        finalAnswer: '-15 feet (15 feet below sea level)',
      },
      {
        title: 'Locating Fractional Signed Values',
        problem: 'Where does -2 3/4 sit between integers on a horizontal number line?',
        steps: [
          'Notice the negative sign places the point to the left of 0.',
          'Move 2 full units left to -2, then continue 3/4 of a unit farther left toward -3.',
          'It lies closer to -3 than to -2.',
        ],
        finalAnswer: 'Three-quarters of the way from -2 toward -3.',
      },
    ],
    realWorldApplications: [
      'Meteorologists log winter wind-chill drops from +4°F down to -19°F to issue weather advisories.',
      'Marine engineers track remotely operated submersibles relative to sea level (0 m) down to trenches at -3,800 m.',
    ],
    commonMistakes: [
      {
        mistake: 'Graphing -2.75 between -1 and -2 instead of between -2 and -3.',
        correction: 'Negative mixed numbers extend farther past the integer toward zero’s negative direction, so -2.75 is past -2 toward -3.',
      },
      {
        mistake: 'Thinking -12 is greater than -3 because 12 > 3.',
        correction: 'Further left on a horizontal number line always means smaller: -12 < -3.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Write a signed number for a withdrawal of $42.50 from a checking account, and state its opposite.',
        hint: 'Withdrawals remove money (negative); its opposite is the same magnitude with a positive sign.',
        solution: '-42.50; its opposite is +42.50 (a deposit of $42.50).',
      },
      {
        prompt: 'If the temperature starts at -7°C and warms by 11°C, what is the new temperature?',
        hint: 'First warm 7°C to reach 0°C, then add the remaining 4°C.',
        solution: '+4°C (-7 + 11 = 4).',
      },
    ],
    independentPractice: [
      { prompt: 'Which integer lies 5 units to the left of 2 on a number line?', answerKey: '-3' },
      { prompt: 'A hiker climbs from an elevation of -45 m to +120 m. How many vertical meters did she climb?', answerKey: '165 meters' },
      { prompt: 'Between which two consecutive integers does -4 1/3 lie?', answerKey: 'Between -5 and -4' },
    ],
    criticalThinkingQuestions: [
      'Why does adding a positive movement to a negative starting elevation sometimes still leave you below sea level?',
      'Suppose city A is at -8°F and city B is at -15°F. Which city is warmer, and how can a thermometer prove it?',
    ],
    homework: {
      title: 'Number Line & Elevation Sketch Log',
      instructions: 'Draw one horizontal number line from -6 to 6 and one vertical thermometer from -20°F to 20°F.',
      deliverables: [
        'Plot -4.5, -1 1/2, 0, 2.25, and 5 on the horizontal line.',
        'Solve 3 original temperature-drop word problems showing arrows for movement.',
      ],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'A drone hovers at 15 ft above ground, descends 22 ft into a canyon below ground level (0 ft). What integer represents its new height?',
      options: ['-37 ft', '-7 ft', '7 ft', '37 ft'],
      correctIndex: 1,
      explanation: 'Descending 15 ft reaches 0 ft, and continuing 7 more feet down lands at -7 ft.',
    },
    assessmentItems: [
      {
        question: 'A drone hovers at 15 ft above ground, descends 22 ft into a canyon below ground level (0 ft). What integer represents its new height?',
        options: ['-37 ft', '-7 ft', '7 ft', '37 ft'],
        correctIndex: 1,
        explanation: '15 - 22 = -7 ft.',
      },
      {
        question: 'Which statement accurately describes -3.5 on a horizontal number line?',
        options: [
          'Halfway between -2 and -3',
          'Halfway between -3 and -4',
          'To the right of 0',
          'Greater than -3',
        ],
        correctIndex: 1,
        explanation: '-3.5 lies three and a half units left of zero, midway between -3 and -4.',
      },
    ],
    lessonSummary:
      'Signed rational numbers describe direction relative to zero; moving right or up increases value, while moving left or down decreases value.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u1-2',
    subjectId: 'pre-algebra',
    unitId: 'math-expressions-integers',
    topicId: 'topic-math-num-lines',
    topicTitle: 'Rational Numbers & Absolute Value',
    subtopicId: 'sub-math-abs-inverses',
    subtopicTitle: 'Absolute Value & Additive Inverses',
    sequenceOrder: 2,
    progressionStage: 'beginner',
    standards: ['CCSS.7.NS.1'],
    title: 'Absolute Value & Additive Inverses',
    summary:
      'Measure unsigned distance from zero using absolute value notation and pair numbers with additive inverses that sum cleanly to zero.',
    difficulty: 'foundational',
    estimatedMinutes: 14,
    learningObjectives: [
      'Evaluate the absolute value |x| of positive and negative integers, fractions, and decimals.',
      'Explain why a number and its additive inverse always sum to zero (a + (-a) = 0).',
      'Distinguish between a number’s actual value and its magnitude (distance from zero).',
    ],
    prerequisiteKnowledge: [
      'Ability to plot positive and negative numbers on a number line.',
      'Understanding of opposite signs (+ and -).',
    ],
    keyVocabulary: [
      { term: 'Absolute Value', definition: 'Written |n|, the nonnegative distance between n and 0 on a number line.' },
      { term: 'Additive Inverse', definition: 'The opposite of a number n, written -n, such that n + (-n) = 0.' },
      { term: 'Magnitude', definition: 'The size or distance of a quantity regardless of positive or negative direction.' },
    ],
    sections: [
      {
        heading: 'Distance Is Always Nonnegative',
        paragraphs: [
          'Walk 7 blocks east (+7) or 7 blocks west (-7): in both trips, you walked a distance of 7 blocks. Mathematically, |7| = 7 and |-7| = 7 because distance from zero cannot be negative.',
          'Watch carefully for negative signs outside absolute value bars: |-9| = 9, whereas -|-9| = -9 because the outside minus sign takes the opposite of | -9 |.',
        ],
      },
      {
        heading: 'Zero Pairs and Additive Inverses',
        paragraphs: [
          'In CCSS.7.NS.1a, two quantities combine to make 0 when they have the same magnitude and opposite directions. Earning $15 (+15) and spending $15 (-15) leaves a net change of $0. Pairing +1 and -1 as zero pairs lets you simplify multi-term sums quickly.',
        ],
        calloutTitle: 'Check Zero Pairs First',
        calloutBody:
          'When adding a list like -14 + 9 + 14, group -14 and +14 immediately to get 0 + 9 = 9.',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Evaluating Expressions with Absolute Value Bars',
        problem: 'Evaluate |-12| - |4| + |-3.5|.',
        steps: [
          'Find each absolute value first, treating bars like grouping symbols: |-12| = 12, |4| = 4, and |-3.5| = 3.5.',
          'Substitute the distances into the expression: 12 - 4 + 3.5.',
          'Compute left to right: 8 + 3.5 = 11.5.',
        ],
        finalAnswer: '11.5',
      },
      {
        title: 'Applying Additive Inverses in Science',
        problem: 'A beaker cools by 6.4°C, then warms by 6.4°C. Express the total temperature change mathematically.',
        steps: [
          'Model the cooling as -6.4 and the warming as +6.4.',
          'Sum the opposite quantities: -6.4 + 6.4 = 0.',
        ],
        finalAnswer: '0°C net change (additive inverses cancel).',
      },
    ],
    realWorldApplications: [
      'Quality-control inspectors track absolute error |measured - target| regardless of whether a machine cuts slightly too long or too short.',
      'Chemical reactions balance net electrical charge when +1 protons pair with -1 electrons to create neutral charge.',
    ],
    commonMistakes: [
      {
        mistake: 'Assuming absolute value changes every sign inside AND outside to positive, turning -|-5| into +5.',
        correction: 'Evaluate |-5| = 5 first, then apply the outer negative sign to get -5.',
      },
      {
        mistake: 'Writing |-8| = -8 because the number inside is negative.',
        correction: 'Absolute value measures distance from 0, which is always zero or positive: |-8| = 8.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Find the additive inverse of 3/8 and show their sum equals 0.',
        hint: 'Keep the fraction identical and switch the sign from positive to negative.',
        solution: '-3/8, because 3/8 + (-3/8) = 0.',
      },
      {
        prompt: 'Which balance shows a larger debt magnitude: -$85 or -$40? Express both using absolute value.',
        hint: 'Debt size corresponds to distance from $0.',
        solution: '| -85 | = 85 and | -40 | = 40; -$85 is a larger debt magnitude even though -85 < -40.',
      },
    ],
    independentPractice: [
      { prompt: 'Evaluate | -19 | + | 5 |.', answerKey: '24' },
      { prompt: 'Evaluate -| -11 |.', answerKey: '-11' },
      { prompt: 'What number must be added to -27.4 to result in 0?', answerKey: '27.4' },
    ],
    criticalThinkingQuestions: [
      'Can a negative number ever have a greater absolute value than a positive number? Give a concrete example.',
      'Explain why zero is its own additive inverse.',
    ],
    homework: {
      title: 'Zero Pairs & Absolute Magnitude Practice',
      instructions: 'Complete 6 absolute value evaluations and 2 net-change stories.',
      deliverables: [
        'Simplify 6 expressions containing |x| and -|x|.',
        'Write one sports yardage or bank ledger story where additive inverses return to 0.',
      ],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'What is the value of |-14| - |-6|?',
      options: ['-20', '-8', '8', '20'],
      correctIndex: 2,
      explanation: '|-14| = 14 and |-6| = 6, so 14 - 6 = 8.',
    },
    assessmentItems: [
      {
        question: 'What is the value of |-14| - |-6|?',
        options: ['-20', '-8', '8', '20'],
        correctIndex: 2,
        explanation: '14 - 6 = 8.',
      },
      {
        question: 'Which pair of quantities represents additive inverses?',
        options: ['-5 and -5', '1/4 and 4', '-3.2 and 3.2', '0 and 1'],
        correctIndex: 2,
        explanation: '-3.2 + 3.2 = 0, so they are additive inverses.',
      },
    ],
    lessonSummary:
      'Absolute value measures distance from zero as a nonnegative number, while additive inverses are opposite numbers whose sum is always zero.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u1-3',
    subjectId: 'pre-algebra',
    unitId: 'math-expressions-integers',
    topicId: 'topic-math-num-lines',
    topicTitle: 'Rational Numbers & Absolute Value',
    subtopicId: 'sub-math-compare-rational',
    subtopicTitle: 'Comparing & Ordering Rational Numbers',
    sequenceOrder: 3,
    progressionStage: 'intermediate',
    standards: ['CCSS.7.NS.1', 'CCSS.7.NS.3'],
    title: 'Comparing & Ordering Rational Numbers',
    summary:
      'Compare positive and negative fractions, decimals, and integers using common forms, benchmarks, and number-line order.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Convert fractions and decimals into matching forms to compare negative and positive rational numbers.',
      'Order mixed sets of rational numbers from least to greatest and greatest to least.',
      'Interpret inequality comparisons (<, >, =) in elevation, temperature, and debt contexts.',
    ],
    prerequisiteKnowledge: [
      'Basic fraction-to-decimal equivalence (e.g., 1/2 = 0.5, 3/4 = 0.75).',
      'Positioning negative numbers to the left of zero.',
    ],
    keyVocabulary: [
      { term: 'Inequality Symbol', definition: 'Symbols such as < (less than) and > (greater than) that compare relative positions on a number line.' },
      { term: 'Benchmark Fraction', definition: 'Familiar values like -1, -1/2, 0, 1/2, and 1 used to estimate locations quickly.' },
      { term: 'Ascending Order', definition: 'Arranging numbers from least (farthest left on number line) to greatest (farthest right).' },
    ],
    sections: [
      {
        heading: 'Converting to a Common Format Before Comparing',
        paragraphs: [
          'Comparing -5/8 with -0.6 by eyeballing often leads to errors. Converting -5/8 to -0.625 lets you stack place values cleanly: -0.625 vs. -0.600.',
          'Because -0.625 lies farther left from zero than -0.600, -5/8 < -0.6 even though 0.625 > 0.600 as positive decimals.',
        ],
      },
      {
        heading: 'Ordering Negative Fractions via Common Denominators',
        paragraphs: [
          'When two negative numbers are fractions like -2/3 and -3/5, using a common denominator of 15 gives -10/15 and -9/15. Since -10 is less than -9, -2/3 < -3/5.',
        ],
        calloutTitle: 'Reverse Mirror Check',
        calloutBody:
          'Among positive numbers, larger magnitude means greater value. Among negative numbers, larger magnitude means smaller (more negative) value!',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Ordering Mixed Positive & Negative Rational Numbers',
        problem: 'Order from least to greatest: 0.4, -1.25, -3/4, 1/5, -1 1/3.',
        steps: [
          'Convert fractions to decimals for easy alignment: -3/4 = -0.75, 1/5 = 0.20, -1 1/3 ≈ -1.333.',
          'Separate negatives from positives: negatives are {-1.333, -1.25, -0.75}; positives are {0.20, 0.40}.',
          'Order negatives farthest left to closest to zero: -1 1/3, -1.25, -3/4.',
          'Append positives from smallest to largest: 1/5, 0.4.',
        ],
        finalAnswer: '-1 1/3, -1.25, -3/4, 1/5, 0.4',
      },
    ],
    realWorldApplications: [
      'Marine biologists rank ocean trench depths (-10,984 m Mariana vs. -8,376 m Puerto Rico) to know which sits deeper.',
      'Finance apps rank account variances (-$12.40, -$3.15, +$45.00) from largest deficit to highest surplus.',
    ],
    commonMistakes: [
      {
        mistake: 'Concluding -3/4 > -1/2 because 3/4 > 1/2.',
        correction: 'Both numbers are negative: -0.75 is farther left than -0.50, so -3/4 < -1/2.',
      },
      {
        mistake: 'Rounding repeating decimals too early (e.g., turning -1/3 and -0.33 into equal numbers).',
        correction: '-1/3 = -0.333... lies slightly to the left of -0.330, so -1/3 < -0.33.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Replace the blank with <, >, or =:  -7/8 ___ -0.85',
        hint: 'Convert -7/8 to a decimal (divide 7 by 8).',
        solution: '-7/8 = -0.875, which is left of -0.85, so -7/8 < -0.85.',
      },
      {
        prompt: 'Compare |-2.4| and |2.1| using an inequality.',
        hint: 'Evaluate both absolute values first before comparing.',
        solution: '|-2.4| = 2.4 and |2.1| = 2.1, so |-2.4| > |2.1|.',
      },
    ],
    independentPractice: [
      { prompt: 'Order from least to greatest: -0.6, -2/3, 0, -0.65, 1/4.', answerKey: '-2/3, -0.65, -0.6, 0, 1/4' },
      { prompt: 'Which is greater: -9/10 or -0.89?', answerKey: '-0.89 (since -0.90 < -0.89)' },
      { prompt: 'Is -4 1/2 < -4.4 true or false?', answerKey: 'True (-4.5 < -4.4)' },
    ],
    criticalThinkingQuestions: [
      'Why can two numbers satisfy a < b while |a| > |b|?',
      'If x is between -1 and 0, will x or x^2 be farther to the right on a number line?',
    ],
    homework: {
      title: 'Rational Number Comparison Sheet',
      instructions: 'Convert and order mixed lists of signed numbers.',
      deliverables: [
        'Compare 6 pairs of fractions/decimals using <, >, or = and show decimal equivalents.',
        'Order 5 winter temperatures from coldest to warmest.',
      ],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'Which list orders the rational numbers from least to greatest?',
      options: [
        '-1.2, -5/4, -0.5, 0.2',
        '-5/4, -1.2, -0.5, 0.2',
        '-0.5, -1.2, -5/4, 0.2',
        '0.2, -0.5, -1.2, -5/4',
      ],
      correctIndex: 1,
      explanation: '-5/4 equals -1.25, which sits to the left of -1.20.',
    },
    assessmentItems: [
      {
        question: 'Which list orders the rational numbers from least to greatest?',
        options: [
          '-1.2, -5/4, -0.5, 0.2',
          '-5/4, -1.2, -0.5, 0.2',
          '-0.5, -1.2, -5/4, 0.2',
          '0.2, -0.5, -1.2, -5/4',
        ],
        correctIndex: 1,
        explanation: '-5/4 = -1.25 < -1.2 < -0.5 < 0.2.',
      },
      {
        question: 'Which inequality is TRUE?',
        options: ['-3/5 > -0.5', '-0.75 < -2/3', '|-4| < |3|', '-1/3 > 0'],
        correctIndex: 1,
        explanation: '-0.75 sits farther left than -0.666..., so -0.75 < -2/3.',
      },
    ],
    lessonSummary:
      'Converting negative and positive fractions and decimals into a single comparable format ensures accurate ordering along the number line.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u1-4',
    subjectId: 'pre-algebra',
    unitId: 'math-expressions-integers',
    topicId: 'topic-math-int-ops',
    topicTitle: 'Integer Operations & Order of Operations',
    subtopicId: 'sub-math-add-sub-int',
    subtopicTitle: 'Adding & Subtracting Integers',
    sequenceOrder: 4,
    progressionStage: 'beginner',
    standards: ['CCSS.7.NS.1'],
    title: 'Adding & Subtracting Integers',
    summary:
      'Add integers using sign/distance reasoning and rewrite every integer subtraction problem as adding the additive inverse.',
    difficulty: 'foundational',
    estimatedMinutes: 15,
    learningObjectives: [
      'Add integers with the same sign and with opposite signs using number-line or zero-pair models.',
      'Rewrite subtraction p - q as adding the additive inverse p + (-q) per CCSS.7.NS.1c.',
      'Find the positive distance between two rational numbers using |p - q|.',
    ],
    prerequisiteKnowledge: [
      'Absolute value and additive inverses from Topic 1.',
      'Basic mental addition and subtraction of whole numbers.',
    ],
    keyVocabulary: [
      { term: 'Same-Sign Addition', definition: 'Add absolute values and keep the shared sign (e.g., -8 + (-5) = -13).' },
      { term: 'Different-Sign Addition', definition: 'Subtract the smaller absolute value from the larger absolute value and keep the sign of the larger magnitude.' },
      { term: 'Subtracting via Inverse', definition: 'The rule p - q = p + (-q), turning subtraction into integer addition.' },
    ],
    sections: [
      {
        heading: 'Rules for Adding Signed Integers',
        paragraphs: [
          'When adding numbers with the same sign, both steps move in the same direction from zero: -9 + (-4) moves 9 units left and 4 more left to reach -13.',
          'When signs differ, one pulls right and the other pulls left. In -15 + 6, 6 zero pairs cancel, leaving 15 - 6 = 9 units in the negative direction, so the sum is -9.',
        ],
      },
      {
        heading: 'Why Subtracting a Negative Increases Value',
        paragraphs: [
          'By CCSS.7.NS.1c, subtraction is defined as adding the additive inverse: p - q = p + (-q). Subtracting a negative debt (-(-10)) removes a negative burden, which is identical to gaining +10.',
          'Thus 4 - (-10) becomes 4 + 10 = 14, and -7 - (-3) becomes -7 + 3 = -4.',
        ],
        calloutTitle: 'Two-Step Subtraction Habit',
        calloutBody:
          'Never jump straight to guessing signs on subtraction. Rewrite p - q as p + (-q) first, then apply integer addition rules.',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Rewriting Subtraction as Adding the Inverse',
        problem: 'Evaluate -14 - (-22) - 5.',
        steps: [
          'Rewrite subtracting -22 as adding +22: -14 + 22 - 5.',
          'Compute -14 + 22: signs differ, 22 - 14 = 8 (positive dominates).',
          'Rewrite - 5 as + (-5): 8 + (-5) = 3.',
        ],
        finalAnswer: '3',
      },
      {
        title: 'Distance Between Elevations',
        problem: 'Find the vertical distance between a mine shaft at -240 ft and a ridge at +185 ft.',
        steps: [
          'Use the distance formula |p - q|: |185 - (-240)|.',
          'Convert to addition: |185 + 240| = 425.',
        ],
        finalAnswer: '425 feet apart',
      },
    ],
    realWorldApplications: [
      'Airlines calculate altitude adjustments (+1,200 ft climb, -850 ft descent) to stay safely separated in flight corridors.',
      'Scorekeepers in golf track rounds relative to par (-3, +2, -1) across 18 holes.',
    ],
    commonMistakes: [
      {
        mistake: 'Thinking -8 - 5 equals -3 because 8 - 5 = 3.',
        correction: 'Rewrite -8 - 5 as -8 + (-5): both numbers are negative, so magnitudes add to -13.',
      },
      {
        mistake: 'Saying "two negatives always make a positive" when adding -6 + (-4).',
        correction: 'Two negatives multiply to a positive, NOT add! Adding two negatives gives a deeper negative (-10).',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Compute -19 + 12 using zero pairs.',
        hint: 'Subtract the smaller distance (12) from 19 and keep the sign of -19.',
        solution: '-7.',
      },
      {
        prompt: 'Rewrite -9 - (-15) as addition and evaluate.',
        hint: 'Subtracting -15 becomes adding +15.',
        solution: '-9 + 15 = 6.',
      },
    ],
    independentPractice: [
      { prompt: 'Evaluate -23 + (-17).', answerKey: '-40' },
      { prompt: 'Evaluate 11 - 29.', answerKey: '-18' },
      { prompt: 'Evaluate -6 - (-14) + (-8).', answerKey: '0' },
    ],
    criticalThinkingQuestions: [
      'When is p - q greater than p?',
      'Explain why |p - q| and |q - p| always produce the same result.',
    ],
    homework: {
      title: 'Integer Addition & Subtraction Fluency Set',
      instructions: 'Show the "add the opposite" rewrite step on every subtraction problem.',
      deliverables: [
        'Solve 8 integer addition/subtraction expressions.',
        'Compute the distance between -14°C and +21°C using |p - q|.',
      ],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'What is the value of -13 - (-5) + (-4)?',
      options: ['-22', '-12', '-4', '4'],
      correctIndex: 1,
      explanation: 'Rewrite as -13 + 5 + (-4) = -8 + (-4) = -12.',
    },
    assessmentItems: [
      {
        question: 'What is the value of -13 - (-5) + (-4)?',
        options: ['-22', '-12', '-4', '4'],
        correctIndex: 1,
        explanation: '-13 + 5 = -8, and -8 + (-4) = -12.',
      },
      {
        question: 'Which expression represents the distance between -9 and 16 on a number line?',
        options: ['|-9 + 16|', '|16 - (-9)|', '-9 - 16', '|-9| - |16|'],
        correctIndex: 1,
        explanation: 'Distance between two points p and q equals |p - q| = |16 - (-9)| = 25.',
      },
    ],
    lessonSummary:
      'Integer addition combines same-sign distances or cancels opposite pairs, while every subtraction p - q converts cleanly into p + (-q).',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u1-5',
    subjectId: 'pre-algebra',
    unitId: 'math-expressions-integers',
    topicId: 'topic-math-int-ops',
    topicTitle: 'Integer Operations & Order of Operations',
    subtopicId: 'sub-math-mul-div-int',
    subtopicTitle: 'Multiplying & Dividing Integers',
    sequenceOrder: 5,
    progressionStage: 'intermediate',
    standards: ['CCSS.7.NS.2'],
    title: 'Multiplying & Dividing Integers',
    summary:
      'Apply sign rules for products and quotients of integers using properties of operations, including why negative times negative is positive.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Multiply and divide signed integers fluently using same-sign and different-sign rules.',
      'Justify why (-1)(-1) = +1 via the distributive property and additive inverses (CCSS.7.NS.2a).',
      'Recognize why division by zero is undefined and apply sign rules to integer fractions.',
    ],
    prerequisiteKnowledge: [
      'Fluent multiplication tables and integer addition/subtraction.',
      'Understanding of the distributive property a(b + c) = ab + ac.',
    ],
    keyVocabulary: [
      { term: 'Product Sign Rule', definition: 'Same signs yield a positive product; opposite signs yield a negative product.' },
      { term: 'Quotient Sign Rule', definition: 'Same signs yield a positive quotient; opposite signs yield a negative quotient (divisor ≠ 0).' },
      { term: 'Undefined Division', definition: 'Dividing any number by 0 has no mathematical value because no number times 0 yields a nonzero dividend.' },
    ],
    sections: [
      {
        heading: 'Why Negative Times Negative Equals Positive',
        paragraphs: [
          'Grade 7 CCSS.7.NS.2a emphasizes understanding why (-a)(-b) = ab rather than just memorizing slogans. Consider (-3)(2 + (-2)) = (-3)(0) = 0.',
          'Expanding by the distributive property gives (-3)(2) + (-3)(-2) = 0, so -6 + (-3)(-2) = 0. Since only +6 cancels -6 to zero, (-3)(-2) MUST equal +6!',
        ],
      },
      {
        heading: 'Extending Sign Rules to Multi-Factor Products & Division',
        paragraphs: [
          'In a string of multiplied integers, count the negative factors: an even count of negatives creates a positive result, and an odd count of negatives creates a negative result (assuming no factor is 0).',
          'For integer division, -(p/q) = (-p)/q = p/(-q), meaning a single negative sign can sit in front, in the numerator, or in the denominator with the exact same value.',
        ],
        calloutTitle: 'Zero Divisor Alert',
        calloutBody:
          '0 divided by -8 equals 0, because (-8)(0) = 0. However, -8 divided by 0 is undefined!',
        calloutTone: 'safety',
      },
    ],
    workedExamples: [
      {
        title: 'Multi-Factor Signed Product',
        problem: 'Evaluate (-2)(-5)(-3)(4).',
        steps: [
          'Multiply magnitudes: 2 × 5 × 3 × 4 = 120.',
          'Count negative factors: (-2), (-5), (-3) is 3 negative factors (odd).',
          'An odd number of negative factors yields a negative product.',
        ],
        finalAnswer: '-120',
      },
      {
        title: 'Modeling Repeated Drops',
        problem: 'A stock drops $4 per day for 6 straight days. What is the cumulative change?',
        steps: [
          'Write -4 for each daily change multiplied by 6 days: 6 × (-4).',
          'Opposite signs produce a negative total: -24.',
        ],
        finalAnswer: '-$24 (a $24 drop)',
      },
    ],
    realWorldApplications: [
      'Glaciologists multiply average annual glacier retreat (-1.8 m/yr) over multiple decades to estimate net loss.',
      'Submarine crews calculate steady dive rates (-12 m/min × 8 min = -96 m) during descent checks.',
    ],
    commonMistakes: [
      {
        mistake: 'Mixing addition sign rules with multiplication rules, writing (-4)(-5) = -20.',
        correction: 'Wait—check the operation! (-4) + (-5) = -9, whereas (-4) × (-5) = +20.',
      },
      {
        mistake: 'Confusing -12 / 0 with 0.',
        correction: 'Any nonzero number divided by 0 is undefined; only 0 divided by a nonzero number equals 0.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Evaluate (-72) ÷ (-9) and verify by multiplication.',
        hint: 'Same signs yield a positive quotient.',
        solution: '+8, because (-9)(8) = -72.',
      },
      {
        prompt: 'Determine the sign of (-1)^7 without expanding all factors.',
        hint: 'Check whether the exponent 7 is even or odd.',
        solution: 'Negative (-1), because 7 negative factors is odd.',
      },
    ],
    independentPractice: [
      { prompt: 'Evaluate (-6) × 8 ÷ (-4).', answerKey: '12' },
      { prompt: 'Evaluate (-3) × (-2) × (-5).', answerKey: '-30' },
      { prompt: 'Evaluate (-64) ÷ 8 ÷ (-2).', answerKey: '4' },
    ],
    criticalThinkingQuestions: [
      'Why does (-a)/(-b) have the same value as a/b whenever b ≠ 0?',
      'Contrast (-4)^2 with -4^2 and explain why parentheses change the answer.',
    ],
    homework: {
      title: 'Signed Multiplication & Division Workshop',
      instructions: 'Compute products and quotients and write one short distributive-property proof.',
      deliverables: [
        'Solve 10 mixed integer multiplication and division problems.',
        'Write 3 sentences showing why (-4)(-5) = +20 using (-4)(5 + (-5)) = 0.',
      ],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'Which quotient is equivalent to -3/4?',
      options: ['(-3)/(-4)', '3/(-4)', '3/4', '-(-3)/4'],
      correctIndex: 1,
      explanation: 'Positive divided by negative gives a negative quotient: 3/(-4) = -3/4.',
    },
    assessmentItems: [
      {
        question: 'Which quotient is equivalent to -3/4?',
        options: ['(-3)/(-4)', '3/(-4)', '3/4', '-(-3)/4'],
        correctIndex: 1,
        explanation: 'A single negative sign in the denominator matches -(3/4).',
      },
      {
        question: 'What is the value of (-3)(-4)(-2)?',
        options: ['-24', '-10', '9', '24'],
        correctIndex: 0,
        explanation: '3 negative factors (odd) × product 24 = -24.',
      },
    ],
    lessonSummary:
      'Same-sign multiplication or division produces a positive result, opposite signs produce a negative result, and division by zero is always undefined.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-1',
    subjectId: 'pre-algebra',
    unitId: 'math-expressions-integers',
    topicId: 'topic-math-int-ops',
    topicTitle: 'Integer Operations & Order of Operations',
    subtopicId: 'sub-math-order-ops',
    subtopicTitle: 'Integers, Expressions & Order of Operations',
    sequenceOrder: 6,
    progressionStage: 'intermediate',
    standards: ['CCSS.7.NS.1', 'CCSS.7.NS.2', 'CCSS.7.NS.3'],
    title: 'Integers, Expressions & Order of Operations',
    summary:
      'Combine positive and negative integers cleanly inside multi-step expressions using GEMDAS grouping, exponents, and left-to-right rules.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Evaluate multi-step integer expressions strictly using GEMDAS / PEMDAS conventions.',
      'Handle fraction bars, brackets, and absolute value symbols as grouping symbols.',
      'Substitute signed integer values into algebraic expressions without losing negative signs.',
    ],
    prerequisiteKnowledge: [
      'Addition, subtraction, multiplication, and division of signed integers.',
      'Familiarity with whole-number exponents like 3^2 = 9.',
    ],
    keyVocabulary: [
      { term: 'GEMDAS', definition: 'Grouping symbols, Exponents, Multiplication/Division (left to right), Addition/Subtraction (left to right).' },
      { term: 'Grouping Symbol', definition: 'Parentheses (), brackets [], absolute value bars ||, or fraction bars separating numerator and denominator.' },
      { term: 'Substitution', definition: 'Replacing a variable with a specific number—always wrapped in parentheses if negative.' },
    ],
    sections: [
      {
        heading: 'GEMDAS Left-to-Right Tiebreakers',
        paragraphs: [
          'A frequent myth says multiplication always beats division, or addition always beats subtraction. In truth, multiplication and division have EQUAL priority—solve whichever comes first from left to right. Addition and subtraction also share equal priority left to right.',
          'Think of GEMDAS in four tiers: (1) Grouping inside out, (2) Exponents, (3) × and ÷ left-to-right, (4) + and - left-to-right.',
        ],
      },
      {
        heading: 'Substituting Negative Values Safely',
        paragraphs: [
          'When evaluating x^2 - 3x for x = -4, wrap -4 in parentheses before writing exponents or coefficients: (-4)^2 - 3(-4) = 16 - (-12) = 28.',
          'Leaving out parentheses turns (-4)^2 into -4^2 = -16, causing a sign error.',
        ],
        calloutTitle: 'Parentheses Protect Signs',
        calloutBody:
          'Whenever substituting a negative number for a variable, wrap it in parentheses immediately before computing any operation.',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Multi-Step Integer GEMDAS Expression',
        problem: 'Evaluate 18 - 3[4 + (-2)^3] ÷ 2.',
        steps: [
          'Evaluate inside brackets starting with the exponent: (-2)^3 = -8.',
          'Finish brackets: 4 + (-8) = -4. Expression is now 18 - 3(-4) ÷ 2.',
          'Multiply and divide left to right: 3(-4) = -12, then -12 ÷ 2 = -6.',
          'Subtract last: 18 - (-6) = 18 + 6 = 24.',
        ],
        finalAnswer: '24',
      },
      {
        title: 'Evaluating a Fraction Bar Grouping Expression',
        problem: 'Evaluate (-20 + 4) / (-2)^2.',
        steps: [
          'Simplify numerator grouping: -20 + 4 = -16.',
          'Simplify denominator exponent: (-2)^2 = 4.',
          'Divide numerator by denominator: -16 ÷ 4 = -4.',
        ],
        finalAnswer: '-4',
      },
    ],
    realWorldApplications: [
      'Physics energy and temperature conversion formulas mix division, multiplication, and subtraction of signed readings.',
      'Spreadsheet formulas follow exact operator precedence when computing net profit after tax and returns.',
    ],
    commonMistakes: [
      {
        mistake: 'Solving 24 ÷ 6 × 2 as 24 ÷ 12 = 2.',
        correction: 'Division appears left of multiplication, so compute (24 ÷ 6) × 2 = 4 × 2 = 8.',
      },
      {
        mistake: 'Confusing -5^2 with (-5)^2.',
        correction: '-5^2 means -(5 × 5) = -25, whereas (-5)^2 means (-5)(-5) = +25.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Evaluate -12 + 20 ÷ (-4) × 2 step by step.',
        hint: 'Perform 20 ÷ (-4) first, then multiply by 2, then add to -12.',
        solution: '20 ÷ (-4) = -5; -5 × 2 = -10; -12 + (-10) = -22.',
      },
      {
        prompt: 'Evaluate 2a - b^2 when a = -5 and b = -3.',
        hint: 'Substitute with parentheses: 2(-5) - (-3)^2.',
        solution: '-10 - 9 = -19.',
      },
    ],
    independentPractice: [
      { prompt: 'Evaluate 6 - 4(-3 + 8).', answerKey: '-14' },
      { prompt: 'Evaluate (-3)^2 - 15 ÷ (-3).', answerKey: '14' },
      { prompt: 'Evaluate |4 - 10| × (-2) + 5.', answerKey: '-7' },
    ],
    criticalThinkingQuestions: [
      'Where could you insert one pair of parentheses in 12 - 8 ÷ 2 + 6 so the answer equals 8?',
      'Why must a fraction bar act like invisible parentheses around both top and bottom before dividing?',
    ],
    homework: {
      title: 'GEMDAS & Variable Substitution Drill',
      instructions: 'Show one operation per line as an inverted pyramid to prevent sign mistakes.',
      deliverables: [
        'Evaluate 6 multi-step expressions showing each GEMDAS step.',
        'Evaluate x^2 + 4x - 1 for x = -2 and x = 3.',
      ],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'What is the value of 16 ÷ (-4) × 2 - (-3)?',
      options: ['-11', '-5', '1', '5'],
      correctIndex: 1,
      explanation: '16 ÷ (-4) = -4; -4 × 2 = -8; -8 - (-3) = -8 + 3 = -5.',
    },
    assessmentItems: [
      {
        question: 'What is the value of 16 ÷ (-4) × 2 - (-3)?',
        options: ['-11', '-5', '1', '5'],
        correctIndex: 1,
        explanation: 'Division then multiplication left to right yields -8, and adding +3 yields -5.',
      },
      {
        question: 'Evaluate x^2 - 2x when x = -3.',
        options: ['3', '-15', '15', '-3'],
        correctIndex: 2,
        explanation: '(-3)^2 - 2(-3) = 9 - (-6) = 15.',
      },
    ],
    lessonSummary:
      'Evaluating multi-step integer expressions requires wrapping substituted negative numbers in parentheses and resolving GEMDAS strictly tier by tier from left to right.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u1-7',
    subjectId: 'pre-algebra',
    unitId: 'math-expressions-integers',
    topicId: 'topic-math-rational-fluency',
    topicTitle: 'Rational Number Operations & Unit 1 Revision',
    subtopicId: 'sub-math-frac-dec-conv',
    subtopicTitle: 'Terminating vs. Repeating Decimals & Rational Conversion',
    sequenceOrder: 7,
    progressionStage: 'intermediate',
    standards: ['CCSS.7.NS.2'],
    title: 'Terminating vs. Repeating Decimals & Rational Conversion',
    summary:
      'Use long division to express every rational number a/b as either a terminating decimal or a repeating decimal with bar notation.',
    difficulty: 'grade-level',
    estimatedMinutes: 14,
    learningObjectives: [
      'Convert positive and negative fractions into decimals via long division (CCSS.7.NS.2d).',
      'Identify terminating versus repeating decimals and write repeating blocks using vinculum bar notation.',
      'Convert finite decimals back into simplified fractions.',
    ],
    prerequisiteKnowledge: [
      'Long division of decimals.',
      'Simplifying fractions using greatest common factor.',
    ],
    keyVocabulary: [
      { term: 'Terminating Decimal', definition: 'A decimal that ends with a remainder of 0 (e.g., 3/8 = 0.375).' },
      { term: 'Repeating Decimal', definition: 'A decimal in which one or more digits repeat forever in a steady cycle (e.g., 5/6 = 0.8333... = 0.83̄).' },
      { term: 'Bar Notation (Vinculum)', definition: 'A horizontal bar placed ONLY over the repeating digit sequence.' },
    ],
    sections: [
      {
        heading: 'Long Division Reveals Decimal Behavior',
        paragraphs: [
          'Every rational number p/q can be divided as p ÷ q. If long division eventually reaches a remainder of 0, the decimal terminates. If a remainder repeats, the digits between the first appearance and repeat will loop endlessly.',
          'Mathematically, a simplified fraction terminates if and only if its denominator has ONLY prime factors of 2 and/or 5 (such as 2, 4, 5, 8, 10, 20, 25). Denominators with factors like 3, 7, or 11 repeat!',
        ],
      },
      {
        heading: 'Placing the Repeating Bar Correctly',
        paragraphs: [
          'When converting -5/12, 5 ÷ 12 = 0.41666... Notice that 4 and 1 occur once before 6 repeats. Place the bar ONLY over 6: -0.416̄.',
        ],
        calloutTitle: 'Sign Carries Over',
        calloutBody:
          'Perform long division on positive magnitudes first, then attach the negative sign once at the start of the decimal.',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Converting a Negative Mixed Number to a Repeating Decimal',
        problem: 'Write -2 5/6 as a decimal.',
        steps: [
          'Keep the negative integer part -2 aside.',
          'Divide 5 ÷ 6: 5.0 ÷ 6 = 0.8 (remainder 2); 20 ÷ 6 = 3 (remainder 2 again).',
          'Since remainder 2 repeats immediately, 3 repeats endlessly: 0.83̄.',
          'Combine with -2: -2.83̄.',
        ],
        finalAnswer: '-2.83̄',
      },
    ],
    realWorldApplications: [
      'Machinists translate blueprint fractions (such as 7/16 inch = 0.4375 in) into digital caliper decimal readouts.',
      'Batting averages and financial interest shares store exact fractions internally before displaying rounded decimals.',
    ],
    commonMistakes: [
      {
        mistake: 'Putting the repeating bar over the entire decimal: writing 5/6 = 0.83̅83̅ instead of 0.83̄.',
        correction: 'Only put the bar over the digit(s) that actually repeat.',
      },
      {
        mistake: 'Confusing 1/3 with 0.33.',
        correction: '0.33 stops at hundredths; 1/3 is strictly larger as 0.3̄.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Convert -7/8 to a decimal and classify it as terminating or repeating.',
        hint: 'Denominator 8 = 2×2×2, so it terminates.',
        solution: '-0.875 (terminating).',
      },
      {
        prompt: 'Write 0.36 as a fraction in simplest form.',
        hint: 'Read as 36 hundredths (36/100) and divide top and bottom by 4.',
        solution: '9/25.',
      },
    ],
    independentPractice: [
      { prompt: 'Convert 4/11 to a decimal using bar notation.', answerKey: '0.36̅ (0.36 repeating)' },
      { prompt: 'Convert -9/20 to a decimal.', answerKey: '-0.45' },
      { prompt: 'Predict without dividing whether 7/15 terminates or repeats.', answerKey: 'Repeats (denominator 15 = 3 × 5 includes factor 3).' },
    ],
    criticalThinkingQuestions: [
      'Why must ANY fraction p/q (with q ≠ 0) either terminate or repeat—never go forever without repeating?',
      'Which is closer to 1/3: 0.33 or 0.3333? By how much?',
    ],
    homework: {
      title: 'Fraction-to-Decimal Long Division Practice',
      instructions: 'Show complete long division remainders for every conversion.',
      deliverables: [
        'Convert 3/8, -5/6, 7/12, -2/9, and 1 3/4 into decimals.',
        'Simplify 0.625 and -0.28 back into reduced fractions.',
      ],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'What is -5/8 written as a decimal?',
      options: ['-0.58', '-0.625', '-0.625̄', '-1.6'],
      correctIndex: 1,
      explanation: '5 ÷ 8 = 0.625 exactly (terminating), so -5/8 = -0.625.',
    },
    assessmentItems: [
      {
        question: 'What is -5/8 written as a decimal?',
        options: ['-0.58', '-0.625', '-0.625̄', '-1.6'],
        correctIndex: 1,
        explanation: '5 divided by 8 terminates evenly at 0.625.',
      },
      {
        question: 'Which fraction produces a repeating decimal?',
        options: ['3/16', '9/25', '7/12', '11/20'],
        correctIndex: 2,
        explanation: '12 has a prime factor of 3, so 7/12 = 0.583̄ repeats.',
      },
    ],
    lessonSummary:
      'Under CCSS.7.NS.2d, every rational number converts via long division into either a terminating decimal or a repeating decimal marked with a bar.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u1-8',
    subjectId: 'pre-algebra',
    unitId: 'math-expressions-integers',
    topicId: 'topic-math-rational-fluency',
    topicTitle: 'Rational Number Operations & Unit 1 Revision',
    subtopicId: 'sub-math-signed-frac-dec',
    subtopicTitle: 'Operations with Signed Fractions & Decimals',
    sequenceOrder: 8,
    progressionStage: 'advanced',
    standards: ['CCSS.7.NS.2', 'CCSS.7.NS.3'],
    title: 'Operations with Signed Fractions & Decimals',
    summary:
      'Compute fluently with positive and negative fractions, mixed numbers, and decimals across multi-step real-world rational number problems.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Add and subtract signed fractions and mixed numbers with unlike denominators.',
      'Multiply and divide signed fractions and decimals cleanly using reciprocals and sign rules.',
      'Decide strategically when converting to fractions vs. decimals simplifies a multi-step problem.',
    ],
    prerequisiteKnowledge: [
      'Integer sign rules for all four operations.',
      'Converting mixed numbers to improper fractions and finding least common denominators.',
    ],
    keyVocabulary: [
      { term: 'Multiplicative Inverse (Reciprocal)', definition: 'Flipping a nonzero fraction a/b to b/a; their product is +1 (keeping the same sign).' },
      { term: 'Improper Fraction', definition: 'A fraction whose numerator magnitude equals or exceeds its denominator, used before multiplying/dividing mixed numbers.' },
    ],
    sections: [
      {
        heading: 'Signed Fractions: Same Steps, Extra Care with Signs',
        paragraphs: [
          'Adding or subtracting signed fractions follows the exact same integer sign rules once denominators match. For -3/4 + 1/6, common denominator 12 gives -9/12 + 2/12 = -7/12.',
          'When multiplying or dividing mixed numbers like -2 1/2 ÷ 1 1/4, ALWAYS convert to improper fractions first (-5/2 ÷ 5/4), keep the sign while taking the reciprocal (-5/2 × 4/5), cross-simplify, and get -2.',
        ],
      },
      {
        heading: 'Choosing Decimals vs. Fractions Strategically',
        paragraphs: [
          'If a problem mixes repeating fractions like 1/3 with 0.75, convert 0.75 to 3/4 so you lose zero rounding precision. If all numbers terminate cleanly (-4.2 × 0.5), decimal arithmetic is fast and exact.',
        ],
        calloutTitle: 'Reciprocal Sign Warning',
        calloutBody:
          'The multiplicative inverse keeps the negative sign! The reciprocal of -3/5 is -5/3 because (-3/5)(-5/3) = +1.',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Dividing Signed Mixed Numbers',
        problem: 'Evaluate -3 1/3 ÷ (-1 2/3).',
        steps: [
          'Convert mixed numbers to improper fractions: -10/3 ÷ (-5/3).',
          'Multiply by the reciprocal of the divisor: (-10/3) × (-3/5).',
          'Apply sign rule (negative × negative = positive) and cancel 3s: 10/5 = 2.',
        ],
        finalAnswer: '2',
      },
      {
        title: 'Multi-Step Rational Temperature Problem',
        problem: 'A freezer starts at 1.4°C and cools by 2.25°C per hour for 3.2 hours. What is the final temperature?',
        steps: [
          'Compute total cooling: -2.25 × 3.2 = -7.2°C.',
          'Add to starting temperature: 1.4 + (-7.2) = -5.8°C.',
        ],
        finalAnswer: '-5.8°C',
      },
    ],
    realWorldApplications: [
      'Carpenters trim wood moldings using signed fractional adjustments like -1 3/8 in and +5/16 in.',
      'Bank portfolios track fractional stock share changes (-1/8 point, +3/4 point) over trading sessions.',
    ],
    commonMistakes: [
      {
        mistake: 'Multiplying whole parts and fraction parts separately: -2 1/2 × 3 1/4 ≠ -6 1/8.',
        correction: 'Always convert mixed numbers to improper fractions first before multiplying or dividing.',
      },
      {
        mistake: 'Dropping the negative sign on the fractional part of -3 2/5, treating it as -3 + 2/5.',
        correction: '-3 2/5 means -(3 + 2/5) = -17/5, NOT -13/5.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Evaluate -2/3 - (-5/6).',
        hint: 'Rewrite as -2/3 + 5/6 and convert -2/3 to sixths.',
        solution: '-4/6 + 5/6 = 1/6.',
      },
      {
        prompt: 'Compute (-1.6) × (-0.25).',
        hint: 'Multiplying by 0.25 is taking one-fourth; two negatives make positive.',
        solution: '+0.4.',
      },
    ],
    independentPractice: [
      { prompt: 'Evaluate -5/8 × 4/15.', answerKey: '-1/6' },
      { prompt: 'Evaluate -4.8 + 1.35.', answerKey: '-3.45' },
      { prompt: 'Evaluate 2 1/4 ÷ (-3/4).', answerKey: '-3' },
    ],
    criticalThinkingQuestions: [
      'Why does multiplying -3/4 by a number between 0 and 1 make the result GREATER than -3/4 on the number line?',
      'Verify by calculation why -(3 + 2/5) = -17/5 while -3 + 2/5 = -13/5.',
    ],
    homework: {
      title: 'Signed Rational Operations Challenge',
      instructions: 'Show improper fractions and common denominators neatly.',
      deliverables: [
        'Complete 4 fraction/mixed-number operations and 4 decimal operations.',
        'Solve one multi-step checking account ledger starting at $24.50 with 3 debits and 1 deposit.',
      ],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'What is the value of -2 1/2 ÷ 5/4?',
      options: ['-25/8', '-2', '2', '-1/2'],
      correctIndex: 1,
      explanation: '-2 1/2 = -5/2; multiplying by reciprocal 4/5 gives -20/10 = -2.',
    },
    assessmentItems: [
      {
        question: 'What is the value of -2 1/2 ÷ 5/4?',
        options: ['-25/8', '-2', '2', '-1/2'],
        correctIndex: 1,
        explanation: '(-5/2) × (4/5) = -2.',
      },
      {
        question: 'Evaluate -3/5 + 0.25.',
        options: ['-0.85', '-0.35', '0.35', '-0.20'],
        correctIndex: 1,
        explanation: '-3/5 = -0.60, and -0.60 + 0.25 = -0.35.',
      },
    ],
    lessonSummary:
      'Operating on signed fractions and decimals unifies integer sign laws with exact rational arithmetic, using improper fractions for products/quotients and common forms for sums.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u1-9',
    subjectId: 'pre-algebra',
    unitId: 'math-expressions-integers',
    topicId: 'topic-math-rational-fluency',
    topicTitle: 'Rational Number Operations & Unit 1 Revision',
    subtopicId: 'sub-math-u1-revision',
    subtopicTitle: 'Unit 1 Revision & Exam Practice',
    sequenceOrder: 9,
    progressionStage: 'revision',
    standards: ['CCSS.7.NS.1', 'CCSS.7.NS.2', 'CCSS.7.NS.3'],
    title: 'Unit 1 Revision & Exam Practice',
    summary:
      'Synthesize all CCSS 7.NS skills: number-line models, additive/multiplicative inverses, GEMDAS with signed rational numbers, and multi-step applications.',
    difficulty: 'grade-level',
    estimatedMinutes: 18,
    learningObjectives: [
      'Audit and eliminate sign errors across addition, subtraction, multiplication, and division of rational numbers.',
      'Select optimal strategies (decimals vs. fractions, zero pairs, associative grouping) on timed Unit 1 assessments.',
      'Solve multi-step real-world word problems combining signed integers, fractions, and decimals.',
    ],
    prerequisiteKnowledge: [
      'Completion of Topics 1, 2, and 3 in Unit 1 (Expressions & Integers).',
    ],
    keyVocabulary: [
      { term: 'Zero Pair Check', definition: 'Scanning sums first for opposite terms a + (-a) = 0 before computing remaining values.' },
      { term: 'Net Change', definition: 'The overall signed difference between ending state and starting state across multiple steps.' },
    ],
    sections: [
      {
        heading: 'Unit 1 Concept Map & Decision Tree',
        paragraphs: [
          'Before tackling any Unit 1 test problem, check which operation you are performing: Adding/Subtracting? Rewrite a - b as a + (-b), align denominators/decimals, and apply distance-vs-zero rules.',
          'Multiplying/Dividing? Convert mixed numbers to improper fractions, flip divisors to reciprocals, multiply magnitudes, and count negative factors (even = +, odd = -).',
        ],
      },
      {
        heading: 'Exam-Day Sanity Checks',
        paragraphs: [
          'Ask two quick reasonableness questions after every calculation: (1) Should the answer be positive or negative given the story context? (2) Does the magnitude fit rough estimation?',
        ],
        calloutTitle: 'Top Unit 1 Trap to Avoid',
        calloutBody:
          'Watch out for "-x^2 vs (-x)^2" and "p - (-q) = p + q". Over half of lost test points happen on signs, not arithmetic!',
        calloutTone: 'safety',
      },
    ],
    workedExamples: [
      {
        title: 'Comprehensive Unit 1 Exam Problem',
        problem: 'A diver begins at -12.5 ft, ascends at 1.5 ft/sec for 6 seconds, then descends 4 1/4 ft. Find his final depth.',
        steps: [
          'Compute ascent change: +1.5 × 6 = +9 ft.',
          'Convert -4 1/4 ft to decimal -4.25 ft.',
          'Combine from start: -12.5 + 9 - 4.25 = -3.5 - 4.25 = -7.75 ft.',
        ],
        finalAnswer: '-7.75 ft (or -7 3/4 ft)',
      },
    ],
    realWorldApplications: [
      'Hydrologists compute net reservoir level changes balancing seasonal snowmelt inflows (+), evaporation (-), and municipal supply outflows (-).',
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting to distribute a negative sign or dropping parentheses when substituting x = -2.',
        correction: 'Always wrap substituted negative values in parentheses.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Compute mentally using properties: -14.7 + 8.3 + 14.7 - 1.3.',
        hint: 'Pair -14.7 and +14.7 first to make 0.',
        solution: '0 + (8.3 - 1.3) = 7.',
      },
      {
        prompt: 'Evaluate (-2)^3 - 12 ÷ (-3/4).',
        hint: '(-2)^3 = -8, and dividing by -3/4 multiplies by -4/3.',
        solution: '-8 - (-16) = 8.',
      },
    ],
    independentPractice: [
      { prompt: 'Evaluate -3/4 + 1.25 - 1/2.', answerKey: '0' },
      { prompt: 'Evaluate (-1.5)(-4) ÷ (-0.5).', answerKey: '-12' },
      { prompt: 'Find the distance between -14 1/2 and 6 1/4.', answerKey: '20 3/4 (20.75)' },
    ],
    criticalThinkingQuestions: [
      'Create a 3-operation expression using -2, 3/4, and -1.5 whose final value is exactly 0.',
    ],
    homework: {
      title: 'Unit 1 Self-Check Practice Sheet',
      instructions: 'Complete without a calculator and verify every sign using estimation.',
      deliverables: [
        'Solve 10 mixed rational operations problems spanning CCSS.7.NS.1–3.',
      ],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'Evaluate: -4.5 + 2 × (-1.5)^2.',
      options: ['-9', '-2.25', '0', '9'],
      correctIndex: 2,
      explanation: '(-1.5)^2 = 2.25; 2 × 2.25 = 4.5; -4.5 + 4.5 = 0.',
    },
    assessmentItems: [
      {
        question: 'Evaluate: -4.5 + 2 × (-1.5)^2.',
        options: ['-9', '-2.25', '0', '9'],
        correctIndex: 2,
        explanation: 'Exponents first: 2.25, multiply by 2 = 4.5, then -4.5 + 4.5 = 0.',
      },
      {
        question: 'A glacier shrank 3/8 meter per year for 4 years, then gained 0.5 meter in year 5. What was the net change?',
        options: ['-2.0 m', '-1.0 m', '+1.0 m', '-1.5 m'],
        correctIndex: 1,
        explanation: '4 × (-3/8) = -1.5 m; -1.5 + 0.5 = -1.0 m.',
      },
    ],
    lessonSummary:
      'Mastering CCSS 7.NS means seamlessly uniting sign logic, exact rational conversion, and GEMDAS verification across real-world multi-step problems.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u2-1',
    subjectId: 'pre-algebra',
    unitId: 'math-ratios-percents',
    topicId: 'topic-math-ratios-rates',
    topicTitle: 'Unit Rates & Proportional Relationships',
    subtopicId: 'sub-math-complex-rates',
    subtopicTitle: 'Complex Fractions & Unit Rates',
    sequenceOrder: 10,
    progressionStage: 'beginner',
    standards: ['CCSS.7.RP.1'],
    title: 'Complex Fractions & Unit Rates',
    summary:
      'Compute unit rates when both quantities are fractions or mixed numbers using complex fraction division.',
    difficulty: 'foundational',
    estimatedMinutes: 14,
    learningObjectives: [
      'Set up ratios involving fractions (such as miles per hour or cost per pound) as complex fractions.',
      'Simplify complex fractions by multiplying by the reciprocal of the denominator.',
      'Compare unit rates to identify the faster speed or better value.',
    ],
    prerequisiteKnowledge: [
      'Dividing fractions using reciprocals.',
      'Basic Grade 6 unit rates with whole numbers.',
    ],
    keyVocabulary: [
      { term: 'Complex Fraction', definition: 'A fraction in which the numerator, the denominator, or both contain fractions (e.g., (3/4)/(1/2)).' },
      { term: 'Unit Rate', definition: 'A comparison of two quantities expressed per 1 single unit of the second quantity.' },
    ],
    sections: [
      {
        heading: 'Turning "Per 1 Unit" into Fraction Division',
        paragraphs: [
          'If a jogger runs 3/4 mile in 1/6 hour, her speed in miles PER hour places miles in the numerator and hours in the denominator: (3/4) ÷ (1/6).',
          'Converting division to multiplication by the reciprocal gives (3/4) × (6/1) = 18/4 = 4 1/2 miles per hour (mph).',
        ],
      },
      {
        heading: 'Checking Both Unit Rates (Miles/Hour vs Hours/Mile)',
        paragraphs: [
          'Notice how flipping the order changes the unit rate’s meaning: (1/6 hr) ÷ (3/4 mi) = 2/9 hour per mile. Always write the word "per" with units attached so you never invert the desired comparison.',
        ],
        calloutTitle: 'Unit Matching Rule',
        calloutBody:
          'Whatever unit follows the word "per" (per hour, per pound, per gallon) ALWAYS goes in the denominator!',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Computing Paint Coverage Per Gallon',
        problem: 'A painter covers 2 1/4 walls using 3/4 gallon of paint. How many walls can 1 gallon cover?',
        steps: [
          'Identify target rate: walls PER gallon -> walls in numerator, gallons in denominator.',
          'Convert 2 1/4 to 9/4 and set up (9/4) ÷ (3/4).',
          'Multiply by reciprocal: (9/4) × (4/3) = 9/3 = 3.',
        ],
        finalAnswer: '3 walls per gallon',
      },
    ],
    realWorldApplications: [
      'Grocery shoppers divide $3.60 by 3/4 lb ($4.80/lb) vs. $2.90 by 1/2 lb ($5.80/lb) to pick the better deal.',
      'Bakers scale recipes when measuring 2/3 cup of flour per 1/4 batch of dough.',
    ],
    commonMistakes: [
      {
        mistake: 'Flipping the numerator instead of the denominator when computing (a/b) ÷ (c/d).',
        correction: 'Keep the top fraction unchanged and multiply by the reciprocal of the bottom fraction.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'A hose fills 1/3 of a tank in 1/12 hour. What is the fill rate in tanks per hour?',
        hint: 'Compute (1/3) ÷ (1/12).',
        solution: '(1/3) × (12/1) = 4 tanks per hour.',
      },
    ],
    independentPractice: [
      { prompt: 'A snail crawls 5/8 meter in 1/4 minute. Find its speed in meters per minute.', answerKey: '2 1/2 (2.5) m/min' },
      { prompt: '1/2 pound of almonds costs $3.75. Find the cost per pound.', answerKey: '$7.50 per pound' },
    ],
    criticalThinkingQuestions: [
      'If a complex fraction (a/b)/(c/d) has c/d < 1, why is the resulting unit rate larger than a/b?',
    ],
    homework: {
      title: 'Complex Fraction Unit Rate Problems',
      instructions: 'Write the target units first for each word problem.',
      deliverables: [
        'Solve 5 fractional unit rate problems and circle the "better buy" comparison.',
      ],
      estimatedMinutes: 14,
    },
    reviewCheck: {
      question: 'A cyclist rides 4 1/2 miles in 3/8 hour. What is her speed in miles per hour?',
      options: ['1 11/16 mph', '6 mph', '12 mph', '16 mph'],
      correctIndex: 2,
      explanation: '(9/2) ÷ (3/8) = (9/2) × (8/3) = 72/6 = 12 mph.',
    },
    assessmentItems: [
      {
        question: 'A cyclist rides 4 1/2 miles in 3/8 hour. What is her speed in miles per hour?',
        options: ['1 11/16 mph', '6 mph', '12 mph', '16 mph'],
        correctIndex: 2,
        explanation: '9/2 × 8/3 = 12 mph.',
      },
      {
        question: 'Which ratio represents a unit rate of 6 meters per second?',
        options: ['3 m in 1/2 s', '2 m in 1/2 s', '1/2 m in 3 s', '12 m in 3 s'],
        correctIndex: 0,
        explanation: '3 ÷ (1/2) = 6 meters per second.',
      },
    ],
    lessonSummary:
      'Complex fraction unit rates place the target "per" unit in the denominator and simplify cleanly by multiplying by its reciprocal.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u2-2',
    subjectId: 'pre-algebra',
    unitId: 'math-ratios-percents',
    topicId: 'topic-math-ratios-rates',
    topicTitle: 'Unit Rates & Proportional Relationships',
    subtopicId: 'sub-math-prop-tables-graphs',
    subtopicTitle: 'Proportional Relationships in Tables & Graphs',
    sequenceOrder: 11,
    progressionStage: 'intermediate',
    standards: ['CCSS.7.RP.2'],
    title: 'Proportional Relationships in Tables & Graphs',
    summary:
      'Test whether two quantities are proportional by checking equivalent y/x ratios in tables and straight lines through (0, 0) on graphs.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Determine whether a ratio table represents a proportional relationship by testing y/x across all rows.',
      'Identify the two visual requirements of a proportional graph: a straight line passing through the origin (0, 0).',
      'Distinguish proportional pricing or motion from non-proportional relationships with a fixed flat fee.',
    ],
    prerequisiteKnowledge: [
      'Plotting ordered pairs (x, y) in Quadrant I.',
      'Simplifying ratios and unit rates.',
    ],
    keyVocabulary: [
      { term: 'Proportional Relationship', definition: 'A relationship between x and y where every nonzero pair shares the exact same ratio y/x.' },
      { term: 'Origin (0, 0)', definition: 'The point where x = 0 and y = 0; every proportional graph must pass through (0, 0).' },
    ],
    sections: [
      {
        heading: 'The Two-Test Table Rule',
        paragraphs: [
          'In a table, never check only the first pair! Compute y/x for EVERY row with x ≠ 0. If even one row yields a different quotient, the relationship is NOT proportional.',
          'Example: Movie tickets cost $12 for 1, $24 for 2, $36 for 3 -> 12/1 = 24/2 = 36/3 = 12 (proportional). However, a $5 online booking fee makes total cost $17, $29, $41 -> ratios 17, 14.5, 13.67 differ (NOT proportional).',
        ],
      },
      {
        heading: 'Reading Proportional Graphs at a Glance',
        paragraphs: [
          'Per CCSS.7.RP.2a, a coordinate graph shows a proportional relationship if and only if: (1) all points lie on a single straight line, AND (2) that line passes through the origin (0, 0). A curved graph or a straight line starting at (0, 5) is NOT proportional.',
        ],
        calloutTitle: 'Two Questions for Every Graph',
        calloutBody:
          'Ask: "Is it straight?" AND "Does it hit (0, 0)?" Both must be YES for the relationship to be proportional.',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Testing a Distance-Time Table',
        problem: 'A train travels 90 miles in 1.5 hr, 180 miles in 3 hr, and 300 miles in 5 hr. Is distance proportional to time?',
        steps: [
          'Compute y/x for row 1: 90 / 1.5 = 60 mph.',
          'Compute y/x for row 2: 180 / 3 = 60 mph.',
          'Compute y/x for row 3: 300 / 5 = 60 mph.',
          'All ratios equal 60, and 0 hours gives 0 miles.',
        ],
        finalAnswer: 'Yes, distance is proportional to time at 60 mph.',
      },
    ],
    realWorldApplications: [
      'Gym memberships with a $40 enrollment fee plus $25/month are straight lines starting at (0, 40)—non-proportional—so doubling months does not double total cost.',
    ],
    commonMistakes: [
      {
        mistake: 'Thinking any straight line on a graph is proportional.',
        correction: 'A straight line with a non-zero y-intercept (like y = 3x + 4) is linear, NOT proportional.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Explain why a table with points (1, 8), (2, 13), (3, 18) is NOT proportional even though y increases by 5 each step.',
        hint: 'Check y/x for each ordered pair.',
        solution: '8/1 = 8, 13/2 = 6.5, and 18/3 = 6. The ratios are not constant (there is an initial +3 offset).',
      },
    ],
    independentPractice: [
      { prompt: 'Does the point (0, 12) lie on a proportional graph? Why or why not?', answerKey: 'No; a proportional line must pass through (0, 0).' },
      { prompt: 'If 4 notebooks cost $10 and 6 notebooks cost $15, find the cost of 10 proportional notebooks.', answerKey: '$25 ($2.50 each).' },
    ],
    criticalThinkingQuestions: [
      'Why does buying 0 items costing $0 guarantee (0, 0) is on the graph of unit pricing without fees?',
    ],
    homework: {
      title: 'Proportional Table & Graph Inspector',
      instructions: 'Test 4 tables and 2 plotted graphs for proportionality.',
      deliverables: [
        'Calculate y/x for all rows in 4 tables and state Proportional / Not Proportional with evidence.',
      ],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'Which graph ALWAYS represents a proportional relationship?',
      options: [
        'A straight line passing through (0, 4)',
        'A smooth curve passing through (0, 0)',
        'A straight line passing through (0, 0) and (2, 9)',
        'A horizontal line at y = 5',
      ],
      correctIndex: 2,
      explanation: 'Proportional relationships form straight lines that pass through the origin (0, 0).',
    },
    assessmentItems: [
      {
        question: 'Which graph ALWAYS represents a proportional relationship?',
        options: [
          'A straight line passing through (0, 4)',
          'A smooth curve passing through (0, 0)',
          'A straight line passing through (0, 0) and (2, 9)',
          'A horizontal line at y = 5',
        ],
        correctIndex: 2,
        explanation: 'Both conditions hold: straight line and passes through (0, 0).',
      },
      {
        question: 'In a table, x = {2, 4, 5} and y = {7, 14, 17.5}. Is the relationship proportional?',
        options: [
          'Yes, constant ratio 3.5',
          'No, because x jumps by 1 at the end',
          'No, 17.5 is a decimal',
          'Yes, constant ratio 2',
        ],
        correctIndex: 0,
        explanation: '7/2 = 3.5, 14/4 = 3.5, and 17.5/5 = 3.5.',
      },
    ],
    lessonSummary:
      'Proportional relationships maintain a constant ratio y/x across every table entry and always graph as a straight line passing through (0, 0).',
  }),
];
