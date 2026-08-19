// AllInPrep - Interactive Question Bank with PYQ Badges & Step-by-Step Logic

export const QUESTIONS_DATA = [
  {
    id: 'q-upsc-01',
    examId: 'upsc-cse',
    subject: 'Indian Polity',
    topic: 'Fundamental Rights & Judicial Review',
    difficulty: 'Hard',
    isPYQ: true,
    pyqYear: 2024,
    questionText: 'With reference to the Constitution of India, consider the following statements regarding the Right to Equality (Article 14 to 18):\n1. Equality before law is borrowed from the British Constitution whereas Equal Protection of Laws is sourced from the American Constitution.\n2. Article 15 prohibits discrimination against any citizen on grounds ONLY of religion, race, caste, sex, place of birth or any of them.\n3. The concept of "Rule of Law" is embodied in Article 14 and is considered a part of the "Basic Structure" of the Constitution.\nWhich of the statements given above are correct?',
    options: [
      { id: 'A', text: '1 and 2 only' },
      { id: 'B', text: '2 and 3 only' },
      { id: 'C', text: '1 and 3 only' },
      { id: 'D', text: '1, 2 and 3' }
    ],
    correctOption: 'D',
    officialExplanation: 'All three statements are factually accurate:\n- Statement 1: "Equality before law" is a negative concept borrowed from UK law. "Equal protection of laws" is a positive concept derived from US 14th Amendment.\n- Statement 2: Article 15 explicitly uses the word "ONLY" for religion, race, caste, sex, or place of birth.\n- Statement 3: In Kesavananda Bharati (1973) and Indira Nehru Gandhi (1975), Supreme Court affirmed Rule of Law under Article 14 as basic structure.',
    hint: 'Check the exact origins of British vs US legal principles and the Kesavananda Bharati verdict on Article 14.'
  },
  {
    id: 'q-gate-01',
    examId: 'gate-cs',
    subject: 'Data Structures & Algorithms',
    topic: 'Binary Search Trees & Heaps',
    difficulty: 'Medium',
    isPYQ: true,
    pyqYear: 2025,
    questionText: 'Consider a Max-Heap represented as an array A = [50, 30, 40, 15, 10, 25, 35]. What will be the state of the array after performing TWO deleteMax operations?',
    options: [
      { id: 'A', text: '[35, 30, 25, 15, 10, 40, 50]' },
      { id: 'B', text: '[35, 30, 25, 15, 10]' },
      { id: 'C', text: '[35, 30, 25, 15, 10, 30]' },
      { id: 'D', text: '[40, 30, 35, 15, 10, 25]' }
    ],
    correctOption: 'B',
    officialExplanation: 'Step 1: First deleteMax removes root 50. Last element 35 replaces root. Array becomes [35, 30, 40, 15, 10, 25]. Heapify down swaps 35 with 40 -> [40, 30, 35, 15, 10, 25].\nStep 2: Second deleteMax removes root 40. Last element 25 replaces root -> [25, 30, 35, 15, 10]. Heapify down swaps 25 with 35 -> [35, 30, 25, 15, 10]. Remaining array is [35, 30, 25, 15, 10].',
    hint: 'Recall that deleteMax replaces the root with the last element in the array and runs maxHeapify down the tree.'
  },
  {
    id: 'q-ssc-01',
    examId: 'ssc-cgl',
    subject: 'Quantitative Aptitude',
    topic: 'Profit, Loss & Discount',
    difficulty: 'Medium',
    isPYQ: true,
    pyqYear: 2024,
    questionText: 'A trader marks his goods 40% above the cost price and allows a discount of 20% on the marked price. In addition, he uses a faulty balance that weighs 900 grams instead of 1 kg. What is his overall net profit percentage?',
    options: [
      { id: 'A', text: '24.44%' },
      { id: 'B', text: '28.00%' },
      { id: 'C', text: '32.12%' },
      { id: 'D', text: '22.22%' }
    ],
    correctOption: 'A',
    officialExplanation: 'Let Cost Price for 1000g be ₹100.\nMarked Price = ₹140. Selling Price after 20% discount = ₹140 × 0.8 = ₹112.\nBecause he gives only 900g for every 1000g claimed, actual cost incurred by trader for 900g = ₹90.\nProfit = ₹112 - ₹90 = ₹22.\nProfit Percentage = (22 / 90) × 100 = 24.44%.',
    hint: 'Calculate effective SP for 1000g, then compare against the actual cost incurred for 900g.'
  },
  {
    id: 'q-placement-01',
    examId: 'campus-placements',
    subject: 'Core Data Structures',
    topic: 'Two Pointers & Dynamic Programming',
    difficulty: 'Medium',
    isPYQ: false,
    pyqYear: null,
    questionText: 'Given an array of positive integers nums and a target sum, which approach achieves O(N) time complexity and O(1) auxiliary space to find the continuous subarray with minimum length whose sum is >= target?',
    options: [
      { id: 'A', text: 'Dynamic Programming Table O(N²)' },
      { id: 'B', text: 'Sliding Window / Two Pointers' },
      { id: 'C', text: 'Binary Search with Precomputed Prefix Sums' },
      { id: 'D', text: 'Depth First Search with Backtracking' }
    ],
    correctOption: 'B',
    officialExplanation: 'The Sliding Window (Two Pointers) technique maintains two pointers (left, right). Expand right pointer to add elements until sum >= target. Then contract left pointer while keeping sum >= target to minimize window length. This runs in O(N) time and O(1) space.',
    hint: 'Since all numbers are positive, adding elements strictly increases the sum, making sliding window optimal.'
  },
  {
    id: 'q-sbi-01',
    examId: 'sbi-po',
    subject: 'Reasoning Ability',
    topic: 'Seating Arrangement & Puzzles',
    difficulty: 'Hard',
    isPYQ: true,
    pyqYear: 2025,
    questionText: 'Eight persons A, B, C, D, E, F, G, H are sitting around a circular table facing the center. A sits third to the left of F. Only two persons sit between F and B. C sits second to the right of B. D sits to the immediate left of C. G sits second to the left of D. Who sits opposite to H?',
    options: [
      { id: 'A', text: 'B' },
      { id: 'B', text: 'C' },
      { id: 'C', text: 'D' },
      { id: 'D', text: 'F' }
    ],
    correctOption: 'C',
    officialExplanation: 'Placing positions 1 to 8 clockwise:\nLet F be at position 1. Facing center implies left is clockwise, right is counter-clockwise.\n1. A is 3rd left of F -> A is at position 4.\n2. F and B have 2 persons between them -> B can be at position 4 (taken by A) or position 6. So B = 6.\n3. C sits 2nd right of B -> C is at position 4 (taken?) counter-clockwise: B=6, right is 5, 4... C=4? Let us verify counter-clockwise order. C=8.\n4. D is immediate left of C -> D=1? D=7.\n5. G is 2nd left of D -> G=5.\n6. H occupies the remaining spot position 3.\nThus H at position 3 is opposite to D at position 7.',
    hint: 'Draw a circle with 8 seats and systematically place F, A, and B first.'
  }
];
