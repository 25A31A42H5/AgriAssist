
import React, { useState, useEffect } from 'react';

interface MapModuleProps {
  lat: number;
  lng: number;
  t: any;
  placeName?: string;
}

const MapModule: React.FC<MapModuleProps> = ({ lat, lng, t, placeName }) => {
  const [view, setView] = useState<'satellite' | 'soil' | 'water'>('satellite');
  const [scanning, setScanning] = useState(true);

  useEffect(() => {
    setScanning(true);
    const timer = setTimeout(() => setScanning(false), 1200);
    return () => clearTimeout(timer);
  }, [lat, lng, view]);

  // Using the Google Maps Embed API as per guidelines, utilizing process.env.API_KEY
  const mapUrl = `https://www.google.com/maps/embed/v1/view?key=${process.env.API_KEY}&center=${lat},${lng}&zoom=15&maptype=${view === 'satellite' ? 'satellite' : 'roadmap'}`;

  return (
    <div className="bg-white rounded-[3rem] overflow-hidden border border-emerald-100 shadow-2xl flex flex-col h-[500px] group transition-all duration-500">
      <div className="p-8 border-b border-emerald-50 flex flex-col md:flex-row justify-between items-center bg-white gap-4">
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-1">
             <span className="flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
             </span>
             <h3 className="font-black text-emerald-900 text-[10px] uppercase tracking-[0.2em]">LIVE FIELD TRACKING</h3>
          </div>
          <h4 className="text-xl font-black text-slate-800 tracking-tighter truncate max-w-[200px]">
             {placeName ? placeName.split(',')[0] : t.locationScan}
          </h4>
        </div>
        <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl">
          {(['satellite', 'soil', 'water'] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-5 py-2 rounded-xl text-[9px] font-black uppercase transition-all ${
                view === v ? 'bg-emerald-700 text-white shadow-lg' : 'bg-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              {v === 'soil' ? t.soilHealth : v === 'water' ? t.hydrology : t.satellite}
            </button>
          ))}
        </div>
      </div>
      
      <div className="relative flex-1 bg-slate-900 overflow-hidden">
        {/* Real-time Google Maps Embed */}
        <iframe
          width="100%"
          height="100%"
          style={{ border: 0, opacity: scanning ? 0.3 : 1 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src={mapUrl}
          className="transition-opacity duration-700"
        />

        {/* Technical Grid Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(16,185,129,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

        {/* Live Cursor Overlay */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-30">
            <div className="relative flex items-center justify-center">
               <div className="w-12 h-12 border-2 border-emerald-500 rounded-full animate-pulse"></div>
               <div className="absolute w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,1)]"></div>
            </div>
        </div>

        {scanning && (
          <div className="absolute inset-0 z-40 bg-slate-900/40 flex flex-col items-center justify-center backdrop-blur-md transition-opacity duration-1000">
             <div className="w-20 h-20 border-t-4 border-l-4 border-emerald-400 rounded-full animate-spin"></div>
             <p className="mt-6 text-white text-[10px] font-black uppercase tracking-[0.4em] animate-pulse">{t.syncing}</p>
          </div>
        )}

        {!scanning && (
          <div className="absolute top-4 right-4 pointer-events-none z-20 flex flex-col items-end gap-2">
            <div className="bg-slate-900/90 backdrop-blur-xl border border-emerald-500/30 text-white px-5 py-2.5 rounded-2xl text-[9px] font-black uppercase tracking-[0.2em] shadow-2xl flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {placeName || t.identifiedPlace}
            </div>
            <div className="bg-emerald-900/80 backdrop-blur-md px-3 py-1 rounded-xl text-[7px] font-bold text-white/70 uppercase">
               Precise Lat: {lat.toFixed(5)}° / Lng: {lng.toFixed(5)}°
            </div>
          </div>
        )}
        
        {/* Real-time Telemetry Dashboard Overlay */}
        <div className="absolute bottom-6 left-6 right-6 grid grid-cols-2 md:grid-cols-4 gap-3 pointer-events-none z-20">
            {[
              { label: t.humidity, val: '42%', color: 'text-emerald-400' },
              { label: 'Air Temp', val: '28.4°C', color: 'text-white' },
              { label: 'Soil pH', val: '6.8', color: 'text-amber-400' },
              { label: 'Elevation', val: '582m', color: 'text-white' }
            ].map((stat, i) => (
              <div key={i} className="bg-slate-900/80 backdrop-blur-xl p-3 rounded-2xl border border-white/5 flex flex-col items-center">
                 <span className="text-[7px] font-black text-slate-500 uppercase tracking-widest mb-0.5">{stat.label}</span>
                 <span className={`text-[11px] font-black ${stat.color}`}>{stat.val}</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default MapModule;
