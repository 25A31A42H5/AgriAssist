
import React, { useState } from 'react';

interface NewsModuleProps {
  onClose: () => void;
  t: any;
  articles: any[];
}

const NewsModule: React.FC<NewsModuleProps> = ({ onClose, t, articles }) => {
  const [filter, setFilter] = useState('All');
  
  const categories = ['All', ...new Set(articles.map(n => n.category))];
  const filtered = articles.filter(n => filter === 'All' || n.category === filter);

  return (
    <div className="fixed inset-0 z-[120] bg-slate-900/60 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-3xl h-[85vh] rounded-[3.5rem] overflow-hidden flex flex-col shadow-2xl border border-emerald-100">
        <div className="p-10 border-b border-emerald-50 flex items-center justify-between bg-emerald-50/20">
          <div>
            <h2 className="text-3xl font-black text-emerald-900 tracking-tight">{t.news}</h2>
            <p className="text-sm text-emerald-600 font-bold uppercase tracking-widest mt-1">Live Intelligence Feed</p>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-emerald-100 rounded-full transition-all">
            <svg className="w-8 h-8 text-emerald-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-10 py-6 bg-white border-b border-slate-100">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(cat => (
              <button 
                key={cat} 
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  filter === cat ? 'bg-emerald-700 text-white shadow-lg shadow-emerald-900/10' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                }`}
              >
                {cat === 'All' ? t.all : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-10 space-y-6 bg-slate-50/50 custom-scrollbar">
          {filtered.map(article => (
            <div 
              key={article.id} 
              className={`p-8 rounded-[2.5rem] border-2 bg-white transition-all relative group flex flex-col gap-4 shadow-sm hover:shadow-xl hover:-translate-y-1 duration-300 ${
                article.priority === 'high' ? 'border-red-100' : 'border-slate-100'
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                      article.priority === 'high' ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'
                    }`}>
                      {article.category} Alert
                    </span>
                    <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">{article.date}</span>
                  </div>
                  <h3 className="font-black text-xl text-slate-900 mt-2 leading-tight tracking-tight">{article.title}</h3>
                </div>
                {article.priority === 'high' && (
                  <div className="bg-red-500 w-3 h-3 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                )}
              </div>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">{article.snippet}</p>
              <div className="flex justify-end pt-4 mt-2 border-t border-slate-50">
                 <button className="text-[10px] font-black uppercase text-emerald-700 tracking-widest hover:underline">Read Analysis →</button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="px-10 py-6 bg-emerald-900 text-white flex items-center justify-between">
           <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest">Feed Status: Live</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default NewsModule;
