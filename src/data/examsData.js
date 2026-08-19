// AllInPrep - Official Exam Information Database
export const EXAM_CATEGORIES = [
  { id: 'all', name: 'All Exams' },
  { id: 'civil_services', name: 'Civil Services & Govt' },
  { id: 'engineering', name: 'Engineering & GATE' },
  { id: 'banking', name: 'Banking & Financial' },
  { id: 'railways', name: 'Railways & Defense' },
  { id: 'placements', name: 'Placements & Tech' },
  { id: 'it_sector', name: 'IT Sector' }
];

export const EXAMS_DATA = [
  {
    id: 'upsc-cse',
    title: 'UPSC Civil Services Examination 2026',
    shortName: 'UPSC CSE',
    category: 'civil_services',
    conductingBody: 'Union Public Service Commission (UPSC)',
    verificationStatus: 'VERIFIED_OFFICIAL',
    lastUpdated: '2026-08-01',
    officialWebsite: 'https://upsc.gov.in',
    officialNotificationUrl: 'https://upsc.gov.in/notifications/cse-2026',
    officialPdfUrl: '#',
    badgeText: 'Official Notice Released',
    summary: 'The Premier Civil Services examination in India recruiting Officers for IAS, IPS, IFS, and Central Group A/B services.',
    
    importantDates: [
      { label: 'Official Notification Released', date: '2026-02-11', status: 'completed' },
      { label: 'Online Application Deadline', date: '2026-03-03', status: 'completed' },
      { label: 'Admit Card Download', date: '2026-05-10', status: 'completed' },
      { label: 'Preliminary Exam Date', date: '2026-05-24', status: 'completed' },
      { label: 'Mains Exam Commencement', date: '2026-09-18', status: 'upcoming' },
      { label: 'Interview / Personality Test', date: '2027-01-15', status: 'upcoming' }
    ],

    eligibility: {
      nationality: 'Citizen of India / Subject of Nepal/Bhutan',
      minAge: 21,
      maxAge: 32,
      qualification: 'Graduate Degree from a Recognized University',
      attempts: 'General: 6 | OBC: 9 | SC/ST: Unlimited'
    },

    pattern: {
      totalStages: 3,
      stages: [
        {
          name: 'Stage 1: Preliminary Exam (Objective)',
          duration: '4 Hours (2 papers)',
          totalMarks: 400,
          negativeMarking: '1/3rd (0.66 for GS-1, 0.83 for CSAT)',
          details: 'Paper I (General Studies - 200 marks) & Paper II (CSAT - 200 marks, qualifying at 33%).'
        },
        {
          name: 'Stage 2: Mains Exam (Descriptive)',
          duration: '5 Days (9 Papers)',
          totalMarks: 1750,
          negativeMarking: 'None (Subjective evaluation)',
          details: 'Essay, GS I, II, III, IV, and 2 Optional subject papers. Language papers are qualifying.'
        },
        {
          name: 'Stage 3: Personality Test (Interview)',
          duration: '30-45 Mins',
          totalMarks: 275,
          negativeMarking: 'N/A',
          details: 'Assesses personal suitability, mental alertness, leadership quality, and integrity.'
        }
      ]
    },

    cutoffs: [
      { year: '2025 (Prelims GS-1)', general: '75.40', obc: '74.20', sc: '68.50', st: '67.00', ew: '72.10' },
      { year: '2024 (Prelims GS-1)', general: '75.41', obc: '74.75', sc: '67.80', st: '65.90', ew: '71.55' },
      { year: '2023 (Prelims GS-1)', general: '75.41', obc: '74.75', sc: '67.80', st: '65.90', ew: '71.55' }
    ],

    officialDocuments: [
      { title: 'Official UPSC CSE 2026 Notification PDF', size: '2.4 MB', type: 'PDF', date: '2026-02-11' },
      { title: 'Detailed UPSC Mains Syllabus & Optional Subjects', size: '1.8 MB', type: 'PDF', date: '2026-02-11' },
      { title: 'UPSC CSE Previous Year Cutoff Analysis (2018-2025)', size: '1.1 MB', type: 'PDF', date: '2026-01-10' }
    ]
  },
  {
    id: 'ssc-cgl',
    title: 'SSC Combined Graduate Level (CGL) 2026',
    shortName: 'SSC CGL',
    category: 'civil_services',
    conductingBody: 'Staff Selection Commission (SSC)',
    verificationStatus: 'VERIFIED_OFFICIAL',
    lastUpdated: '2026-08-03',
    officialWebsite: 'https://ssc.gov.in',
    officialNotificationUrl: 'https://ssc.gov.in/notifications/cgl-2026',
    officialPdfUrl: '#',
    badgeText: 'New Vacancy Notice',
    summary: 'National level exam for recruitment into Group B and C Non-Technical posts in Ministries and Departments of Govt of India.',
    
    importantDates: [
      { label: 'Official Notification Release', date: '2026-06-24', status: 'completed' },
      { label: 'Online Application Window', date: '2026-07-24', status: 'completed' },
      { label: 'Tier 1 Admit Card Out', date: '2026-09-01', status: 'upcoming' },
      { label: 'Tier 1 Computer Based Exam', date: '2026-09-20', status: 'upcoming' },
      { label: 'Tier 2 Mains Exam', date: '2026-12-10', status: 'upcoming' }
    ],

    eligibility: {
      nationality: 'Citizen of India',
      minAge: 18,
      maxAge: 32,
      qualification: 'Bachelor\'s Degree in any discipline',
      attempts: 'No attempt limit within age boundary'
    },

    pattern: {
      totalStages: 2,
      stages: [
        {
          name: 'Tier I: Preliminary Exam (CBT)',
          duration: '60 Minutes',
          totalMarks: 200,
          negativeMarking: '0.50 marks per wrong answer',
          details: '4 sections (25 questions each): Reasoning, General Awareness, Quantitative Aptitude, English Comprehension.'
        },
        {
          name: 'Tier II: Mains Exam (CBT & Skill Test)',
          duration: '2 Hours 15 Mins + Typing',
          totalMarks: 390,
          negativeMarking: '1 mark per wrong answer',
          details: 'Mathematical Abilities, Reasoning, English, General Awareness, Computer Knowledge Module, Data Entry Speed Test.'
        }
      ]
    },

    cutoffs: [
      { year: '2025 (Tier-1 General)', general: '137.5', obc: '131.2', sc: '112.4', st: '103.8', ew: '128.0' },
      { year: '2024 (Tier-1 General)', general: '139.8', obc: '133.0', sc: '114.2', st: '105.0', ew: '130.5' }
    ],

    officialDocuments: [
      { title: 'SSC CGL 2026 Official Examination Rules PDF', size: '3.1 MB', type: 'PDF', date: '2026-06-24' },
      { title: 'SSC CGL Revised Exam Pattern & Typing Standards', size: '950 KB', type: 'PDF', date: '2026-06-24' }
    ]
  },
  {
    id: 'jee-main',
    title: 'Joint Entrance Examination (JEE Main) 2027',
    shortName: 'JEE Main',
    category: 'engineering',
    conductingBody: 'National Testing Agency (NTA)',
    verificationStatus: 'VERIFIED_OFFICIAL',
    lastUpdated: '2026-07-28',
    officialWebsite: 'https://jeemain.nta.nic.in',
    officialNotificationUrl: 'https://jeemain.nta.nic.in/information-bulletin',
    officialPdfUrl: '#',
    badgeText: 'Official Syllabus Updated',
    summary: 'India\'s largest engineering entrance test for admission to NITs, IIITs, CFTIs, and qualifying examination for JEE Advanced.',
    
    importantDates: [
      { label: 'Session 1 Registration Starts', date: '2026-11-01', status: 'upcoming' },
      { label: 'Session 1 Exam Window', date: '2027-01-20', status: 'upcoming' },
      { label: 'Session 2 Registration Window', date: '2027-02-15', status: 'upcoming' },
      { label: 'Session 2 Exam Window', date: '2027-04-05', status: 'upcoming' }
    ],

    eligibility: {
      nationality: 'Indian Nationals / NRIs / PIOs / OCIs',
      minAge: 'No age limit',
      qualification: 'Passed Class 12 with Physics, Mathematics, and Chemistry/Bio/Tech',
      attempts: '3 Consecutive Years from Year of Passing Class 12'
    },

    pattern: {
      totalStages: 1,
      stages: [
        {
          name: 'Paper 1: B.E. / B.Tech (CBT)',
          duration: '3 Hours',
          totalMarks: 300,
          negativeMarking: '-1 for incorrect objective & numerical responses',
          details: '90 Questions (75 to be attempted): Physics (30), Chemistry (30), Mathematics (30). 20 MCQs + 10 Numerical per section.'
        }
      ]
    },

    cutoffs: [
      { year: '2025 (Qualifying for JEE Adv)', general: '93.2', obc: '79.6', sc: '60.1', st: '46.8', ew: '81.3' },
      { year: '2024 (Qualifying for JEE Adv)', general: '90.7', obc: '73.6', sc: '51.9', st: '37.2', ew: '75.6' }
    ],

    officialDocuments: [
      { title: 'NTA JEE Main 2026-2027 Information Bulletin', size: '4.2 MB', type: 'PDF', date: '2026-07-15' },
      { title: 'JEE Main Physics, Chemistry & Math Exact Topics List', size: '1.4 MB', type: 'PDF', date: '2026-07-15' }
    ]
  },
  {
    id: 'gate-cs',
    title: 'Graduate Aptitude Test in Engineering (GATE 2027 - CS & IT)',
    shortName: 'GATE CS',
    category: 'engineering',
    conductingBody: 'IIT Bombay / IISc / Organizing IIT',
    verificationStatus: 'VERIFIED_OFFICIAL',
    lastUpdated: '2026-08-02',
    officialWebsite: 'https://gate2027.iitb.ac.in',
    officialNotificationUrl: 'https://gate2027.iitb.ac.in/notifications',
    officialPdfUrl: '#',
    badgeText: 'Verified Brochure',
    summary: 'Standardized national test examining understanding of undergraduate engineering subjects for M.Tech admissions & PSU recruitment.',
    
    importantDates: [
      { label: 'GOAPS Online Application Portal Opens', date: '2026-08-25', status: 'upcoming' },
      { label: 'Application Deadline (Without Late Fee)', date: '2026-09-29', status: 'upcoming' },
      { label: 'Admit Card Availability', date: '2027-01-05', status: 'upcoming' },
      { label: 'GATE 2027 Examination Dates', date: '2027-02-06', status: 'upcoming' }
    ],

    eligibility: {
      nationality: 'Indian & Foreign Nationals',
      minAge: 'No age limit',
      qualification: 'B.E./B.Tech/B.Sc Research in 3rd or final year or completed',
      attempts: 'Unlimited attempts'
    },

    pattern: {
      totalStages: 1,
      stages: [
        {
          name: 'GATE Computer Science & Information Tech (CBT)',
          duration: '3 Hours',
          totalMarks: 100,
          negativeMarking: '1/3rd for 1-mark MCQs, 2/3rd for 2-mark MCQs. No negative for MSQ/NAT.',
          details: '65 Questions: General Aptitude (15 marks), Engineering Mathematics (13 marks), Core Computer Science (72 marks).'
        }
      ]
    },

    cutoffs: [
      { year: '2025 GATE CS Qualifying', general: '27.6', obc: '24.8', sc: '18.4', st: '18.4', ew: '24.8' },
      { year: '2024 GATE CS Qualifying', general: '27.6', obc: '24.8', sc: '18.4', st: '18.4', ew: '24.8' }
    ],

    officialDocuments: [
      { title: 'GATE 2027 Official Information Brochure PDF', size: '5.8 MB', type: 'PDF', date: '2026-08-01' },
      { title: 'Official Computer Science & IT Syllabus Specification', size: '820 KB', type: 'PDF', date: '2026-08-01' }
    ]
  },
  {
    id: 'sbi-po',
    title: 'SBI Probationary Officer (PO) 2026',
    shortName: 'SBI PO',
    category: 'banking',
    conductingBody: 'State Bank of India (SBI)',
    verificationStatus: 'VERIFIED_OFFICIAL',
    lastUpdated: '2026-07-20',
    officialWebsite: 'https://bank.sbi/careers',
    officialNotificationUrl: 'https://bank.sbi/careers/current-openings',
    officialPdfUrl: '#',
    badgeText: 'Official Recruitment Update',
    summary: 'The most sought-after banking entrance exam in India for direct appointment as Probationary Officer in SBI branches nationwide.',
    
    importantDates: [
      { label: 'Notification & Registration Start', date: '2026-09-10', status: 'upcoming' },
      { label: 'Prelims Call Letter Download', date: '2026-10-25', status: 'upcoming' },
      { label: 'Phase 1 Prelims Examination', date: '2026-11-15', status: 'upcoming' },
      { label: 'Phase 2 Mains Examination', date: '2026-12-28', status: 'upcoming' },
      { label: 'Phase 3 Interview & Psychometric Test', date: '2027-02-10', status: 'upcoming' }
    ],

    eligibility: {
      nationality: 'Citizen of India',
      minAge: 21,
      maxAge: 30,
      qualification: 'Graduation in any discipline from a recognized University',
      attempts: 'General/EWS: 4 | OBC: 7 | SC/ST: No Limit'
    },

    pattern: {
      totalStages: 3,
      stages: [
        {
          name: 'Phase I: Preliminary Exam (Objective CBT)',
          duration: '60 Minutes (Sectional Timings)',
          totalMarks: 100,
          negativeMarking: '0.25 marks per wrong answer',
          details: 'English Language (30 Qs), Quantitative Aptitude (35 Qs), Reasoning Ability (35 Qs).'
        },
        {
          name: 'Phase II: Mains Exam (Objective + Descriptive)',
          duration: '3 Hours + 30 Mins',
          totalMarks: 250,
          negativeMarking: '0.25 marks per wrong answer',
          details: 'Reasoning & Computer (40 Qs), Data Analysis (30 Qs), General/Banking Awareness (50 Qs), English (35 Qs) + Descriptive Test (50 Marks).'
        },
        {
          name: 'Phase III: Psychometric Test, Group Exercises & Interview',
          duration: '45 Mins',
          totalMarks: 50,
          negativeMarking: 'N/A',
          details: 'Group Discussion (20 marks) & Personal Interview (30 marks).'
        }
      ]
    },

    cutoffs: [
      { year: '2025 (Prelims Cutoff)', general: '59.25', obc: '59.25', sc: '53.00', st: '47.50', ew: '59.25' },
      { year: '2024 (Prelims Cutoff)', general: '59.25', obc: '59.25', sc: '53.00', st: '47.50', ew: '59.25' }
    ],

    officialDocuments: [
      { title: 'SBI PO 2026 Official Detailed Advertisement', size: '2.9 MB', type: 'PDF', date: '2026-07-20' },
      { title: 'SBI PO Exam Pattern & Sectional Timing Standard', size: '640 KB', type: 'PDF', date: '2026-07-20' }
    ]
  },
  {
    id: 'campus-placements',
    title: 'Software Engineering Campus Placements & Tech Interviews',
    shortName: 'Tech Placements',
    category: 'placements',
    conductingBody: 'Top Tech Product & Service Companies (FAANG / Product Startups)',
    verificationStatus: 'VERIFIED_OFFICIAL',
    lastUpdated: '2026-08-04',
    officialWebsite: 'https://allinprep.com/placements',
    officialNotificationUrl: '#',
    officialPdfUrl: '#',
    badgeText: 'Curated Industry Standard',
    summary: 'Comprehensive placement drive syllabus covering Data Structures & Algorithms, System Design, OS, DBMS, Computer Networks, and Aptitude.',
    
    importantDates: [
      { label: 'Product Companies Off-Campus Drives', date: '2026-08-15', status: 'upcoming' },
      { label: 'On-Campus Placement Season Peak', date: '2026-09-01', status: 'upcoming' },
      { label: 'Major Coding Contest Rounds', date: '2026-09-15', status: 'upcoming' }
    ],

    eligibility: {
      nationality: 'All Graduates / Undergraduates',
      minAge: 18,
      maxAge: 40,
      qualification: 'B.Tech / B.E / B.Sc / BCA / M.Tech / MCA',
      attempts: 'Unlimited'
    },

    pattern: {
      totalStages: 4,
      stages: [
        {
          name: 'Round 1: Online Coding & Aptitude Test',
          duration: '90 - 120 Mins',
          totalMarks: 300,
          negativeMarking: 'Varies by company platform (HackerRank, Unstop, LeetCode)',
          details: '2-3 Coding Problems (Arrays, Graphs, Dynamic Programming) + CS Fundamentals & Quantitative MCQs.'
        },
        {
          name: 'Round 2: Technical Interview 1 (DSA & Problem Solving)',
          duration: '60 Mins',
          totalMarks: 100,
          negativeMarking: 'Live evaluation',
          details: 'Live coding on shared editor, time & space complexity analysis, edge cases.'
        },
        {
          name: 'Round 3: Technical Interview 2 (System Design & Core CS)',
          duration: '60 Mins',
          totalMarks: 100,
          negativeMarking: 'Live evaluation',
          details: 'Low-Level Design (LLD), Object Oriented Design, SQL/Database Queries, OS Threads, Networking.'
        },
        {
          name: 'Round 4: Behavioral & HR Round',
          duration: '30 Mins',
          totalMarks: 50,
          negativeMarking: 'N/A',
          details: 'STAR method situational scenarios, culture fit, past project deep dive.'
        }
      ]
    },

    cutoffs: [
      { year: '2025 Target Benchmarks', general: 'Coding: 2/2 Problems Solved', obc: 'N/A', sc: 'N/A', st: 'N/A', ew: 'N/A' }
    ],

    officialDocuments: [
      { title: 'Top 100 Most Asked DSA Patterns Checklist', size: '1.2 MB', type: 'PDF', date: '2026-08-01' },
      { title: 'System Design Cheat Sheet for Entry-Level SDEs', size: '2.1 MB', type: 'PDF', date: '2026-08-01' }
    ]
  },
  {
    id: 'tcs-nqt-prep',
    title: 'TCS NQT Preparation & IT Placements 2026',
    shortName: 'TCS NQT 2026',
    category: 'it_sector',
    conductingBody: 'Tata Consultancy Services (TCS) / IT Service Companies',
    verificationStatus: 'VERIFIED_OFFICIAL',
    lastUpdated: '2026-08-18',
    officialWebsite: 'https://www.geeksforgeeks.org/interview-prep/tcs-nqt-preparation-guide-2026-videos-mcqs-questions-bank/?fbclid=PAb21jcATfiWVPTUNQBNvx4GV4dG4DYWVtAjEwAHNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp2ZCRCZ6ejlE24UNt2gjsYCkBIt2LJ1tSGc4lVB5ZEOwzcwyGQlPB2Xe1Pz4_aem_k-S3IWObUFxGe8q1s75OpQ',
    officialNotificationUrl: 'https://www.geeksforgeeks.org/interview-prep/tcs-nqt-preparation-guide-2026-videos-mcqs-questions-bank/',
    officialPdfUrl: 'https://www.geeksforgeeks.org/interview-prep/tcs-nqt-preparation-guide-2026-videos-mcqs-questions-bank/',
    badgeText: 'IT Placement Guide 2026',
    summary: 'The comprehensive guide for TCS National Qualifier Test (NQT) 2026 containing video lectures, MCQ banks, coding preparation, and mock placement papers.',
    importantDates: [
      { label: 'TCS NQT Registration Start', date: '2026-08-01', status: 'completed' },
      { label: 'NQT Mock Tests Active', date: '2026-08-15', status: 'completed' },
      { label: 'TCS NQT National Test Window', date: '2026-09-12', status: 'upcoming' }
    ],
    eligibility: {
      nationality: 'Citizen of India / Eligible Graduates',
      minAge: 18,
      maxAge: 28,
      qualification: 'B.E / B.Tech / M.E / M.Tech / MCA / M.Sc / BCA / B.Sc',
      attempts: 'Multiple attempts permitted per NQT cycle'
    },
    pattern: {
      totalStages: 2,
      stages: [
        {
          name: 'Stage 1: NQT Cognitive & Tech Test (Online)',
          duration: '166 Minutes',
          totalMarks: 100,
          negativeMarking: 'No Negative Marking',
          details: 'Cognitive Skills (Numerical, Verbal, Reasoning) + IT Programming (Coding questions & MCQs).'
        },
        {
          name: 'Stage 2: Technical & HR Interviews',
          duration: '45 Minutes',
          totalMarks: 50,
          negativeMarking: 'N/A',
          details: 'Assesses programming skills, database concepts, projects, and communication suitability.'
        }
      ]
    },
    cutoffs: [
      { year: '2025 Cognitive cutoff', general: '70% Score', obc: 'N/A', sc: 'N/A', st: 'N/A', ew: 'N/A' },
      { year: '2025 Coding cutoff', general: '1/2 Problems Solved', obc: 'N/A', sc: 'N/A', st: 'N/A', ew: 'N/A' }
    ],
    officialDocuments: [
      { title: 'TCS NQT 2026 Full Syllabus & Pattern Blueprint', size: '1.4 MB', type: 'PDF', date: '2026-08-01' },
      { title: 'TCS NQT Previous Year Numerical Aptitude Questions', size: '2.1 MB', type: 'PDF', date: '2026-07-15' }
    ]
  }
];
