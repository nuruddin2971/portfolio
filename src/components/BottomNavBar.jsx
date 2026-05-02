import React from 'react';

const BottomNavBar = () => {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center py-3 px-4 md:hidden bg-slate-950/90 backdrop-blur-2xl rounded-t-2xl border-t border-white/10 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
      <div className="flex flex-col items-center justify-center text-blue-400 bg-blue-500/10 rounded-xl p-2 active:scale-90 transition-all duration-300">
        <span className="material-symbols-outlined">home</span>
        <span className="font-['Space_Grotesk'] text-[10px] uppercase tracking-widest mt-1">Home</span>
      </div>
      <div className="flex flex-col items-center justify-center text-slate-500 p-2 hover:bg-white/5 active:scale-90 transition-all duration-300">
        <span className="material-symbols-outlined">person</span>
        <span className="font-['Space_Grotesk'] text-[10px] uppercase tracking-widest mt-1">About</span>
      </div>
      <div className="flex flex-col items-center justify-center text-slate-500 p-2 hover:bg-white/5 active:scale-90 transition-all duration-300">
        <span className="material-symbols-outlined">tactic</span>
        <span className="font-['Space_Grotesk'] text-[10px] uppercase tracking-widest mt-1">Work</span>
      </div>
      <div className="flex flex-col items-center justify-center text-slate-500 p-2 hover:bg-white/5 active:scale-90 transition-all duration-300">
        <span className="material-symbols-outlined">mail</span>
        <span className="font-['Space_Grotesk'] text-[10px] uppercase tracking-widest mt-1">Contact</span>
      </div>
    </nav>
  );
};

export default BottomNavBar;
