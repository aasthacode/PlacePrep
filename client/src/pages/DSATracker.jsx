import React, { useState } from 'react';
import useAppStore from '../store/useAppStore';

const DSATracker = () => {
  const { dsaProblems, activeDsaCategory, setActiveDsaCategory, fetchAIGeneratedProblems } = useAppStore();
  const [isGenerating, setIsGenerating] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const categories = ['All Topics', 'Arrays', 'Strings', 'LinkedList', 'Trees', 'Graphs', 'DP', 'Recursion'];

  const handleAiFetch = async () => {
    setIsGenerating(true);
    const res = await fetchAIGeneratedProblems(activeDsaCategory === 'All Topics' ? 'Top DSA Patterns' : activeDsaCategory);
    setIsGenerating(false);
    if (res.success) {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  const filteredProblems = dsaProblems.filter(p => {
    return activeDsaCategory === 'All Topics' || p.topic === activeDsaCategory;
  });

  return (
    <main className="max-w-[1280px] mx-auto px-8 py-xl">
      <header className="mb-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-display text-display text-on-surface mb-xs">AI DSA Tracker</h1>
          <p className="font-body-md text-body-md text-on-surface-variant flex items-center gap-2">
            Fetching the most asked questions using Gemini AI for {activeDsaCategory}.
          </p>
        </div>
        <div className="flex gap-md">
          <button 
            onClick={handleAiFetch}
            disabled={isGenerating}
            className="bg-primary text-on-primary px-xl py-md rounded-2xl font-bold flex items-center gap-2 shadow-xl shadow-primary/20 hover:brightness-110 active:scale-95 transition-all disabled:opacity-70"
          >
            <span className={`material-symbols-outlined ${isGenerating ? 'animate-spin' : ''}`}>
              {isGenerating ? 'refresh' : 'psychology'}
            </span>
            {isGenerating ? 'Analyzing Trends...' : 'Fetch Most Asked'}
          </button>
        </div>
      </header>

      {showToast && (
        <div className="fixed top-24 right-8 bg-green-500 text-white px-xl py-md rounded-2xl shadow-2xl flex items-center gap-md animate-in slide-in-from-right-10 duration-300 z-50">
          <span className="material-symbols-outlined">check_circle</span>
          <p className="font-bold">Questions updated with latest 2024 trends!</p>
        </div>
      )}
      
      <div className="flex flex-col lg:flex-row gap-lg">
        
        {/* Left Sidebar Stats */}
        <aside className="w-full lg:w-80 flex-shrink-0 space-y-lg">
          
          <div className="bg-surface-container-lowest rounded-xl p-lg shadow-sm border border-outline-variant/30">
            <h3 className="font-h3 text-h3 mb-md">Overall Progress</h3>
            <div className="relative h-48 w-48 mx-auto flex items-center justify-center mb-md">
              <svg className="w-full h-full transform -rotate-90">
                <circle className="text-surface-container-highest" cx="96" cy="96" fill="transparent" r="80" stroke="currentColor" strokeWidth="12"></circle>
                <circle className="text-primary" cx="96" cy="96" fill="transparent" r="80" stroke="currentColor" strokeDasharray="502.65" strokeDashoffset="180.95" strokeWidth="12"></circle>
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-display font-display text-on-surface">64%</span>
                <span className="text-label-sm font-label-sm text-on-surface-variant">284 / 450 Solved</span>
              </div>
            </div>
            
            <div className="space-y-sm">
              <div className="flex justify-between items-center text-label-md">
                <span className="text-on-surface-variant flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span> Easy
                </span>
                <span className="text-on-surface">142/150</span>
              </div>
              <div className="flex justify-between items-center text-label-md">
                <span className="text-on-surface-variant flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-yellow-500"></span> Medium
                </span>
                <span className="text-on-surface">112/200</span>
              </div>
              <div className="flex justify-between items-center text-label-md">
                <span className="text-on-surface-variant flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500"></span> Hard
                </span>
                <span className="text-on-surface">30/100</span>
              </div>
            </div>
          </div>
          
          <div className="bg-surface-container-lowest rounded-xl p-lg shadow-sm border border-outline-variant/30">
            <h3 className="font-h3 text-h3 mb-md">Quick Stats</h3>
            <div className="space-y-md">
              <div className="flex items-center gap-md">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary" data-icon="trending_up">trending_up</span>
                </div>
                <div>
                  <p className="text-label-sm font-label-sm text-on-surface-variant">Day Streak</p>
                  <p className="text-h3 font-h3">14 Days</p>
                </div>
              </div>
              <div className="flex items-center gap-md">
                <div className="w-10 h-10 rounded-lg bg-tertiary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-tertiary" data-icon="workspace_premium">workspace_premium</span>
                </div>
                <div>
                  <p className="text-label-sm font-label-sm text-on-surface-variant">Global Rank</p>
                  <p className="text-h3 font-h3">#1,248</p>
                </div>
              </div>
            </div>
          </div>
          
        </aside>
        
        {/* Main Content Area */}
        <section className="flex-grow">
          
          <div className="bg-surface-container-lowest rounded-xl p-md shadow-sm border border-outline-variant/30 mb-lg flex flex-col md:flex-row items-center gap-md overflow-hidden">
            <div className="relative w-full md:w-80">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline" data-icon="search">search</span>
              <input className="w-full pl-10 pr-4 py-2 bg-surface-container-low border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-body-sm text-body-sm" placeholder="Search topics..." type="text"/>
            </div>
            <div className="flex gap-sm overflow-x-auto w-full no-scrollbar pb-1">
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setActiveDsaCategory(cat)}
                  className={`px-4 py-2 rounded-full whitespace-nowrap text-label-md font-label-md transition-all ${activeDsaCategory === cat ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-lg">
            {filteredProblems.length > 0 ? (
              filteredProblems.map((problem) => (
                <div 
                  key={problem._id}
                  onClick={() => alert(`Opening problem: ${problem.title}\n\nThis would normally navigate to a detailed practice environment or external link like LeetCode.`)}
                  className="bg-surface-container-lowest rounded-xl p-lg shadow-sm border border-outline-variant/30 hover:border-primary transition-all group cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-md">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary">code</span>
                    </div>
                    <span className={`px-3 py-1 rounded-lg text-label-sm font-bold ${problem.difficulty === 'Easy' ? 'bg-green-100 text-green-700' : problem.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                      {problem.difficulty}
                    </span>
                  </div>
                  <h4 className="font-h3 text-h3 mb-1">{problem.title}</h4>
                  <p className="text-label-sm text-on-surface-variant mb-4">{problem.topic}</p>
                  <div className="flex items-center justify-between pt-2 border-t border-outline-variant/20">
                    <span className={`text-label-sm font-semibold ${problem.status === 'Completed' ? 'text-green-600' : 'text-blue-600'}`}>
                      {problem.status}
                    </span>
                    <button className="text-primary font-label-sm hover:underline flex items-center gap-1">
                      Practice <span className="material-symbols-outlined text-sm">open_in_new</span>
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center bg-surface-container-low rounded-xl border border-dashed border-outline-variant opacity-60">
                <p className="font-body-md">No questions found for this category.</p>
              </div>
            )}
          </div>
        </section>
        
      </div>
    </main>
  );
};

export default DSATracker;
