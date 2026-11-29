import type { Lesson } from '../../types/study';
import { defineGrade7Lesson } from './lessonBuilder';

export const PRE_ALGEBRA_PART2_LESSONS: Lesson[] = [
  defineGrade7Lesson({
    id: 'math-lesson-u2-3',
    subjectId: 'pre-algebra',
    unitId: 'math-ratios-percents',
    topicId: 'topic-math-ratios-rates',
    topicTitle: 'Unit Rates & Proportional Relationships',
    subtopicId: 'sub-math-const-k',
    subtopicTitle: 'Constant of Proportionality (y = kx)',
    sequenceOrder: 12,
    progressionStage: 'intermediate',
    standards: ['CCSS.7.RP.2'],
    title: 'Constant of Proportionality (y = kx)',
    summary:
      'Identify the constant of proportionality k = y/x from tables, graphs, and descriptions, interpret the point (1, r), and write equations y = kx.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Compute the constant of proportionality k = y/x for any proportional relationship.',
      'Write proportional equations in the form y = kx to predict unknown outputs and inputs.',
      'Interpret what (0, 0) and (1, r) signify on a proportional graph (CCSS.7.RP.2d).',
    ],
    prerequisiteKnowledge: [
      'Testing tables and graphs for proportionality.',
      'Solving basic one-step multiplication and division equations.',
    ],
    keyVocabulary: [
      { term: 'Constant of Proportionality (k)', definition: 'The unchanging ratio k = y/x relating proportional quantities in y = kx.' },
      { term: 'Unit Rate Point (1, r)', definition: 'The coordinate on a proportional graph where x = 1, revealing the unit rate r = k.' },
    ],
    sections: [
      {
        heading: 'From Ratio Tables to Equations y = kx',
        paragraphs: [
          'Once a relationship passes the proportionality check, every pair obeys k = y/x, which rearranges to y = kx. Knowing k unlocks any value instantly.',
          'For example, if 5 pounds of apples cost $12.00, then k = 12/5 = $2.40 per pound, and total cost c for p pounds is c = 2.40p.',
        ],
      },
      {
        heading: 'Meaning of (1, r) on Graphs',
        paragraphs: [
          'Look at x = 1 on any proportional line: the height y at (1, r) equals the exact unit rate k. On a distance-time graph where (1, 55) appears, the vehicle drives 55 miles in 1 hour.',
        ],
        calloutTitle: 'Check Order of Division',
        calloutBody:
          'k is always y divided by x—never x divided by y! Check by plugging (x, y) back into y = kx.',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Finding k and Predicting with y = kx',
        problem: 'A graph passes through (0, 0) and (4, 18), where x is hours and y is earnings ($). Write the equation and find earnings for 9 hours.',
        steps: [
          'Compute k = y/x = 18 / 4 = 4.5 (or $4.50/hr? Or wait: hourly pay rate k = 4.50, meaning $4.50—or say $18 for 4 bags). Let’s write y = 4.5x.',
          'Plug in x = 9: y = 4.5(9) = 40.5.',
        ],
        finalAnswer: 'Equation: y = 4.5x; at x = 9, y = 40.5 ($40.50).',
      },
    ],
    realWorldApplications: [
      'Fuel consumption equations (d = 32g) estimate highway driving range directly from gallons in the tank.',
    ],
    commonMistakes: [
      {
        mistake: 'Computing k = x/y instead of k = y/x.',
        correction: 'Always divide the dependent vertical variable y by the independent horizontal variable x.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'A proportional line passes through (6, 21). Find k and interpret the point (1, k).',
        hint: 'Divide 21 by 6.',
        solution: 'k = 21/6 = 3.5; (1, 3.5) represents 3.5 units of y per 1 unit of x.',
      },
    ],
    independentPractice: [
      { prompt: 'Write y = kx if y = 54 when x = 9.', answerKey: 'y = 6x' },
      { prompt: 'If d = 14t describes tortoise distance (feet) in t minutes, what does (1, 14) mean?', answerKey: 'The tortoise moves 14 feet in 1 minute.' },
    ],
    criticalThinkingQuestions: [
      'Why does changing which quantity goes on the x-axis change k to its reciprocal 1/k?',
    ],
    homework: {
      title: 'y = kx Modeling Assignment',
      instructions: 'Identify k and interpret unit points across graphs and tables.',
      deliverables: [
        'Write y = kx for 4 scenarios and find both an output given x and an input given y.',
      ],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'A proportional graph passes through (0, 0) and (5, 32). Which equation models this line?',
      options: ['y = 32x', 'y = 6.4x', 'y = 5x', 'y = 0.156x'],
      correctIndex: 1,
      explanation: 'k = y/x = 32/5 = 6.4, so y = 6.4x.',
    },
    assessmentItems: [
      {
        question: 'A proportional graph passes through (0, 0) and (5, 32). Which equation models this line?',
        options: ['y = 32x', 'y = 6.4x', 'y = 5x', 'y = 0.156x'],
        correctIndex: 1,
        explanation: '32 ÷ 5 = 6.4, yielding y = 6.4x.',
      },
      {
        question: 'On a proportional graph of cost y vs. pounds x, the point (1, 3.75) means:',
        options: ['3.75 pounds cost $1', '1 pound costs $3.75', 'Total cost starts at $3.75', '3.75 items are free'],
        correctIndex: 1,
        explanation: 'In (1, r), x = 1 pound and y = $3.75.',
      },
    ],
    lessonSummary:
      'Every proportional relationship follows y = kx, where k = y/x is the constant of proportionality matching the unit rate point (1, k).',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u2-4',
    subjectId: 'pre-algebra',
    unitId: 'math-ratios-percents',
    topicId: 'topic-math-scale-percents',
    topicTitle: 'Proportions, Scale Drawings & Percent Applications',
    subtopicId: 'sub-math-scale-drawings',
    subtopicTitle: 'Scale Drawings, Map Scales & Area Scaling',
    sequenceOrder: 13,
    progressionStage: 'intermediate',
    standards: ['CCSS.7.G.1'],
    title: 'Scale Drawings, Map Scales & Area Scaling',
    summary:
      'Compute actual dimensions from blueprints and maps using scale factors, redraw figures at new scales, and understand how scale factor squared affects area.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Use proportions and scale factors to convert between drawing lengths and real-world dimensions (CCSS.7.G.1).',
      'Reproduce a scale drawing at a different scale.',
      'Calculate how scaling lengths by factor s multiplies area by s^2.',
    ],
    prerequisiteKnowledge: [
      'Solving proportions and converting standard length units (inches, feet, centimeters, kilometers).',
      'Area formulas for rectangles and triangles.',
    ],
    keyVocabulary: [
      { term: 'Scale Drawing', definition: 'A proportional 2D representation that enlarges or reduces an actual object while preserving shape and angle measures.' },
      { term: 'Scale Factor', definition: 'The unitless ratio of drawing length to actual length once both lengths use the same unit.' },
    ],
    sections: [
      {
        heading: 'Setting Up Scale Proportions Consistently',
        paragraphs: [
          'Keep drawing measurements consistently in the numerator (or denominator) on both sides of a scale proportion: (drawing inches / actual feet) = (scale inches / scale feet).',
          'For example, if a blueprint scale is 1.5 in = 10 ft, a bedroom drawn at 3.6 in satisfies 1.5/10 = 3.6/x, giving 1.5x = 36 -> x = 24 ft.',
        ],
      },
      {
        heading: 'Why Area Scales by Scale Factor Squared (s^2)',
        paragraphs: [
          'If you double BOTH the length and width of a rectangle (linear scale factor s = 2), its area multiplies by 2 × 2 = 4! Always convert BOTH length and width to actual dimensions BEFORE multiplying to find actual area.',
        ],
        calloutTitle: 'Convert Lengths Before Multiplying for Area',
        calloutBody:
          'Never multiply drawing area directly by the linear scale! Convert length and width separately first, then compute Length × Width.',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Finding Actual Floor Area from a Blueprint',
        problem: 'A rectangular patio measures 4 cm by 6 cm on a scale drawing where 1 cm = 2.5 m. Find the actual patio area.',
        steps: [
          'Convert length: 4 cm × 2.5 m/cm = 10 m.',
          'Convert width: 6 cm × 2.5 m/cm = 15 m.',
          'Multiply actual dimensions: 10 m × 15 m = 150 m^2.',
        ],
        finalAnswer: '150 square meters',
      },
    ],
    realWorldApplications: [
      'Architects and urban planners test stadium seating layouts using 1 in = 20 ft CAD models before breaking ground.',
    ],
    commonMistakes: [
      {
        mistake: 'Multiplying drawing area (24 cm^2) by 2.5 instead of converting both sides first.',
        correction: 'Because area has two dimensions, area scales by 2.5^2 = 6.25 -> 24 × 6.25 = 150 m^2.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'A map scale reads 2 inches = 45 miles. How many inches apart are two towns 135 miles apart?',
        hint: 'Set up 2/45 = x/135.',
        solution: '135 ÷ 45 = 3, so 2 × 3 = 6 inches.',
      },
    ],
    independentPractice: [
      { prompt: 'On a scale where 0.5 in = 8 ft, what actual length corresponds to 3.25 in?', answerKey: '52 feet' },
      { prompt: 'A square of side 3 cm is enlarged by a scale factor of 4. What is the new area?', answerKey: '144 cm^2 (side becomes 12 cm)' },
    ],
    criticalThinkingQuestions: [
      'If a mural artist scales a sketch by factor 3, how many times as much paint will cover the mural compared to a factor-1 canvas?',
    ],
    homework: {
      title: 'Room Floor Plan Scale Project',
      instructions: 'Measure or choose a rectangular room and draw it neatly using 1 cm = 1 m.',
      deliverables: [
        'Label both scaled dimensions and compute actual floor perimeter and area.',
      ],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'A park measures 3 in by 5 in on a map where 1 in = 40 yd. What is the park’s actual area?',
      options: ['600 yd^2', '12,000 yd^2', '24,000 yd^2', '60 yd^2'],
      correctIndex: 2,
      explanation: 'Actual dimensions are (3×40)=120 yd and (5×40)=200 yd; 120 × 200 = 24,000 yd^2.',
    },
    assessmentItems: [
      {
        question: 'A park measures 3 in by 5 in on a map where 1 in = 40 yd. What is the park’s actual area?',
        options: ['600 yd^2', '12,000 yd^2', '24,000 yd^2', '60 yd^2'],
        correctIndex: 2,
        explanation: '120 yd × 200 yd = 24,000 yd^2.',
      },
      {
        question: 'When a rectangle’s dimensions are tripled (scale factor 3), its area becomes:',
        options: ['3 times as large', '6 times as large', '9 times as large', '12 times as large'],
        correctIndex: 2,
        explanation: 'Area scales by 3^2 = 9.',
      },
    ],
    lessonSummary:
      'Scale drawings preserve angle measures and side ratios; linear lengths multiply by scale factor s while areas multiply by s^2.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-2',
    subjectId: 'pre-algebra',
    unitId: 'math-ratios-percents',
    topicId: 'topic-math-scale-percents',
    topicTitle: 'Proportions, Scale Drawings & Percent Applications',
    subtopicId: 'sub-math-percent-change',
    subtopicTitle: 'Percent Equations, Percent Change & Percent Error',
    sequenceOrder: 14,
    progressionStage: 'intermediate',
    standards: ['CCSS.7.RP.3'],
    title: 'Proportions & Percent Word Problems',
    summary:
      'Solve multi-step ratio, percent equation (part = percent × whole), percent increase/decrease, and percent error problems using CCSS 7.RP.3.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Use both the percent proportion (part/whole = p/100) and percent equation (a = p · w) to find missing parts, percents, or wholes.',
      'Calculate percent increase and percent decrease relative to the ORIGINAL quantity.',
      'Compute percent error between an estimated/experimental value and an exact actual value.',
    ],
    prerequisiteKnowledge: [
      'Converting fluently between decimals, fractions, and percents.',
      'Solving proportions via cross-products or unit scaling.',
    ],
    keyVocabulary: [
      { term: 'Percent Equation', definition: 'Part = Percent (as decimal) × Whole, useful when finding any one missing component.' },
      { term: 'Percent Change', definition: '(|New Value - Original Value| / Original Value) × 100%, measuring relative increase or decrease.' },
      { term: 'Percent Error', definition: '(|Measured Value - Exact Value| / Exact Value) × 100%, quantifying lab or estimate accuracy.' },
    ],
    sections: [
      {
        heading: 'Percent Equation & Proportion Strategies',
        paragraphs: [
          'Every percent sentence contains three pieces: Part, Percent, and Whole ("of ___"). Write Part = Percent × Whole to locate the unknown directly.',
          'Example: "18 is 24% of what number?" Translates to 18 = 0.24w, so w = 18 ÷ 0.24 = 75.',
        ],
      },
      {
        heading: 'Always Divide by Original (or Exact) Value',
        paragraphs: [
          'In percent change, the denominator is ALWAYS the starting original value—never the new value! Increasing $40 to $50 is a +$10 change over $40 = +25% increase. Decreasing $50 back down to $40 is -$10 over $50 = -20% decrease.',
          'Similarly, percent error always divides |estimate - exact| by the exact/accepted value.',
        ],
        calloutTitle: 'Why +25% and -25% Do Not Cancel',
        calloutBody:
          'Raising $100 by 25% gives $125, but cutting $125 by 25% subtracts $31.25, leaving $93.75! Percentages act on the current base.',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Calculating Percent Decrease',
        problem: 'A bicycle’s price dropped from $320 to $272. What was the percent decrease?',
        steps: [
          'Find dollar decrease: 320 - 272 = $48.',
          'Divide by the ORIGINAL price ($320): 48 / 320 = 0.15.',
          'Convert decimal to percent: 15%.',
        ],
        finalAnswer: '15% decrease',
      },
      {
        title: 'Finding Lab Percent Error',
        problem: 'A student estimates a hallway length at 18.4 m, while laser measurement shows 20.0 m exactly. Find percent error.',
        steps: [
          'Absolute error: |18.4 - 20.0| = 1.6 m.',
          'Divide by exact value: 1.6 / 20.0 = 0.08.',
        ],
        finalAnswer: '8% error',
      },
    ],
    realWorldApplications: [
      'Retail analytics and science labs use percent change and percent error daily to compare sales growth and experimental measurements.',
    ],
    commonMistakes: [
      {
        mistake: 'Dividing by the new value instead of the original value in percent change.',
        correction: 'Percent change ALWAYS uses Original Value in the denominator.',
      },
      {
        mistake: 'Treating "part" as always smaller than "whole".',
        correction: 'Percents above 100% produce a part larger than the whole (e.g., 120% of 50 is 60).',
      },
    ],
    guidedPractice: [
      {
        prompt: 'A town’s population rose from 4,000 to 4,600. Find the percent increase.',
        hint: 'Divide 600 by original 4,000.',
        solution: '600 / 4,000 = 0.15 = 15% increase.',
      },
      {
        prompt: 'What number is 35% of 140?',
        hint: 'Compute 0.35 × 140.',
        solution: '49.',
      },
    ],
    independentPractice: [
      { prompt: '36 is 45% of what number?', answerKey: '80' },
      { prompt: 'A jacket drops from $80 to $68. Find percent decrease.', answerKey: '15% decrease' },
      { prompt: 'A jar holds 250 jellybeans. You guess 230. Find percent error.', answerKey: '8% error' },
    ],
    criticalThinkingQuestions: [
      'If a stock drops 20% Monday, what percent must it rise Tuesday just to get back to its original Sunday price?',
    ],
    homework: {
      title: 'Percent Equations & Error Analysis',
      instructions: 'Identify Part, Whole, and Original/Exact values clearly on every problem.',
      deliverables: [
        'Solve 6 percent proportion/equation, percent change, and percent error exercises.',
      ],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'A sneaker’s price increases from $60 to $75. What is the percent increase?',
      options: ['15%', '20%', '25%', '30%'],
      correctIndex: 2,
      explanation: 'Change is $15; $15 / original $60 = 0.25 = 25%.',
    },
    assessmentItems: [
      {
        question: 'A sneaker’s price increases from $60 to $75. What is the percent increase?',
        options: ['15%', '20%', '25%', '30%'],
        correctIndex: 2,
        explanation: '(75 - 60) / 60 = 15 / 60 = 25%.',
      },
      {
        question: 'A student measured mass as 48 g when the true mass is 50 g. What is the percent error?',
        options: ['2%', '4%', '4.17%', '96%'],
        correctIndex: 1,
        explanation: '|48 - 50| / 50 = 2 / 50 = 0.04 = 4%.',
      },
    ],
    lessonSummary:
      'Percent problems solve cleanly via Part = Percent × Whole, while percent change and percent error always divide the difference by the original or exact value.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u2-6',
    subjectId: 'pre-algebra',
    unitId: 'math-ratios-percents',
    topicId: 'topic-math-scale-percents',
    topicTitle: 'Proportions, Scale Drawings & Percent Applications',
    subtopicId: 'sub-math-financial-percents',
    subtopicTitle: 'Discounts, Markups, Sales Tax, Tips & Simple Interest',
    sequenceOrder: 15,
    progressionStage: 'advanced',
    standards: ['CCSS.7.RP.3'],
    title: 'Discounts, Markups, Sales Tax, Tips & Simple Interest',
    summary:
      'Model consumer retail pricing (markdowns, markups, multi-step tax & tip) and compute simple interest using I = prt.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Apply multiplier shortcuts (e.g., × 0.80 for 20% off; × 1.07 for 7% sales tax) cleanly in sequential problems.',
      'Order retail steps accurately: apply discounts or markups first, then compute sales tax on the discounted price.',
      'Calculate simple interest and ending balances using I = P · r · t (rate as decimal, time in years).',
    ],
    prerequisiteKnowledge: [
      'Percent equation Part = Percent × Whole.',
      'Multiplying decimals accurately to two decimal places (cents).',
    ],
    keyVocabulary: [
      { term: 'Markdown / Discount', definition: 'A percent reduction subtracted from regular retail price (multiplier: 1 - rate).' },
      { term: 'Markup', definition: 'A percent increase added to wholesale cost to set retail price (multiplier: 1 + rate).' },
      { term: 'Simple Interest (I = prt)', definition: 'Interest I earned or owed equals Principal P times annual decimal rate r times time t in years.' },
    ],
    sections: [
      {
        heading: 'Fast Decimal Multipliers & Sequential Steps',
        paragraphs: [
          'Instead of finding 25% of $60 and then subtracting, multiply directly by (1 - 0.25) = 0.75 to get $45 in one step! Similarly, a 6% sales tax multiplies the discounted price by 1.06.',
          'Warning: never add tax rate and discount rate together (like -20% + 8% = -12%). Sales tax applies AFTER the discount reduces the price: $60 × 0.80 × 1.08 = $51.84 (NOT $60 × 0.88 = $52.80).',
        ],
      },
      {
        heading: 'Simple Interest Formula I = prt',
        paragraphs: [
          'In I = prt, r is the annual interest rate expressed as a decimal (5% = 0.05) and t must be converted into YEARS (e.g., 6 months = 0.5 yr; 18 months = 1.5 yr). Total account value equals Principal + Interest.',
        ],
        calloutTitle: 'Convert Months to Years First!',
        calloutBody:
          'If a bank loan states t = 9 months at annual rate r, write t = 9/12 = 0.75 year before multiplying I = prt.',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Multi-Step Discount + Sales Tax',
        problem: 'A $90 coat is 30% off, and local sales tax is 7%. Find the total checkout price.',
        steps: [
          'Apply 30% discount first: $90 × (1 - 0.30) = $90 × 0.70 = $63.00.',
          'Apply 7% tax to $63.00: $63.00 × 1.07 = $67.41.',
        ],
        finalAnswer: '$67.41',
      },
      {
        title: 'Computing Simple Interest',
        problem: 'Maya deposits $1,200 in a savings account paying 3.5% simple annual interest. How much total money is in the account after 2 years?',
        steps: [
          'Identify values: P = 1200, r = 0.035, t = 2.',
          'Compute interest: I = 1200 × 0.035 × 2 = $84.00.',
          'Add to principal: $1,200 + $84 = $1,284.00.',
        ],
        finalAnswer: '$1,284.00',
      },
    ],
    realWorldApplications: [
      'Families compare store coupon offers against sales tax and restaurant tipping percentages on everyday receipts.',
      'Checking CD/savings interest rates teaches how annual percentage rates accumulate over years.',
    ],
    commonMistakes: [
      {
        mistake: 'Writing 4% interest as r = 4 instead of r = 0.04 in I = prt.',
        correction: 'Always divide percent by 100 so 4% becomes 0.04 and 2.5% becomes 0.025.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'A store buys headphones wholesale for $40 and marks them up 65%. What is the retail price?',
        hint: 'Multiply $40 by 1.65.',
        solution: '$66.00.',
      },
      {
        prompt: 'Find simple interest on $500 at 6% annual rate for 6 months.',
        hint: 'Use t = 0.5 years.',
        solution: 'I = 500 × 0.06 × 0.5 = $15.00.',
      },
    ],
    independentPractice: [
      { prompt: 'A $52 dinner bill gets an 18% tip. Find the total paid.', answerKey: '$61.36' },
      { prompt: 'A $120 skateboard is 15% off with 5% tax. Find final price.', answerKey: '$107.10' },
      { prompt: 'Find total balance on $800 at 4% simple interest after 3 years.', answerKey: '$896.00' },
    ],
    criticalThinkingQuestions: [
      'Why does taking 20% off and THEN another 10% off NOT equal taking 30% off at once?',
    ],
    homework: {
      title: 'Personal Finance & Receipt Calculator',
      instructions: 'Round currency amounts to the nearest cent cleanly.',
      deliverables: [
        'Solve 3 discount+tax receipts, 2 wholesale markup problems, and 2 simple interest calculations.',
      ],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'What is the simple interest earned on $2,000 at 4% annually for 18 months?',
      options: ['$80', '$120', '$144', '$1,440'],
      correctIndex: 1,
      explanation: '18 months = 1.5 years; I = 2000 × 0.04 × 1.5 = $120.',
    },
    assessmentItems: [
      {
        question: 'What is the simple interest earned on $2,000 at 4% annually for 18 months?',
        options: ['$80', '$120', '$144', '$1,440'],
        correctIndex: 1,
        explanation: 'I = 2000 × 0.04 × 1.5 = $120.',
      },
      {
        question: 'An $80 backpack is discounted 25%, and then 8% tax is added. What is the checkout total?',
        options: ['$66.40', '$64.80', '$64.00', '$55.20'],
        correctIndex: 1,
        explanation: '80 × 0.75 = $60.00; $60.00 × 1.08 = $64.80.',
      },
    ],
    lessonSummary:
      'Financial percent problems use multipliers (1 - r for discounts, 1 + r for markups/tax) applied sequentially, while simple interest uses I = prt with t in years.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u2-7',
    subjectId: 'pre-algebra',
    unitId: 'math-ratios-percents',
    topicId: 'topic-math-scale-percents',
    topicTitle: 'Proportions, Scale Drawings & Percent Applications',
    subtopicId: 'sub-math-u2-revision',
    subtopicTitle: 'Unit 2 Ratios & Percents Revision Prep',
    sequenceOrder: 16,
    progressionStage: 'revision',
    standards: ['CCSS.7.RP.1', 'CCSS.7.RP.2', 'CCSS.7.RP.3', 'CCSS.7.G.1'],
    title: 'Unit 2 Ratios & Percents Revision Prep',
    summary:
      'Review unit rates with complex fractions, proportional tables/graphs y = kx, scale drawings, percent change, and financial percents for Unit 2 mastery.',
    difficulty: 'grade-level',
    estimatedMinutes: 18,
    learningObjectives: [
      'Distinguish proportional vs. non-proportional relationships across tables, graphs, and equations.',
      'Solve multi-step scale factor, percent change, discount/tax, and I = prt problems under test timing.',
    ],
    prerequisiteKnowledge: [
      'Completion of all Unit 2 topics (7.RP.1–3 and 7.G.1).',
    ],
    keyVocabulary: [
      { term: 'Unit Rate vs Scale Factor', definition: 'Unit rate compares different units (mph, $/lb), while scale factor compares same units on a model vs. reality.' },
      { term: 'Original Base Rule', definition: 'Percent change and percent error always place the initial/true quantity in the denominator.' },
    ],
    sections: [
      {
        heading: 'Unit 2 Mastery Summary',
        paragraphs: [
          'Unit 2 connects fractions directly to real life: (1) divide complex fractions by reciprocal to get unit rate k, (2) verify y/x is constant and hits (0,0) to write y = kx, (3) scale side lengths BEFORE finding real area, and (4) multiply percents cleanly with original base denominators.',
        ],
      },
      {
        heading: 'Common Exam Pitfalls to Double-Check',
        paragraphs: [
          'Always verify whether a question asks for the TAX/DISCOUNT AMOUNT or the FINAL TOTAL PRICE—reading the final sentence carefully prevents half of Unit 2 mistakes!',
        ],
        calloutTitle: 'Final Sentence Check',
        calloutBody:
          'Underline the exact phrase asking for the answer ("discount amount", "final price", "percent error", or "interest only") before boxing your number.',
        calloutTone: 'safety',
      },
    ],
    workedExamples: [
      {
        title: 'Mixed Unit 2 Multi-Standard Review Problem',
        problem: 'On a scale drawing (1/2 in = 6 ft), a mural is 2 1/2 in wide. If paint costs $3.20 per linear foot of border, find total border paint cost after a 10% student discount.',
        steps: [
          'Scale rate: 6 ÷ (1/2) = 12 ft per inch.',
          'Actual width: 2.5 in × 12 ft/in = 30 ft.',
          'Full cost: 30 × $3.20 = $96.00; after 10% discount: $96 × 0.90 = $86.40.',
        ],
        finalAnswer: '$86.40',
      },
    ],
    realWorldApplications: [
      'Home renovation budgets blend floor-plan scales, unit pricing per square foot, contractor discounts, and sales tax.',
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting to multiply area by s^2 when rescaling blueprints.',
        correction: 'Always scale each side individually before finding area.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'If 3/4 cup sugar makes 1/3 batch of cookies, how much sugar makes 1 full batch?',
        hint: 'Divide 3/4 by 1/3.',
        solution: '(3/4) × 3 = 9/4 = 2 1/4 cups.',
      },
    ],
    independentPractice: [
      { prompt: 'Does y = 5x + 2 represent a proportional relationship?', answerKey: 'No (does not pass through (0, 0)).' },
      { prompt: 'A price rises from $50 to $65. Find percent increase.', answerKey: '30%' },
    ],
    criticalThinkingQuestions: [
      'Show why multiplying $100 by 1.20 then 0.80 yields $96 instead of $100.',
    ],
    homework: {
      title: 'Unit 2 Comprehensive Practice Packet',
      instructions: 'Work each of the 4 standards without peeking at formulas.',
      deliverables: [
        'Solve 8 mixed Unit 2 problems covering rates, graphs, scaling, and percents.',
      ],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'A store marks up a $50 lamp by 40%, then sells it on clearance for 25% off the retail price. What is the final clearance price?',
      options: ['$57.50', '$52.50', '$55.00', '$70.00'],
      correctIndex: 1,
      explanation: 'Markup price = 50 × 1.40 = $70; 25% off $70 = 70 × 0.75 = $52.50.',
    },
    assessmentItems: [
      {
        question: 'A store marks up a $50 lamp by 40%, then sells it on clearance for 25% off the retail price. What is the final clearance price?',
        options: ['$57.50', '$52.50', '$55.00', '$70.00'],
        correctIndex: 1,
        explanation: '50 × 1.40 = 70; 70 × 0.75 = $52.50.',
      },
      {
        question: 'A 3/4-mile hike takes 1/4 hour. What is the hiking pace in miles per hour?',
        options: ['3 mph', '1/3 mph', '4 mph', '3/16 mph'],
        correctIndex: 0,
        explanation: '(3/4) ÷ (1/4) = 3 mph.',
      },
    ],
    lessonSummary:
      'Unit 2 connects unit rates, constant of proportionality y = kx, scale drawings, and multi-step percent models into practical proportional reasoning.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u3-1',
    subjectId: 'pre-algebra',
    unitId: 'math-equations-geometry',
    topicId: 'topic-math-alg-expressions',
    topicTitle: 'Algebraic Expressions & Equivalent Forms',
    subtopicId: 'sub-math-like-terms',
    subtopicTitle: 'Combining Like Terms & Algebraic Translation',
    sequenceOrder: 17,
    progressionStage: 'beginner',
    standards: ['CCSS.7.EE.1', 'CCSS.7.EE.2'],
    title: 'Combining Like Terms & Algebraic Translation',
    summary:
      'Translate word phrases into algebraic expressions, distinguish coefficients, constants, and variables, and simplify linear expressions with rational coefficients.',
    difficulty: 'foundational',
    estimatedMinutes: 14,
    learningObjectives: [
      'Identify terms, coefficients, constants, and like terms inside multi-term expressions.',
      'Combine positive and negative rational like terms cleanly (CCSS.7.EE.1).',
      'Rewrite equivalent expressions to reveal real-world meaning (CCSS.7.EE.2).',
    ],
    prerequisiteKnowledge: [
      'Adding and subtracting signed rational numbers.',
      'Commutative and associative properties of addition.',
    ],
    keyVocabulary: [
      { term: 'Like Terms', definition: 'Terms having identical variable(s) raised to identical powers (e.g., 4x and -1.5x, or constants 7 and -3).' },
      { term: 'Coefficient', definition: 'The signed numerical factor multiplying a variable (the coefficient of -x is -1).' },
      { term: 'Equivalent Expressions', definition: 'Different algebraic forms that always evaluate to the same number for every input value.' },
    ],
    sections: [
      {
        heading: 'Grouping Signs Together with Terms',
        paragraphs: [
          'Always attach the sign directly in front of each term before rearranging. In 6x - 4 - 9x + 11, the terms are (+6x), (-4), (-9x), and (+11).',
          'Group variable terms: (6x - 9x) = -3x. Group constants: (-4 + 11) = +7. Simplified result: -3x + 7.',
        ],
      },
      {
        heading: 'Equivalent Forms Tell Stories (CCSS.7.EE.2)',
        paragraphs: [
          'If an item costing p dollars gets a 15% discount, p - 0.15p and 0.85p are equivalent expressions! One highlights "original minus savings," while 0.85p reveals "paying 85% directly."',
        ],
        calloutTitle: 'Never Combine x Terms with Constants!',
        calloutBody:
          '3x + 5 CANNOT simplify to 8x! Think of x as boxes of books and 5 as loose books—only identical categories combine.',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Combining Rational Like Terms',
        problem: 'Simplify (3/4)n + 5 - (1/2)n - 9.',
        steps: [
          'Group n terms using a common denominator: (3/4 - 2/4)n = (1/4)n.',
          'Combine constants: 5 - 9 = -4.',
        ],
        finalAnswer: '(1/4)n - 4',
      },
    ],
    realWorldApplications: [
      'Retail programmers simplify subtotal formulas s + 0.08s = 1.08s to speed up shopping-cart checkout calculations.',
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting the invisible 1 in front of x or -x when combining 5x - x.',
        correction: '5x - x means 5x - 1x = 4x (not 5!).',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Write two equivalent expressions for the perimeter of a square of side (w + 3).',
        hint: 'Add four sides or multiply by 4.',
        solution: '(w + 3) + (w + 3) + (w + 3) + (w + 3) = 4w + 12.',
      },
    ],
    independentPractice: [
      { prompt: 'Simplify -7y + 4 + 3y - 10.', answerKey: '-4y - 6' },
      { prompt: 'Simplify x + 0.07x.', answerKey: '1.07x' },
    ],
    criticalThinkingQuestions: [
      'How can substituting a test value like x = 2 quickly catch an error when simplifying an expression—and why must you check more than just x = 0?',
    ],
    homework: {
      title: 'Like Terms & Translation Practice',
      instructions: 'Circle or color-code matching like terms before combining.',
      deliverables: [
        'Simplify 8 linear expressions with integers, decimals, and fractions.',
      ],
      estimatedMinutes: 14,
    },
    reviewCheck: {
      question: 'Which expression is equivalent to 5a - 8 - 9a + 3?',
      options: ['14a - 5', '-4a - 5', '-4a + 11', '-9a'],
      correctIndex: 1,
      explanation: '(5a - 9a) + (-8 + 3) = -4a - 5.',
    },
    assessmentItems: [
      {
        question: 'Which expression is equivalent to 5a - 8 - 9a + 3?',
        options: ['14a - 5', '-4a - 5', '-4a + 11', '-9a'],
        correctIndex: 1,
        explanation: '5a - 9a = -4a and -8 + 3 = -5.',
      },
      {
        question: 'A shirt priced at p gets a 20% discount. Which simplified expression gives the sale price?',
        options: ['p - 0.20', '0.20p', '0.80p', '1.20p'],
        correctIndex: 2,
        explanation: '1p - 0.20p = 0.80p.',
      },
    ],
    lessonSummary:
      'Linear expressions simplify by keeping each term’s preceding sign attached and combining like terms with rational coefficients.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u3-2',
    subjectId: 'pre-algebra',
    unitId: 'math-equations-geometry',
    topicId: 'topic-math-alg-expressions',
    topicTitle: 'Algebraic Expressions & Equivalent Forms',
    subtopicId: 'sub-math-distributive-factor',
    subtopicTitle: 'Expanding & Factoring Linear Expressions',
    sequenceOrder: 18,
    progressionStage: 'intermediate',
    standards: ['CCSS.7.EE.1', 'CCSS.7.EE.2'],
    title: 'Expanding & Factoring Linear Expressions',
    summary:
      'Use the distributive property to expand and subtract linear expressions cleanly, and factor linear sums using greatest common factors.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Expand expressions such as -3(2x - 5) and (1/2)(6m + 8) using the distributive property.',
      'Subtract linear expressions like (5x + 4) - (2x - 7) by distributing -1 across the second group.',
      'Factor out the GCF (or rational factor) to rewrite expressions in factored form.',
    ],
    prerequisiteKnowledge: [
      'Multiplying signed rational numbers.',
      'Finding Greatest Common Factors (GCF) of two integers.',
    ],
    keyVocabulary: [
      { term: 'Distributive Property', definition: 'a(b + c) = ab + ac; multiplying an outside factor across every term inside parentheses.' },
      { term: 'Factoring Linear Expressions', definition: 'The reverse of distributing: pulling out a shared numerical factor into a(b + c) form.' },
    ],
    sections: [
      {
        heading: 'Distributing Negative Factors Without Dropping Second Terms',
        paragraphs: [
          'When expanding -4(3x - 5), multiply -4 by BOTH terms inside: (-4)(3x) + (-4)(-5) = -12x + 20. Notice the two negatives flip the second sign to positive!',
          'The exact same rule handles subtraction of expressions: 8x - (3x - 9) means 8x - 1(3x - 9) = 8x - 3x + 9 = 5x + 9.',
        ],
      },
      {
        heading: 'Factoring Expressions Using GCF',
        paragraphs: [
          'To factor 12x - 18, find the GCF of 12 and 18, which is 6. Divide each term by 6 to see what stays inside: 6(2x - 3). Multiply back to verify: 6(2x) - 6(3) = 12x - 18!',
        ],
        calloutTitle: 'Distribute to Check Your Factoring',
        calloutBody:
          'You can catch 100% of factoring mistakes in 5 seconds by multiplying your factored parentheses back out.',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Expanding & Combining Linear Terms',
        problem: 'Simplify 4(2x - 3) - 2(5x + 1).',
        steps: [
          'Distribute 4 across first group: 8x - 12.',
          'Distribute -2 across second group: -10x - 2.',
          'Combine like terms: (8x - 10x) + (-12 - 2) = -2x - 14.',
        ],
        finalAnswer: '-2x - 14 (or -2(x + 7) factored)',
      },
      {
        title: 'Factoring Fractional Coefficients',
        problem: 'Factor 1/2 out of (1/2)x + 3.',
        steps: [
          'Divide each term by 1/2: (1/2)x ÷ (1/2) = x, and 3 ÷ (1/2) = 6.',
          'Write factored form: (1/2)(x + 6).',
        ],
        finalAnswer: '1/2(x + 6)',
      },
    ],
    realWorldApplications: [
      'Architects factor perimeter expressions 2l + 2w into 2(l + w) to verify fencing budgets quickly.',
    ],
    commonMistakes: [
      {
        mistake: 'Multiplying only the FIRST term inside parentheses: -3(x + 4) ≠ -3x + 4.',
        correction: 'Multiply -3 by EVERY term inside: -3x - 12.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Expand and simplify: 7 - 3(2k - 4).',
        hint: 'Distribute -3 BEFORE subtracting from 7 (multiplication beats subtraction!).',
        solution: '7 - 6k + 12 = -6k + 19.',
      },
    ],
    independentPractice: [
      { prompt: 'Expand -5(2m - 7).', answerKey: '-10m + 35' },
      { prompt: 'Factor using GCF: 24n + 36.', answerKey: '12(2n + 3)' },
      { prompt: 'Subtract: (9p + 5) - (4p - 6).', answerKey: '5p + 11' },
    ],
    criticalThinkingQuestions: [
      'Why is 7 - 3(x + 2) NOT equal to 4(x + 2)? Which rule of GEMDAS forbids subtracting 7 - 3 first?',
    ],
    homework: {
      title: 'Distributive Expansion & Factoring Set',
      instructions: 'Show arrows from the outside factor to every term inside parentheses.',
      deliverables: [
        'Expand 5 expressions and factor 5 linear sums using GCF.',
      ],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'Which expression is equivalent to 5 - 2(3x - 4)?',
      options: ['9x - 12', '-6x + 13', '-6x - 3', '3x + 13'],
      correctIndex: 1,
      explanation: 'Distribute -2: 5 - 6x + 8 = -6x + 13.',
    },
    assessmentItems: [
      {
        question: 'Which expression is equivalent to 5 - 2(3x - 4)?',
        options: ['9x - 12', '-6x + 13', '-6x - 3', '3x + 13'],
        correctIndex: 1,
        explanation: '5 + (-2)(3x) + (-2)(-4) = 5 - 6x + 8 = -6x + 13.',
      },
      {
        question: 'Which factored expression equals 15y - 25?',
        options: ['5(3y - 25)', '5(3y - 5)', '3(5y - 5)', '15(y - 10)'],
        correctIndex: 1,
        explanation: '5(3y) - 5(5) = 15y - 25.',
      },
    ],
    lessonSummary:
      'Distributing expands grouping symbols carefully across negative signs, while factoring pulls out shared factors to reveal equivalent algebraic structure.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u3-3',
    subjectId: 'pre-algebra',
    unitId: 'math-equations-geometry',
    topicId: 'topic-math-equations-ineq',
    topicTitle: 'Equations, Inequalities & Coordinate Plane',
    subtopicId: 'sub-math-two-step-eq',
    subtopicTitle: 'Solving Two-Step Linear Equations (px + q = r)',
    sequenceOrder: 19,
    progressionStage: 'intermediate',
    standards: ['CCSS.7.EE.3', 'CCSS.7.EE.4'],
    title: 'Solving Two-Step Linear Equations (px + q = r)',
    summary:
      'Model real-world situations with px + q = r and p(x + q) = r, then isolate variables systematically using inverse operations.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Solve two-step equations of forms px + q = r and p(x + q) = r with signed integers, fractions, and decimals (CCSS.7.EE.4a).',
      'Translate word problems cleanly into algebraic equations and verify solutions by substitution.',
      'Compare arithmetic vs. algebraic steps on p(x + q) = r equations.',
    ],
    prerequisiteKnowledge: [
      'Solving one-step equations and simplifying expressions.',
      'Operations with negative numbers and fractions.',
    ],
    keyVocabulary: [
      { term: 'Inverse Operations', definition: 'Paired operations that undo one another (addition <-> subtraction, multiplication <-> division).' },
      { term: 'Balancing Principle', definition: 'Applying the exact same operation to BOTH sides of an equals sign preserves equality.' },
    ],
    sections: [
      {
        heading: 'Unwrapping Equations in Reverse Order',
        paragraphs: [
          'Think of building px + q like dressing up x: first multiply by p, then add q. To unwrap x, undo in reverse order—subtract/add the constant q first, then divide/multiply away the coefficient p!',
          'For (x/4) - 5 = -8: add 5 to both sides to get x/4 = -3, then multiply both sides by 4 to get x = -12.',
        ],
      },
      {
        heading: 'Two Ways to Solve p(x + q) = r',
        paragraphs: [
          'To solve 3(x - 4) = 21, you can either distribute 3 first (3x - 12 = 21 -> 3x = 33 -> x = 11) OR divide both sides by 3 immediately when 3 divides 21 evenly (x - 4 = 7 -> x = 11)! Both routes give the identical answer.',
        ],
        calloutTitle: 'Always Plug Back In!',
        calloutBody:
          'Substitute your answer into the ORIGINAL equation—especially on negative signs—to confirm Left Side = Right Side.',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Writing and Solving a Word Problem Equation',
        problem: 'A plumber charges a $45 visit fee plus $65 per hour. If the bill totals $240, how many hours did she work?',
        steps: [
          'Let h = hours worked. Total cost: 65h + 45 = 240.',
          'Subtract 45 from both sides: 65h = 195.',
          'Divide both sides by 65: h = 3.',
          'Check: 65(3) + 45 = 195 + 45 = 240.',
        ],
        finalAnswer: '3 hours',
      },
    ],
    realWorldApplications: [
      'Rideshare fare calculators solve base + (rate × miles) = budget to tell riders maximum affordable distance.',
    ],
    commonMistakes: [
      {
        mistake: 'Dividing by p before moving q, leaving half the equation undivided.',
        correction: 'Isolate the variable term px first by adding/subtracting q on both sides.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Solve -4x + 7 = 31.',
        hint: 'Subtract 7 from both sides, then divide by -4.',
        solution: '-4x = 24 -> x = -6.',
      },
    ],
    independentPractice: [
      { prompt: 'Solve 5x - 13 = 22.', answerKey: 'x = 7' },
      { prompt: 'Solve 2.5(w + 4) = 17.5.', answerKey: 'w = 3' },
      { prompt: 'Solve (m/3) + 9 = 4.', answerKey: 'm = -15' },
    ],
    criticalThinkingQuestions: [
      'Suppose 2(x + 5) = 19. Would you divide by 2 first or distribute first? Why might one feel easier without a calculator?',
    ],
    homework: {
      title: 'Two-Step Equations & Check Log',
      instructions: 'Show inverse operations vertically on both sides and check every solution.',
      deliverables: [
        'Solve 6 equations of forms px + q = r and p(x + q) = r.',
      ],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'What is the solution to -3x + 8 = 29?',
      options: ['x = -7', 'x = 7', 'x = -12 1/3', 'x = 21'],
      correctIndex: 0,
      explanation: 'Subtract 8: -3x = 21; divide by -3: x = -7.',
    },
    assessmentItems: [
      {
        question: 'What is the solution to -3x + 8 = 29?',
        options: ['x = -7', 'x = 7', 'x = -12 1/3', 'x = 21'],
        correctIndex: 0,
        explanation: '-3(-7) + 8 = 21 + 8 = 29.',
      },
      {
        question: 'Solve 4(n - 2.5) = 18.',
        options: ['n = 7', 'n = 5.5', 'n = 2', 'n = 4.5'],
        correctIndex: 0,
        explanation: 'n - 2.5 = 4.5 -> n = 7.',
      },
    ],
    lessonSummary:
      'Two-step equations isolate the variable by undoing outer addition/subtraction first (or dividing out an outer grouping factor) and checking via substitution.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-3',
    subjectId: 'pre-algebra',
    unitId: 'math-equations-geometry',
    topicId: 'topic-math-equations-ineq',
    topicTitle: 'Equations, Inequalities & Coordinate Plane',
    subtopicId: 'sub-math-inequalities',
    subtopicTitle: 'Equations, Inequalities & Coordinate Plane Graphing',
    sequenceOrder: 20,
    progressionStage: 'advanced',
    standards: ['CCSS.7.EE.4'],
    title: 'Equations, Inequalities & Coordinate Plane Graphing',
    summary:
      'Solve two-step linear inequalities with the negative flip rule, graph solution rays on number lines, and connect equations/constraints to coordinate graphs.',
    difficulty: 'challenge',
    estimatedMinutes: 17,
    learningObjectives: [
      'Solve two-step inequalities (px + q > r, <=, <, >=) and reverse the inequality sign when multiplying or dividing by a negative number.',
      'Graph inequality solution sets accurately using open (<, >) or closed (<=, >=) circles on a number line.',
      'Translate constraint phrases ("at most", "at least", "no more than") into inequalities and interpret points on a coordinate plane.',
    ],
    prerequisiteKnowledge: [
      'Solving two-step equations and plotting ordered pairs (x, y) across all four quadrants.',
      'Comparing negative integers.',
    ],
    keyVocabulary: [
      { term: 'Inequality', definition: 'A mathematical comparison showing two expressions may differ (<, >, <=, >=), producing infinitely many solutions.' },
      { term: 'Negative Sign Flip Rule', definition: 'Multiplying or dividing both sides of an inequality by a negative number reverses the inequality direction.' },
      { term: 'Boundary Circle', definition: 'An open circle excludes the boundary point (<, >), whereas a closed solid dot includes it (<=, >=).' },
    ],
    sections: [
      {
        heading: 'Why Dividing by a Negative Reverses the Inequality',
        paragraphs: [
          'Test a true statement: 2 < 5. Now multiply both sides by -1: -2 is GREATER than -5 (-2 > -5)! Because multiplying by a negative reflects numbers across zero, left and right flip places.',
          'Whenever the LAST step divides or multiplies both sides by a negative number (like -4x <= 20), divide normally AND flip the symbol: x >= -5. Subtracting or dividing by a POSITIVE number does NOT flip the sign.',
        ],
      },
      {
        heading: 'Translating Real-World Constraints & Coordinate Quadrants',
        paragraphs: [
          '"At least 12" means >= 12; "at most $50" means <= 50; "fewer than 8" means < 8. When graphing ordered pairs (x, y) from equations across Quadrants I–IV, check both signs: (+, +) in QI, (-, +) in QII, (-, -) in QIII, (+, -) in QIV.',
        ],
        calloutTitle: 'Test a Point to Be 100% Certain',
        calloutBody:
          'After solving -2x + 4 > 10 to get x < -3, test x = -4 in the original: -2(-4) + 4 = 12 > 10 (True!). If you forgot to flip, testing x = 0 gives 4 > 10 (False!).',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Solving & Testing a Negative-Coefficient Inequality',
        problem: 'Solve and interpret: -5x + 12 <= 42.',
        steps: [
          'Subtract 12 from both sides (no sign flip): -5x <= 30.',
          'Divide both sides by -5 AND reverse <= to >=: x >= -6.',
          'Check boundary: -5(-6) + 12 = 42. Check x = 0 (since 0 >= -6): 12 <= 42 (True).',
        ],
        finalAnswer: 'x >= -6 (closed dot at -6, arrow pointing right).',
      },
      {
        title: 'Real-World Budget Inequality',
        problem: 'An arcade card starts with $25 and charges $1.75 per game. How many games g can Maya play and still keep at least $4.00 left?',
        steps: [
          'Write remaining balance >= 4: 25 - 1.75g >= 4.',
          'Subtract 25: -1.75g >= -21.',
          'Divide by -1.75 and flip >= to <=: g <= 12.',
        ],
        finalAnswer: 'At most 12 games (g <= 12).',
      },
    ],
    realWorldApplications: [
      'Elevators, bridges, and cargo drones post strict maximum weight inequalities (load + cargo <= limit).',
    ],
    commonMistakes: [
      {
        mistake: 'Flipping the inequality whenever the RIGHT side is negative, even though the divisor is positive (e.g., 3x < -12).',
        correction: 'Only flip when multiplying or dividing BOTH sides by a negative number! Here 3 is positive, so x < -4.',
      },
      {
        mistake: 'Using an open dot for "at most" (<=) or "at least" (>=).',
        correction: '"At most" and "at least" include equality, requiring a CLOSED dot.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Solve -2n - 7 > 9 and pick one integer inside the solution set.',
        hint: 'Add 7, divide by -2, flip > to <.',
        solution: '-2n > 16 -> n < -8 (e.g., -9 works).',
      },
    ],
    independentPractice: [
      { prompt: 'Solve 4x - 5 < -21.', answerKey: 'x < -4 (no flip since 4 is positive)' },
      { prompt: 'Solve -x/3 + 2 <= 6.', answerKey: 'x >= -12 (flip when multiplying by -3)' },
    ],
    criticalThinkingQuestions: [
      'Why does graphing x > 3 on a number line have infinitely many solutions while 2x = 6 has just one?',
    ],
    homework: {
      title: 'Inequality Solver & Coordinate Grid Practice',
      instructions: 'Solve each inequality, sketch the number line ray, and test one point inside your shaded arrow.',
      deliverables: [
        'Complete 6 two-step inequality problems including 3 with negative coefficients.',
      ],
      estimatedMinutes: 17,
    },
    reviewCheck: {
      question: 'Which inequality represents the solution to 14 - 3x >= 29?',
      options: ['x >= -5', 'x <= -5', 'x >= 5', 'x <= -14 1/3'],
      correctIndex: 1,
      explanation: '-3x >= 15; dividing both sides by -3 flips >= to <=, giving x <= -5.',
    },
    assessmentItems: [
      {
        question: 'Which inequality represents the solution to 14 - 3x >= 29?',
        options: ['x >= -5', 'x <= -5', 'x >= 5', 'x <= -14 1/3'],
        correctIndex: 1,
        explanation: 'Dividing by -3 reverses the symbol: x <= -5.',
      },
      {
        question: 'How is "no more than 15 tickets" written and graphed?',
        options: ['t < 15, open dot', 't <= 15, closed dot', 't >= 15, closed dot', 't > 15, open dot'],
        correctIndex: 1,
        explanation: '15 itself is allowed ("no more than"), so t <= 15 with a closed dot.',
      },
    ],
    lessonSummary:
      'Linear inequalities follow equation-balancing rules except multiplying or dividing by a negative number reverses the sign; number-line rays distinguish strict vs. inclusive boundaries.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u3-5',
    subjectId: 'pre-algebra',
    unitId: 'math-equations-geometry',
    topicId: 'topic-math-equations-ineq',
    topicTitle: 'Equations, Inequalities & Coordinate Plane',
    subtopicId: 'sub-math-u3-revision',
    subtopicTitle: 'Unit 3 Equations & Inequalities Revision Prep',
    sequenceOrder: 21,
    progressionStage: 'revision',
    standards: ['CCSS.7.EE.1', 'CCSS.7.EE.3', 'CCSS.7.EE.4'],
    title: 'Unit 3 Expressions, Equations & Graphing Review',
    summary:
      'Consolidate CCSS 7.EE skills: expanding and factoring expressions, solving multi-step rational word problems, and checking equation vs. constraint graphs.',
    difficulty: 'grade-level',
    estimatedMinutes: 18,
    learningObjectives: [
      'Move fluidly between translating, expanding, factoring, and solving algebraic models (CCSS.7.EE.1–4).',
      'Catch common sign errors in negative distribution and sign-reversing problems.',
    ],
    prerequisiteKnowledge: [
      'Completion of Topics 1 and 2 in Unit 3.',
    ],
    keyVocabulary: [
      { term: 'Expression vs Equation', definition: 'An expression simplifies without an equals sign; an equation/comparison asserts a truth condition to solve.' },
    ],
    sections: [
      {
        heading: 'Three-Way Check Before Submitting Unit 3 Work',
        paragraphs: [
          'Check (1): Did you simplify expressions ONLY by combining like terms and distributing negatives across BOTH inner terms? Check (2): Did you substitute equation answers back into the original problem? Check (3): Did you flip the sign ONLY when multiplying/dividing by a negative number?',
        ],
      },
      {
        heading: 'Solving Multi-Step Word Problems (CCSS.7.EE.3)',
        paragraphs: [
          'Unit 3 also tests real-world multi-step problems mixing decimals, fractions, and percents—such as a salaried salesperson earning weekly base pay plus fractional commission.',
        ],
        calloutTitle: 'Define Your Variable in Words First',
        calloutBody:
          'Writing "Let x = number of..." before writing your equation ensures your final number answers the exact question asked.',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Multi-Step Discount + Fixed Fee Equation',
        problem: 'Sam buys 3 identical books with a $6 store credit coupon and pays $31.50 total (no tax). What was each book’s price?',
        steps: [
          'Let b = price of one book: 3b - 6 = 31.50.',
          'Add 6 to both sides: 3b = 37.50.',
          'Divide by 3: b = $12.50.',
        ],
        finalAnswer: '$12.50 per book',
      },
    ],
    realWorldApplications: [
      'Event planners calculate ticket prices balancing fixed venue rental against per-guest catering fees.',
    ],
    commonMistakes: [
      {
        mistake: 'Adding equals-sign operations when merely simplifying an expression (e.g., multiplying an expression by 2 arbitrarily).',
        correction: 'Only equations allow multiplying both sides; expressions can only be rewritten into equivalent values!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Simplify 3(2x - 5) - (x - 4).',
        hint: 'Distribute 3 and -1 separately.',
        solution: '6x - 15 - x + 4 = 5x - 11.',
      },
    ],
    independentPractice: [
      { prompt: 'Factor 18k - 27.', answerKey: '9(2k - 3)' },
      { prompt: 'Solve -4y + 9 = -19.', answerKey: 'y = 7' },
    ],
    criticalThinkingQuestions: [
      'Why is multiplying both sides of an equation by 2 valid, while multiplying a standalone expression by 2 changes its value?',
    ],
    homework: {
      title: 'Unit 3 Cumulative Review Set',
      instructions: 'Verify every expression by plugging in x = 2 and every equation by substitution.',
      deliverables: [
        'Solve 8 cumulative review items spanning 7.EE.1 through 7.EE.4.',
      ],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'Solve for x: (1/2)(4x - 10) = 13.',
      options: ['x = 9', 'x = 4', 'x = 1.5', 'x = 11.5'],
      correctIndex: 0,
      explanation: '2x - 5 = 13 -> 2x = 18 -> x = 9.',
    },
    assessmentItems: [
      {
        question: 'Solve for x: (1/2)(4x - 10) = 13.',
        options: ['x = 9', 'x = 4', 'x = 1.5', 'x = 11.5'],
        correctIndex: 0,
        explanation: 'Distributing 1/2 yields 2x - 5 = 13, so 2x = 18 and x = 9.',
      },
      {
        question: 'Which expression equals 6 - 3(2m + 1)?',
        options: ['6m + 3', '-6m + 3', '-6m + 5', '3(2m + 1)'],
        correctIndex: 1,
        explanation: '6 - 6m - 3 = -6m + 3.',
      },
    ],
    lessonSummary:
      'CCSS 7.EE fluency unites equivalent algebraic rewriting with careful multi-step solving and context-verified answers.',
  }),

  defineGrade7Lesson({
    id: 'math-lesson-u4-1',
    subjectId: 'pre-algebra',
    unitId: 'math-geometry-measurement',
    topicId: 'topic-math-angles-triangles',
    topicTitle: 'Angles, Triangles & 3D Cross-Sections',
    subtopicId: 'sub-math-angle-pairs',
    subtopicTitle: 'Complementary, Supplementary, Vertical & Adjacent Angles',
    sequenceOrder: 22,
    progressionStage: 'beginner',
    standards: ['CCSS.7.G.5'],
    title: 'Complementary, Supplementary, Vertical & Adjacent Angles',
    summary:
      'Use facts about complementary, supplementary, vertical, and adjacent angles in multi-step diagrams to write and solve equations for unknown angles.',
    difficulty: 'foundational',
    estimatedMinutes: 15,
    learningObjectives: [
      'Classify pairs of angles as complementary (sum 90°), supplementary (sum 180°), vertical (congruent), or adjacent.',
      'Write simple linear equations from angle diagrams to solve for an unknown variable x and actual degree measures (CCSS.7.G.5).',
    ],
    prerequisiteKnowledge: [
      'Measuring right (90°) and straight (180°) angles.',
      'Solving two-step linear equations.',
    ],
    keyVocabulary: [
      { term: 'Complementary Angles', definition: 'Two angles whose measures add up to exactly 90° (do not have to touch).' },
      { term: 'Supplementary Angles', definition: 'Two angles whose measures add up to exactly 180° (often forming a straight line).' },
      { term: 'Vertical Angles', definition: 'Opposite non-adjacent angles formed by two intersecting lines; vertical angles ALWAYS have equal measure.' },
      { term: 'Adjacent Angles', definition: 'Two angles sharing a common vertex and common side with no interior overlap.' },
    ],
    sections: [
      {
        heading: 'The Four Core Grade 7 Angle Relationships',
        paragraphs: [
          'Two intersecting straight lines automatically create two pairs of congruent vertical angles AND four adjacent linear pairs summing to 180°.',
          'Remember a helpful memory cue: C comes before S in the alphabet just as 90° comes before 180° (Complementary = 90°, Supplementary = 180°).',
        ],
      },
      {
        heading: 'Turning Angle Geometry into Equations',
        paragraphs: [
          'If two angles form a straight line and measure (3x + 10)° and (2x - 5)°, write (3x + 10) + (2x - 5) = 180. Combine like terms (5x + 5 = 180 -> x = 35), then plug x back in to find the angles: 115° and 65°.',
        ],
        calloutTitle: 'Don’t Stop at Solving for x!',
        calloutBody:
          'Check whether the question asks for x OR for the angle’s actual degree measure (such as 3x + 10 = 115°).',
        calloutTone: 'info',
      },
    ],
    workedExamples: [
      {
        title: 'Using Vertical Angles to Find x and Degrees',
        problem: 'Two intersecting lines form opposite vertical angles measuring (4x - 12)° and 68°. Find x and the adjacent supplementary angle.',
        steps: [
          'Set vertical angles equal: 4x - 12 = 68.',
          'Add 12: 4x = 80 -> x = 20.',
          'Find adjacent supplementary angle: 180° - 68° = 112°.',
        ],
        finalAnswer: 'x = 20; adjacent angle = 112°.',
      },
    ],
    realWorldApplications: [
      'Solar panel installers and roofers calculate supplementary truss cuts where rafters meet horizontal beams.',
    ],
    commonMistakes: [
      {
        mistake: 'Setting supplementary angles equal to each other instead of summing to 180°.',
        correction: 'Vertical angles are EQUAL; supplementary angles SUM to 180°.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Angles A and B are complementary. Angle A = 37°. Find Angle B.',
        hint: 'Subtract from 90°.',
        solution: '90° - 37° = 53°.',
      },
    ],
    independentPractice: [
      { prompt: 'Two vertical angles measure (5x - 15)° and 75°. Find x.', answerKey: 'x = 18' },
      { prompt: 'Two complementary angles measure (2x)° and (3x + 10)°. Find the larger angle.', answerKey: 'x = 16; angles are 32° and 58° -> 58°.' },
    ],
    criticalThinkingQuestions: [
      'Can two obtuse angles ever be supplementary? Explain why or why not.',
    ],
    homework: {
      title: 'Angle Equations Diagram Set',
      instructions: 'State the relationship name (Complementary, Supplementary, or Vertical) before writing each equation.',
      deliverables: [
        'Solve 5 multi-step angle diagram problems.',
      ],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'Two angles form a straight line and measure (4x + 20)° and (x + 10)°. What is the value of x?',
      options: ['x = 12', 'x = 30', 'x = 50', 'x = 38'],
      correctIndex: 1,
      explanation: '(4x + 20) + (x + 10) = 180 -> 5x + 30 = 180 -> 5x = 150 -> x = 30.',
    },
    assessmentItems: [
      {
        question: 'Two angles form a straight line and measure (4x + 20)° and (x + 10)°. What is the value of x?',
        options: ['x = 12', 'x = 30', 'x = 50', 'x = 38'],
        correctIndex: 1,
        explanation: '5x + 30 = 180 solves to x = 30.',
      },
      {
        question: 'Which pair of angles is ALWAYS equal in measure?',
        options: ['Adjacent angles', 'Complementary angles', 'Vertical angles', 'Linear pair angles'],
        correctIndex: 2,
        explanation: 'Opposite vertical angles formed by intersecting lines are always congruent.',
      },
    ],
    lessonSummary:
      'Angle diagrams turn geometry facts—complementary (90°), supplementary (180°), and congruent vertical angles—into straightforward linear equations.',
  }),
];
