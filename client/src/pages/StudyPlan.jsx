import React, { useState, useEffect } from 'react';
import useAppStore from '../store/useAppStore';

const StudyPlan = () => {
  const { currentStudyPlan, generateStudyPlan } = useAppStore();
  const [isGenerating, setIsGenerating] = useState(false);
  const [goals, setGoals] = useState('Software Engineering placements at top tech companies');
  const [completedTasks, setCompletedTasks] = useState({});

  const handleGenerate = async () => {
    setIsGenerating(true);
    await generateStudyPlan(goals);
    setIsGenerating(false);
  };

  useEffect(() => {
    if (!currentStudyPlan) {
      handleGenerate();
    }
  }, []);

  const toggleTask = (day, idx) => {
    const key = `${day}-${idx}`;
    setCompletedTasks(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const dayShorts = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  const totalTasks = currentStudyPlan ? Object.values(currentStudyPlan).flat().length : 0;
  const doneCount = Object.values(completedTasks).filter(Boolean).length;
  const progress = totalTasks > 0 ? Math.round((doneCount / totalTasks) * 100) : 0;

  return (
    <main className="flex-grow max-w-[1440px] mx-auto w-full px-8 py-xl space-y-xl">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-lg">
        <div>
          <h1 className="font-display text-display text-on-surface">Weekly Strategy</h1>
          <div className="flex items-center gap-sm mt-xs">
            <span className="material-symbols-outlined text-primary text-sm">edit</span>
            <input 
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
              className="bg-transparent border-b border-outline-variant focus:border-primary outline-none font-body-lg text-on-surface-variant w-full max-w-md pb-1"
              placeholder="Enter your placement goals..."
            />
          </div>
        </div>
        <div className="flex gap-md">
          <button 
            onClick={handleGenerate}
            disabled={isGenerating}
            className="flex items-center gap-sm px-xl py-md bg-primary text-on-primary rounded-xl font-label-md shadow-lg shadow-primary/20 hover:brightness-110 transition-all active:scale-95 disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-md">{isGenerating ? 'sync' : 'refresh'}</span>
            {isGenerating ? 'Generating...' : 'Regenerate Plan'}
          </button>
        </div>
      </div>

      {/* Weekly Planner Grid */}
      <div className="bg-surface-container-lowest rounded-2xl shadow-xl border border-outline-variant/30 overflow-hidden">
        <div className="study-grid bg-surface-container-low border-b border-outline-variant/30">
          {dayShorts.map((day, i) => (
            <div key={day} className={`p-lg text-center ${i < 6 ? 'border-r border-outline-variant/30' : ''}`}>
              <p className="font-label-sm text-on-surface-variant uppercase tracking-widest">{day}</p>
              <p className="font-h2 text-h2 text-primary">{18 + i}</p>
            </div>
          ))}
        </div>
        
        <div className="study-grid divide-x divide-outline-variant/30 min-h-[600px] bg-white">
          {days.map((day) => (
            <div key={day} className="p-md space-y-md bg-surface/30">
              {currentStudyPlan && currentStudyPlan[day] ? (
                Array.isArray(currentStudyPlan[day]) ? (
                  currentStudyPlan[day].map((task, idx) => {
                    const isDone = completedTasks[`${day}-${idx}`];
                    return (
                      <div 
                        key={idx} 
                        onClick={() => toggleTask(day, idx)}
                        className={`p-lg rounded-2xl border transition-all cursor-pointer group hover:shadow-md ${isDone ? 'bg-primary/5 border-primary/20' : 'bg-white border-outline-variant/30 shadow-sm'}`}
                      >
                        <div className="flex justify-between items-start mb-md">
                          <span className={`px-sm py-0.5 rounded text-[10px] font-bold uppercase ${isDone ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface-variant'}`}>
                            {isDone ? 'Completed' : 'Task'}
                          </span>
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${isDone ? 'bg-primary border-primary text-white' : 'border-outline-variant group-hover:border-primary'}`}>
                            {isDone && <span className="material-symbols-outlined text-[14px] font-bold">check</span>}
                          </div>
                        </div>
                        <p className={`font-label-md text-on-surface leading-tight transition-all ${isDone ? 'line-through opacity-50' : ''}`}>
                          {typeof task === 'string' ? task : task.title || 'Study Task'}
                        </p>
                      </div>
                    );
                  })
                ) : (
                  <div className="p-lg rounded-2xl border border-outline-variant/20 shadow-sm bg-white">
                    <p className="font-label-md text-on-surface">{currentStudyPlan[day]}</p>
                  </div>
                )
              ) : (
                <div className="h-full flex items-center justify-center opacity-10 italic text-xs">
                  {isGenerating ? '...' : 'No tasks assigned'}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Summary Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg pb-xl">
        <div className="lg:col-span-2 bg-surface-container-lowest rounded-2xl p-lg shadow-sm border border-outline-variant/30 flex items-center gap-lg">
          <div className="w-16 h-16 rounded-2xl bg-tertiary/10 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-tertiary text-3xl">auto_awesome</span>
          </div>
          <div>
            <h3 className="font-h3 text-h3 text-on-surface mb-1">AI Strategy Insights</h3>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              Based on your goals, we've prioritized **Graph Algorithms** and **System Design** for this week. 
              Completing the Saturday mock test is crucial for your next skill-readiness update.
            </p>
          </div>
        </div>
        <div className="bg-primary text-on-primary rounded-2xl p-lg shadow-xl shadow-primary/20 relative overflow-hidden flex flex-col justify-between">
          <div className="relative z-10">
            <h3 className="font-h3 text-h3 mb-md">Weekly Completion</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-display font-display">{progress}%</span>
              <span className="font-label-md opacity-70">Done</span>
            </div>
            <p className="font-body-sm opacity-80 mb-lg mt-2">{doneCount} of {totalTasks} tasks finished</p>
            <div className="w-full bg-on-primary/20 h-3 rounded-full overflow-hidden">
              <div 
                className="bg-on-primary h-full transition-all duration-700 ease-out" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
          <div className="absolute -right-8 -bottom-8 opacity-10">
            <span className="material-symbols-outlined text-[140px]" style={{ fontVariationSettings: "'FILL' 1" }}>task_alt</span>
          </div>
        </div>
      </div>
    </main>
  );
};

export default StudyPlan;
