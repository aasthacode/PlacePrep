import React from 'react';
import { useNavigate } from 'react-router-dom';
import useAppStore from '../store/useAppStore';

const Dashboard = () => {
  const navigate = useNavigate();
  const { dsaProblems, applications } = useAppStore();

  // Generate mock heatmap cells
  const heatmapCells = Array.from({ length: 84 }).map((_, i) => {
    const intensity = [10, 20, 40, 60, 80][Math.floor(Math.random() * 5)];
    return (
      <div key={i} className={`heatmap-cell bg-primary/${intensity}`}></div>
    );
  });

  return (
    <main className="max-w-[1280px] mx-auto px-8 py-xl">
      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        
        {/* Welcome Section */}
        <div className="md:col-span-12 mb-sm">
          <h1 className="font-display text-display text-on-surface">Welcome back, Alex.</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            You're in the top 5% of candidates this week. Keep the momentum going!
          </p>
        </div>

        {/* Left Column: Primary Metrics */}
        <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-gutter">
          
          {/* Circular Progress Card */}
          <div className="bg-surface-container-lowest rounded-xl p-lg shadow-[0px_1px_3px_rgba(0,0,0,0.05),0px_1px_2px_rgba(0,0,0,0.03)] border border-outline-variant/30 flex flex-col items-center justify-center text-center">
            <h3 className="font-h3 text-h3 mb-md self-start">Placement Readiness</h3>
            <div className="relative w-48 h-48 flex items-center justify-center rounded-full circular-progress mb-md">
              <div className="absolute inset-4 bg-surface-container-lowest rounded-full flex flex-col items-center justify-center">
                <span className="font-display text-display text-primary">78%</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">READY</span>
              </div>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Based on DSA accuracy, mock interviews, and technical assessments.
            </p>
          </div>

          {/* 90-Day Activity Heatmap */}
          <div className="bg-surface-container-lowest rounded-xl p-lg shadow-[0px_1px_3px_rgba(0,0,0,0.05),0px_1px_2px_rgba(0,0,0,0.03)] border border-outline-variant/30">
            <div className="flex justify-between items-center mb-md">
              <h3 className="font-h3 text-h3">Consistency</h3>
              <span className="font-label-sm text-label-sm text-on-surface-variant">Last 90 Days</span>
            </div>
            <div className="flex flex-wrap gap-1 max-w-full">
              <div className="grid grid-cols-13 grid-flow-col gap-1">
                {heatmapCells}
              </div>
            </div>
            <div className="mt-md flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
              <span>Less</span>
              <div className="flex gap-1">
                <div className="heatmap-cell bg-primary/10"></div>
                <div className="heatmap-cell bg-primary/30"></div>
                <div className="heatmap-cell bg-primary/60"></div>
                <div className="heatmap-cell bg-primary/90"></div>
              </div>
              <span>More</span>
            </div>
          </div>

          {/* Metric Cards Row */}
          <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-md">
            <div 
              onClick={() => navigate('/dsa')}
              className="bg-surface-container-lowest rounded-lg p-md border border-outline-variant/30 shadow-sm cursor-pointer hover:border-primary transition-all"
            >
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">DSA Solved</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="font-h2 text-h2 text-primary">{dsaProblems.filter(p => p.status === 'Completed').length || 342}</span>
                <span className="font-label-sm text-label-sm text-tertiary">+12</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-lg p-md border border-outline-variant/30 shadow-sm">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Topics</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="font-h2 text-h2 text-on-surface">18/24</span>
              </div>
            </div>
            <div 
              onClick={() => navigate('/pipeline')}
              className="bg-surface-container-lowest rounded-lg p-md border border-outline-variant/30 shadow-sm cursor-pointer hover:border-primary transition-all"
            >
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Companies</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="font-h2 text-h2 text-on-surface">{applications.length || 12}</span>
              </div>
            </div>
            <div 
              onClick={() => navigate('/aptitude')}
              className="bg-surface-container-lowest rounded-lg p-md border border-outline-variant/30 shadow-sm cursor-pointer hover:border-primary transition-all"
            >
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Aptitude</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="font-h2 text-h2 text-on-surface">840</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">pts</span>
              </div>
            </div>
          </div>

          {/* Application Funnel */}
          <div className="md:col-span-2 bg-surface-container-lowest rounded-xl p-lg shadow-[0px_1px_3px_rgba(0,0,0,0.05),0px_1px_2px_rgba(0,0,0,0.03)] border border-outline-variant/30">
            <h3 className="font-h3 text-h3 mb-xl">Application Funnel</h3>
            <div className="space-y-md">
              <div className="space-y-1">
                <div className="flex justify-between font-label-md text-label-md">
                  <span>Applied</span>
                  <span className="font-bold">{applications.length || 48}</span>
                </div>
                <div className="w-full h-3 bg-primary-fixed rounded-full overflow-hidden">
                  <div className="bg-primary h-full w-[100%] rounded-full"></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-label-md text-label-md">
                  <span>OA/Technical Round</span>
                  <span className="font-bold">24</span>
                </div>
                <div className="w-full h-3 bg-primary-fixed rounded-full overflow-hidden">
                  <div className="bg-primary h-full w-[50%] rounded-full"></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-label-md text-label-md">
                  <span>Interviews</span>
                  <span className="font-bold">8</span>
                </div>
                <div className="w-full h-3 bg-primary-fixed rounded-full overflow-hidden">
                  <div className="bg-primary h-full w-[16%] rounded-full"></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between font-label-md text-label-md">
                  <span>Offers</span>
                  <span className="font-bold">2</span>
                </div>
                <div className="w-full h-3 bg-tertiary-fixed rounded-full overflow-hidden">
                  <div className="bg-tertiary h-full w-[4%] rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Focus Areas & Targets */}
        <div className="md:col-span-4 flex flex-col gap-gutter">
          
          {/* Weak Areas Card */}
          <div className="bg-surface-container-lowest rounded-xl p-lg shadow-[0px_1px_3px_rgba(0,0,0,0.05),0px_1px_2px_rgba(0,0,0,0.03)] border border-outline-variant/30">
            <div className="flex items-center gap-2 mb-md text-error">
              <span className="material-symbols-outlined" data-icon="trending_down">trending_down</span>
              <h3 className="font-h3 text-h3 text-on-surface">Weak Areas</h3>
            </div>
            <div className="space-y-md">
              <div className="p-md rounded-lg bg-error-container/20 border border-error/10">
                <div className="flex justify-between items-start mb-xs">
                  <span className="font-label-md text-label-md font-bold">Dynamic Programming</span>
                  <span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container text-[10px] font-bold">CRITICAL</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Accuracy: 42%. Focused practice on Knapsack problems suggested.</p>
                <button 
                  onClick={() => navigate('/ai-prep')}
                  className="mt-md text-primary font-label-sm text-label-sm flex items-center gap-1 hover:underline"
                >
                  Start Session <span className="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span>
                </button>
              </div>
              <div className="p-md rounded-lg bg-tertiary-fixed/20 border border-tertiary-fixed-variant/10">
                <div className="flex justify-between items-start mb-xs">
                  <span className="font-label-md text-label-md font-bold">System Design</span>
                  <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold">IMPROVING</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Mastering Load Balancing. Latency & Caching need review.</p>
              </div>
            </div>
          </div>

          {/* Live Internship Feed (AI Powered) */}
          <div className="bg-surface-container-lowest rounded-xl p-lg shadow-[0px_1px_3px_rgba(0,0,0,0.05),0px_1px_2px_rgba(0,0,0,0.03)] border border-outline-variant/30 flex-grow">
            <div className="flex items-center justify-between mb-md">
              <h3 className="font-h3 text-h3">Live Opportunities</h3>
              <span className="flex items-center gap-1 text-[10px] font-bold text-primary animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                LIVE UPDATING
              </span>
            </div>
            <div className="space-y-md">
              {useAppStore.getState().liveJobs.map((job) => (
                <div 
                  key={job.id}
                  onClick={() => alert('Redirecting to ' + job.company + ' Careers portal...')}
                  className="flex items-center gap-md p-md rounded-lg hover:bg-surface-container-low transition-colors cursor-pointer group border border-transparent hover:border-outline-variant/30"
                >
                  <div className="h-10 w-10 rounded-lg bg-surface-container-high flex items-center justify-center overflow-hidden shrink-0">
                    <img alt={job.company} className="w-6 h-6 object-contain" src={job.logo} />
                  </div>
                  <div className="flex-grow">
                    <p className="font-label-md text-label-md text-on-surface font-bold group-hover:text-primary transition-colors">{job.role}</p>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">{job.company} • {job.location}</p>
                  </div>
                  <div className="flex flex-col items-end shrink-0">
                    <span className="text-[10px] font-bold text-tertiary uppercase tracking-tighter">{job.type}</span>
                    <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors text-sm">open_in_new</span>
                  </div>
                </div>
              ))}
            </div>
            <button 
              onClick={() => navigate('/pipeline')}
              className="w-full mt-lg py-md px-md rounded-xl bg-primary text-on-primary font-bold shadow-lg shadow-primary/20 hover:brightness-110 transition-all active:scale-95"
            >
              Explore All Openings
            </button>
          </div>

        </div>
      </div>
    </main>
  );
};

export default Dashboard;
