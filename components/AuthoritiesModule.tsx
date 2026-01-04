
import React from 'react';
import { LOCAL_AUTHORITIES } from '../services/data';

// Fix: Add missing 't' prop to component definition
const AuthoritiesModule: React.FC<{ onClose: () => void; t: any }> = ({ onClose, t }) => {
  return (
    <div className="fixed inset-0 z-[120] bg-slate-900/60 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-[3rem] overflow-hidden flex flex-col shadow-2xl border border-emerald-100">
        <div className="p-10 border-b border-emerald-50 flex items-center justify-between bg-emerald-50/10">
          <div>
            {/* Fix: Use translation for title */}
            <h2 className="text-3xl font-black text-slate-900 leading-none mb-2">{t.authorities}</h2>
            <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Local Agriculture Officers & Helpdesks</p>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-emerald-100 rounded-full transition-all">
            <svg className="w-8 h-8 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-10 space-y-6 max-h-[60vh] overflow-y-auto custom-scrollbar bg-slate-50/30">
          {LOCAL_AUTHORITIES.map(auth => (
            <div key={auth.id} className="flex items-center gap-6 p-6 bg-white rounded-3xl border border-slate-100 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/5 transition-all group">
              <div className="w-16 h-16 rounded-2xl bg-emerald-700 flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-black text-slate-900">{auth.name}</h3>
                <p className="text-[10px] font-black text-emerald-600 uppercase mb-1 tracking-widest">{auth.role}</p>
                <div className="flex items-center gap-2">
                   <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{auth.dept}</span>
                </div>
              </div>
              <a 
                href={`tel:${auth.phone}`}
                className="bg-emerald-100 text-emerald-700 p-5 rounded-2xl hover:bg-emerald-600 hover:text-white transition-all shadow-md active:scale-90 flex items-center justify-center"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 004.812 4.812l.774-1.548a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </a>
            </div>
          ))}
        </div>
        
        <div className="p-8 bg-slate-900 text-white flex items-center justify-between gap-4">
           <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
             <p className="text-[9px] font-black uppercase tracking-[0.2em] opacity-80">Sync with local block office active</p>
           </div>
           <p className="text-[9px] font-medium text-slate-500 italic">Dummy contacts for regional demo</p>
        </div>
      </div>
    </div>
  );
};

export default AuthoritiesModule;
