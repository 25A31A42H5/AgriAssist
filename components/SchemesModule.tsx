
import React from 'react';
import { GOVT_SCHEMES } from '../services/data';

// Fix: Add missing 't' prop to component definition
const SchemesModule: React.FC<{ onClose: () => void; t: any }> = ({ onClose, t }) => {
  return (
    <div className="fixed inset-0 z-[120] bg-slate-900/60 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl border border-amber-100">
        <div className="p-8 border-b border-amber-50 flex items-center justify-between bg-amber-50/20">
          <div>
            <h2 className="text-2xl font-black text-slate-900 leading-none mb-2">Govt. Schemes & Benefits</h2>
            <p className="text-sm font-bold text-amber-600 uppercase tracking-widest">Active Farmer Support Programs</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-amber-100 rounded-full transition-all">
            <svg className="w-8 h-8 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-8 space-y-4 max-h-[60vh] overflow-y-auto custom-scrollbar">
          {GOVT_SCHEMES.map(scheme => (
            <div key={scheme.id} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-amber-200 transition-all group">
              <div className="flex items-center gap-4 mb-3">
                 <div className="w-10 h-10 rounded-full bg-amber-600 flex items-center justify-center text-white font-black text-xs shadow-lg">
                    {scheme.id}
                 </div>
                 <h3 className="text-lg font-black text-slate-900 group-hover:text-amber-700 transition-colors">{scheme.name}</h3>
              </div>
              <p className="text-sm text-slate-600 font-medium leading-relaxed ml-14">
                {scheme.description}
              </p>
              <div className="mt-4 flex justify-end">
                <button className="text-[10px] font-black uppercase text-amber-600 tracking-widest hover:underline">Apply for Benefits →</button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="p-8 bg-slate-900 text-white text-center">
           <p className="text-xs font-bold opacity-70">Always check with your local Gram Panchayat or Mandi for eligibility details.</p>
        </div>
      </div>
    </div>
  );
};

export default SchemesModule;
