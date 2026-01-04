
import React from 'react';

export interface InboxMessage {
  id: string;
  title: string;
  content: string;
  timestamp: number;
  priority?: string;
  read: boolean;
}

interface InboxModuleProps {
  messages: InboxMessage[];
  onClose: () => void;
  onMarkRead: (id: string) => void;
  onDelete: (id: string) => void;
  // Fix: Add missing translation prop
  t: any;
}

const InboxModule: React.FC<InboxModuleProps> = ({ messages, onClose, onMarkRead, onDelete, t }) => {
  return (
    <div className="fixed inset-0 z-[120] bg-slate-900/60 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-3xl h-[80vh] rounded-[3rem] overflow-hidden flex flex-col shadow-2xl border border-emerald-100">
        <div className="p-10 border-b border-emerald-50 flex items-center justify-between bg-emerald-50/20">
          <div>
            {/* Fix: Use translation for title */}
            <h2 className="text-3xl font-black text-emerald-900 tracking-tight">{t.inbox}</h2>
            <p className="text-sm text-emerald-600 font-bold uppercase tracking-widest mt-1">Archived Conversations & Urgent Alerts</p>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-emerald-100 rounded-full transition-all">
            <svg className="w-8 h-8 text-emerald-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50 custom-scrollbar">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center opacity-30 text-center">
              <div className="bg-emerald-100 p-8 rounded-full mb-6">
                <svg className="w-20 h-20 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-2xl font-black text-emerald-900">Your inbox is clean</p>
              <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mt-2">Saved advice and alerts will appear here</p>
            </div>
          ) : (
            messages.sort((a, b) => b.timestamp - a.timestamp).map(msg => (
              <div 
                key={msg.id} 
                className={`p-8 rounded-[2rem] border-2 transition-all cursor-pointer relative group ${
                  msg.read ? 'bg-white border-slate-100 shadow-sm' : 'bg-white border-emerald-500 shadow-xl ring-4 ring-emerald-500/5'
                }`}
                onClick={() => onMarkRead(msg.id)}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    {!msg.read && <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />}
                    <h3 className={`font-black text-xl leading-none ${msg.read ? 'text-slate-700' : 'text-emerald-900'}`}>{msg.title}</h3>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      {new Date(msg.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })} • {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); onDelete(msg.id); }}
                      className="p-2 text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap font-medium">
                  {msg.content}
                </div>
                
                {!msg.read && (
                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full">New Expert Advice</span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default InboxModule;
