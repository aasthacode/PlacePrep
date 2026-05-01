import { Link } from 'react-router-dom';

import useAppStore from '../store/useAppStore';

const Header = ({ toggleDarkMode }) => {
  const { isAuthenticated, logout } = useAppStore();

  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm sticky top-0 z-50 transition-colors duration-200">
      <div className="flex items-center justify-between px-8 max-w-[1280px] mx-auto w-full h-16">
        <div className="flex items-center gap-8">
          <span className="text-2xl font-black tracking-tight text-blue-600 dark:text-blue-400">PlacePrep</span>
          {isAuthenticated && (
            <nav className="hidden md:flex gap-6">
              <Link className="text-slate-600 dark:text-slate-400 font-medium pb-5 pt-5 hover:text-blue-500 dark:hover:text-blue-300 transition-colors duration-150 font-label-md text-label-md" to="/">Dashboard</Link>
              <Link className="text-slate-600 dark:text-slate-400 font-medium pb-5 pt-5 hover:text-blue-500 dark:hover:text-blue-300 transition-colors duration-150 font-label-md text-label-md" to="/dsa">DSA Tracker</Link>
              <Link className="text-slate-600 dark:text-slate-400 font-medium pb-5 pt-5 hover:text-blue-500 dark:hover:text-blue-300 transition-colors duration-150 font-label-md text-label-md" to="/pipeline">Company Pipeline</Link>
              <Link className="text-slate-600 dark:text-slate-400 font-medium pb-5 pt-5 hover:text-blue-500 dark:hover:text-blue-300 transition-colors duration-150 font-label-md text-label-md" to="/aptitude">Aptitude</Link>
              <Link className="text-slate-600 dark:text-slate-400 font-medium pb-5 pt-5 hover:text-blue-500 dark:hover:text-blue-300 transition-colors duration-150 font-label-md text-label-md" to="/ai-prep">AI Prep</Link>
              <Link className="text-slate-600 dark:text-slate-400 font-medium pb-5 pt-5 hover:text-blue-500 dark:hover:text-blue-300 transition-colors duration-150 font-label-md text-label-md" to="/study-plan">Study Plan</Link>
            </nav>
          )}
        </div>
        <div className="flex items-center gap-4">
          <button 
            className="p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-transform active:scale-95" 
            onClick={toggleDarkMode}
          >
            <span className="material-symbols-outlined" data-icon="dark_mode">dark_mode</span>
          </button>
          {isAuthenticated && (
            <div className="flex items-center gap-4">
              <button onClick={logout} className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">
                Logout
              </button>
              <Link to="/profile" className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 text-primary hover:bg-primary hover:text-on-primary transition-all">
                <span className="material-symbols-outlined">person</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
