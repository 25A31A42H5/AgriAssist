
import React, { useState } from 'react';
import { FORECAST_24H, STORE_PRODUCTS } from '../services/data';

export const StoreCard: React.FC<{ onClick: () => void; t: any }> = ({ onClick, t }) => {
  const featured = STORE_PRODUCTS.slice(0, 3);
  return (
    <div className="bg-white rounded-[2.5rem] p-8 border border-emerald-100 shadow-xl shadow-emerald-50/50 flex flex-col gap-6 h-full group hover:border-emerald-300 transition-all cursor-pointer" onClick={onClick}>
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-1">
          <h3 className="font-black text-emerald-900 text-xs uppercase tracking-[0.2em]">{t.marketplace}</h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase">DIRECT GOVT. SUPPLIES</p>
        </div>
        <div className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-[9px] font-black uppercase">
          UP TO 50% OFF
        </div>
      </div>

      <div className="flex -space-x-4">
        {featured.map((p, i) => (
          <div key={p.id} className="w-16 h-16 rounded-2xl border-4 border-white overflow-hidden shadow-lg transition-transform group-hover:translate-x-2" style={{ zIndex: 3 - i }}>
            <img src={p.image} className="w-full h-full object-cover" alt="" />
          </div>
        ))}
        <div className="w-16 h-16 rounded-2xl border-4 border-white bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-400 shadow-lg z-0">
          +{STORE_PRODUCTS.length - 3}
        </div>
      </div>

      <div>
        <p className="text-xs font-bold text-slate-600 mb-4 line-clamp-2">Purchase IFFCO Urea, Hybrid Seeds, and specialized tools at subsidized rates.</p>
        <button className="w-full bg-emerald-700 text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest group-hover:bg-emerald-800 transition-all">
          {t.marketplace}
        </button>
      </div>
    </div>
  );
};

export const MarketPriceList: React.FC<{ t: any; commodities: any[] }> = ({ t, commodities }) => {
  const [search, setSearch] = useState('');
  const [activeCat, setActiveCat] = useState('All');

  const categories = ['All', ...new Set(commodities.map(c => c.category))];
  
  const filtered = commodities.filter(c => 
    (activeCat === 'All' || c.category === activeCat) &&
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white rounded-[2.5rem] p-8 border border-emerald-100 shadow-xl shadow-emerald-50/50 flex flex-col gap-6 h-full">
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-1">
          <h3 className="font-black text-emerald-900 text-xs uppercase tracking-[0.2em]">{t.mandi}</h3>
          <p className="text-[10px] font-bold text-slate-400 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            REAL-TIME DATA FEED
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="relative">
          <input 
            type="text" 
            placeholder={t.search} 
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white transition-all text-xs font-bold"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map(cat => (
            <button 
              key={cat} 
              onClick={() => setActiveCat(cat)}
              className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                activeCat === cat ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
              }`}
            >
              {cat === 'All' ? t.all : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-3">
        {filtered.length > 0 ? filtered.map((c) => (
          <div key={c.id} className="flex items-center justify-between p-4 bg-slate-50/80 rounded-2xl hover:bg-emerald-50 transition-all border-2 border-transparent hover:border-emerald-200 group">
            <div className="flex items-center gap-4">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black transition-transform group-hover:scale-110 ${
                c.trend === 'up' ? 'bg-emerald-100 text-emerald-700' : c.trend === 'down' ? 'bg-red-100 text-red-700' : 'bg-slate-200 text-slate-600'
              }`}>
                {c.trend === 'up' ? '↑' : c.trend === 'down' ? '↓' : '→'}
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-black text-slate-800">{c.name}</span>
                <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{c.category}</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-sm font-black text-slate-900 block">{c.price}</span>
              <span className={`text-[8px] font-bold uppercase ${c.trend === 'up' ? 'text-emerald-500' : 'text-red-400'}`}>
                {c.trend === 'up' ? '+2.4%' : c.trend === 'down' ? '-1.8%' : 'Stable'}
              </span>
            </div>
          </div>
        )) : (
          <div className="text-center py-10 opacity-30 text-xs font-bold italic">No results</div>
        )}
      </div>
    </div>
  );
};

export const WeatherCard: React.FC<{ temp: string; condition: string; t: any }> = ({ temp, condition, t }) => (
  <div className="bg-[#0f172a] p-8 rounded-[2.5rem] text-white shadow-2xl flex flex-col gap-8 relative overflow-hidden group">
    <div className="relative z-10 flex justify-between items-start">
      <div>
        <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em] mb-2 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
          {t.sensor}
        </p>
        <h2 className="text-6xl font-black tracking-tighter mb-1">{temp}°C</h2>
        <p className="text-sm font-black opacity-70 uppercase tracking-widest">{condition}</p>
      </div>
      <div className="text-6xl drop-shadow-[0_0_30px_rgba(52,211,153,0.3)] group-hover:scale-110 transition-transform duration-700">☀️</div>
    </div>

    <div className="relative z-10 grid grid-cols-2 gap-4">
      <div className="bg-white/5 border border-white/10 p-4 rounded-3xl flex flex-col">
        <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">{t.humidity}</span>
        <span className="text-lg font-black text-emerald-400">42%</span>
        <div className="w-full h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
          <div className="w-[42%] h-full bg-emerald-500 rounded-full" />
        </div>
      </div>
      <div className="bg-white/5 border border-white/10 p-4 rounded-3xl flex flex-col">
        <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">{t.windSpeed}</span>
        <span className="text-lg font-black text-blue-400">12km/h</span>
      </div>
      <div className="bg-white/5 border border-white/10 p-4 rounded-3xl flex flex-col">
        <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">{t.uvIndex}</span>
        <span className="text-lg font-black text-amber-400">Low (2.4)</span>
      </div>
      <div className="bg-white/5 border border-white/10 p-4 rounded-3xl flex flex-col">
        <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">{t.precipitation}</span>
        <span className="text-lg font-black text-cyan-400">5%</span>
      </div>
    </div>

    <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
  </div>
);

export const NewsCard: React.FC<{ onClick: () => void; t: any }> = ({ onClick, t }) => (
  <div 
    onClick={onClick}
    className="bg-white p-6 rounded-[2.5rem] shadow-xl shadow-emerald-50/50 border border-emerald-100 flex flex-col gap-4 relative overflow-hidden group hover:-translate-y-1 transition-all duration-300 cursor-pointer"
  >
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
        <span className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em]">{t.news}</span>
      </div>
      <div className="bg-slate-100 px-3 py-1 rounded-full text-[9px] font-black text-slate-500 uppercase">View All</div>
    </div>
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-xl">📰</div>
      <div className="flex-1">
        <h3 className="font-black text-slate-800 text-base leading-tight group-hover:text-emerald-700 transition-colors">Alerts Detected</h3>
        <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">Weather • Market • Pest Alerts</p>
      </div>
    </div>
  </div>
);
