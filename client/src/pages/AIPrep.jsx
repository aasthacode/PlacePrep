import React, { useState } from 'react';
import useAppStore from '../store/useAppStore';

const AIPrep = () => {
  const [jd, setJd] = useState('');
  const [answer, setAnswer] = useState('');
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isReviewing, setIsReviewing] = useState(false);

  const { aiQuestions, generateQuestions, reviewAnswer, resumeFile, setResumeFile } = useAppStore();

  const handleGenerate = async () => {
    if (!jd) return;
    setIsGenerating(true);
    await generateQuestions(jd);
    setIsGenerating(false);
  };

  const handleReview = async () => {
    if (!selectedQuestion || !answer) return;
    setIsReviewing(true);
    const res = await reviewAnswer(selectedQuestion.question, answer);
    if (res.success) {
      setFeedback(res.feedback);
    }
    setIsReviewing(false);
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setResumeFile(file);
      alert(`Resume "${file.name}" uploaded successfully! The AI will now use this for context.`);
    }
  };

  return (
    <main className="max-w-[1440px] mx-auto px-8 py-xl">
      <div className="flex flex-col lg:flex-row gap-lg">
        
        {/* Left Sidebar: Session Management & Resume */}
        <aside className="lg:w-80 flex-shrink-0 space-y-lg">
          <div className="bg-surface-container-lowest rounded-xl p-lg border border-outline-variant/30 shadow-sm">
            <h3 className="font-h3 text-h3 mb-md">Preparation Context</h3>
            <div className="space-y-md">
              <div>
                <label className="font-label-sm text-label-sm text-on-surface-variant block mb-sm uppercase tracking-wider">Your Resume</label>
                <div className="relative">
                  <input 
                    type="file" 
                    onChange={handleResumeUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer z-10" 
                    accept=".pdf,.doc,.docx"
                  />
                  <div className={`p-md rounded-lg border-2 border-dashed transition-all flex flex-col items-center justify-center text-center ${resumeFile ? 'border-primary bg-primary/5' : 'border-outline-variant hover:border-primary'}`}>
                    <span className="material-symbols-outlined text-primary mb-xs">{resumeFile ? 'task_alt' : 'upload_file'}</span>
                    <p className="font-label-sm text-label-sm font-bold">{resumeFile ? resumeFile.name : 'Upload Resume'}</p>
                    <p className="text-[10px] text-on-surface-variant mt-1">PDF, DOC (Max 5MB)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-xl p-lg border border-outline-variant/30 shadow-sm">
            <h3 className="font-h3 text-h3 mb-md">Recent Sessions</h3>
            <div className="space-y-sm">
              <div className="p-sm rounded-lg hover:bg-surface-container-low cursor-pointer border border-transparent hover:border-outline-variant/30 transition-all">
                <p className="font-label-md text-label-md">Google SDE-1</p>
                <p className="text-[10px] text-on-surface-variant">2 hours ago • 8 Questions</p>
              </div>
              <div className="p-sm rounded-lg hover:bg-surface-container-low cursor-pointer border border-transparent hover:border-outline-variant/30 transition-all">
                <p className="font-label-md text-label-md">Meta Product Eng</p>
                <p className="text-[10px] text-on-surface-variant">Yesterday • 12 Questions</p>
              </div>
            </div>
            <button className="w-full mt-md py-sm text-primary font-label-sm hover:underline">View All History</button>
          </div>
        </aside>

        {/* Main Workspace */}
        <div className="flex-grow flex flex-col gap-lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-lg">
            {/* Input Area */}
            <section className="md:col-span-5">
              <div className="bg-surface-container-lowest p-lg rounded-xl border border-outline-variant/30 shadow-sm h-full flex flex-col">
                <div className="flex items-center gap-sm mb-md">
                  <span className="material-symbols-outlined text-primary">description</span>
                  <h2 className="font-h3 text-h3">Job Description</h2>
                </div>
                <textarea 
                  value={jd}
                  onChange={(e) => setJd(e.target.value)}
                  className="flex-grow w-full min-h-[300px] bg-surface-container-low border border-outline-variant rounded-lg p-md font-body-md focus:ring-2 focus:ring-primary outline-none transition-all resize-none" 
                  placeholder="Paste the target job description here..."
                ></textarea>
                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="w-full mt-lg bg-primary text-on-primary font-label-md text-label-md py-xl rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-sm disabled:opacity-50"
                >
                  <span className="material-symbols-outlined">{isGenerating ? 'sync' : 'auto_awesome'}</span>
                  {isGenerating ? 'Generating...' : 'Generate Mock Interview'}
                </button>
              </div>
            </section>

            {/* Questions List */}
            <section className="md:col-span-7">
              <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/30 shadow-sm flex flex-col h-full min-h-[500px]">
                <div className="p-lg border-b border-outline-variant/30 flex justify-between items-center">
                  <h2 className="font-h3 text-h3">Interview Questions</h2>
                  <span className="px-3 py-1 bg-tertiary/10 text-tertiary font-bold text-[10px] rounded-full uppercase tracking-tighter">{aiQuestions.length} READY</span>
                </div>
                <div className="p-md space-y-md overflow-y-auto max-h-[500px] custom-scrollbar">
                  {aiQuestions.length > 0 ? (
                    aiQuestions.map((q, idx) => (
                      <div 
                        key={idx}
                        onClick={() => {setSelectedQuestion(q); setFeedback('');}}
                        className={`group border rounded-xl p-md transition-all cursor-pointer ${selectedQuestion === q ? 'border-primary bg-primary/5 ring-1 ring-primary/20' : 'bg-surface hover:border-primary border-outline-variant/50 shadow-sm'}`}
                      >
                        <div className="flex items-start gap-md">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${q.difficulty === 'Hard' ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-green-600'}`}>
                            <span className="material-symbols-outlined text-sm">psychology</span>
                          </div>
                          <div>
                            <p className="font-label-md text-on-surface font-bold mb-xs leading-tight">{q.question}</p>
                            <div className="flex gap-sm">
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${q.difficulty === 'Hard' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>{q.difficulty}</span>
                              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">{q.category}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full py-20 text-on-surface-variant opacity-60">
                      <span className="material-symbols-outlined text-6xl mb-md">smart_toy</span>
                      <p className="font-body-md">Analyze a JD to generate questions</p>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* Practice Workspace */}
          {selectedQuestion && (
            <section className="bg-surface-container-lowest rounded-2xl border border-primary/20 shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="p-lg bg-primary/5 border-b border-primary/10 flex items-center gap-sm">
                <span className="material-symbols-outlined text-primary">edit_note</span>
                <h3 className="font-h3 text-h3 text-primary">Practice Workspace</h3>
              </div>
              <div className="p-lg flex flex-col md:flex-row gap-lg">
                <div className="flex-grow space-y-md">
                  <div className="p-md bg-surface-container-low rounded-xl border border-outline-variant/30">
                    <p className="font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">Current Question</p>
                    <p className="font-h3 text-h3 leading-snug">{selectedQuestion.question}</p>
                  </div>
                  <textarea 
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    className="w-full h-48 bg-surface-container-low border border-outline-variant rounded-xl p-lg font-body-md focus:ring-2 focus:ring-primary outline-none transition-all resize-none shadow-inner" 
                    placeholder="Structure your answer here (e.g. STAR method)..."
                  ></textarea>
                  
                  {feedback && (
                    <div className="p-lg bg-blue-50 border border-blue-100 rounded-xl">
                      <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                        <span className="material-symbols-outlined text-xl">auto_awesome</span> AI Feedback & Insights
                      </h4>
                      <div className="text-slate-700 text-sm whitespace-pre-wrap leading-relaxed">{feedback}</div>
                    </div>
                  )}
                </div>
                <div className="md:w-72 shrink-0 flex flex-col gap-md justify-end pb-1">
                  <button 
                    onClick={handleReview}
                    disabled={isReviewing || !answer}
                    className="w-full bg-primary text-on-primary font-label-md text-label-md py-xl rounded-xl hover:shadow-xl transition-all flex items-center justify-center gap-sm disabled:opacity-50"
                  >
                    <span className="material-symbols-outlined">{isReviewing ? 'sync' : 'reviews'}</span>
                    {isReviewing ? 'Get AI Feedback' : 'Analyze Answer'}
                  </button>
                  <p className="text-[10px] text-center text-on-surface-variant">The AI will evaluate your technical depth and communication skills.</p>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </main>
  );
};

export default AIPrep;
