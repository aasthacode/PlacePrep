import React, { useState } from 'react';
import useAppStore from '../store/useAppStore';

const Aptitude = () => {
  const { activeAptitudeTopic, setActiveAptitudeTopic, aptitudeQuestions } = useAppStore();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const topics = [
    { id: 'quant', name: 'Quantitative', icon: 'calculate', description: 'Math, Algebra, Geometry, and Arithmetic' },
    { id: 'logical', name: 'Logical Reasoning', icon: 'psychology', description: 'Puzzles, Series, and Pattern Recognition' },
    { id: 'verbal', name: 'Verbal Ability', icon: 'translate', description: 'Grammar, Comprehension, and Vocabulary' }
  ];

  const filteredQuestions = aptitudeQuestions.filter(q => q.topic === activeAptitudeTopic || (activeAptitudeTopic === 'Logical Reasoning' && q.topic === 'Logical'));
  const currentQuestion = filteredQuestions[currentQuestionIndex];

  const handleAnswerSelect = (option) => {
    setSelectedAnswers({ ...selectedAnswers, [currentQuestionIndex]: option });
  };

  if (!activeAptitudeTopic) {
    return (
      <main className="max-w-[1280px] mx-auto px-6 py-12 flex flex-col items-center justify-center min-h-[70vh]">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-on-surface mb-4">Aptitude Assessment</h1>
          <p className="text-lg text-on-surface-variant max-w-lg mx-auto">Select a section to begin your timed mock assessment. Each section contains high-quality industry-standard questions.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {topics.map(topic => (
            <div 
              key={topic.id}
              onClick={() => setActiveAptitudeTopic(topic.name)}
              className="bg-surface-container-lowest rounded-3xl p-8 border border-outline-variant/30 shadow-sm hover:border-primary hover:shadow-2xl transition-all cursor-pointer group text-center"
            >
              <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-8 group-hover:bg-primary group-hover:text-on-primary transition-all">
                <span className="material-symbols-outlined text-4xl">{topic.icon}</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">{topic.name}</h3>
              <p className="text-on-surface-variant mb-8">{topic.description}</p>
              <button className="w-full py-4 rounded-2xl bg-surface-container-high font-bold text-on-surface group-hover:bg-primary group-hover:text-on-primary transition-all">
                Start Test
              </button>
            </div>
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="flex-grow max-w-[1280px] mx-auto w-full px-6 py-12 flex flex-col gap-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => { setActiveAptitudeTopic(null); setCurrentQuestionIndex(0); }}
            className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container-low transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Industry Standard Mock Test • Professional Tier</p>
          </div>
        </div>
        
        <div className="flex items-center gap-lg bg-surface-container-lowest px-xl py-md rounded-2xl shadow-sm border border-outline-variant/30">
          <div className="flex items-center gap-sm">
            <span className="material-symbols-outlined text-primary">timer</span>
            <span className="font-h3 text-h3 text-primary tabular-nums">24:45</span>
          </div>
          <div className="h-10 w-px bg-outline-variant/30"></div>
          <div>
            <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Progress</p>
            <p className="font-label-md text-label-md text-on-surface font-bold">
              Q{currentQuestionIndex + 1} of {filteredQuestions.length}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
        <div className="lg:col-span-8 flex flex-col gap-lg">
          {currentQuestion ? (
            <div className="bg-surface-container-lowest p-xl rounded-3xl shadow-sm border border-outline-variant/30 min-h-[400px]">
              <div className="mb-xl">
                <span className="font-label-sm text-label-sm bg-primary/10 text-primary px-lg py-sm rounded-full inline-block mb-lg">Question {currentQuestion.id} • Professional</span>
                <h2 className="font-h2 text-h2 text-on-surface leading-snug">
                  {currentQuestion.question}
                </h2>
              </div>
              
              <div className="space-y-md">
                {currentQuestion.options.map((option, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isSelected = selectedAnswers[currentQuestionIndex] === option;
                  return (
                    <button 
                      key={idx}
                      onClick={() => handleAnswerSelect(option)}
                      className={`w-full flex items-center p-xl rounded-2xl border-2 transition-all group ${isSelected ? 'border-primary bg-primary/5' : 'border-outline-variant/30 hover:border-primary/50 bg-surface'}`}
                    >
                      <span className={`w-10 h-10 flex items-center justify-center rounded-full font-bold mr-lg transition-colors ${isSelected ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface-variant'}`}>{letter}</span>
                      <span className={`font-body-lg text-body-lg text-left ${isSelected ? 'font-bold text-primary' : 'text-on-surface'}`}>{option}</span>
                      {isSelected && <span className="material-symbols-outlined ml-auto text-primary">check_circle</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="p-20 text-center bg-surface-container-low rounded-3xl">Loading questions...</div>
          )}
          
          <div className="flex items-center justify-between">
            <button 
              disabled={currentQuestionIndex === 0}
              onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
              className="flex items-center gap-sm px-xl py-lg rounded-2xl font-label-md text-secondary border border-outline-variant/50 hover:bg-surface-container-low transition-all disabled:opacity-30"
            >
              <span className="material-symbols-outlined">arrow_back</span> Previous
            </button>
            <div className="flex gap-md">
              <button 
                onClick={() => setCurrentQuestionIndex(prev => (prev + 1) % filteredQuestions.length)}
                className="flex items-center gap-sm px-3xl py-lg rounded-2xl font-label-md bg-primary text-on-primary shadow-xl shadow-primary/20 hover:brightness-110 transition-all active:scale-95"
              >
                Save & Next <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 flex flex-col gap-lg sticky top-24">
          <div className="bg-surface-container-lowest p-xl rounded-3xl shadow-sm border border-outline-variant/30">
            <h3 className="font-h3 text-h3 mb-xl">Question Palette</h3>
            <div className="grid grid-cols-5 gap-md">
              {filteredQuestions.map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => setCurrentQuestionIndex(i)}
                  className={`aspect-square flex items-center justify-center rounded-xl font-bold transition-all ${currentQuestionIndex === i ? 'ring-4 ring-primary/20 bg-primary text-on-primary scale-110 shadow-lg' : selectedAnswers[i] ? 'bg-green-500 text-white' : 'bg-surface-container-high text-on-surface-variant hover:bg-outline-variant/50'}`}
                >
                  {i + 1 < 10 ? `0${i + 1}` : i + 1}
                </button>
              ))}
            </div>
          </div>
          <div className="bg-primary p-xl rounded-3xl text-on-primary shadow-2xl shadow-primary/30">
            <h4 className="font-h3 text-h3 mb-sm">Ready to Finish?</h4>
            <p className="font-body-sm text-body-sm mb-xl opacity-80">Make sure to review your flagged questions before final submission.</p>
            <button 
              onClick={() => alert('Assessment submitted! Your score will be generated soon.')}
              className="w-full bg-on-primary text-primary font-bold py-xl rounded-2xl shadow-lg hover:bg-surface transition-all"
            >
              Finish Assessment
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Aptitude;
