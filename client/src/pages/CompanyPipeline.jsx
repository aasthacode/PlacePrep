import React, { useState } from 'react';
import useAppStore from '../store/useAppStore';

const CompanyPipeline = () => {
  const { applications } = useAppStore();
  const [showAddModal, setShowAddModal] = useState(false);

  const columns = [
    { id: 'watchlist', name: 'Watchlist', color: 'surface-container-high' },
    { id: 'applied', name: 'Applied', color: 'primary-fixed' },
    { id: 'oa', name: 'Online Assessment', color: 'tertiary-fixed' },
    { id: 'interview', name: 'Interview', color: 'primary-container' },
    { id: 'offer', name: 'Offer/Rejected', color: 'surface-container-highest' },
  ];

  const getAppsByStatus = (status) => {
    // Map status names to columns
    const mapping = {
      'watchlist': 'Watchlist',
      'applied': 'Applied',
      'oa': ['Online Assessment', 'OA'],
      'interview': 'Interview',
      'offer': ['Offer', 'Rejected']
    };
    return applications.filter(app => {
      const target = mapping[status];
      if (Array.isArray(target)) return target.includes(app.status);
      return app.status === target;
    });
  };

  return (
    <main className="pt-24 pb-12 px-8 max-w-[1440px] mx-auto">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="font-h1 text-h1 text-on-surface">Job Pipeline</h1>
          <p className="font-body-md text-on-surface-variant mt-1">Manage and track your placement journey across target companies.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-primary text-on-primary px-lg py-sm rounded-lg font-label-md flex items-center gap-2 shadow-lg hover:brightness-110 active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined text-[20px]">add</span>
          Add Company
        </button>
      </div>

      {/* Kanban Board Container */}
      <div className="flex gap-gutter overflow-x-auto pb-6 custom-scrollbar h-[calc(100vh-250px)]">
        {columns.map(col => (
          <div key={col.id} className="kanban-column flex flex-col gap-md flex-shrink-0 min-w-[300px] max-w-[350px]">
            <div className="flex items-center justify-between px-2 mb-2">
              <div className="flex items-center gap-2">
                <h3 className="font-label-md text-on-surface font-bold uppercase tracking-wider">{col.name}</h3>
                <span className={`bg-${col.color} text-[10px] px-2 py-0.5 rounded-full font-bold`}>
                  {getAppsByStatus(col.id).length}
                </span>
              </div>
            </div>
            
            <div className="flex flex-col gap-md overflow-y-auto custom-scrollbar pr-1">
              {getAppsByStatus(col.id).length > 0 ? (
                getAppsByStatus(col.id).map((app) => (
                  <div 
                    key={app._id}
                    className="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant/30 hover:border-primary hover:shadow-md transition-all cursor-pointer group"
                  >
                    <div className="flex justify-between items-start mb-md">
                      <div>
                        <h4 className="font-h3 text-h3 text-on-surface group-hover:text-primary transition-colors">{app.company}</h4>
                        <span className="text-label-sm text-on-surface-variant">{app.role}</span>
                      </div>
                      <span className="bg-tertiary-fixed text-on-tertiary-fixed-variant text-[10px] px-2 py-1 rounded font-bold">
                        {app.salary || 'Competitive'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-md pt-md border-t border-outline-variant/10">
                      <div className="flex items-center gap-2 text-[10px] text-secondary font-bold uppercase tracking-widest">
                        <span className="material-symbols-outlined text-[14px]">schedule</span>
                        {new Date(app.appliedDate).toLocaleDateString()}
                      </div>
                      <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">arrow_forward</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-24 rounded-xl border-2 border-dashed border-outline-variant/30 flex items-center justify-center opacity-40">
                  <p className="text-xs italic">Drop here</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal Placeholder */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-xl max-w-md w-full shadow-2xl animate-in zoom-in-95 duration-200">
            <h2 className="font-h2 text-h2 mb-md">Add New Application</h2>
            <div className="space-y-md">
              <input className="w-full p-md bg-surface-container-low border border-outline-variant rounded-lg" placeholder="Company Name" />
              <input className="w-full p-md bg-surface-container-low border border-outline-variant rounded-lg" placeholder="Job Role" />
              <select className="w-full p-md bg-surface-container-low border border-outline-variant rounded-lg">
                <option>Watchlist</option>
                <option>Applied</option>
                <option>Online Assessment</option>
              </select>
              <div className="flex gap-md pt-md">
                <button onClick={() => setShowAddModal(false)} className="flex-1 py-md rounded-lg font-label-md text-on-surface-variant hover:bg-surface-container-low">Cancel</button>
                <button onClick={() => {setShowAddModal(false); alert('Company added to your pipeline!');}} className="flex-1 py-md rounded-lg font-label-md bg-primary text-on-primary">Save Application</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default CompanyPipeline;
