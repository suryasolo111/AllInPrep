// AllInPrep - Daily Current Affairs & Exam Briefing Digest

export const CURRENT_AFFAIRS_DATA = [
  {
    id: 'ca-2026-08-05-1',
    date: '2026-08-05',
    title: 'RBI Monetary Policy Committee Keeps Repo Rate Unchanged at 6.25%',
    category: 'Economy & Banking',
    examRelevance: ['UPSC CSE', 'SBI PO', 'SSC CGL'],
    verifiedSource: 'Reserve Bank of India Official Press Release',
    summary: 'The RBI Monetary Policy Committee (MPC) unanimously decided to retain the policy repo rate at 6.25% with a stance focused on withdrawal of accommodation to align CPI inflation with the 4% target.',
    keyPoints: [
      'Repo Rate held at 6.25%; Standing Deposit Facility (SDF) rate stands at 6.00%.',
      'Real GDP growth projection for FY 2026-27 retained at 7.0%.',
      'CPI Inflation projection for FY27 estimated at 4.5%.'
    ],
    pdfDownloadUrl: '#'
  },
  {
    id: 'ca-2026-08-04-1',
    date: '2026-08-04',
    title: 'ISRO Successfully Launches Next-Gen Earth Observation Satellite (EOS-09)',
    category: 'Science & Technology',
    examRelevance: ['UPSC CSE', 'GATE CS', 'RRB NTPC'],
    verifiedSource: 'ISRO Press Notification & PIB Delhi',
    summary: 'Indian Space Research Organisation successfully injected EOS-09 into Sun-Synchronous Polar Orbit using PSLV-C62 from Sriharikota, enhancing disaster monitoring and agricultural mapping capabilities.',
    keyPoints: [
      'PSLV-C62 mission launched from Satish Dhawan Space Centre (SDSC) SHAR.',
      'EOS-09 carries synthetic aperture radar (SAR) payload operating in C-band.',
      'Provides high-resolution day and night all-weather imaging.'
    ],
    pdfDownloadUrl: '#'
  },
  {
    id: 'ca-2026-08-03-1',
    date: '2026-08-03',
    title: 'Supreme Court Upholds Constitutional Validity of Digital Personal Data Protection Rules',
    category: 'Polity & Governance',
    examRelevance: ['UPSC CSE', 'SSC CGL'],
    verifiedSource: 'Supreme Court Judgment & Ministry of Law',
    summary: 'A 5-judge Constitution Bench ruled that the framework balances fundamental right to privacy under Article 21 with reasonable processing for public interest.',
    keyPoints: [
      'Affirmed Data Protection Board of India autonomy.',
      'Reiterated Puttaswamy precedent on proportionality standard.',
      'Mandated strict consent requirements for cross-border data flows.'
    ],
    pdfDownloadUrl: '#'
  }
];

export const DAILY_CA_QUIZ = [
  {
    id: 'caq-1',
    question: 'The Standing Deposit Facility (SDF) introduced by RBI in 2022 allows banks to park excess liquidity without requiring which underlying asset?',
    options: ['Government Securities (G-Secs)', 'Gold Reserves', 'Foreign Exchange', 'Corporate Bonds'],
    answer: 'Government Securities (G-Secs)',
    explanation: 'Unlike Reverse Repo which requires collateral of G-Secs, SDF is a collateral-free liquidity absorption tool.'
  },
  {
    id: 'caq-2',
    question: 'Which launch vehicle was utilized by ISRO for the EOS-09 Earth Observation Satellite mission?',
    options: ['GSLV Mk III (LVM3)', 'PSLV-C62', 'SSLV-D3', 'RLV-TD'],
    answer: 'PSLV-C62',
    explanation: 'PSLV-C62 injected EOS-09 into a 520 km Sun-Synchronous Orbit.'
  }
];
