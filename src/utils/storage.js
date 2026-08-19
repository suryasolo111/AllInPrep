// Local Storage & State Management Utility for AllInPrep

const STORAGE_KEYS = {
  PERSONA: 'allinprep_user_persona',
  BOOKMARKS: 'allinprep_bookmarks',
  DOWNLOADS: 'allinprep_downloads',
  MOCK_RESULTS: 'allinprep_mock_results',
  STUDY_PLAN: 'allinprep_study_plan',
  PROGRESS: 'allinprep_progress',
  NOTIFICATIONS: 'allinprep_notifications',
  VERIFIED_NOTICES: 'allinprep_admin_notices'
};

export const DEFAULT_NOTIFICATIONS = [
  { id: 'notif-1', title: 'Official Notice: UPSC CSE 2026 Mains Date Confirmed', time: '2 hours ago', read: false, type: 'OFFICIAL' },
  { id: 'notif-2', title: 'New Mock Test Added: GATE CS 2027 Speed Test', time: '1 day ago', read: false, type: 'MOCK_TEST' },
  { id: 'notif-3', title: 'Daily Current Affairs Digest Available for Aug 5', time: '2 days ago', read: true, type: 'CURRENT_AFFAIRS' }
];

export const getStoredPersona = () => {
  return localStorage.getItem(STORAGE_KEYS.PERSONA) || 'Student';
};

export const setStoredPersona = (role) => {
  localStorage.setItem(STORAGE_KEYS.PERSONA, role);
};

export const getStoredBookmarks = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKMARKS)) || [];
  } catch (e) {
    return [];
  }
};

export const toggleBookmarkStorage = (item) => {
  const bookmarks = getStoredBookmarks();
  const index = bookmarks.findIndex((b) => b.id === item.id);
  let updated;
  if (index >= 0) {
    updated = bookmarks.filter((b) => b.id !== item.id);
  } else {
    updated = [...bookmarks, { ...item, savedAt: new Date().toISOString() }];
  }
  localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(updated));
  return updated;
};

export const getStoredMockResults = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.MOCK_RESULTS)) || [];
  } catch (e) {
    return [];
  }
};

export const saveMockResultStorage = (result) => {
  const results = getStoredMockResults();
  const updated = [result, ...results];
  localStorage.setItem(STORAGE_KEYS.MOCK_RESULTS, JSON.stringify(updated));
  return updated;
};

export const getStoredStudyPlan = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDY_PLAN)) || null;
  } catch (e) {
    return null;
  }
};

export const saveStudyPlanStorage = (plan) => {
  localStorage.setItem(STORAGE_KEYS.STUDY_PLAN, JSON.stringify(plan));
};
