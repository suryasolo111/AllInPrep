// High-yield study guides and syllabus details for competitive exam topics
export const TOPIC_DETAILS = {
  // --- GATE CS ---
  'Relational Model & Relational Algebra': {
    summary: 'Relational algebra is a procedural query language consisting of a set of operations that take one or two relations as input and produce a new relation as output.',
    keyPoints: [
      'Fundamental Operators: Select (σ), Project (π), Union (∪), Set Difference (-), Cartesian Product (×), Rename (ρ).',
      'Derived Operators: Join (⋈), Intersection (∩), Division (÷).',
      'Tuple Relational Calculus (TRC) and Domain Relational Calculus (DRC) are non-procedural (declarative) languages.'
    ],
    examTips: 'Project (π) filters columns (duplicates removed in theoretical RA). Select (σ) filters rows. Outer Join retains unmatched tuples with null values.'
  },
  'SQL Queries & Subqueries': {
    summary: 'Structured Query Language (SQL) is the standard declarative language for relational databases, focusing on DDL, DML, and complex subqueries.',
    keyPoints: [
      'SELECT execution order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY.',
      'Correlated Subqueries: Executed once for each candidate row of the outer query. Uses outer query columns.',
      'Aggregates (SUM, AVG, COUNT, MAX, MIN) ignore NULL values except COUNT(*).'
    ],
    examTips: 'Use HAVING only with GROUP BY for aggregate filters. WHERE filters individual rows before grouping.'
  },
  'Database Normalization (1NF, 2NF, 3NF, BCNF)': {
    summary: 'Normalization organizes columns and tables to minimize redundancy and dependency anomalies (insert, update, delete).',
    keyPoints: [
      '1NF: Attributes must be atomic (no multi-valued or composite values).',
      '2NF: 1NF + No partial dependency (non-prime attributes must fully depend on candidate keys).',
      '3NF: 2NF + No transitive dependency (non-prime attributes must not depend on other non-prime attributes).',
      'BCNF: For every functional dependency X -> Y, X must be a super key.'
    ],
    examTips: 'BCNF is strictly stronger than 3NF. BCNF always preserves dependency-lossless join but may not preserve functional dependencies.'
  },
  'Transaction Control & Concurrency (2PL, ACID)': {
    summary: 'Concurrency control ensures database integrity during parallel transaction executions, maintaining ACID parameters.',
    keyPoints: [
      'ACID: Atomicity (Rollback), Consistency (Rules), Isolation (Locks), Durability (Logs).',
      'Serializability: Conflict serializable (tested via precedence graphs; no cycles = serializable).',
      'Two-Phase Locking (2PL): Growing phase (acquire locks, no release) -> Shrinking phase (release locks, no acquire).'
    ],
    examTips: 'Rigorous 2PL guarantees serializability and avoids cascading rollbacks by holding exclusive locks until commit.'
  },
  'ISO-OSI & TCP/IP Layer Architectures': {
    summary: 'Standardized models mapping network communications into functional, modular abstraction layers.',
    keyPoints: [
      'OSI (7 Layers): Physical, Data Link, Network, Transport, Session, Presentation, Application.',
      'TCP/IP (4-5 Layers): Link/Physical, Network (IP), Transport (TCP/UDP), Application.',
      'Data Units: Bits (Physical) -> Frames (Data Link) -> Packets (Network) -> Segments (Transport) -> Messages (Application).'
    ],
    examTips: 'Gateways operate on Application layer. Routers on Network layer. Bridges/Switches on Data Link layer. Hubs/Repeaters on Physical layer.'
  },
  'IP Addressing & Subnetting (IPv4, IPv6)': {
    summary: 'Logical addressing protocols defining routing domains, subnet masks, and network boundaries.',
    keyPoints: [
      'IPv4 (32-bit): Class A (0-127), Class B (128-191), Class C (192-223), Class D (Multicast), Class E (Experimental).',
      'Subnet Masking: Classless Inter-Domain Routing (CIDR) notation (e.g. /24).',
      'IPv6 (128-bit): Hexadecimal format, larger address space, built-in IPSec security.'
    ],
    examTips: 'First IP of a subnet is the Network Address. Last IP is the Limited Broadcast Address (LBA). Number of hosts = $2^{32-N} - 2$.'
  },
  'Routing Algorithms (OSPF, BGP, RIP)': {
    summary: 'Path selection protocols determining the optimal traversal path for packets across networks.',
    keyPoints: [
      'Intra-domain (Interior): Link State (OSPF; Dijkstra algorithm, global knowledge) vs Distance Vector (RIP; Bellman-Ford, local neighbors).',
      'Inter-domain (Exterior): Path Vector (BGP; policy-based, connects Autonomous Systems).',
      'Count-to-Infinity Problem: Distance Vector issue resolved using split horizon or route poisoning.'
    ],
    examTips: 'RIP uses hop count as metric (max 15). OSPF uses cost based on bandwidth. BGP uses path attributes.'
  },
  'Transport Protocol Mechanics (TCP Slide Window, Congestion Control)': {
    summary: 'End-to-end transport management protocols governing reliable transmission flow and rate limits.',
    keyPoints: [
      'TCP: Connection-oriented, reliable, byte-stream, uses 3-way handshake (SYN -> SYN-ACK -> ACK).',
      'Sliding Window: Flow control mechanism. Window size = min(Receiver Window, Congestion Window).',
      'Congestion Control phases: Slow Start (exponential growth) -> Congestion Avoidance (linear) -> Fast Recovery.'
    ],
    examTips: 'TCP Timeout triggers Congestion Window threshold reset to 1 MSS and Slow Start restarts.'
  },
  'Complexity Analysis (Big-O notation)': {
    summary: 'Mathematical notations representing the asymptotic growth rate of algorithms in relation to input size $N$.',
    keyPoints: [
      'Big-O ($O$): Asymptotic upper bound (worst-case scenario).',
      'Big-Omega ($\\Omega$): Asymptotic lower bound (best-case scenario).',
      'Big-Theta ($\\Theta$): Asymptotic tight bound ($f(N)$ grows at the same rate as $g(N)$).',
      'Standard hierarchy: $O(1) < O(\\log N) < O(N) < O(N \\log N) < O(N^2) < O(2^N) < O(N!).$'
    ],
    examTips: 'Master Theorem solves recurrence relations of form $T(N) = aT(N/b) + \\Theta(N^d)$. Compare $\\log_b a$ vs $d$.'
  },
  'Trees & Graphs Traversals (BFS, DFS)': {
    summary: 'Algorithms to systematically visit every vertex in non-linear hierarchical data structures.',
    keyPoints: [
      'Breadth-First Search (BFS): Explores level-by-level. Uses a Queue (FIFO). Shortest path in unweighted graphs.',
      'Depth-First Search (DFS): Explores deep down a branch before backtracking. Uses a Stack (LIFO) or Recursion.',
      'Applications: Topological sort, Cycle detection, Strongly Connected Components (Tarjan / Kosaraju).'
    ],
    examTips: 'BFS Queue capacity can grow up to width of tree. DFS recursion depth matches height of tree.'
  },
  'Sorting & Searching Optimizations': {
    summary: 'Highly efficient arrangements of arrays to minimize search steps and comparisons.',
    keyPoints: [
      'Quick Sort: Divide & Conquer. $O(N \\log N)$ average, $O(N^2)$ worst case if pivot is poorly chosen.',
      'Merge Sort: Stable, $O(N \\log N)$ worst-case, but requires $O(N)$ extra space.',
      'Heap Sort: Unstable, $O(N \\log N)$ worst-case, in-place ($O(1)$ extra space).',
      'Binary Search: Search in sorted array in $O(\\log N)$ time.'
    ],
    examTips: 'Stable sorts preserve the relative order of equal keys (Merge Sort, Insertion Sort).'
  },
  'Dynamic Programming & Greedy Approaches': {
    summary: 'Optimization paradigms solving complex problems by dividing them into subproblems.',
    keyPoints: [
      'Greedy: Makes locally optimal choice at each step hoping for global optimum (e.g. Huffman codes, Kruskal/Prim).',
      'Dynamic Programming: Solves overlapping subproblems with optimal substructure. Uses Memoization (Top-down) or Tabulation (Bottom-up).',
      'Classical DP: 0/1 Knapsack, Longest Common Subsequence (LCS), Matrix Chain Multiplication.'
    ],
    examTips: 'Fractional Knapsack is solved via Greedy. 0/1 Knapsack must use Dynamic Programming.'
  },

  // --- UPSC CSE ---
  'Preamble & Salient Features': {
    summary: 'The Preamble is the preface or introduction to the Constitution, summarizing its core values, objectives, and philosophy.',
    keyPoints: [
      'Based on the "Objective Resolution" drafted and moved by Jawaharlal Nehru in 1946.',
      'Key Terms: SOVEREIGN, SOCIALIST, SECULAR, DEMOCRATIC, REPUBLIC; Justice, Liberty, Equality, Fraternity.',
      'Amended only once by the 42nd Amendment (1976), adding: Socialist, Secular, and Integrity.'
    ],
    examTips: 'In Kesavananda Bharati (1973), SC ruled that Preamble is an integral part of the Constitution and amendable under Article 368, but without affecting the basic structure.'
  },
  'Fundamental Rights & Duties (Part III & IV)': {
    summary: 'Fundamental Rights (Articles 12-35) secure individual liberty, while Directive Principles and Fundamental Duties outline state and citizen responsibilities.',
    keyPoints: [
      'FRs (Articles 12-35): Justiciable in nature. Articles 19, 21 cannot be suspended even during Emergency (except 19 in external emergency).',
      'DPSPs (Articles 36-51): Non-justiciable guidelines for welfare state concepts.',
      'Fundamental Duties (Part IV-A): 11 duties added by Swaran Singh Committee via 42nd & 86th Amendments.'
    ],
    examTips: 'Article 32 (Constitutional Remedies) is called the "Heart and Soul of the Constitution" by Dr. B.R. Ambedkar. Supreme Court issues writs under Article 32, High Courts under Article 226.'
  },
  'Emergency Provisions & Amendments': {
    summary: 'Constitutional mechanisms to handle crises affecting security, federal structures, and financial stability.',
    keyPoints: [
      'National Emergency (Article 352): Proclaimed due to war, external aggression, or armed rebellion.',
      'President\'s Rule (Article 356): Breakdown of constitutional machinery in a state.',
      'Financial Emergency (Article 360): Threat to financial stability of India (never declared so far).',
      'Amendments (Article 368): Simple majority, Special majority, or Special majority + State ratification.'
    ],
    examTips: '44th Amendment (1978) replaced "internal disturbance" with "armed rebellion" and made written Cabinet advice mandatory for Article 352.'
  },
  'Parliamentary System & Central-State Relations': {
    summary: 'Federal layout of India defining separation of powers between the Union Cabinet and State Legislatures.',
    keyPoints: [
      'Executive is responsible to the Legislature (Lok Sabha) for its policies and acts.',
      'Legislative Relations (Articles 245-255): Seventh Schedule lists (Union List, State List, Concurrent List).',
      'Financial Relations: Finance Commission (Article 280) recommends tax distribution ratios.'
    ],
    examTips: 'Residuary powers of legislation vest with the Union Parliament, not the States (Article 248).'
  },
  'Ancient Civilizations (Indus Valley)': {
    summary: 'The Indus Valley Civilization (IVC) or Harappan Civilization was a bronze-age civilization known for town planning and drainage systems.',
    keyPoints: [
      'Grid system town planning, burnt clay bricks, fortified citadels, and elaborate underground drainage systems.',
      'Key sites: Harappa (first discovered), Mohenjo-daro (Great Bath), Lothal (artificial dockyard), Dholavira (water harvesting).',
      'Script: Pictographic script, written right-to-left (Boustrophedon), still undeciphered.'
    ],
    examTips: 'Iron was not known to Indus Valley people. Bronze and copper were the primary metals used.'
  },
  'Mauryan & Gupta Empires': {
    summary: 'The classical eras of ancient India marking central consolidation, administrative codes, and cultural golden ages.',
    keyPoints: [
      'Mauryan (322–185 BCE): Founded by Chandragupta Maurya. Ashoka\'s Dhamma propagated via rock/pillar edicts. Arthashastra by Chanakya.',
      'Gupta (319–550 CE): "Golden Age of Indian Culture". Re-established political unity. Aryabhata, Varahamihira, and Kalidasa flourished.',
      'Art/Architecture: Development of Nagara style temples and Ajanta cave paintings.'
    ],
    examTips: 'Ashokan inscriptions are mostly written in Prakrit language and Brahmi script (Kharosthi in the North-West).'
  },
  'Indian National Movement (1857-1947)': {
    summary: 'The socio-political movements leading to independence from British colonial rule, divided into Moderate, Extremist, and Gandhian phases.',
    keyPoints: [
      'Moderate Phase (1885-1905): Constitutional methods, petitions. Dadabhai Naoroji (Drain Theory), W.C. Bonnerjee.',
      'Extremist Phase (1905-1919): Boycott, Swadeshi, self-assertion. Lal-Bal-Pal, Aurobindo Ghosh.',
      'Gandhian Phase (1919-1947): Non-violent resistance. Non-Cooperation (1920), Civil Disobedience (1930), Quit India (1942).'
    ],
    examTips: 'The Lucknow Pact (1916) united Moderates and Extremists, and established an alliance between Congress and the Muslim League.'
  },
  'Socio-Religious Reform Movements': {
    summary: 'Nineteenth-century intellectual movements targeting social evils, caste systems, and superstitions.',
    keyPoints: [
      'Brahmo Samaj (1828): Raja Ram Mohan Roy (Father of Indian Renaissance). Opposed Sati, idol worship.',
      'Arya Samaj (1875): Dayanand Saraswati ("Go back to the Vedas"). Introduced Shuddhi movement.',
      'Prarthana Samaj & Satyashodhak Samaj: Jyotirao Phule (anti-caste movement, Gulamgiri).'
    ],
    examTips: 'Sati was abolished in 1829 by Lord William Bentinck, primarily due to efforts by Raja Ram Mohan Roy.'
  },
  'Physical Geography of India': {
    summary: 'The physiographic division of India comprising the Himalayas, Indo-Gangetic Plains, Peninsular Plateau, and Coastal regions.',
    keyPoints: [
      'Himalayas: Young fold mountains containing the world\'s highest peaks. Syntaxial bends.',
      'Drainage Systems: Himalayan (perennial; Indus, Ganga, Brahmaputra) vs Peninsular (seasonal; Narmada, Tapi, Godavari, Krishna).',
      'Monsoon: South-West Monsoon (Summer, brings 80% rain) and North-East retreating monsoon (Winter, rains in Tamil Nadu).'
    ],
    examTips: 'Western Ghats are continuous and can be crossed through passes only (Thal, Bhor, Pal), whereas Eastern Ghats are discontinuous.'
  },
  'Climatology & Soil Distribution': {
    summary: 'Meteorological patterns and soil profiles governing agriculture across Indian agro-climatic zones.',
    keyPoints: [
      'Alluvial Soil: Most fertile and widespread (~40% area). Deposited by rivers. Rich in potash, poor in phosphorus.',
      'Black Soil (Regur): Formed by weathering of basaltic lava. Self-ploughing capacity, retains moisture. Ideal for cotton.',
      'Red and Laterite Soils: Red due to iron oxides. Laterite is formed by intense leaching in high rainfall areas.'
    ],
    examTips: 'Black soil is self-aerating and contracts on drying, producing deep cracks which help in nitrogen absorption.'
  },
  'Biodiversity Conservation & Climate Change': {
    summary: 'Ecological zones, wildlife sanctuaries, and global mitigation strategies against climate warming.',
    keyPoints: [
      'Protected Areas: National Parks (no human activity allowed) vs Wildlife Sanctuaries (limited rights permitted).',
      'Biosphere Reserves: Core zone (strictly protected), Buffer zone (research/education), Transition zone (settlement).',
      'Global Accords: UNFCCC, Kyoto Protocol (Carbon credits), Paris Agreement (limit warming to 1.5°C).'
    ],
    examTips: 'Wildlife Protection Act was enacted in 1972. Project Tiger launched in 1973 from Jim Corbett National Park.'
  },
  'Key Environmental Conventions': {
    summary: 'International treaties regulating chemical wastes, ozone depletion, and desertification.',
    keyPoints: [
      'Ramsar Convention (1971): Conservation and sustainable use of wetlands.',
      'Vienna Convention & Montreal Protocol (1987): Phasing out Ozone Depleting Substances (ODS/CFCs).',
      'Basel Convention: Regulates transboundary movements of hazardous wastes.'
    ],
    examTips: 'Montreal Protocol is considered the most successful global environmental treaty, completely phase-out CFCs.'
  },

  // --- TCS NQT ---
  'Averages, Percentages & Ratios': {
    summary: 'Foundational arithmetic concepts for computing values, weights, and relational proportions.',
    keyPoints: [
      'Average = Sum of all observations / Number of observations. Weighted Average = $(n_1A_1 + n_2A_2) / (n_1 + n_2)$.',
      'Percentage change = $(Final - Initial)/Initial \\times 100$. Multiply by $1.2$ for a 20% increase.',
      'Ratios: If $A:B = 2:3$ and $B:C = 4:5$, make $B$ common: $A:B:C = 8:12:15$.'
    ],
    examTips: 'If salary increases by 20% and then decreases by 20%, the net change is always a decrease of $4\\%$ ($R^2/100$).'
  },
  'Time, Speed & Distance Problems': {
    summary: 'Calculations matching motion parameters, relative velocities, and work rates.',
    keyPoints: [
      'Speed = Distance / Time. Convert km/hr to m/s: multiply by $5/18$. Convert m/s to km/hr: multiply by $18/5$.',
      'Average Speed (equal distances) = $2xy / (x + y)$ where $x$ and $y$ are speeds.',
      'Relative Speed: Same direction = $S_1 - S_2$; Opposite direction = $S_1 + S_2$.'
    ],
    examTips: 'For trains passing a post, distance is the train\'s length. For trains passing a platform, distance is train + platform length.'
  },
  'Data Interpretation (Charts, Tables)': {
    summary: 'Extracting key data values, trends, and percentages from tables, pie charts, and bar diagrams.',
    keyPoints: [
      'Pie Charts: Total angle is $360^\\circ$ representing $100\\%$. $1\\% = 3.6^\\circ$.',
      'Bar Graphs & Line Charts: Look for steep slopes representing maximum growth rate.',
      'Common calculations: Percentage increase, Ratio of averages, and composite values.'
    ],
    examTips: 'Do not calculate exact numbers if approximations in options are spaced far apart. Save time by rounding values.'
  },
  'Blood Relations & Logical Syllogisms': {
    summary: 'Deductive reasoning puzzles mapping family trees and class relationships.',
    keyPoints: [
      'Blood Relations: Use tree diagrams. Square/Plus (+) for males, Circle/Minus (-) for females. Double lines for spouses.',
      'Syllogisms: Use Venn Diagrams to represent statements (All, Some, No, Some Not).',
      'Rule of Syllogisms: Look for "either-or" cases when conclusions form a complementary pair.'
    ],
    examTips: 'In Syllogisms, "Some A is B" + "No A is B" can form an either-or case if both individual conclusions are invalid.'
  },
  'Arrays, Strings & String Manipulations': {
    summary: 'Basic algorithms manipulating sequential structures in memory.',
    keyPoints: [
      'Array: Contiguous memory allocation, $O(1)$ index access time, but inserting/deleting elements takes $O(N)$ time.',
      'String: Character array. Common operations: Substring extraction, reversal, palindrome check, anagram comparison.',
      'ASCII Values: \'A\' is 65, \'a\' is 97, \'0\' is 48.'
    ],
    examTips: 'An anagram check is optimized by sorting both strings ($O(N \\log N)$) or counting character frequencies ($O(N)$).'
  },
  'Loops, Recursions & Conditionals': {
    summary: 'Control structures managing code flow and repetitive executions.',
    keyPoints: [
      'Loops: for, while, do-while (guarantees execution at least once).',
      'Recursion: Function calling itself. Must have a base case to avoid Infinite recursion / Stack Overflow.',
      'Conditionals: if-else, switch-case (uses jump tables for optimization).'
    ],
    examTips: 'Recursion requires extra space for the function call stack, making it memory-intensive compared to simple iterative loops.'
  },
  'Data Types & Control Flow Structures': {
    summary: 'Internal representation of numbers, pointers, and scoping rules in programming.',
    keyPoints: [
      'Data Types: Primitive (int, float, char, double) vs Non-Primitive (arrays, structures).',
      'Pointers: Variables storing memory addresses of other variables. Dereferencing operator (*).',
      'Short-circuit evaluation: In `A && B`, if `A` is false, `B` is not evaluated. In `A || B`, if `A` is true, `B` is not evaluated.'
    ],
    examTips: 'Watch out for short-circuit evaluations in exam questions containing postfix operators inside logical expressions.'
  },
  'Basic Searching & Sorting Algorithms': {
    summary: 'Common array sorting methods tested in placement interviews.',
    keyPoints: [
      'Linear Search: $O(N)$ time, works on unsorted lists.',
      'Binary Search: $O(\\log N)$ time, requires sorted lists.',
      'Bubble Sort & Selection Sort: simple $O(N^2)$ sorting methods.',
      'Insertion Sort: $O(N^2)$ worst case, but extremely fast ($O(N)$) for nearly sorted inputs.'
    ],
    examTips: 'Selection Sort performs the minimum number of memory write/swap operations ($O(N)$ swaps).'
  },
  'Grammar & Error Spotting': {
    summary: 'Identifying syntactic errors in sentences regarding subject-verb agreement and tenses.',
    keyPoints: [
      'Subject-Verb Agreement: Singular subjects take singular verbs; plural subjects take plural verbs.',
      'Tense consistency: Avoid shifting tenses in a single sentence unless logically required.',
      'Active vs Passive Voice: Passive voice focuses on the action receiver rather than the doer.'
    ],
    examTips: 'Collective nouns (e.g. committee, team) take singular verbs when acting as a unit, but plural verbs if members act individually.'
  },
  'Reading Comprehension Passages': {
    summary: 'Evaluating textual data to deduce central themes, assumptions, and title selections.',
    keyPoints: [
      'Skimming: Read the first and last paragraphs first to grasp the central thesis.',
      'Fact-based questions: Scan for keywords mentioned in the question.',
      'Inference questions: Must be directly supported by the passage text, not outside assumptions.'
    ],
    examTips: 'Avoid picking options containing extreme words like "always", "never", "only" unless explicitly stated in the passage.'
  },
  'Sentence Correction & Synonyms': {
    summary: 'Improving sentence construction clarity and matching vocabulary meanings.',
    keyPoints: [
      'Parallelism: Match sentence elements structurally (e.g. "likes swimming, running, and hiking" not "to hike").',
      'Dangling Modifiers: Ensure modifiers are adjacent to the noun they modify.',
      'Context clues: Deduce synonym meanings by analyzing adjacent words and sentences.'
    ],
    examTips: 'Watch out for words like "affect" (verb) vs "effect" (noun) and "its" (possessive) vs "it\'s" (contraction).'
  },
  'Tenses & Prepositions usage': {
    summary: 'Applying correct relative timing verbs and spatial/directional connectors.',
    keyPoints: [
      'Present Perfect vs Past Simple: Use Present Perfect for actions linked to the present.',
      'Prepositions: spatial (in, on, at), directional (into, onto, to), and time-based (since, for).',
      'Common prepositions: "interested in", "accused of", "agree with (person)", "agree to (proposal)".'
    ],
    examTips: 'Use "since" for a specific point in time (e.g. since 1947) and "for" for a duration of time (e.g. for 5 years).'
  },

  // --- GENERIC COMPETITIVE ---
  'Logical Reasoning & Analytical Ability': {
    summary: 'Evaluating logical linkages, series patterns, and code translation mappings.',
    keyPoints: [
      'Letter Coding: Shift alphabets by fixed intervals (e.g. A->C (+2), B->D (+2)).',
      'Direction Sense: Draw cardinal directions (N, S, E, W) and use Pythagoras theorem for diagonal distances.',
      'Number Series: Check differences, double differences, prime steps, and square/cube offsets.'
    ],
    examTips: 'Always jot down alphabet ranks (A=1, B=2... Z=26) and reverse ranks (A=26, B=25...) at the start of reasoning tests.'
  },
  'General Mental Ability & Aptitude': {
    summary: 'General mental capability tests containing simple puzzles, number sequences, and data relationships.',
    keyPoints: [
      'Logical Deductions: Syllogisms, assumptions, and critical reasoning steps.',
      'Number Grids: Find missing values by looking for horizontal or vertical operation patterns.',
      'Venn Diagrams: Represents relationships between three terms (e.g. Dogs, Pets, Animals).'
    ],
    examTips: 'Look for prime numbers or squares in grid patterns. They form the base of most numerical puzzles.'
  },
  'General Awareness & Concepts': {
    summary: 'General knowledge regarding key constitutional parameters, national history milestones, and basic sciences.',
    keyPoints: [
      'Indian Polity outline: Articles 1-51A, Parliamentary form, Union Executive.',
      'Modern History outline: Major events of British rule and freedom struggles.',
      'General Sciences: Units, Newton\'s laws, chemical formulas, and human biology basics.'
    ],
    examTips: 'Focus on fundamental rights, articles relating to the President, Governor, and Emergency provisions.'
  },
  'General Science basics': {
    summary: 'General scientific principles tested in common recruitments.',
    keyPoints: [
      'Physics: Light (reflection, refraction), sound, energy conversions, basic SI units.',
      'Chemistry: Common acids/bases, metals/non-metals, and elements in periodic table.',
      'Biology: Human cell parts, vital organs, vitamin deficiency diseases.'
    ],
    examTips: 'Vitamin A deficiency causes Night Blindness. Vitamin C deficiency causes Scurvy. Vitamin D causes Rickets.'
  }
};
