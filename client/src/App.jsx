import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard';
import DSATracker from './pages/DSATracker';
import CompanyPipeline from './pages/CompanyPipeline';
import Aptitude from './pages/Aptitude';
import AIPrep from './pages/AIPrep';
import Profile from './pages/Profile';
import StudyPlan from './pages/StudyPlan';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import useAppStore from './store/useAppStore';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const { checkAuth } = useAppStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <Router>
      <div className="bg-background text-on-background antialiased min-h-screen flex flex-col transition-colors duration-200">
        <Header toggleDarkMode={toggleDarkMode} />
        
        <div className="flex-grow">
          <Routes>
            <Route path="/login" element={<Login />} />
            
            <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/dsa" element={<ProtectedRoute><DSATracker /></ProtectedRoute>} />
            <Route path="/pipeline" element={<ProtectedRoute><CompanyPipeline /></ProtectedRoute>} />
            <Route path="/aptitude" element={<ProtectedRoute><Aptitude /></ProtectedRoute>} />
            <Route path="/ai-prep" element={<ProtectedRoute><AIPrep /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/study-plan" element={<ProtectedRoute><StudyPlan /></ProtectedRoute>} />
            
            <Route path="*" element={<div className="text-center p-8">Work in progress...</div>} />
          </Routes>
        </div>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
