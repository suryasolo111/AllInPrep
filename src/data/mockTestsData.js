// AllInPrep - Timed Full-Length Mock Tests Data

export const MOCK_TESTS_DATA = [
  {
    id: 'mock-upsc-prelims-01',
    examId: 'upsc-cse',
    title: 'UPSC CSE 2026 Full Length Prelims Mock Test 1',
    category: 'Full Mock Test',
    durationMins: 120,
    totalQuestions: 20,
    totalMarks: 200,
    negativeMarking: '0.66 per incorrect response',
    badge: 'Trending',
    description: 'Comprehensively curated mock test based on latest 2026 UPSC exam trend featuring Polity, History, Economy, and Science & Tech.',
    sections: [
      { id: 'polity-hist', name: 'Polity & Indian History', questionCount: 10 },
      { id: 'econ-env', name: 'Economy, Environment & Sci-Tech', questionCount: 10 }
    ],
    questions: [
      {
        id: 'mq-1',
        sectionId: 'polity-hist',
        questionText: 'Which one of the following authorities recommends the principles governing the grants-in-aid of the revenues of the States out of the Consolidated Fund of India?',
        options: [
          { id: 'A', text: 'Public Accounts Committee' },
          { id: 'B', text: 'Union Ministry of Finance' },
          { id: 'C', text: 'Finance Commission of India (Article 280)' },
          { id: 'D', text: 'Inter-State Council' }
        ],
        correctOption: 'C',
        explanation: 'Article 280(3)(b) states that it shall be the duty of the Finance Commission to make recommendations to the President as to the principles governing grants-in-aid under Article 275.'
      },
      {
        id: 'mq-2',
        sectionId: 'polity-hist',
        questionText: 'Consider the following statements regarding the Attorney General for India:\n1. He is appointed by the President of India.\n2. He must have the same qualifications as required to be a Judge of the Supreme Court.\n3. He has the right of audience in all courts in the territory of India.\nWhich of the statements given above are correct?',
        options: [
          { id: 'A', text: '1 and 2 only' },
          { id: 'B', text: '2 and 3 only' },
          { id: 'C', text: '1 and 3 only' },
          { id: 'D', text: '1, 2 and 3' }
        ],
        correctOption: 'D',
        explanation: 'Under Article 76, Attorney General is appointed by the President, must be qualified to be appointed a SC Judge, and holds right of audience in all Indian courts.'
      },
      {
        id: 'mq-3',
        sectionId: 'polity-hist',
        questionText: 'With reference to the Indus Valley Civilization, which among the following sites has yielded evidence of a unique water management system and reservoir complex?',
        options: [
          { id: 'A', text: 'Kalibangan' },
          { id: 'B', text: 'Dholavira' },
          { id: 'C', text: 'Lothal' },
          { id: 'D', text: 'Rakhigarhi' }
        ],
        correctOption: 'B',
        explanation: 'Dholavira in Rann of Kutch, Gujarat is famous for its grand water reservoirs, rock-cut architecture, and sophisticated rainwater harvesting system.'
      },
      {
        id: 'mq-4',
        sectionId: 'polity-hist',
        questionText: 'The Permanent Settlement of 1793 introduced by Lord Cornwallis conferred hereditary proprietary rights on zamindars subject to which condition?',
        options: [
          { id: 'A', text: 'Periodic reassessment of land revenue every 10 years' },
          { id: 'B', text: 'Payment of fixed revenue demand on or before the Sunset date' },
          { id: 'C', text: 'Mandatory survey of tenant holdings' },
          { id: 'D', text: 'Compulsory audit by the Collectorate' }
        ],
        correctOption: 'B',
        explanation: 'Under the Sunset Law of Permanent Settlement, if the Zamindar failed to deposit revenue demand before sunset of the specified day, his estate was auctioned.'
      },
      {
        id: 'mq-5',
        sectionId: 'econ-env',
        questionText: 'Which of the following measures is taken by the Reserve Bank of India to curb demand-pull inflation in the economy?',
        options: [
          { id: 'A', text: 'Lowering the Cash Reserve Ratio (CRR)' },
          { id: 'B', text: 'Increasing the Repo Rate and Statutory Liquidity Ratio (SLR)' },
          { id: 'C', text: 'Buying Govt Securities in the Open Market' },
          { id: 'D', text: 'Decreasing the Marginal Standing Facility (MSF) rate' }
        ],
        correctOption: 'B',
        explanation: 'Raising Repo Rate increases borrowing cost for banks, sucking out excess liquidity and contracting demand-pull inflationary pressures.'
      }
    ]
  },
  {
    id: 'mock-gate-cs-01',
    examId: 'gate-cs',
    title: 'GATE CS 2027 Subject Speed Mock Test: Algorithms & OS',
    category: 'Subject Mock Test',
    durationMins: 45,
    totalQuestions: 15,
    totalMarks: 30,
    negativeMarking: '1/3rd for 1-Mark, 2/3rd for 2-Mark',
    badge: 'Popular',
    description: 'High-yield speed test focusing on Time Complexity, Dynamic Programming, Process Scheduling, and Paging.',
    sections: [
      { id: 'algo-section', name: 'Algorithms', questionCount: 8 },
      { id: 'os-section', name: 'Operating Systems', questionCount: 7 }
    ],
    questions: [
      {
        id: 'gmq-1',
        sectionId: 'algo-section',
        questionText: 'What is the tight worst-case time complexity of finding the Median of an unsorted array of size N using the Select algorithm (Deterministic Median of Medians)?',
        options: [
          { id: 'A', text: 'O(N log N)' },
          { id: 'B', text: 'O(N)' },
          { id: 'C', text: 'O(N²)' },
          { id: 'D', text: 'O(log N)' }
        ],
        correctOption: 'B',
        explanation: 'The Blum-Floyd-Pratt-Rivest-Tarjan algorithm guarantees worst-case linear time O(N) by choosing a pivot using median-of-medians of groups of 5.'
      },
      {
        id: 'gmq-2',
        sectionId: 'os-section',
        questionText: 'In a paging system with 32-bit virtual address space and page size of 4 KB (2^12 bytes), how many entries are there in a single-level page table assuming each entry takes 4 bytes?',
        options: [
          { id: 'A', text: '2^20 entries (1,048,576)' },
          { id: 'B', text: '2^12 entries (4,096)' },
          { id: 'C', text: '2^32 entries' },
          { id: 'D', text: '2^16 entries' }
        ],
        correctOption: 'A',
        explanation: 'Virtual address size = 32 bits. Page offset = 12 bits (4 KB = 2^12 B). Page number bits = 32 - 12 = 20 bits. Total page table entries = 2^20 = 1,048,576 entries.'
      }
    ]
  }
];
