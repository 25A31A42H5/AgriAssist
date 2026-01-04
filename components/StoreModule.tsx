
import React, { useState, useMemo } from 'react';
import { STORE_PRODUCTS } from '../services/data';

const StoreModule: React.FC<{ onClose: () => void; t: any }> = ({ onClose, t }) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [cartCount, setCartCount] = useState(0);
  const [orderConfirm, setOrderConfirm] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return STORE_PRODUCTS.filter(p => 
      (filter === 'All' || p.category === filter) &&
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, filter]);

  const categories = ['All', 'Fertilizers', 'Seeds', 'Grains', 'Vegetables', 'Equipment', 'Irrigation', 'Manure'];
  
  const quickLinks = [
    { name: 'PM-KISAN Benefits', url: '#', icon: '👤' },
    { name: 'Seed Subsidy Status', url: '#', icon: '🌱' },
    { name: 'Soil Health Card', url: '#', icon: '🧪' },
    { name: 'Kisan Credit Card', url: '#', icon: '💳' }
  ];

  const handleAddToCart = (name: string) => {
    setCartCount(prev => prev + 1);
    setOrderConfirm(name);
    setTimeout(() => setOrderConfirm(null), 3000);
  };

  return (
    <div className="fixed inset-0 z-[120] bg-white flex flex-col h-screen overflow-hidden">
      
      {/* Toast Notification */}
      {orderConfirm && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[200] bg-slate-900 text-white px-8 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-slide-up">
          <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          <span className="text-sm font-bold">Added {orderConfirm} to your cart!</span>
        </div>
      )}

      {/* Amazon-Style Header */}
      <header className="bg-[#131921] text-white py-3 px-6 flex items-center gap-6 flex-shrink-0 z-30">
        <div className="flex items-center gap-2 cursor-pointer" onClick={onClose}>
          <div className="bg-emerald-600 p-2 rounded-lg">
             <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
          <span className="text-xl font-bold tracking-tight">AgriStore<span className="text-emerald-500 text-sm">.gov</span></span>
        </div>

        {/* Global Search */}
        <div className="flex-1 flex max-w-3xl">
          <div className="bg-slate-100 px-4 flex items-center rounded-l-md text-slate-600 text-xs font-bold border-r border-slate-300 cursor-pointer hover:bg-slate-200 whitespace-nowrap">
            {t.all} {t.categories}
          </div>
          <input 
            type="text" 
            placeholder={t.search} 
            className="flex-1 py-2.5 px-4 outline-none text-slate-900 font-medium"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="bg-emerald-500 hover:bg-emerald-600 px-6 py-2 rounded-r-md transition-colors">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </button>
        </div>

        <div className="flex items-center gap-8 text-sm font-bold">
          <div className="hidden md:flex flex-col">
             <span className="text-[10px] font-normal text-slate-400">Account & Subsidy</span>
             <span>Account</span>
          </div>
          <div className="relative flex items-end gap-1 cursor-pointer group">
             <span className="absolute -top-1 right-0 bg-emerald-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center border border-[#131921]">{cartCount}</span>
             <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
          </div>
        </div>

        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition-all">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </header>

      <div className="flex-1 flex overflow-hidden">
        
        {/* Amazon-Style Sidebar */}
        <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col p-6 overflow-y-auto flex-shrink-0">
          <div className="space-y-8">
            <section>
              <h3 className="text-xs font-bold text-slate-900 mb-4 uppercase tracking-wider">{t.categories}</h3>
              <div className="space-y-1">
                {categories.map(c => (
                  <button 
                    key={c} onClick={() => setFilter(c)}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm transition-all flex items-center justify-between ${
                      filter === c ? 'bg-emerald-50 text-emerald-700 font-bold' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {c === 'All' ? t.all : c}
                    <span className="text-[10px] opacity-40">{STORE_PRODUCTS.filter(p => c === 'All' || p.category === c).length}</span>
                  </button>
                ))}
              </div>
            </section>
          </div>
        </aside>

        {/* Main Product Feed */}
        <main className="flex-1 overflow-y-auto bg-slate-100 custom-scrollbar">
          <div className="px-8 py-8">
            <div className="mb-6 flex justify-between items-center">
               <h2 className="text-xl font-bold text-slate-900">{t.recommended}</h2>
               <span className="text-sm text-slate-500 font-medium">Showing {filtered.length} results</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
              {filtered.map(p => (
                <div key={p.id} className="bg-white border border-slate-200 rounded-lg hover:shadow-xl transition-shadow flex flex-col group">
                  <div className="aspect-[1/1] p-6 bg-slate-50 relative overflow-hidden flex items-center justify-center">
                    <img src={p.image} className="max-w-full max-h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-700" alt={p.name} />
                    <div className="absolute top-3 left-3">
                       <div className="bg-emerald-600 text-white px-2.5 py-1 rounded text-[9px] font-black uppercase shadow-lg border border-white/20">
                          {p.subsidy}
                       </div>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-sm font-medium text-slate-900 hover:text-emerald-600 cursor-pointer transition-colors line-clamp-2 mb-3 h-10 leading-snug">
                       {p.name}
                    </h3>

                    <div className="mt-auto pt-4 flex flex-col gap-3">
                      <div className="flex flex-col">
                        <div className="flex items-baseline gap-2">
                           <span className="text-2xl font-bold text-slate-900">₹{p.price.toLocaleString()}</span>
                           <span className="text-xs text-slate-400 line-through">{t.mrp}: ₹{p.marketPrice.toLocaleString()}</span>
                        </div>
                        <p className="text-[10px] font-bold text-emerald-600 uppercase">{t.save} ₹{(p.marketPrice - p.price).toLocaleString()}</p>
                      </div>

                      <button 
                        onClick={() => handleAddToCart(p.name)}
                        className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-slate-900 py-2.5 rounded-full text-xs font-bold shadow-sm transition-all active:scale-95 border border-[#fcd200]"
                      >
                        {t.addToCart}
                      </button>
                      <button className="w-full bg-[#ffa41c] hover:bg-[#fa8900] text-white py-2.5 rounded-full text-xs font-bold shadow-sm transition-all active:scale-95 border border-[#ee9200]">
                        {t.buyNow}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Amazon-Style Footer */}
          <footer className="mt-auto">
             <div className="bg-[#37475a] hover:bg-[#485769] py-4 text-center text-white text-xs font-bold cursor-pointer transition-colors">
                {t.backToTop}
             </div>
             <div className="bg-[#232f3e] text-white px-8 py-12 flex flex-col items-center">
                <div className="border-t border-slate-700 w-full pt-10 flex flex-col items-center gap-6">
                   <div className="flex items-center gap-2">
                      <div className="bg-emerald-600 p-1.5 rounded-md">
                         <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                      </div>
                      <span className="font-black text-lg">AgriStore<span className="text-emerald-500">.gov</span></span>
                   </div>
                </div>
             </div>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default StoreModule;
