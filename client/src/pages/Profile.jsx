import React, { useState } from 'react';
import useAppStore from '../store/useAppStore';

const Profile = () => {
  const { user, applications, dsaProblems } = useAppStore();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    bio: 'Third-year CS student passionate about backend development and system design.',
    university: 'State Technical University',
    graduationYear: '2025',
    targetCompanies: ['Google', 'Amazon', 'Atlassian'],
    skills: ['React', 'Node.js', 'MongoDB', 'C++', 'System Design']
  });

  const stats = {
    dsaProgress: Math.round((dsaProblems.filter(p => p.status === 'Completed').length / (dsaProblems.length || 1)) * 100),
    applicationsCount: applications.length,
    readinessScore: 78 // Mock score
  };

  return (
    <main className="max-w-[1280px] mx-auto px-8 py-xl flex flex-col gap-xl">
      {/* Profile Header */}
      <header className="bg-surface-container-lowest p-2xl rounded-3xl border border-outline-variant/30 flex flex-col md:flex-row gap-xl items-center shadow-sm">
        <div className="relative group">
          <div className="w-32 h-32 rounded-3xl bg-primary/10 flex items-center justify-center text-primary text-5xl font-black border-2 border-primary/20 overflow-hidden">
            {user?.name?.charAt(0) || 'S'}
          </div>
          <button className="absolute -bottom-2 -right-2 bg-white p-2 rounded-xl shadow-lg border border-outline-variant opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="material-symbols-outlined text-sm">edit</span>
          </button>
        </div>
        
        <div className="flex-grow text-center md:text-left">
          <div className="flex flex-col md:flex-row justify-between items-start gap-4">
            <div>
              <h1 className="font-display text-display text-on-surface">{user?.name || 'Student Name'}</h1>
              <p className="font-body-md text-on-surface-variant">{profileData.bio}</p>
            </div>
            <button 
              onClick={() => setIsEditing(!isEditing)}
              className="px-xl py-md rounded-2xl bg-surface-container-high font-bold text-on-surface hover:bg-outline-variant/20 transition-all active:scale-95"
            >
              {isEditing ? 'Save Profile' : 'Edit Profile'}
            </button>
          </div>
          
          <div className="flex flex-wrap gap-md mt-lg justify-center md:justify-start">
            <div className="flex items-center gap-xs px-md py-sm bg-surface-container-high rounded-full font-label-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-sm">school</span>
              {profileData.university}
            </div>
            <div className="flex items-center gap-xs px-md py-sm bg-surface-container-high rounded-full font-label-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-sm">event</span>
              Class of {profileData.graduationYear}
            </div>
            <div className="flex items-center gap-xs px-md py-sm bg-primary/10 text-primary rounded-full font-label-sm font-bold border border-primary/20">
              <span className="material-symbols-outlined text-sm">verified</span>
              Placement Ready
            </div>
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        <div className="bg-surface-container-lowest p-xl rounded-3xl border border-outline-variant/30 text-center">
          <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-xs">DSA Progress</p>
          <p className="text-4xl font-black text-primary">{stats.dsaProgress}%</p>
          <div className="w-full bg-surface-container-high h-2 rounded-full mt-md overflow-hidden">
            <div className="bg-primary h-full transition-all duration-1000" style={{ width: `${stats.dsaProgress}%` }}></div>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-xl rounded-3xl border border-outline-variant/30 text-center">
          <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-xs">Applications</p>
          <p className="text-4xl font-black text-on-surface">{stats.applicationsCount}</p>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">Active Pursuits</p>
        </div>
        <div className="bg-primary p-xl rounded-3xl text-on-primary text-center shadow-xl shadow-primary/20">
          <p className="font-label-sm text-label-sm opacity-80 uppercase tracking-widest mb-xs">AI Readiness Score</p>
          <p className="text-4xl font-black">{stats.readinessScore}/100</p>
          <p className="font-body-sm text-body-sm mt-xs opacity-90">Based on recent performance</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl">
        {/* Target Companies */}
        <div className="bg-surface-container-lowest p-xl rounded-3xl border border-outline-variant/30">
          <div className="flex items-center justify-between mb-xl">
            <h3 className="font-h3 text-h3">Target Companies</h3>
            <button className="text-primary font-bold text-sm">Add New</button>
          </div>
          <div className="space-y-md">
            {profileData.targetCompanies.map(company => (
              <div key={company} className="flex items-center justify-between p-lg bg-surface-container-low rounded-2xl border border-outline-variant/30 group hover:border-primary transition-all">
                <div className="flex items-center gap-md">
                  <div className="w-10 h-10 rounded-xl bg-white border border-outline-variant/30 flex items-center justify-center font-black text-primary">
                    {company.charAt(0)}
                  </div>
                  <span className="font-label-md text-label-md">{company}</span>
                </div>
                <span className="material-symbols-outlined opacity-0 group-hover:opacity-100 transition-opacity">close</span>
              </div>
            ))}
          </div>
        </div>

        {/* Skills & Expertise */}
        <div className="bg-surface-container-lowest p-xl rounded-3xl border border-outline-variant/30">
          <div className="flex items-center justify-between mb-xl">
            <h3 className="font-h3 text-h3">Skills & Expertise</h3>
            <button className="text-primary font-bold text-sm">Edit Skills</button>
          </div>
          <div className="flex flex-wrap gap-md">
            {profileData.skills.map(skill => (
              <span key={skill} className="px-xl py-md bg-surface-container-high rounded-2xl font-label-md text-on-surface hover:bg-primary/10 hover:text-primary transition-all cursor-default border border-transparent hover:border-primary/20">
                {skill}
              </span>
            ))}
          </div>
          
          <div className="mt-2xl p-xl bg-primary/5 rounded-2xl border border-primary/10">
            <h4 className="font-label-md text-label-md text-primary mb-xs">AI Recommendation</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant italic">
              "Your React and Node.js skills are strong. Focus on expanding your knowledge in 'Microservices' to increase your readiness score for Atlassian."
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Profile;
