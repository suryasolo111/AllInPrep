// AllInPrep - AI Study Engine (Roadmap Generator, Doubt Solver & Analytics)

const SYLLABUS_MAP = {
  'GATE': [
    {
      lessonName: 'Database Management Systems (DBMS)',
      topics: ['Relational Model & Relational Algebra', 'SQL Queries & Subqueries', 'Database Normalization (1NF, 2NF, 3NF, BCNF)', 'Transaction Control & Concurrency (2PL, ACID)']
    },
    {
      lessonName: 'Computer Networks (CN)',
      topics: ['ISO-OSI & TCP/IP Layer Architectures', 'IP Addressing & Subnetting (IPv4, IPv6)', 'Routing Algorithms (OSPF, BGP, RIP)', 'Transport Protocol Mechanics (TCP Slide Window, Congestion Control)']
    },
    {
      lessonName: 'Data Structures & Algorithms (DSA)',
      topics: ['Complexity Analysis (Big-O notation)', 'Trees & Graphs Traversals (BFS, DFS)', 'Sorting & Searching Optimizations', 'Dynamic Programming & Greedy Approaches']
    }
  ],
  'UPSC': [
    {
      lessonName: 'Indian Polity & Governance',
      topics: ['Preamble & Salient Features', 'Fundamental Rights & Duties (Part III & IV)', 'Emergency Provisions & Amendments', 'Parliamentary System & Central-State Relations']
    },
    {
      lessonName: 'Indian History & Culture',
      topics: ['Ancient Civilizations (Indus Valley)', 'Mauryan & Gupta Empires', 'Indian National Movement (1857-1947)', 'Socio-Religious Reform Movements']
    },
    {
      lessonName: 'Geography & Environment',
      topics: ['Physical Geography of India', 'Climatology & Soil Distribution', 'Biodiversity Conservation & Climate Change', 'Key Environmental Conventions']
    }
  ],
  'TCS NQT': [
    {
      lessonName: 'Quantitative Aptitude & Reasoning',
      topics: ['Averages, Percentages & Ratios', 'Time, Speed & Distance Problems', 'Data Interpretation (Charts, Tables)', 'Blood Relations & Logical Syllogisms']
    },
    {
      lessonName: 'Programming Concepts & Coding',
      topics: ['Arrays, Strings & String Manipulations', 'Loops, Recursions & Conditionals', 'Data Types & Control Flow Structures', 'Basic Searching & Sorting Algorithms']
    },
    {
      lessonName: 'Verbal Ability',
      topics: ['Grammar & Error Spotting', 'Reading Comprehension Passages', 'Sentence Correction & Synonyms', 'Tenses & Prepositions usage']
    }
  ],
  'Generic': [
    {
      lessonName: 'General Mental Ability & Aptitude',
      topics: ['Logical Reasoning & Analytical Ability', 'Data Interpretation (Charts, Diagrams)', 'Quantitative Aptitude basics', 'Coding-Decoding & Series patterns']
    },
    {
      lessonName: 'General Awareness & Concepts',
      topics: ['Indian Constitution & Key Articles', 'Current Affairs & Social Notifications', 'Basic Physics & General Sciences', 'Modern Indian History outline']
    }
  ]
};

export const generateAIRoadmap = (examTitle, targetDate, availableHoursPerDay) => {
  const daysRemaining = Math.max(15, Math.ceil((new Date(targetDate) - new Date()) / (1000 * 60 * 60 * 24)));
  const totalStudyHours = daysRemaining * availableHoursPerDay;

  // Match syllabus based on exam title
  let examKey = 'Generic';
  const titleUpper = examTitle.toUpperCase();
  if (titleUpper.includes('GATE')) examKey = 'GATE';
  else if (titleUpper.includes('UPSC') || titleUpper.includes('CIVIL')) examKey = 'UPSC';
  else if (titleUpper.includes('TCS') || titleUpper.includes('NQT') || titleUpper.includes('IT')) examKey = 'TCS NQT';

  const syllabus = SYLLABUS_MAP[examKey];

  let phases = [];
  if (daysRemaining > 60) {
    phases = [
      {
        phaseId: 'p1',
        phaseName: 'Phase 1: Conceptual Foundation & Core Syllabus',
        duration: `${Math.round(daysRemaining * 0.45)} Days`,
        hoursAllocated: Math.round(totalStudyHours * 0.45),
        focus: 'Cover 100% chapter topics, high-weightage subjects, standard text references, and foundational problem solving.',
        milestones: ['Complete subject notes', 'Solve basic topic-wise exercises', 'Build formula & short-notes repository'],
        lessons: syllabus
      },
      {
        phaseId: 'p2',
        phaseName: 'Phase 2: Question Bank Mastery & PYQs',
        duration: `${Math.round(daysRemaining * 0.35)} Days`,
        hoursAllocated: Math.round(totalStudyHours * 0.35),
        focus: 'Solve last 10 years PYQs under timed conditions. Identify high-yield patterns and eliminate weak concepts.',
        milestones: ['Solve 500+ PYQs', 'Review official answer keys & explanations', 'Maintain error log notebook'],
        lessons: [
          {
            lessonName: 'Previous Year Question Solving',
            topics: syllabus.map(l => `PYQ Practice: ${l.lessonName}`)
          },
          {
            lessonName: 'Weak Area Revision & Notes',
            topics: syllabus.map(l => `Concept Drill: Refine ${l.lessonName} concepts`)
          }
        ]
      },
      {
        phaseId: 'p3',
        phaseName: 'Phase 3: Full Length Mock Tests & Speed Revision',
        duration: `${Math.round(daysRemaining * 0.20)} Days`,
        hoursAllocated: Math.round(totalStudyHours * 0.20),
        focus: 'Simulate exact exam environment. 2 full mocks per week with AI diagnostic analysis & rapid revision of sticky formulas.',
        milestones: ['Attempt 8-12 Full Mocks', 'Target >85% accuracy', 'Final 7-day calm revision'],
        lessons: [
          {
            lessonName: 'Full-Length Test Simulator',
            topics: ['FLT 1: Exam Environment Prep', 'FLT 2: Speed & Strategy Check', 'FLT 3: Error Analysis & Speed Run']
          },
          {
            lessonName: 'Final Formula Sprint',
            topics: ['Formula Quick Review', 'Key Constitutional Articles / Laws Check', 'Short Notes Memorization']
          }
        ]
      }
    ];
  } else {
    phases = [
      {
        phaseId: 'p1',
        phaseName: 'Rapid Phase 1: High-Yield Topic Sprint & PYQs',
        duration: `${Math.round(daysRemaining * 0.60)} Days`,
        hoursAllocated: Math.round(totalStudyHours * 0.60),
        focus: 'Prioritize top 30% topics accounting for 70% exam weightage. Solve PYQs directly to learn concepts via reverse engineering.',
        milestones: ['Target top weightage chapters', 'Daily 40 question sprint', 'PYQ concept mapping'],
        lessons: syllabus
      },
      {
        phaseId: 'p2',
        phaseName: 'Rapid Phase 2: Full Mocks & Time Management',
        duration: `${Math.round(daysRemaining * 0.40)} Days`,
        hoursAllocated: Math.round(totalStudyHours * 0.40),
        focus: 'Daily mock tests with strict timer. Analyze accuracy vs speed tradeoff to minimize negative marks.',
        milestones: ['Attempt 5 Full Mocks', 'Refine elimination techniques', 'Quick flashcard review'],
        lessons: [
          {
            lessonName: 'Full-Length Test Simulator',
            topics: ['FLT 1: Speed Run', 'FLT 2: Mock Exam Prep', 'Final Mock Review']
          }
        ]
      }
    ];
  }

  return {
    examTitle,
    targetDate,
    availableHoursPerDay,
    daysRemaining,
    totalStudyHours,
    phases,
    aiRecommendation: `For ${examTitle}, allocate ${availableHoursPerDay} hours daily with 60% time on active problem solving / PYQs and 40% on conceptual reading. Take 1 rest afternoon every 10 days to maintain burnout-free momentum.`
  };
};

export const solveDoubtAI = (userQuery, selectedExam = 'General') => {
  const queryLower = userQuery.toLowerCase();
  
  if (queryLower.includes('basic structure') || queryLower.includes('kesavananda')) {
    return {
      answer: `### Basic Structure Doctrine (Kesavananda Bharati v. State of Kerala, 1973)

The **Basic Structure Doctrine** is a judicial principle established by a 13-judge Supreme Court bench:

1. **Core Rule**: Parliament has wide powers under **Article 368** to amend any part of the Constitution (including Fundamental Rights), but it **cannot alter, damage, or destroy the basic structure/framework** of the Constitution.
2. **Key Features of Basic Structure**:
   - Supremacy of the Constitution
   - Republican and Democratic form of Government
   - Secular character of the Constitution
   - Separation of powers between Legislature, Executive & Judiciary
   - Federal character of the Constitution
   - Judicial Review (Article 32 & 226)
   - Rule of Law & Equality before Law (Article 14)`,
      relatedTopics: ['Constitutional Amendments', 'Judicial Review', 'Article 368', 'Fundamental Rights']
    };
  }

  if (queryLower.includes('sliding window') || queryLower.includes('two pointers') || queryLower.includes('dsa')) {
    return {
      answer: `### Dynamic Sliding Window Pattern in DSA

The **Sliding Window** technique optimizes nested loop brute-force $O(N^2)$ solutions down to $O(N)$ linear time complexity:

\`\`\`javascript
// Standard Fixed Window Sum Example
function maxSubarraySum(arr, k) {
  let maxSum = 0, windowSum = 0;
  for (let i = 0; i < k; i++) windowSum += arr[i];
  maxSum = windowSum;

  for (let i = k; i < arr.length; i++) {
    windowSum += arr[i] - arr[i - k]; // Slide right by 1
    maxSum = Math.max(maxSum, windowSum);
  }
  return maxSum;
}
\`\`\`

**When to use**:
- Finding longest/shortest contiguous subarray matching a condition (e.g. sum $\\ge K$, $K$ distinct characters).
- Replaces recalculating overlapping elements.`,
      relatedTopics: ['Two Pointers', 'Array Patterns', 'Time Complexity Analysis']
    };
  }

  return {
    answer: `### AI Explanation for ${selectedExam}

Thank you for asking about: **"${userQuery}"**

1. **Core Concept Breakdown**:
   - In competitive examinations like **${selectedExam}**, questions on this topic test both fundamental theoretical clarity and high-speed accuracy.
   - Always break down the question into known variables, applicable formulas/articles/laws, and eliminate obviously incorrect options first.

2. **Exam Solving Strategy**:
   - **Step 1**: Identify key constraints or keywords in the prompt.
   - **Step 2**: Recall standard standard rules or edge cases.
   - **Step 3**: Re-verify your calculation/logic against negative marking rules.

> *Tip*: Try practicing related PYQs from the AllInPrep Question Bank to solidify this topic!`,
    relatedTopics: ['Official Exam Syllabus', 'Previous Year Questions (PYQs)', 'Speed Practice']
  };
};

export const analyzeMockPerformanceAI = (scorecard) => {
  const percentage = Math.round((scorecard.obtainedMarks / scorecard.totalMarks) * 100);
  
  let grade = 'Needs Practice';
  let insights = [];
  let nextSteps = [];

  if (percentage >= 75) {
    grade = 'Exam Ready (Top 5% Band)';
    insights.push('Excellent accuracy (>80%). Strong conceptual clarity across core sections.');
    insights.push('Time management was balanced with less than 15% unattempted questions.');
    nextSteps.push('Focus on maintaining speed while solving 2 full length mocks weekly.');
    nextSteps.push('Review the 2 incorrect questions to eliminate minor silly errors.');
  } else if (percentage >= 50) {
    grade = 'Moderate Readiness (Qualifying Zone)';
    insights.push('Good foundation, but negative marking impacted total overall score by ~15-20%.');
    insights.push('Accuracy dipped in secondary section topics.');
    nextSteps.push('Stop guessing on 50-50 questions without structured elimination logic.');
    nextSteps.push('Revise formulas and short notes for weak topics identified in detailed scorecard.');
  } else {
    grade = 'Foundation Building Required';
    insights.push('Substantial scope for score growth. High unattempted rate indicates syllabus gaps.');
    nextSteps.push('Switch back to Chapter-wise learning in the Syllabus Viewer before next full mock.');
    nextSteps.push('Solve topic-wise PYQs with solution logic enabled.');
  }

  return {
    percentage,
    grade,
    insights,
    nextSteps
  };
};
