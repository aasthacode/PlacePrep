import { create } from 'zustand';
import api from '../api/axios';

const useAppStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  
  // Auth Actions
  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      localStorage.setItem('placeprep_token', response.data.token);
      set({ user: response.data.user, isAuthenticated: true });
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Login failed' };
    }
  },

  register: async (name, email, password) => {
    try {
      const response = await api.post('/auth/register', { name, email, password });
      localStorage.setItem('placeprep_token', response.data.token);
      set({ user: response.data.user, isAuthenticated: true });
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Registration failed' };
    }
  },

  checkAuth: async () => {
    const token = localStorage.getItem('placeprep_token');
    if (!token) {
      set({ isAuthenticated: false, isLoading: false, user: null });
      return;
    }
    
    try {
      const response = await api.get('/auth/me');
      set({ user: response.data, isAuthenticated: true, isLoading: false });
    } catch (error) {
      localStorage.removeItem('placeprep_token');
      set({ isAuthenticated: false, isLoading: false, user: null });
    }
  },

  logout: () => {
    localStorage.removeItem('placeprep_token');
    set({ user: null, isAuthenticated: false, dsaProblems: [], applications: [], aptitudeScores: [] });
  },
  
  // App Data State
  dsaProblems: [
    { _id: 's1', topic: 'Arrays', difficulty: 'Medium', status: 'To Do', title: 'Set Matrix Zeroes', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/set-matrix-zeroes/' },
    { _id: 's2', topic: 'Arrays', difficulty: 'Easy', status: 'To Do', title: 'Pascal Triangle', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/program-to-generate-pascals-triangle/' },
    { _id: 's11', topic: 'LinkedList', difficulty: 'Easy', status: 'To Do', title: 'Reverse a Linked List', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/reverse-a-linked-list/' }
  ],
  striverSheet: [
    // ARRAYS
    { _id: 's1', topic: 'Arrays', difficulty: 'Medium', status: 'To Do', title: 'Set Matrix Zeroes', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/set-matrix-zeroes/' },
    { _id: 's2', topic: 'Arrays', difficulty: 'Easy', status: 'To Do', title: 'Pascal Triangle', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/program-to-generate-pascals-triangle/' },
    { _id: 's3', topic: 'Arrays', difficulty: 'Medium', status: 'To Do', title: 'Next Permutation', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/next_permutation-find-next-lexicographically-greater-permutation/' },
    { _id: 's4', topic: 'Arrays', difficulty: 'Easy', status: 'To Do', title: 'Kadane’s Algorithm', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/kadanes-algorithm-maximum-subarray-sum-in-an-array/' },
    { _id: 's5', topic: 'Arrays', difficulty: 'Medium', status: 'To Do', title: 'Sort an array of 0s, 1s and 2s', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/sort-an-array-of-0s-1s-and-2s/' },
    { _id: 's6', topic: 'Arrays', difficulty: 'Easy', status: 'To Do', title: 'Stock Buy and Sell', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/stock-buy-and-sell/' },
    { _id: 's7', topic: 'Arrays', difficulty: 'Hard', status: 'To Do', title: 'Rotate Matrix', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/rotate-image-by-90-degree/' },
    { _id: 's8', topic: 'Arrays', difficulty: 'Medium', status: 'To Do', title: 'Merge Overlapping Subintervals', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/merge-overlapping-sub-intervals/' },
    { _id: 's9', topic: 'Arrays', difficulty: 'Medium', status: 'To Do', title: 'Merge two Sorted Arrays without extra space', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/merge-two-sorted-arrays-without-extra-space/' },
    { _id: 's10', topic: 'Arrays', difficulty: 'Hard', status: 'To Do', title: 'Find the duplicate in an array of N+1 integers', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/find-the-duplicate-in-an-array-of-n1-integers/' },
    
    // LINKED LIST
    { _id: 's11', topic: 'LinkedList', difficulty: 'Easy', status: 'To Do', title: 'Reverse a Linked List', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/reverse-a-linked-list/' },
    { _id: 's12', topic: 'LinkedList', difficulty: 'Easy', status: 'To Do', title: 'Find middle of Linked List', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/find-middle-element-in-a-linked-list/' },
    { _id: 's13', topic: 'LinkedList', difficulty: 'Medium', status: 'To Do', title: 'Merge two sorted Linked Lists', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/merge-two-sorted-linked-lists/' },
    { _id: 's14', topic: 'LinkedList', difficulty: 'Medium', status: 'To Do', title: 'Remove N-th node from back of LinkedList', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/remove-n-th-node-from-the-end-of-a-linked-list/' },
    { _id: 's15', topic: 'LinkedList', difficulty: 'Medium', status: 'To Do', title: 'Delete a given Node when a node is given', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/delete-given-node-in-a-linked-list-at-o1-time-complexity/' },
    
    // RECURSION & BACKTRACKING
    { _id: 's16', topic: 'Recursion', difficulty: 'Medium', status: 'To Do', title: 'Subset Sums', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/subset-sum-sum-of-all-subsets/' },
    { _id: 's17', topic: 'Recursion', difficulty: 'Hard', status: 'To Do', title: 'Subset-II', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/subset-ii-print-all-the-unique-subsets/' },
    { _id: 's18', topic: 'Recursion', difficulty: 'Hard', status: 'To Do', title: 'Combination Sum-I', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/combination-sum-1/' },
    { _id: 's19', topic: 'Recursion', difficulty: 'Hard', status: 'To Do', title: 'Combination Sum-II', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/combination-sum-ii-find-all-unique-combinations/' },
    { _id: 's20', topic: 'Recursion', difficulty: 'Medium', status: 'To Do', title: 'Palindrome Partitioning', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/palindrome-partitioning/' },

    // STRINGS
    { _id: 's21', topic: 'Strings', difficulty: 'Medium', status: 'To Do', title: 'Reverse Words in a String', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/reverse-words-in-a-string/' },
    { _id: 's22', topic: 'Strings', difficulty: 'Hard', status: 'To Do', title: 'Longest Palindrome in a String', category: 'Striver SDE', url: 'https://leetcode.com/problems/longest-palindromic-substring/' },
    { _id: 's23', topic: 'Strings', difficulty: 'Easy', status: 'To Do', title: 'Roman to Integer', category: 'Striver SDE', url: 'https://leetcode.com/problems/roman-to-integer/' },
    { _id: 's24', topic: 'Strings', difficulty: 'Medium', status: 'To Do', title: 'Longest Common Prefix', category: 'Striver SDE', url: 'https://leetcode.com/problems/longest-common-prefix/' },
    { _id: 's25', topic: 'Strings', difficulty: 'Hard', status: 'To Do', title: 'Rabin Karp', category: 'Striver SDE', url: 'https://takeuforward.org/string/rabin-karp-algorithm-pattern-searching/' },

    // DYNAMIC PROGRAMMING
    { _id: 's26', topic: 'DP', difficulty: 'Medium', status: 'To Do', title: 'Longest Common Subsequence', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/longest-common-subsequence-dp-25/' },
    { _id: 's27', topic: 'DP', difficulty: 'Medium', status: 'To Do', title: '0/1 Knapsack', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/0-1-knapsack-dp-19/' },
    { _id: 's28', topic: 'DP', difficulty: 'Hard', status: 'To Do', title: 'Edit Distance', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/edit-distance-dp-33/' },
    { _id: 's29', topic: 'DP', difficulty: 'Medium', status: 'To Do', title: 'Coin Change', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/coin-change-2-dp-22/' },
    { _id: 's30', topic: 'DP', difficulty: 'Hard', status: 'To Do', title: 'Matrix Chain Multiplication', category: 'Striver SDE', url: 'https://takeuforward.org/data-structure/matrix-chain-multiplication-dp-48/' }
  ],
  fetchAIGeneratedProblems: async (topic) => {
    try {
      const res = await api.post('/ai-dsa/generate-questions', { topic });
      // Add unique IDs to the generated questions
      const questionsWithIds = res.data.map((q, idx) => ({ ...q, _id: `ai-${Date.now()}-${idx}`, status: 'To Do' }));
      set({ dsaProblems: questionsWithIds });
      return { success: true };
    } catch (error) {
      console.error('Error fetching AI questions', error);
      return { success: false, message: 'AI failed to fetch questions' };
    }
  },
  fetchDsaData: async () => {
    try {
      const res = await api.get('/dsa');
      if (res.data.length > 0) set({ dsaProblems: res.data });
    } catch (error) {
      console.error('Error fetching DSA data', error);
    }
  },
  saveDsaData: async (topic, problemsSolved, totalProblems, status) => {
    try {
      await api.post('/dsa', { topic, problemsSolved, totalProblems, status });
      useAppStore.getState().fetchDsaData(); // refresh
    } catch (error) {
      console.error('Error saving DSA data', error);
    }
  },
  
  liveJobs: [
    { id: 1, company: 'Google', role: 'SWE Intern 2024', location: 'Bangalore, IN', type: 'Remote', logo: 'https://www.google.com/favicon.ico' },
    { id: 2, company: 'Amazon', role: 'Applied Scientist', location: 'Seattle, US', type: 'On-site', logo: 'https://www.amazon.com/favicon.ico' },
    { id: 3, company: 'Microsoft', role: 'Azure Cloud Intern', location: 'Hyderabad, IN', type: 'Hybrid', logo: 'https://www.microsoft.com/favicon.ico' }
  ],
  fetchLiveJobs: async () => {
    // This could eventually call a real scraper or job API
    // For now we keep it as a managed feed
  },

  applications: [
    { _id: '1', company: 'Google', role: 'SDE Intern', status: 'Applied', salary: '45 LPA', appliedDate: new Date() },
    { _id: '2', company: 'Amazon', role: 'Backend Dev', status: 'OA', salary: '32 LPA', appliedDate: new Date() },
    { _id: '3', company: 'Meta', role: 'Frontend Dev', status: 'Interview', salary: '52 LPA', appliedDate: new Date() }
  ],
  fetchApplications: async () => {
    try {
      const res = await api.get('/pipeline');
      if (res.data.length > 0) set({ applications: res.data });
    } catch (error) {
      console.error('Error fetching pipeline data', error);
    }
  },
  addApplication: async (appData) => {
    try {
      await api.post('/pipeline', appData);
      useAppStore.getState().fetchApplications();
    } catch (error) {
      console.error('Error adding application', error);
    }
  },
  updateApplicationStatus: async (id, status) => {
    try {
      await api.put(`/pipeline/${id}`, { status });
      useAppStore.getState().fetchApplications();
    } catch (error) {
      console.error('Error updating application', error);
    }
  },
  
  aptitudeScores: [],
  aptitudeQuestions: [
    { id: 1, topic: 'Quantitative', question: 'A train 150m long passes a pole in 15 seconds. What is the speed of the train in km/hr?', options: ['36 km/hr', '42 km/hr', '48 km/hr', '54 km/hr'], answer: '36 km/hr' },
    { id: 2, topic: 'Logical', question: 'If COBALT is coded as 6-15-2-1-12-20, how is GOLD coded?', options: ['7-15-12-4', '8-16-13-5', '6-14-11-3', '7-14-12-5'], answer: '7-15-12-4' },
    { id: 3, topic: 'Verbal', question: 'Identify the synonym of "Ubiquitous".', options: ['Rare', 'Omnipresent', 'Invisible', 'Temporary'], answer: 'Omnipresent' }
  ],
  fetchAptitudeScores: async () => {
    try {
      const res = await api.get('/aptitude');
      set({ aptitudeScores: res.data });
    } catch (error) {
      console.error('Error fetching aptitude data', error);
    }
  },
  saveAptitudeScore: async (score, totalScore, topic) => {
    try {
      await api.post('/aptitude', { score, totalScore, topic });
      useAppStore.getState().fetchAptitudeScores();
    } catch (error) {
      console.error('Error saving aptitude score', error);
    }
  },

  // AI Actions
  aiQuestions: [],
  generateQuestions: async (jobDescription) => {
    try {
      const res = await api.post('/ai/generate-questions', { jobDescription });
      set({ aiQuestions: res.data });
      return { success: true };
    } catch (error) {
      console.error('Error generating questions', error);
      return { success: false, message: 'AI failed to generate questions' };
    }
  },

  currentStudyPlan: null,
  generateStudyPlan: async (goals) => {
    try {
      const res = await api.post('/ai/generate-study-plan', { goals });
      set({ currentStudyPlan: res.data });
      return { success: true };
    } catch (error) {
      console.error('Error generating study plan', error);
      return { success: false, message: 'AI failed to generate study plan' };
    }
  },

  reviewAnswer: async (question, answer) => {
    try {
      const res = await api.post('/ai/review-answer', { question, answer });
      return { success: true, feedback: res.data.feedback };
    } catch (error) {
      console.error('Error reviewing answer', error);
      return { success: false, message: 'AI failed to review answer' };
    }
  },

  // UI Filtering & Session State
  activeDsaCategory: 'All Topics',
  setActiveDsaCategory: (category) => set({ activeDsaCategory: category }),
  
  activeAptitudeTopic: null,
  setActiveAptitudeTopic: (topic) => set({ activeAptitudeTopic: topic }),

  resumeFile: null,
  setResumeFile: (file) => set({ resumeFile: file }),
}));

export default useAppStore;
