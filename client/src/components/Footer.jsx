const Footer = () => {
  return (
    <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 mt-2xl transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto py-8 px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-lg font-bold text-slate-900 dark:text-slate-100 font-h3">PlacePrep</span>
          <p className="font-['Inter'] text-xs text-slate-500 dark:text-slate-500">© 2024 PlacePrep. All rights reserved.</p>
        </div>
        <div className="flex gap-6">
          <a className="font-['Inter'] text-xs text-slate-500 dark:text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors" href="#">Privacy Policy</a>
          <a className="font-['Inter'] text-xs text-slate-500 dark:text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors" href="#">Terms of Service</a>
          <a className="font-['Inter'] text-xs text-slate-500 dark:text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors" href="#">Help Center</a>
          <a className="font-['Inter'] text-xs text-slate-500 dark:text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors" href="#">Feedback</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
