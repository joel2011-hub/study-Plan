import type { Lesson } from '../../types/study';
import { defineGrade7Lesson } from './lessonBuilder';

export const ICT_GRADE7_LESSONS: Lesson[] = [
  defineGrade7Lesson({
    id: 'ict-lesson-1',
    subjectId: 'ict',
    unitId: 'ict-safety-literacy',
    topicId: 'topic-ict-citizenship',
    topicTitle: 'Digital Citizenship, Security & Source Evaluation',
    subtopicId: 'sub-ict-safety',
    subtopicTitle: 'Digital Citizenship, Privacy & Source Verification',
    sequenceOrder: 1,
    progressionStage: 'beginner',
    standards: ['CSTA.2-IC-20', 'CSTA.2-NI-05'],
    title: 'Online Safety, Privacy & Responsible Communication',
    summary:
      'Protect personal identifying information, defeat phishing traps with strong passphrases and MFA, and communicate respectfully online.',
    difficulty: 'foundational',
    estimatedMinutes: 14,
    learningObjectives: [
      'Identify Personally Identifiable Information (PII) that must stay private online.',
      'Spot urgent phishing red flags and secure accounts using unique passphrases plus Multi-Factor Authentication (MFA).',
      'Practice respectful digital citizenship and respond appropriately to cyberbullying.',
    ],
    prerequisiteKnowledge: [
      'Basic everyday use of browsers, messaging apps, or school learning portals.',
    ],
    keyVocabulary: [
      { term: 'Personal Information (PII)', definition: 'Details that identify or locate you in real life—home address, phone number, school schedule, birth date, or passwords.' },
      { term: 'Phishing', definition: 'Deceptive emails, texts, or pop-ups impersonating trusted organizations to steal logins or private data.' },
      { term: 'Digital Footprint', definition: 'The permanent searchable trail of posts, uploads, comments, and likes you leave online.' },
      { term: 'Multi-Factor Authentication (MFA)', definition: 'Extra login protection pairing a password ("something you know") with a one-time code or device ("something you have").' },
    ],
    sections: [
      {
        heading: 'Guarding PII & Outsmarting Phishing',
        paragraphs: [
          'Every click contributes to your digital footprint. Never post home addresses, phone numbers, real-time school locations, or private photos in public games or chats. Protect school and personal accounts with long, unique passphrases (four unrelated words + symbols) rather than repeating birthdays or "123456".',
          'Phishing attacks rely on false urgency ("Act within 10 minutes or your account is deleted!"). Pause immediately, hover to inspect the real sender address, and verify independently with a parent, guardian, or teacher before clicking links.',
        ],
        calloutTitle: 'Privacy & Safety Notice',
        calloutBody:
          'Legitimate support staff and teachers will NEVER ask for your password in an email or chat. Enable Multi-Factor Authentication whenever available.',
        calloutTone: 'safety',
      },
      {
        heading: 'Constructive Digital Citizenship',
        paragraphs: [
          'Behind every username sits a real person. If you witness unkind exclusion or cyberbullying, do not forward screenshots as entertainment—document evidence safely, refuse to pile on, and report to a trusted adult or platform moderator.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Auditing a Suspicious Message',
        problem: 'You receive a DM: "CONGRATS! Support-Team09 selected you for 5,000 free gems. Log in at http://free-gem-verify.example within 5 min!" What red flags show?',
        steps: [
          'Too-good-to-be-true prize giveaway.',
          'Artificial countdown urgency ("within 5 min").',
          'Unofficial sender handle and lookalike external URL asking for login credentials.',
        ],
        finalAnswer: 'Do not click; close/block and warn a trusted adult.',
      },
    ],
    realWorldApplications: [
      'Strong unique passphrases + MFA stop over 90% of automated credential-stuffing account takeovers.',
      'High schools, colleges, and employers expect thoughtful digital footprints from middle-school digital citizens.',
    ],
    commonMistakes: [
      {
        mistake: 'Reusing the exact same password across school email, games, and streaming accounts.',
        correction: 'If one game database leaks, attackers automatically try your email + password everywhere else unless each password is unique.',
      },
      {
        mistake: 'Clicking a "Reset Password" link inside an unexpected warning email.',
        correction: 'Open a fresh browser tab and type the official website address directly instead.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Compare "marie2013" vs. "Purple-Bicycle-74-River!"—which passphrase is stronger and why?',
        hint: 'Check length, predictability, and character variety.',
        solution: '"Purple-Bicycle-74-River!" wins easily because 24 random characters resist dictionary and guessing attacks.',
      },
    ],
    independentPractice: [
      {
        prompt: 'List 4 pieces of Personally Identifiable Information (PII) that should stay offline.',
        answerKey: 'Home address, phone number, full birthdate/SSN, school bus schedule/passwords.',
      },
      {
        prompt: 'What are the two distinct factors in Multi-Factor Authentication?',
        answerKey: 'Something you know (password) + something you have (phone prompt/key) or are (biometric).',
      },
      {
        prompt: 'What does a permanent "digital footprint" consist of?',
        answerKey: 'Posts, comments, likes, photos, and activity traces saved on servers over time.',
      },
    ],
    criticalThinkingQuestions: [
      'Why do scammers purposefully include dramatic deadlines ("account suspended in 1 hour!") inside phishing messages?',
    ],
    homework: {
      title: 'Family Digital Safety Audit Checklist',
      instructions: 'Create a 5-point safety checklist covering PII, passphrase length, phishing clues, privacy settings, and cyberbullying reporting.',
      deliverables: ['5 clear bullet rules suitable for posting near a home desk'],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'A pop-up claims you won a free tablet and asks for your home address and password. What is the safest response?',
      options: [
        'Enter only your school address instead',
        'Close the page immediately without entering any personal information',
        'Share the link with friends so they can try it first',
        'Reply asking why they need your password',
      ],
      correctIndex: 1,
      explanation: 'Unexpected giveaways asking for passwords or addresses are classic phishing traps.',
    },
    assessmentItems: [
      {
        question: 'A pop-up claims you won a free tablet and asks for your home address and password. What is the safest response?',
        options: [
          'Enter your school address',
          'Close the page immediately without entering any personal info',
          'Forward to friends',
          'Use an old password',
        ],
        correctIndex: 1,
        explanation: 'Never enter personal information into unsolicited prize prompts.',
      },
      {
        question: 'Which practice provides the strongest protection against someone guessing or stealing your login?',
        options: [
          'Using your first name everywhere',
          'Long unique passphrase + Multi-Factor Authentication (MFA)',
          'Sharing passwords only with best friends',
          'Never updating devices',
        ],
        correctIndex: 1,
        explanation: 'Unique passphrases combined with MFA block both guessing and leaked-password attacks.',
      },
      {
        question: 'What is a "digital footprint"?',
        options: [
          'A biometric shoe sensor',
          'The lasting record of information you share and leave behind online',
          'Browser bookmark bar only',
          'Monitor screen size',
        ],
        correctIndex: 1,
        explanation: 'Everything posted or uploaded creates a persistent digital trail.',
      },
    ],
    lessonSummary:
      'Safeguarding PII, defeating phishing urgency, pairing unique passphrases with MFA, and practicing kind communication define responsible Grade 7 digital citizenship.',
  }),

  defineGrade7Lesson({
    id: 'ict-lesson-3',
    subjectId: 'ict',
    unitId: 'ict-safety-literacy',
    topicId: 'topic-ict-citizenship',
    topicTitle: 'Digital Citizenship, Security & Source Evaluation',
    subtopicId: 'sub-ict-sources-copyright',
    subtopicTitle: 'Source Evaluation, Copyright & Creative Commons',
    sequenceOrder: 2,
    progressionStage: 'beginner',
    standards: ['ISTE.3B'],
    title: 'Evaluating Online Sources, Copyright & Creative Commons',
    summary:
      'Verify website credibility laterally, avoid accidental plagiarism through clean citations, and respect copyright, Fair Use, and Creative Commons licenses.',
    difficulty: 'foundational',
    estimatedMinutes: 14,
    learningObjectives: [
      'Evaluate online claims using lateral reading (author credentials, evidence, publication date, cross-checking).',
      'Distinguish copyrighted material, Public Domain works, Fair Use, and Creative Commons licenses.',
      'Credit creators accurately to prevent plagiarism in reports and slides.',
    ],
    prerequisiteKnowledge: [
      'Using web search engines and copying/pasting images or quotes into school projects.',
    ],
    keyVocabulary: [
      { term: 'Lateral Reading', definition: 'Opening new tabs to investigate a website’s author, funding, and reputation rather than trusting the site’s own "About" page alone.' },
      { term: 'Copyright', definition: 'Legal protection granting creators exclusive control over how their original writing, photos, music, and code are copied or shared.' },
      { term: 'Creative Commons (CC)', definition: 'Standardized public licenses letting creators grant advance permission to share or adapt work (usually requiring attribution: CC BY).' },
      { term: 'Public Domain', definition: 'Works whose copyright expired or were released freely by government/creators for anyone to use without permission.' },
    ],
    sections: [
      {
        heading: 'Fact-Checking with Lateral Reading',
        paragraphs: [
          'Anyone can design a sleek, professional-looking `.org` website in an afternoon! Rather than trusting design polish, professional fact-checkers practice lateral reading: step sideways out of the site into new search tabs to ask who runs it, what scientific or news consensus says, and whether links actually point to real primary data.',
        ],
      },
      {
        heading: 'Copyright, Plagiarism & Creative Commons',
        paragraphs: [
          'Finding an image on Google Images does NOT make it free to republish! Respect creators by filtering searches for Creative Commons (e.g., Wikimedia Commons, NASA Public Domain) and honoring license badges: BY = credit the author; NC = Non-Commercial only; SA = Share-Alike. And in written work, ALWAYS put copied sentences in quotation marks + cite the source, or paraphrase honestly in your own voice with credit.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Checking Licensing for a Science Presentation Image',
        problem: 'A student needs an eruption photo for a school Earth Science slideshow posted publicly on the school blog.',
        steps: [
          'Avoid random uncredited news photos.',
          'Search USGS (U.S. Geological Survey) or Wikimedia Commons for Public Domain or CC BY photos.',
          'Include a clean caption under the photo: "Photo: USGS / Public Domain" or author + CC BY 4.0.',
        ],
        finalAnswer: 'Using verified Public Domain or CC-licensed images with clear credit respects creator rights.',
      },
    ],
    realWorldApplications: [
      'Journalists, students, and software developers check open-source/Creative Commons licenses daily before reusing photos, icons, or code snippets.',
      'Lateral reading shields citizens from viral misinformation and AI-fabricated articles.',
    ],
    commonMistakes: [
      {
        mistake: 'Assuming ".org" automatically guarantees unbiased neutral fact.',
        correction: 'Anyone can register a `.org` domain—verify expertise and funding laterally.',
      },
      {
        mistake: 'Pasting "Source: Google" under an image.',
        correction: 'Google is a search engine, not the creator! Credit the actual photographer/institution and license.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Translate the license "CC BY-NC" for a class blog project.',
        hint: 'BY = attribution; NC = non-commercial.',
        solution: 'Free to use for non-commercial purposes as long as you give proper credit (attribution) to the creator.',
      },
    ],
    independentPractice: [
      {
        prompt: 'What does "lateral reading" mean when checking an unfamiliar health or science claim online?',
        answerKey: 'Checking outside reliable sources in new tabs to verify the author, evidence, and reputation rather than staying on one webpage.',
      },
      {
        prompt: 'Give one example of Public Domain media safe for any school project.',
        answerKey: 'NASA space photography, USGS maps, or classic pre-1929 literature.',
      },
      {
        prompt: 'Is swapping 3 words in a copied paragraph without citing the author still plagiarism?',
        answerKey: 'Yes—patchwriting without original synthesis and citation still counts as plagiarism.',
      },
    ],
    criticalThinkingQuestions: [
      'Why does Creative Commons help independent photographers, teachers, and musicians share work legally compared to strict "all rights reserved" copyright?',
    ],
    homework: {
      title: 'Credibility & Attribution Lab',
      instructions: 'Locate 1 Public Domain or CC BY science image, write a complete 2-part attribution caption, and list 3 questions you used to verify a short science article.',
      deliverables: ['1 full attribution caption', '3 lateral source-check questions with notes'],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'Which credit line follows ethical digital citizenship best for a photo found online?',
      options: [
        'Image from Google Search',
        'Found on the internet',
        'Photo by M. Alvarez / Wikimedia Commons (CC BY 4.0)',
        'No credit needed for school slides',
      ],
      correctIndex: 2,
      explanation: 'Naming the creator, hosting repository, and license gives proper attribution.',
    },
    assessmentItems: [
      {
        question: 'Which credit line follows ethical digital citizenship best for a photo found online?',
        options: [
          'Photo from Google',
          'Internet image',
          'Photo by M. Alvarez / Wikimedia Commons (CC BY 4.0)',
          'Source: Browser',
        ],
        correctIndex: 2,
        explanation: 'Attribution names the actual creator and license terms.',
      },
      {
        question: 'What is "lateral reading"?',
        options: [
          'Reading text sideways on a tablet',
          'Opening new tabs to check an author’s reputation and cross-verify claims externally',
          'Scrolling down to the comment section',
          'Memorizing bold headings only',
        ],
        correctIndex: 1,
        explanation: 'Fact-checkers look outside the page to verify trustworthiness.',
      },
      {
        question: 'Which category covers government NASA images and older works free for anyone to reuse without license fees?',
        options: ['Strict Paywall', 'Public Domain', 'Trade Secret', 'Phishing'],
        correctIndex: 1,
        explanation: 'Public Domain works have no active exclusive copyright restrictions.',
      },
    ],
    lessonSummary:
      'Lateral reading protects researchers against unreliable websites, while honest citations, Public Domain sources, and Creative Commons badges respect creators legally.',
  }),

  defineGrade7Lesson({
    id: 'ict-lesson-4',
    subjectId: 'ict',
    unitId: 'ict-safety-literacy',
    topicId: 'topic-ict-citizenship',
    topicTitle: 'Digital Citizenship, Security & Source Evaluation',
    subtopicId: 'sub-ict-networks',
    subtopicTitle: 'Internet Packet Routing, Encryption & Safe Networks',
    sequenceOrder: 3,
    progressionStage: 'intermediate',
    standards: ['CSTA.2-NI-05'],
    title: 'How the Internet Works: Packets, Routers & Encryption',
    summary:
      'Trace how webpages travel across the internet in tiny IP packets, understand DNS address lookup, and see why HTTPS encryption secures public Wi-Fi traffic.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Explain how large files break into small numbered packets routed across redundant internet paths.',
      'Describe what IP addresses and DNS (Domain Name System) do when loading a URL.',
      'Explain how HTTPS encryption protects data in transit between your browser and a server.',
    ],
    prerequisiteKnowledge: [
      'Basic familiarity with typing web addresses (URLs) and connecting to Wi-Fi networks.',
    ],
    keyVocabulary: [
      { term: 'Packet', definition: 'A small labeled chunk of data carrying part of a message plus source/destination addresses.' },
      { term: 'Router', definition: 'Network hardware that inspects packet destination addresses and forwards them along available paths.' },
      { term: 'DNS (Domain Name System)', definition: 'The internet’s phonebook translating human names (like example.org) into numeric IP addresses.' },
      { term: 'HTTPS Encryption', definition: 'Scrambling data in transit so eavesdroppers on shared Wi-Fi cannot read passwords or pages.' },
    ],
    sections: [
      {
        heading: 'Breaking Messages Into Routed Packets',
        paragraphs: [
          'The internet does not send an entire high-resolution video or webpage as one unbroken giant lump. Instead, protocols slice data into tiny numbered PACKETS—each stamped with From/To IP addresses and a sequence number (1 of 12, 2 of 12...). Routers pass packets hop by hop around traffic jams or broken cables, and your computer reassembles them cleanly at arrival!',
        ],
      },
      {
        heading: 'DNS Phonebooks & Why HTTPS Matters on Wi-Fi',
        paragraphs: [
          'Computers locate servers using numeric IP addresses (like 192.0.2.1), so DNS translates memorable domain names into IPs behind the scenes in milliseconds. Once connected, always look for HTTPS (lock security) before entering passwords—especially on café, hotel, or airport public Wi-Fi where plain HTTP could be snooped!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Reassembling Out-of-Order Packets',
        problem: 'Suppose 4 packets arrive in order [3, 1, 4, 2] carrying letters: Packet 1="ST", Packet 2="UD", Packet 3="YE", Packet 4="S!". What message arrives?',
        steps: [
          'Sort packets back by sequence tag 1 → 2 → 3 → 4 (not arrival time).',
          'Join contents: "ST" + "UD" + "YE" + "S!".',
        ],
        finalAnswer: '"STUDYES!" — packet sequence headers ensure accurate reassembly even over varied paths.',
      },
    ],
    realWorldApplications: [
      'Redundant packet routing keeps emergency communications working even if one undersea fiber cable is damaged.',
      'Understanding HTTP vs. HTTPS teaches students when NEVER to enter sensitive logins on public hotspots.',
    ],
    commonMistakes: [
      {
        mistake: 'Believing Wi-Fi IS the entire internet.',
        correction: 'Wi-Fi is only the local wireless hop from your laptop to your home/school router; undersea fiber-optic cables carry almost all intercontinental internet traffic.',
      },
      {
        mistake: 'Thinking a tiny padlock (HTTPS) guarantees a website tells the truth.',
        correction: 'HTTPS only guarantees your connection to that server is encrypted—even a phishing site can install HTTPS, so always check the domain name carefully!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Explain in two steps what happens behind the scenes when you type a school domain URL.',
        hint: 'DNS lookup first, then encrypted packet request.',
        solution: '1. DNS translates the domain name into a numeric IP address. 2. Browser and server exchange encrypted HTTPS packets routed across the network.',
      },
    ],
    independentPractice: [
      {
        prompt: 'Why does packet switching split files into small pieces instead of sending one gigantic unbroken stream?',
        answerKey: 'Small packets share cables fairly, reroute dynamically around congestion or broken links, and re-request only lost pieces.',
      },
      {
        prompt: 'What service translates readable website names into numeric IP addresses?',
        answerKey: 'DNS (Domain Name System).',
      },
      {
        prompt: 'What does the extra "S" in HTTPS stand for, and what does it protect?',
        answerKey: 'Secure—it encrypts data traveling across cables and Wi-Fi against eavesdropping.',
      },
    ],
    criticalThinkingQuestions: [
      'If a cyber-scammer uses an HTTPS padlock on `bank-login-check.example`, why can students STILL avoid being fooled?',
    ],
    homework: {
      title: 'Packet Journey Storyboard',
      instructions: 'Sketch 4 boxes tracing an image loading from a server to your tablet: (1) DNS lookup, (2) Splitting into packets, (3) Routers taking different paths, (4) Reassembly.',
      deliverables: ['4 labeled network storyboard steps'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'Which internet system translates a readable web name like `nasa.gov` into its numeric IP address?',
      options: ['RAM', 'DNS (Domain Name System)', 'CPU', 'HDMI'],
      correctIndex: 1,
      explanation: 'DNS translates domain names to IP addresses so routers can deliver packets accurately.',
    },
    assessmentItems: [
      {
        question: 'Which internet system translates a readable web name like `nasa.gov` into its numeric IP address?',
        options: ['RAM', 'DNS', 'CPU', 'GPU'],
        correctIndex: 1,
        explanation: 'DNS acts as the internet’s directory mapping names to numeric IPs.',
      },
      {
        question: 'If Packet 2 of an image gets delayed along a congested router path while Packets 1 and 3 take a faster link, what happens?',
        options: [
          'The whole internet crashes',
          'Your device uses sequence numbers to reassemble 1-2-3 in order once all arrive',
          'Packet 3 turns into text',
          'Wi-Fi disconnects permanently',
        ],
        correctIndex: 1,
        explanation: 'Packet sequence tags let devices reassemble chunks cleanly regardless of arrival order.',
      },
      {
        question: 'Why should sensitive logins NEVER be submitted over unencrypted public HTTP Wi-Fi?',
        options: [
          'Unencrypted packets travel in plain text readable by nearby snooping devices',
          'HTTP loads faster than HTTPS',
          'HTTP uses DNS twice',
          'Monitors dim automatically',
        ],
        correctIndex: 0,
        explanation: 'Without HTTPS encryption, plaintext passwords can be intercepted on shared networks.',
      },
    ],
    lessonSummary:
      'Packet routing, DNS domain resolution, and HTTPS encryption explain how information moves reliably and privately across global networks.',
  }),

  defineGrade7Lesson({
    id: 'ict-lesson-5',
    subjectId: 'ict',
    unitId: 'ict-systems-coding',
    topicId: 'topic-ict-systems-data',
    topicTitle: 'Hardware, Binary Data & Spreadsheet Modeling',
    subtopicId: 'sub-ict-hardware-os',
    subtopicTitle: 'Hardware Components, Operating Systems & Cloud Files',
    sequenceOrder: 4,
    progressionStage: 'intermediate',
    standards: ['CSTA.2-CS-02'],
    title: 'Hardware Components, Operating Systems & File Organization',
    summary:
      'Trace the Input–Process–Storage–Output cycle inside modern computers, contrast RAM with long-term SSD storage, and organize cloud/local backups safely.',
    difficulty: 'grade-level',
    estimatedMinutes: 14,
    learningObjectives: [
      'Classify hardware components into Input, Processing (CPU/GPU), Short-Term Memory (RAM), Long-Term Storage (SSD), and Output.',
      'Explain what an Operating System (OS) manages between user apps and physical hardware.',
      'Apply clean folder naming conventions, file extensions (.pdf, .csv, .png), and backup routines.',
    ],
    prerequisiteKnowledge: [
      'Hands-on experience opening applications, saving documents, and plugging in headphones or keyboards.',
    ],
    keyVocabulary: [
      { term: 'CPU (Central Processing Unit)', definition: 'The processor chip fetching, decoding, and executing program instructions.' },
      { term: 'RAM (Random Access Memory)', definition: 'Fast temporary working memory cleared when power turns off (holds currently open tabs and apps).' },
      { term: 'SSD (Solid-State Drive)', definition: 'Non-volatile long-term storage keeping files saved permanently even when unplugged.' },
      { term: 'Operating System (OS)', definition: 'Core system software (Windows, macOS, Linux, ChromeOS, iOS/Android) managing memory, files, and hardware permissions.' },
    ],
    sections: [
      {
        heading: 'Hardware Architecture & Memory Tiers',
        paragraphs: [
          'All computing systems follow Input → Process ↔ Memory/Storage → Output. Keyboards, webcams, and touchscreens send input. The CPU acts like an ultra-fast chef working at a clean kitchen counter (RAM): ingredients sit in long-term pantry shelves (SSD) until pulled onto the fast counter (RAM) for active cooking!',
          'That kitchen analogy explains why having enough RAM keeps 25 browser tabs smooth, while SSD capacity determines how many photos and videos fit permanently.',
        ],
      },
      {
        heading: 'Operating Systems, File Extensions & Backups',
        paragraphs: [
          'The Operating System translates your clicks into electrical hardware signals safely so different apps don’t overwrite one another’s memory. Meanwhile, file extensions (.docx, .pdf, .csv, .png, .mp3) tell the OS which app opens a file. Follow clean naming (`2026-11-Science-Lab-Marie.pdf`) and the 3-2-1 backup habit for vital school projects.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Troubleshooting a Suddenly Slow Laptop',
        problem: 'A student has 35 video tabs, a large photo editor, and a game open on an 8 GB RAM Chromebook, and everything stutters. Why?',
        steps: [
          'All open apps compete simultaneously for limited working RAM.',
          'Closing unused tabs frees RAM counter space so the CPU processes smoothly again.',
        ],
        finalAnswer: 'Shortage of active RAM—closing unused programs restores speed without losing saved SSD files.',
      },
    ],
    realWorldApplications: [
      'Comparing RAM vs. SSD specs helps families choose practical student laptops accurately.',
      'Structured dated filenames prevent losing essays right before morning deadlines.',
    ],
    commonMistakes: [
      {
        mistake: 'Confusing RAM (temporary working memory) with SSD/hard drive storage capacity.',
        correction: 'RAM resets when powered off and measures active workspace; SSD holds files long-term.',
      },
      {
        mistake: 'Saving twenty assignments as `Document1.docx`, `Untitled (3)`, `final_final2`.',
        correction: 'Use `YYYY-MM-DD-Subject-Topic` filenames inside organized subject folders.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Classify each item as Input, Processing, Memory/Storage, or Output: Microphone, CPU, Speaker, SSD.',
        hint: 'Track direction of signal flow.',
        solution: 'Microphone = Input; CPU = Processing; SSD = Long-Term Storage; Speaker = Output.',
      },
    ],
    independentPractice: [
      {
        prompt: 'What happens to unsaved work sitting ONLY in RAM if battery power suddenly drops to 0%?',
        answerKey: 'RAM is volatile memory, so unsaved data disappears when power turns off.',
      },
      {
        prompt: 'Match each file extension to its content type: `.csv`, `.png`, `.mp3`, `.pdf`.',
        answerKey: '`.csv` = table/spreadsheet data; `.png` = image; `.mp3` = audio; `.pdf` = fixed formatted document.',
      },
      {
        prompt: 'Name two key jobs of an Operating System.',
        answerKey: 'Managing hardware/memory allocation, organizing files/permissions, and providing the user interface.',
      },
    ],
    criticalThinkingQuestions: [
      'Why is a touchscreen smartphone both an Output device AND an Input device at the exact same spot?',
    ],
    homework: {
      title: 'Personal File Tree & Hardware Diagram',
      instructions: 'Design a clean folder tree for Grade 7 subjects and create a 1-paragraph hardware comparison between RAM and SSD.',
      deliverables: ['1 organized folder naming convention diagram', '1 RAM vs. SSD explanation paragraph'],
      estimatedMinutes: 15,
    },
    reviewCheck: {
      question: 'Which computer component stores currently running applications temporarily and clears when powered off?',
      options: ['SSD (Solid-State Drive)', 'RAM (Random Access Memory)', 'Printer', 'Microphone'],
      correctIndex: 1,
      explanation: 'RAM provides fast temporary workspace for open apps and is cleared on shutdown.',
    },
    assessmentItems: [
      {
        question: 'Which component holds open browser tabs and running apps temporarily and resets when turned off?',
        options: ['RAM', 'SSD', 'Keyboard', 'Monitor'],
        correctIndex: 0,
        explanation: 'RAM is fast volatile working memory.',
      },
      {
        question: 'Which software layer coordinates hardware devices, files, and permissions between apps and circuits?',
        options: ['Operating System', 'HDMI cable', 'Router switch', 'Comma-separated file'],
        correctIndex: 0,
        explanation: 'The OS bridges user applications with physical CPU/RAM/storage resources.',
      },
      {
        question: 'Which file format preserves document page layout cleanly across different computers for printing?',
        options: ['.pdf', '.wav', '.mp3', '.zip'],
        correctIndex: 0,
        explanation: 'PDF (Portable Document Format) locks fonts and page layout reliably.',
      },
    ],
    lessonSummary:
      'Recognizing the Input–Process–Memory–Output cycle, distinguishing volatile RAM from persistent SSD storage, and organizing clean files keep computing workflows fast and reliable.',
  }),

  defineGrade7Lesson({
    id: 'ict-lesson-6',
    subjectId: 'ict',
    unitId: 'ict-systems-coding',
    topicId: 'topic-ict-systems-data',
    topicTitle: 'Hardware, Binary Data & Spreadsheet Modeling',
    subtopicId: 'sub-ict-binary-data',
    subtopicTitle: 'Binary Representation, Bits/Bytes & File Sizes',
    sequenceOrder: 5,
    progressionStage: 'intermediate',
    standards: ['CSTA.2-CS-02'],
    title: 'Binary Representation, Bits/Bytes & Digital File Sizes',
    summary:
      'Decode how computers represent numbers, text (ASCII/Unicode), and pixel colors using only 1s and 0s (bits and bytes), and compare KB, MB, GB, and TB scales.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Convert binary base-2 numbers (4-bit and 8-bit) into decimal base-10 numbers and back.',
      'Explain how bits group into 8-bit bytes and how characters/images encode as binary patterns.',
      'Order common data size units cleanly from bits and bytes through Kilobytes, Megabytes, Gigabytes, and Terabytes.',
    ],
    prerequisiteKnowledge: [
      'Decimal place values (1s, 10s, 100s) and powers of 2.',
    ],
    keyVocabulary: [
      { term: 'Bit (Binary Digit)', definition: 'The smallest unit of digital data holding a single 0 (off) or 1 (on) state.' },
      { term: 'Byte', definition: 'A group of 8 bits, capable of representing 256 distinct patterns (0 through 255).' },
      { term: 'Binary (Base-2)', definition: 'Place-value number system using powers of 2 (..., 32, 16, 8, 4, 2, 1).' },
      { term: 'ASCII / Pixel RGB', definition: 'Standard tables mapping letters to byte codes (e.g., ASCII 65 = "A") and screen pixels to Red-Green-Blue intensity bytes.' },
    ],
    sections: [
      {
        heading: 'Why Computers Speak Base-2 (1s & 0s)',
        paragraphs: [
          'Inside a CPU lie billions of microscopic transistor switches that cleanly hold just two reliable electrical states: OFF (0) or ON (1)—one BIT. Grouping 8 bits forms 1 BYTE. Instead of base-10 powers (1, 10, 100), binary place values double from right to left: 128, 64, 32, 16, 8, 4, 2, 1.',
          'To read `01011`, turn ON places with a 1 and add them: 8 + 2 + 1 = 11!',
        ],
      },
      {
        heading: 'From Numbers to Text, Images & File Sizes',
        paragraphs: [
          'Once machines store numbers reliably, everything becomes numbers: ASCII/Unicode encodes `"A"` as `65` (`01000001`), while digital photos store grids of pixels each holding Red, Green, and Blue byte brightness values! Measuring storage scales by roughly ~1,000 per step: Byte → Kilobyte (KB, plain essay) → Megabyte (MB, song/photo) → Gigabyte (GB, HD movie) → Terabyte (TB, full backup drive).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Converting Decimal 19 to 8-Bit Binary',
        problem: 'Represent the decimal number 19 in 8-bit binary (128, 64, 32, 16, 8, 4, 2, 1).',
        steps: [
          'Largest power of 2 inside 19 is 16 → put 1 in the 16s column (19 - 16 = 3 left).',
          'Next powers 8 and 4 are larger than 3 → put 0, 0.',
          '2 fits inside 3 → put 1 in 2s column (3 - 2 = 1 left).',
          '1 fits in 1s column → put 1.',
        ],
        finalAnswer: '00010011 (16 + 2 + 1 = 19).',
      },
    ],
    realWorldApplications: [
      'Checking file sizes (`2.4 MB` photo vs. `4.2 GB` video) ensures attachments fit email limits and USB/cloud storage.',
      'Color hex codes (`#9333EA` purple) in web design are simply shorthand pairs of 8-bit RGB bytes!',
    ],
    commonMistakes: [
      {
        mistake: 'Confusing a single bit (b) with an 8-bit byte (B) when comparing internet speeds (Mbps) and file sizes (MB).',
        correction: '1 Byte = 8 bits, so 8 Megabits per second (Mbps) transfers roughly 1 Megabyte per second (MB/s).',
      },
      {
        mistake: 'Reading binary digits from left to right with base-10 place values (reading `101` as one hundred one).',
        correction: 'Right-to-left columns are ALWAYS 1, 2, 4, 8, 16..., so `101` in binary = 4 + 0 + 1 = 5!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Convert binary `00001101` into decimal.',
        hint: 'Add columns with 1: 8 + 4 + 1.',
        solution: '13.',
      },
    ],
    independentPractice: [
      {
        prompt: 'How many bits are inside 3 bytes?',
        answerKey: '24 bits (3 × 8).',
      },
      {
        prompt: 'Convert decimal 12 into 4-bit binary.',
        answerKey: '1100 (8 + 4 + 0 + 0).',
      },
      {
        prompt: 'Order these file sizes from smallest to largest: 4 GB, 500 KB, 1 TB, 12 MB.',
        answerKey: '500 KB < 12 MB < 4 GB < 1 TB.',
      },
    ],
    criticalThinkingQuestions: [
      'Why does increasing a photo’s pixel width and height double-and-double again make its file size jump by ~4× rather than 2×?',
    ],
    homework: {
      title: 'Binary Initials & Storage Scale Lab',
      instructions: 'Convert the decimal numbers 7, 14, 21, and 26 into 8-bit binary and match 4 everyday files to KB, MB, GB, and TB.',
      deliverables: ['4 accurate 8-bit conversions', '4 real-world file size matches'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'What decimal number does the 4-bit binary value `1010` represent?',
      options: ['5', '10', '12', '1010'],
      correctIndex: 1,
      explanation: 'Columns from left to right represent 8, 4, 2, 1 → 8 + 0 + 2 + 0 = 10.',
    },
    assessmentItems: [
      {
        question: 'What decimal number does the 4-bit binary value `1010` represent?',
        options: ['5', '10', '12', '1010'],
        correctIndex: 1,
        explanation: '(1×8) + (0×4) + (1×2) + (0×1) = 10.',
      },
      {
        question: 'How many bits combine to make exactly 1 byte?',
        options: ['2 bits', '4 bits', '8 bits', '100 bits'],
        correctIndex: 2,
        explanation: 'By universal standard, 1 byte equals 8 bits.',
      },
      {
        question: 'Which unit typically measures the size of a full HD two-hour movie file?',
        options: ['Byte', 'Kilobyte (KB)', 'Gigabyte (GB)', 'Bit'],
        correctIndex: 2,
        explanation: 'Feature-length video files typically measure in Gigabytes.',
      },
    ],
    lessonSummary:
      'Every letter, number, and pixel on screen boils down to combinations of bits grouped into bytes—powering storage measurements from Kilobytes to Terabytes.',
  }),

  defineGrade7Lesson({
    id: 'ict-lesson-7',
    subjectId: 'ict',
    unitId: 'ict-systems-coding',
    topicId: 'topic-ict-systems-data',
    topicTitle: 'Hardware, Binary Data & Spreadsheet Modeling',
    subtopicId: 'sub-ict-spreadsheets',
    subtopicTitle: 'Spreadsheets: Formulas, Functions & Data Charts',
    sequenceOrder: 6,
    progressionStage: 'intermediate',
    standards: ['CSTA.2-DA-08'],
    title: 'Spreadsheets: Formulas, Functions & Data Visualization',
    summary:
      'Model structured tables using cell coordinates, write dynamic formulas (=SUM, =AVERAGE, =MIN, =MAX), and pick clear bar, line, or pie charts.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Reference individual cells (`B3`) and contiguous ranges (`B2:B8`) accurately.',
      'Build self-updating formulas and built-in functions (`=SUM`, `=AVERAGE`, `=COUNT`, `=MAX`, `=MIN`).',
      'Select the clearest chart type (Bar for categories, Line for trends over time, Pie for parts of a whole).',
    ],
    prerequisiteKnowledge: [
      'Basic familiarity with arithmetic averages, percents, and table rows/columns.',
    ],
    keyVocabulary: [
      { term: 'Cell Reference', definition: 'Coordinate naming one spreadsheet box by Column Letter then Row Number (e.g., C4).' },
      { term: 'Formula vs. Function', definition: 'A formula starts with `=` for math (`=B2*C2`); a function is a built-in shortcut like `=AVERAGE(B2:B10)`.' },
      { term: 'Cell Range', definition: 'A continuous block of cells marked with a colon between corners (`A2:A15`).' },
      { term: 'Data Visualization', definition: 'Turning raw table numbers into readable charts (bar, line, pie) with clear axis labels.' },
    ],
    sections: [
      {
        heading: 'Dynamic Formulas Over Manual Calculators',
        paragraphs: [
          'The secret superpower of spreadsheets is automatic recalculation. Never type static hand-calculated numbers into a total cell! When cell `D2` contains `=B2*C2` and `D8` contains `=SUM(D2:D7)`, editing a single quiz score or item price updates every total and average instantaneously.',
        ],
      },
      {
        heading: 'Choosing the Right Chart for Your Story',
        paragraphs: [
          'Match the chart to your question: use a BAR/COLUMN chart to compare distinct categories (study minutes per subject), a LINE chart to track changes across continuous time (daily temperature over 14 days), and a PIE chart ONLY when parts add up cleanly to 100% of a whole.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Computing Total & Average Test Scores',
        problem: 'Quiz scores sit in cells `C2, C3, C4, C5`. Write spreadsheet functions for total points and mean score.',
        steps: [
          'Start every formula with `=`.',
          'Use colon notation for range `C2:C5`.',
        ],
        finalAnswer: 'Total = `=SUM(C2:C5)` ; Mean = `=AVERAGE(C2:C5)`.',
      },
    ],
    realWorldApplications: [
      'Small business budgets, science lab tables, sports stats, and Grade 7 planner minute totals all rely on live spreadsheet formulas.',
      'Misleading truncated y-axes on charts are easy to spot once you build your own honest charts.',
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting the leading equals sign (`SUM(A1:A5)` instead of `=SUM(A1:A5)`).',
        correction: 'Without `=`, spreadsheets treat the entry as plain text and perform zero calculation!',
      },
      {
        mistake: 'Using a Pie chart to show stock price changes across 12 months.',
        correction: 'Trends over time belong on a Line chart; Pie charts show parts of one single 100% whole.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Write formulas in `B6` and `B7` to find the highest and lowest scores across `B2:B5`.',
        hint: 'Use MAX and MIN.',
        solution: '`=MAX(B2:B5)` and `=MIN(B2:B5)`.',
      },
    ],
    independentPractice: [
      {
        prompt: 'In cell `D3`, write a formula subtracting cell `C3` (cost) from cell `B3` (revenue).',
        answerKey: '`=B3-C3`.',
      },
      {
        prompt: 'Which chart best compares rainfall totals across 5 different cities in June?',
        answerKey: 'A vertical Bar (Column) chart.',
      },
      {
        prompt: 'Why is referencing cell coordinates (`=B2+B3`) better than typing literal values (`=14+18`)?',
        answerKey: 'Formulas update automatically whenever input cells change, preventing stale totals.',
      },
    ],
    criticalThinkingQuestions: [
      'How can starting a bar chart’s vertical axis at 90% instead of 0% exaggerate tiny visual differences unfairly?',
    ],
    homework: {
      title: 'Weekly Study Tracker Spreadsheet Design',
      instructions: 'Sketch or draft a 5-row study table on paper showing Subjects (Col A), Minutes Planned (Col B), Minutes Completed (Col C), and write the exact `=SUM` and `=AVERAGE` formulas.',
      deliverables: ['1 neat table grid with 3 working formula strings + best chart choice explanation'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'In a spreadsheet, which formula correctly calculates the total of cells C2 through C8?',
      options: ['SUM(C2:C8)', '=SUM(C2:C8)', '=ADD(C2 to C8)', 'TOTAL=C2:C8'],
      correctIndex: 1,
      explanation: 'Spreadsheets require an opening `=` and use colon range syntax `C2:C8` inside `=SUM()`.',
    },
    assessmentItems: [
      {
        question: 'In a spreadsheet, which formula correctly calculates the total of cells C2 through C8?',
        options: ['SUM(C2:C8)', '=SUM(C2:C8)', '=ADD(C2 to C8)', 'TOTAL=C2:C8'],
        correctIndex: 1,
        explanation: 'Every computed expression must begin with `=`.',
      },
      {
        question: 'Which chart type is best suited to show daily high temperatures rising and falling over 30 consecutive days?',
        options: ['Pie chart', 'Line chart', 'Venn diagram', 'Word cloud'],
        correctIndex: 1,
        explanation: 'Line charts clearly track continuous changes over time.',
      },
      {
        question: 'Which built-in spreadsheet function calculates the arithmetic mean of `B2:B10`?',
        options: ['=MEAN(B2:B10)', '=AVERAGE(B2:B10)', '=TOTAL(B2:B10)', '=COUNT(B2:B10)'],
        correctIndex: 1,
        explanation: 'Most spreadsheets use `=AVERAGE(...)` for the arithmetic mean.',
      },
    ],
    lessonSummary:
      'Cell references, live formulas starting with `=`, and matched Bar/Line/Pie visualizations let students turn raw data tables into responsive models.',
  }),

  defineGrade7Lesson({
    id: 'ict-lesson-2',
    subjectId: 'ict',
    unitId: 'ict-systems-coding',
    topicId: 'topic-ict-coding-algo',
    topicTitle: 'Algorithms, Variables, Conditionals & Loops',
    subtopicId: 'sub-ict-algo-vars',
    subtopicTitle: 'Computing Systems, Spreadsheets & Coding Foundations',
    sequenceOrder: 7,
    progressionStage: 'intermediate',
    standards: ['CSTA.2-AP-10'],
    title: 'Algorithms, Decomposition & Variables in Coding',
    summary:
      'Break big problems down with computational decomposition, design clear step-by-step algorithms, and store changing values safely inside variables.',
    difficulty: 'grade-level',
    estimatedMinutes: 15,
    learningObjectives: [
      'Apply computational decomposition to split complex challenges into clean sub-tasks.',
      'Write unambiguous sequential algorithms and trace variable values line by line.',
      'Distinguish common variable data types: integers/numbers, strings (text), and booleans (true/false).',
    ],
    prerequisiteKnowledge: [
      'Basic logical ordering and evaluating simple math expressions.',
    ],
    keyVocabulary: [
      { term: 'Algorithm', definition: 'An exact, finite, step-by-step sequence of instructions solving a task without ambiguity.' },
      { term: 'Decomposition', definition: 'Breaking a large problem into smaller, manageable steps solved one piece at a time.' },
      { term: 'Variable', definition: 'A labeled storage container in memory holding a value (number, text string, or boolean) that can update.' },
      { term: 'Pseudocode', definition: 'Human-readable coding steps written in plain structured English before translating to a programming language.' },
    ],
    sections: [
      {
        heading: 'Decomposition & Exact Algorithmic Steps',
        paragraphs: [
          'Human listeners infer missing details ("make toast"); computers obey instructions literally and fail on gaps! Computational thinking starts with DECOMPOSITION (breaking "Build a Quiz App" into Load Questions → Show Question → Check Answer → Update Score) followed by writing clear ordered steps where order matters strictly.',
        ],
      },
      {
        heading: 'Tracing Variables & Data Types',
        paragraphs: [
          'A variable behaves like a named sticky-note box: `score = 0`. When a line executes `score = score + 10`, the computer evaluates the RIGHT side first (0 + 10 = 10) and updates the box! Always track data types cleanly: numbers allow math (`5 + 3 = 8`), strings hold quoted text (`"Marie"`), and booleans store strictly `true` or `false`.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Tracing a Sequential Variable Update',
        problem: 'Trace `points` and `bonus` through: `points = 10`, `bonus = 5`, `points = points + bonus`, `bonus = 2`. What is `points` at the end?',
        steps: [
          'Line 1–2: `points = 10`, `bonus = 5`.',
          'Line 3: `points` becomes `10 + 5 = 15`.',
          'Line 4: changing `bonus` later to `2` does NOT retroactively undo Line 3!',
        ],
        finalAnswer: '`points` equals 15 (`bonus` equals 2).',
      },
    ],
    realWorldApplications: [
      'GPS navigation, microwave timers, and game scoreboards all run on step-ordered algorithms updating variables cleanly.',
      'Writing pseudocode first cuts programming errors significantly in robotics and school coding clubs.',
    ],
    commonMistakes: [
      {
        mistake: 'Reading `x = x + 1` as an impossible algebra equation instead of a variable reassignment.',
        correction: 'In code, `=` usually means ASSIGNMENT ("store the new right-hand result into the left variable box").',
      },
      {
        mistake: 'Trying to do arithmetic on a text string like `"5" + "3"` without noticing concatenation (`"53"`).',
        correction: 'Keep numeric values unquoted when computing sums!',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Write 4 lines of pseudocode swapping the contents of `cupA = "milk"` and `cupB = "juice"` without spilling either value.',
        hint: 'You need a third temporary variable `temp`!',
        solution: '`temp = cupA`; `cupA = cupB`; `cupB = temp`.',
      },
    ],
    independentPractice: [
      {
        prompt: 'What data type stores strictly `true` or `false`?',
        answerKey: 'Boolean.',
      },
      {
        prompt: 'Trace `coins`: `coins = 20`, `coins = coins * 2`, `coins = coins - 7`.',
        answerKey: '33.',
      },
      {
        prompt: 'Why is decomposition useful before typing code for a game?',
        answerKey: 'Splitting movement, scoring, collisions, and reset into independent pieces makes building and testing far easier.',
      },
    ],
    criticalThinkingQuestions: [
      'Why does swapping two variables require a third temporary variable (`temp`) instead of simply writing `a = b; b = a;`?',
    ],
    homework: {
      title: 'Everyday Algorithm & Variable Trace',
      instructions: 'Write 6 exact steps of pseudocode for calculating a 3-test average plus bonus points, and trace it with sample scores 80, 90, 100.',
      deliverables: ['6-step pseudocode algorithm + complete variable trace table'],
      estimatedMinutes: 16,
    },
    reviewCheck: {
      question: 'After running `score = 4`, then `score = score + 6`, then `score = score * 2`, what value is stored in `score`?',
      options: ['10', '16', '20', '24'],
      correctIndex: 2,
      explanation: 'Step 1: 4 → Step 2: 4 + 6 = 10 → Step 3: 10 × 2 = 20.',
    },
    assessmentItems: [
      {
        question: 'After running `score = 4`, then `score = score + 6`, then `score = score * 2`, what value is stored in `score`?',
        options: ['10', '16', '20', '24'],
        correctIndex: 2,
        explanation: 'Each sequential assignment overwrites the prior value step by step.',
      },
      {
        question: 'Which variable type holds values such as `"Grade 7"` or `"Marie"`?',
        options: ['Integer', 'String', 'Boolean', 'CPU'],
        correctIndex: 1,
        explanation: 'Text characters enclosed in quotes form a string.',
      },
      {
        question: 'Breaking a massive software project into smaller independent subtasks is called:',
        options: ['Phishing', 'Decomposition', 'Formatting', 'Buffering'],
        correctIndex: 1,
        explanation: 'Decomposition simplifies large problems into manageable parts.',
      },
    ],
    lessonSummary:
      'Algorithmic thinking pairs step-by-step decomposition with exact sequential variable assignments across numbers, strings, and booleans.',
  }),

  defineGrade7Lesson({
    id: 'ict-lesson-8',
    subjectId: 'ict',
    unitId: 'ict-systems-coding',
    topicId: 'topic-ict-coding-algo',
    topicTitle: 'Algorithms, Variables, Conditionals & Loops',
    subtopicId: 'sub-ict-loops-debug',
    subtopicTitle: 'Conditionals, Loops, Debugging & Unit 2 Revision',
    sequenceOrder: 8,
    progressionStage: 'revision',
    standards: ['CSTA.2-AP-10', 'CSTA.2-CS-02'],
    title: 'Conditionals, Loops, Systematic Debugging & Unit 2 Revision',
    summary:
      'Control program flow with `if / else` decisions and counted/conditional loops, diagnose syntax vs. logic bugs systematically, and review Unit 2 computing concepts.',
    difficulty: 'grade-level',
    estimatedMinutes: 16,
    learningObjectives: [
      'Write branching decisions using `if`, `else if`, and `else` conditions cleanly.',
      'Trace counted loops (`repeat 4 times`) and `while` loops without creating infinite loops.',
      'Distinguish syntax errors from logic bugs and verify code with systematic edge-case tests.',
    ],
    prerequisiteKnowledge: [
      'Variables, data types, and sequential instruction tracing from Lesson 7.',
    ],
    keyVocabulary: [
      { term: 'Conditional (`if / else`)', definition: 'A branching rule running one code path when a boolean check is true and another when false.' },
      { term: 'Loop (Iteration)', definition: 'A structure repeating a block of instructions automatically for N passes or while a condition stays true.' },
      { term: 'Syntax Error vs. Logic Bug', definition: 'Syntax errors break language grammar (won’t run); logic bugs run cleanly yet compute the wrong answer.' },
      { term: 'Infinite Loop', definition: 'A loop whose exit condition never becomes false, causing a program to hang forever.' },
    ],
    sections: [
      {
        heading: 'Branching (`if / else`) & Repeating (`loop`)',
        paragraphs: [
          'Sequence alone runs identically every time. Conditionals let software adapt: `if (score >= 90) badge = "Gold" else if (score >= 70) badge = "Silver" else badge = "Practice"`. Notice order matters: if you check `>= 70` FIRST, a score of 95 matches 70 and never reaches the Gold branch!',
          'Loops eliminate repetitive copy-paste: `repeat 5 times: add 3 to total` executes cleanly in 5 crisp passes.',
        ],
      },
      {
        heading: 'Systematic Debugging & Unit 2 Synthesis',
        paragraphs: [
          'When code misbehaves, professional engineers never guess wildly—they: (1) Reproduce the failure with a small input, (2) Inspect variable state line by line (tracing/print checks), (3) Fix ONE cause cleanly, and (4) Retest normal + boundary cases (like 0, negatives, exact thresholds).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Tracing a Loop & Finding a Logic Bug',
        problem: 'If `total = 0` and a loop repeats 4 times running `total = total + 5`, what is `total`? And why does `if (temp > 0) "Warm" else if (temp > 80) "Hot"` fail at temp = 95?',
        steps: [
          'Loop trace: 0 → 5 → 10 → 15 → 20 after 4 passes.',
          'Conditional bug: `95 > 0` matches the FIRST `if` immediately and skips `"Hot"`! Put strictest check (`> 80`) first.',
        ],
        finalAnswer: 'Loop ends at `total = 20`; fix branching order from highest threshold downward.',
      },
    ],
    realWorldApplications: [
      'Thermostats (`while roomTemp < targetTemp: heat()`), vending machines, and automated grading rubrics depend on boundary-tested conditionals.',
      'Unit-testing edge values (0, 89, 90) prevents costly software bugs in banking and aviation.',
    ],
    commonMistakes: [
      {
        mistake: 'Writing `while (count > 0)` while accidentally ADDING `+1` instead of subtracting `-1`, trapping the app in an infinite loop.',
        correction: 'Verify every `while` loop moves its test variable steadily toward termination!',
      },
      {
        mistake: 'Ordering overlapping `if / else if` thresholds backwards.',
        correction: 'Test exact boundary numbers (`89`, `90`) on every branch.',
      },
    ],
    guidedPractice: [
      {
        prompt: 'Trace `x = 1`, `repeat 3 times { x = x * 2 }`. What does `x` equal after the loop?',
        hint: 'Pass 1: 2; Pass 2: 4; Pass 3: ?.',
        solution: '`x = 8`.',
      },
    ],
    independentPractice: [
      {
        prompt: 'What kind of error occurs when you write `=AVERAGE(B2:B8)` as `=AVRAGE(B2:B8)` vs. forgetting parentheses around `(a+b)/2` (`a+b/2`)?',
        answerKey: 'Misspelled function = Syntax/Name error; missing parentheses `a+b/2` = Logic bug (runs yet gives wrong average!).',
      },
      {
        prompt: 'Fix this infinite loop: `steps = 1; while (steps <= 5) { print(steps); }`',
        answerKey: 'Add `steps = steps + 1;` inside the loop body so it terminates after 5 passes.',
      },
      {
        prompt: 'Unit 2 Review: Name the three fundamental control structures used across nearly all programs.',
        answerKey: 'Sequence, Selection (Conditionals), and Iteration (Loops).',
      },
    ],
    criticalThinkingQuestions: [
      'Why are logic bugs often harder to spot and fix than syntax errors?',
    ],
    homework: {
      title: 'Unit 2 Debugging & Control-Flow Challenge',
      instructions: 'Write a 6-line pseudocode loop + conditional that adds quiz bonuses only when score < 100, and test it on inputs 75, 100, and 0.',
      deliverables: ['6-line pseudocode algorithm + 3 traced test cases'],
      estimatedMinutes: 18,
    },
    reviewCheck: {
      question: 'If `total = 0` and a loop repeats 3 times adding 5 each pass, what does `total` equal afterward?',
      options: ['5', '10', '15', '20'],
      correctIndex: 2,
      explanation: 'Pass 1 → 5, Pass 2 → 10, Pass 3 → 15.',
    },
    assessmentItems: [
      {
        question: 'If `total = 0` and a loop repeats 3 times adding 5 each pass, what does `total` equal afterward?',
        options: ['5', '10', '15', '20'],
        correctIndex: 2,
        explanation: 'Three iterations of +5 yield 15.',
      },
      {
        question: 'A program runs cleanly without crashing, yet prints `$100` instead of the discounted `$80`. This is a:',
        options: ['Syntax error', 'Hardware short-circuit', 'Logic bug', 'Phishing attack'],
        correctIndex: 2,
        explanation: 'Code that executes without syntax crashes yet produces wrong results has a logic bug.',
      },
      {
        question: 'Why must a `while` loop update its condition variable inside the loop body?',
        options: [
          'To use more RAM',
          'So the condition eventually turns false and avoids an infinite loop',
          'To convert bits to bytes',
          'To bypass DNS',
        ],
        correctIndex: 1,
        explanation: 'Without progress toward the exit condition, a while loop repeats forever.',
      },
    ],
    lessonSummary:
      'Unit 2 pulls hardware, binary data, spreadsheet modeling, variables, conditionals, loops, and systematic debugging into one complete Grade 7 computing toolkit.',
  }),
];
