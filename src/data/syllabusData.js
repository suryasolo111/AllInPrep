// AllInPrep - Chapter-wise Syllabus and Structured Learning Data

export const SYLLABUS_DATA = {
  'upsc-cse': [
    {
      subjectId: 'gs1-history',
      subjectName: 'History & Culture of India',
      totalWeightage: '15-20% of Prelims Paper 1',
      chapters: [
        {
          id: 'ch-ancient-history',
          title: 'Ancient Indian History & Indus Valley Civilization',
          estimatedHours: 14,
          topics: [
            { id: 'top-ivc', name: 'Indus Valley Sites, Town Planning & Economic Life', completed: true, pyqCount: 12 },
            { id: 'top-vedic', name: 'Vedic Period Society, Religion & Literature', completed: true, pyqCount: 9 },
            { id: 'top-buddhism', name: 'Buddhism & Jainism Principles, Councils & Sects', completed: false, pyqCount: 18 },
            { id: 'top-mauryan', name: 'Mauryan Empire & Ashokan Edicts', completed: false, pyqCount: 11 }
          ]
        },
        {
          id: 'ch-modern-history',
          title: 'Modern Indian History & Freedom Struggle (1857-1947)',
          estimatedHours: 24,
          topics: [
            { id: 'top-1857-revolt', name: 'Revolt of 1857: Causes, Centers & Impact', completed: true, pyqCount: 14 },
            { id: 'top-inc-formation', name: 'Emergence of Indian National Congress & Moderates vs Extremists', completed: false, pyqCount: 16 },
            { id: 'top-gandhian-era', name: 'Gandhian Mass Movements: NCM, CDM & Quit India', completed: false, pyqCount: 25 },
            { id: 'top-partition', name: 'Cabinet Mission, Mountbatten Plan & Partition 1947', completed: false, pyqCount: 8 }
          ]
        }
      ]
    },
    {
      subjectId: 'gs1-polity',
      subjectName: 'Indian Polity & Governance',
      totalWeightage: '20-25% of Prelims Paper 1',
      chapters: [
        {
          id: 'ch-constitution-foundations',
          title: 'Constitutional Framework & Preamble',
          estimatedHours: 18,
          topics: [
            { id: 'top-historical-bg', name: 'Historical Background & Making of the Indian Constitution', completed: true, pyqCount: 15 },
            { id: 'top-fundamental-rights', name: 'Fundamental Rights (Articles 12-35) & Judicial Review', completed: true, pyqCount: 32 },
            { id: 'top-dpsp', name: 'Directive Principles of State Policy & Fundamental Duties', completed: false, pyqCount: 19 },
            { id: 'top-amendments', name: 'Basic Structure Doctrine & Key Constitutional Amendments', completed: false, pyqCount: 21 }
          ]
        },
        {
          id: 'ch-executive-legislature',
          title: 'Union Executive & Parliament',
          estimatedHours: 20,
          topics: [
            { id: 'top-president-vp', name: 'President & Vice President: Powers, Election & Impeachment', completed: true, pyqCount: 14 },
            { id: 'top-parliament-proceedings', name: 'Parliamentary Sessions, Motions, Money Bills & Committees', completed: false, pyqCount: 28 },
            { id: 'top-judiciary', name: 'Supreme Court & High Courts: Appointments, Writs & PIL', completed: false, pyqCount: 22 }
          ]
        }
      ]
    }
  ],
  'gate-cs': [
    {
      subjectId: 'dsa-algo',
      subjectName: 'Data Structures & Algorithms',
      totalWeightage: '15-18% of GATE Marks',
      chapters: [
        {
          id: 'ch-dsa-basics',
          title: 'Arrays, Linked Lists, Stacks & Queues',
          estimatedHours: 16,
          topics: [
            { id: 'top-array-matrix', name: 'Array Memory Representation & Dynamic Arrays', completed: true, pyqCount: 8 },
            { id: 'top-stack-infix', name: 'Stack Evaluation: Infix to Postfix Conversion', completed: true, pyqCount: 14 },
            { id: 'top-queue-deque', name: 'Circular Queue & Deque Operations', completed: true, pyqCount: 9 }
          ]
        },
        {
          id: 'ch-trees-graphs',
          title: 'Trees, Binary Search Trees & Heaps',
          estimatedHours: 22,
          topics: [
            { id: 'top-bst-property', name: 'BST Insertions, Deletions & Inorder Traversal Property', completed: true, pyqCount: 17 },
            { id: 'top-avl-height', name: 'AVL Tree Rotations & Min/Max Height Bounds', completed: false, pyqCount: 12 },
            { id: 'top-heap-sort', name: 'Min-Heap / Max-Heap Building & Priority Queue Operations', completed: false, pyqCount: 15 },
            { id: 'top-graph-bfs-dfs', name: 'Graph BFS, DFS, Topological Sorting & Shortest Path (Dijkstra)', completed: false, pyqCount: 24 }
          ]
        }
      ]
    },
    {
      subjectId: 'os-dbms',
      subjectName: 'Operating Systems & DBMS',
      totalWeightage: '16-20% of GATE Marks',
      chapters: [
        {
          id: 'ch-os-process',
          title: 'Process Synchronization & CPU Scheduling',
          estimatedHours: 18,
          topics: [
            { id: 'top-cpu-sched', name: 'FCFS, SJF, SRTF, Round Robin & Priority Scheduling', completed: true, pyqCount: 19 },
            { id: 'top-semaphores', name: 'Peterson\'s Solution, Semaphores & Producer-Consumer Problem', completed: false, pyqCount: 22 },
            { id: 'top-deadlock', name: 'Deadlock Detection, Prevention & Banker\'s Algorithm', completed: false, pyqCount: 18 }
          ]
        }
      ]
    }
  ],
  'ssc-cgl': [
    {
      subjectId: 'quant-aptitude',
      subjectName: 'Quantitative Aptitude',
      totalWeightage: '25% of Tier 1',
      chapters: [
        {
          id: 'ch-number-sys',
          title: 'Number System & Simplification',
          estimatedHours: 12,
          topics: [
            { id: 'top-divisibility', name: 'Divisibility Rules & Remainder Theorem', completed: true, pyqCount: 26 },
            { id: 'top-hcf-lcm', name: 'HCF and LCM Applications', completed: true, pyqCount: 18 },
            { id: 'top-surds-indices', name: 'Surds, Indices & Square Root Simplification', completed: false, pyqCount: 15 }
          ]
        },
        {
          id: 'ch-arithmetic',
          title: 'Profit & Loss, Percentage & SI/CI',
          estimatedHours: 20,
          topics: [
            { id: 'top-percent-change', name: 'Percentage Increase, Decrease & Successive Change', completed: true, pyqCount: 30 },
            { id: 'top-profit-discount', name: 'Profit, Loss, Marked Price & Discount Problems', completed: false, pyqCount: 34 },
            { id: 'top-ci-si-diff', name: 'Simple & Compound Interest Difference Calculations', completed: false, pyqCount: 21 }
          ]
        }
      ]
    }
  ],
  'campus-placements': [
    {
      subjectId: 'dsa-placements',
      subjectName: 'Core Data Structures & Algorithmic Patterns',
      totalWeightage: 'Must Master for Technical Interviews',
      chapters: [
        {
          id: 'ch-two-pointers',
          title: 'Two Pointers & Sliding Window Patterns',
          estimatedHours: 15,
          topics: [
            { id: 'top-container-water', name: 'Container With Most Water & 3Sum', completed: true, pyqCount: 18 },
            { id: 'top-longest-substring', name: 'Longest Substring Without Repeating Characters', completed: true, pyqCount: 25 },
            { id: 'top-min-window', name: 'Minimum Window Substring Pattern', completed: false, pyqCount: 14 }
          ]
        },
        {
          id: 'ch-dynamic-prog',
          title: 'Dynamic Programming Masterclass',
          estimatedHours: 30,
          topics: [
            { id: 'top-climb-stairs', name: '1D DP: Climbing Stairs & House Robber', completed: true, pyqCount: 22 },
            { id: 'top-01-knapsack', name: '2D DP: 0/1 Knapsack & Subset Sum Problems', completed: false, pyqCount: 28 },
            { id: 'top-lcs-edit-dist', name: 'String DP: Longest Common Subsequence & Edit Distance', completed: false, pyqCount: 20 }
          ]
        }
      ]
    }
  ]
};
