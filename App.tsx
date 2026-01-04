
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Modality, LiveServerMessage, Blob } from '@google/genai';
import { getGeminiClient, AGRI_SYSTEM_INSTRUCTION, controlAgriTools } from './services/geminiService';
import { TRANSLATIONS, LANG_MAP, getLanguageFromCoords } from './services/translations';
import { NEWS_ARTICLES_LOCALIZED, MARKET_COMMODITIES_LOCALIZED } from './services/data';
import { INDIAN_DISTRICTS, DistrictProfile } from './services/locationData';
import VoiceVisualizer from './components/VoiceVisualizer';
import MapModule from './components/MapModule';
import StoreModule from './components/StoreModule';
import InboxModule, { InboxMessage } from './components/InboxModule';
import NewsModule from './components/NewsModule';
import AuthoritiesModule from './components/AuthoritiesModule';
import SchemesModule from './components/SchemesModule';
import { MarketPriceList, NewsCard, WeatherCard, StoreCard } from './components/InfoCards';
import { LocationState, TranscriptionItem } from './types';

// Audio Encoding Helpers
function encode(bytes: Uint8Array) {
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
  return bytes;
}

async function decodeAudioData(data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
  }
  return buffer;
}

const App: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isVisionEnabled, setIsVisionEnabled] = useState(false);
  const [uiLang, setUiLang] = useState('te'); 
  const [showStore, setShowStore] = useState(false);
  const [showInbox, setShowInbox] = useState(false);
  const [showNews, setShowNews] = useState(false);
  const [showAuthorities, setShowAuthorities] = useState(false);
  const [showSchemes, setShowSchemes] = useState(false);
  const [inboxMessages, setInboxMessages] = useState<InboxMessage[]>([]);
  const [isLiveLocation, setIsLiveLocation] = useState(false);

  // Initialize with Surampalem as the high-quality approximate default
  const [location, setLocation] = useState<LocationState>({
    lat: 17.0924,
    lng: 82.0477,
    placeName: "Surampalem, Peddapuram, Kakinada, AP 533437"
  });
  
  const [transcriptions, setTranscriptions] = useState<TranscriptionItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const outAudioContextRef = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null);
  const nextStartTimeRef = useRef(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const frameIntervalRef = useRef<number | null>(null);
  const lastGeocodeRef = useRef<number>(0);
  const transcriptContainerRef = useRef<HTMLDivElement>(null);

  const t = useMemo(() => TRANSLATIONS[uiLang] || TRANSLATIONS.en, [uiLang]);
  const localizedNews = useMemo(() => NEWS_ARTICLES_LOCALIZED[uiLang] || NEWS_ARTICLES_LOCALIZED.en, [uiLang]);
  const localizedMarket = useMemo(() => MARKET_COMMODITIES_LOCALIZED[uiLang] || MARKET_COMMODITIES_LOCALIZED.en, [uiLang]);

  // Auto-scroll transcriptions
  useEffect(() => {
    if (transcriptContainerRef.current) {
      transcriptContainerRef.current.scrollTop = transcriptContainerRef.current.scrollHeight;
    }
  }, [transcriptions]);

  useEffect(() => {
    let watchId: number;
    if ("geolocation" in navigator) {
      watchId = navigator.geolocation.watchPosition(
        async (p) => {
          const lat = p.coords.latitude;
          const lng = p.coords.longitude;
          const now = Date.now();
          
          setIsLiveLocation(true);

          if (now - lastGeocodeRef.current > 60000) {
            try {
              const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=14`);
              const data = await res.json();
              const placeName = data.display_name || `Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)}`;
              setLocation({ lat, lng, placeName });
              lastGeocodeRef.current = now;
            } catch (e) {
              setLocation(prev => ({ lat, lng, placeName: prev?.placeName }));
            }
          } else {
            setLocation(prev => ({ ...prev, lat, lng }));
          }
        },
        () => setIsLiveLocation(false),
        { enableHighAccuracy: true, timeout: 5000, maximumAge: 10000 }
      );
    }
    return () => { if (watchId) navigator.geolocation.clearWatch(watchId); };
  }, []);

  const stopConsultation = () => {
    setIsActive(false);
    setIsSpeaking(false);
    sessionRef.current?.close();
    if (frameIntervalRef.current) clearInterval(frameIntervalRef.current);
    activeSourcesRef.current.forEach(s => { try { s.stop(); } catch(e){} });
    activeSourcesRef.current.clear();
    nextStartTimeRef.current = 0;
  };

  const startConsultation = async () => {
    if (isActive) { stopConsultation(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: isVisionEnabled });
      if (videoRef.current && isVisionEnabled) videoRef.current.srcObject = stream;

      const ai = getGeminiClient();
      audioContextRef.current = new AudioContext({ sampleRate: 16000 });
      outAudioContextRef.current = new AudioContext({ sampleRate: 24000 });

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } }
          },
          systemInstruction: AGRI_SYSTEM_INSTRUCTION + 
            `\nLOCATION: ${location.placeName}\nPRECISION: ${isLiveLocation ? 'LIVE' : 'APPROXIMATE'}\nLANG: ${uiLang}`,
          tools: [{ googleSearch: {} }, { functionDeclarations: controlAgriTools }],
          inputAudioTranscription: {},
          outputAudioTranscription: {}
        },
        callbacks: {
          onopen: () => {
            setIsActive(true);
            const source = audioContextRef.current!.createMediaStreamSource(stream);
            const processor = audioContextRef.current!.createScriptProcessor(4096, 1, 1);
            processor.onaudioprocess = (e) => {
              const input = e.inputBuffer.getChannelData(0);
              const int16 = new Int16Array(input.length);
              for (let i = 0; i < input.length; i++) int16[i] = input[i] * 32768;
              const blob: Blob = { data: encode(new Uint8Array(int16.buffer)), mimeType: 'audio/pcm;rate=16000' };
              sessionPromise.then(s => s.sendRealtimeInput({ media: blob }));
            };
            source.connect(processor);
            processor.connect(audioContextRef.current!.destination);

            if (isVisionEnabled) {
              frameIntervalRef.current = window.setInterval(() => {
                if (canvasRef.current && videoRef.current) {
                  const ctx = canvasRef.current.getContext('2d');
                  ctx?.drawImage(videoRef.current, 0, 0, 320, 240);
                  canvasRef.current.toBlob(async (b) => {
                    if (b) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        const base64 = (reader.result as string).split(',')[1];
                        sessionPromise.then(s => s.sendRealtimeInput({ media: { data: base64, mimeType: 'image/jpeg' } }));
                      };
                      reader.readAsDataURL(b);
                    }
                  }, 'image/jpeg', 0.6);
                }
              }, 1500);
            }
          },
          onmessage: async (m) => {
            // Interruption Handling: Stop audio if user starts speaking
            if (m.serverContent?.interrupted) {
              activeSourcesRef.current.forEach(s => { try { s.stop(); } catch(e){} });
              activeSourcesRef.current.clear();
              nextStartTimeRef.current = 0;
              setIsSpeaking(false);
              return;
            }

            if (m.serverContent?.inputTranscription) setTranscriptions(p => [...p, { text: m.serverContent!.inputTranscription!.text, role: 'user', timestamp: Date.now() }]);
            if (m.serverContent?.outputTranscription) setTranscriptions(p => [...p, { text: m.serverContent!.outputTranscription!.text, role: 'model', timestamp: Date.now() }]);

            const audio = m.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (audio) {
              setIsSpeaking(true);
              const ctx = outAudioContextRef.current!;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              const buf = await decodeAudioData(decode(audio), ctx, 24000, 1);
              const src = ctx.createBufferSource();
              src.buffer = buf;
              src.connect(ctx.destination);
              src.onended = () => {
                activeSourcesRef.current.delete(src);
                if (activeSourcesRef.current.size === 0) setIsSpeaking(false);
              };
              src.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buf.duration;
              activeSourcesRef.current.add(src);
            }

            if (m.toolCall) {
              for (const fc of m.toolCall.functionCalls) {
                if (fc.name === 'saveToInbox') {
                  const { title, content } = fc.args as any;
                  setInboxMessages(p => [{ id: Math.random().toString(), title, content, timestamp: Date.now(), read: false }, ...p]);
                }
                if (fc.name === 'changeUILanguage') {
                  const { languageCode } = fc.args as any;
                  if (LANG_MAP.find(l => l.code === languageCode)) setUiLang(languageCode);
                }
                sessionPromise.then(s => s.sendToolResponse({ functionResponses: { id: fc.id, name: fc.name, response: { result: "Action Logged" } } }));
              }
            }
          },
          onerror: () => stopConsultation(),
          onclose: () => setIsActive(false)
        }
      });
      sessionRef.current = await sessionPromise;
    } catch (e) { setError("Device access failed."); }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC]">
      {showStore && <StoreModule onClose={() => setShowStore(false)} t={t} />}
      {showInbox && <InboxModule messages={inboxMessages} onClose={() => setShowInbox(false)} onMarkRead={(id) => setInboxMessages(p => p.map(m => m.id === id ? {...m, read: true} : m))} onDelete={(id) => setInboxMessages(p => p.filter(m => m.id !== id))} t={t} />}
      {showNews && <NewsModule onClose={() => setShowNews(false)} t={t} articles={localizedNews} />}
      {showAuthorities && <AuthoritiesModule onClose={() => setShowAuthorities(false)} t={t} />}
      {showSchemes && <SchemesModule onClose={() => setShowSchemes(false)} t={t} />}

      <header className="glass sticky top-0 z-50 px-8 py-5 border-b border-emerald-100 flex items-center justify-between gap-6">
        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="bg-emerald-700 p-3 rounded-2xl shadow-xl shadow-emerald-200">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none">{t.title}</h1>
              <div className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest ${isLiveLocation ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-400'}`}>
                {isLiveLocation ? 'Live GPS' : 'Approximate'}
              </div>
            </div>
            <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest leading-none mt-2 max-w-[350px] truncate">
              {location.placeName}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="relative group">
            <button className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              {LANG_MAP.find(l => l.code === uiLang)?.native || 'Language'}
            </button>
            <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-3xl shadow-2xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all z-[100] p-2">
              {LANG_MAP.map(l => (
                <button key={l.code} onClick={() => setUiLang(l.code)} className={`w-full text-left px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${uiLang === l.code ? 'bg-emerald-50 text-emerald-700' : 'text-slate-500 hover:bg-slate-50'}`}>
                  {l.native}
                </button>
              ))}
            </div>
          </div>

          <button onClick={() => setShowAuthorities(true)} className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            {t.authorities}
          </button>
          <button onClick={() => setShowInbox(true)} className="relative p-3 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all shadow-sm">
            <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
            {inboxMessages.some(m => !m.read) && <span className="absolute top-2 right-2 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />}
          </button>
          <button onClick={() => setShowStore(true)} className="bg-emerald-700 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg hover:bg-emerald-800 transition-all">
            {t.marketplace}
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-[1600px] mx-auto w-full p-8 grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="bg-white rounded-[3rem] p-10 border border-slate-200 shadow-2xl relative overflow-hidden flex flex-col min-h-[700px]">
            <div className="flex justify-between items-start mb-10">
              <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tighter leading-none">{isActive ? t.stopChat : t.title}</h2>
                <div className="flex items-center gap-2 mt-2">
                   <span className={`w-2 h-2 rounded-full ${isSpeaking ? 'bg-blue-500' : isActive ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`} />
                   <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                     {isSpeaking ? 'Advisor is Speaking' : isActive ? 'Listening to Field' : 'Standby'}
                   </p>
                </div>
              </div>
              <button 
                onClick={() => setIsVisionEnabled(!isVisionEnabled)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${isVisionEnabled ? 'bg-emerald-100 text-emerald-700 shadow-inner' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                {t.visionMode}
              </button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center relative">
              {isVisionEnabled && (
                <div className="absolute inset-0 rounded-[2rem] overflow-hidden bg-black shadow-inner z-0 border-4 border-slate-900">
                  <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover opacity-60" />
                  <canvas ref={canvasRef} width="320" height="240" className="hidden" />
                </div>
              )}
              <div className="relative z-10">
                <VoiceVisualizer isActive={isActive} isSpeaking={isSpeaking} />
              </div>
            </div>

            <div className="z-10 mt-10 w-full flex flex-col items-center gap-8">
              <button onClick={startConsultation} className={`w-full max-sm:max-w-xs py-8 rounded-[2.5rem] font-black text-xl transition-all shadow-2xl active:scale-95 ${isActive ? 'bg-red-500 text-white shadow-red-200' : 'bg-emerald-700 text-white hover:bg-emerald-800 shadow-emerald-200'}`}>
                {isActive ? t.stopChat : t.startChat}
              </button>
              
              <div ref={transcriptContainerRef} className="w-full max-h-[180px] overflow-y-auto custom-scrollbar flex flex-col gap-3 p-4 bg-slate-50/50 rounded-3xl border border-slate-100">
                {transcriptions.map((tr, i) => (
                  <div key={i} className={`px-5 py-3 rounded-2xl text-[12px] font-bold max-w-[90%] shadow-sm ${tr.role === 'user' ? 'bg-emerald-700 text-white ml-auto' : 'bg-white text-slate-700 mr-auto border border-emerald-100'}`}>
                    <span className="opacity-50 text-[8px] uppercase block mb-1">{tr.role === 'user' ? 'You' : 'Advisor'}</span>
                    {tr.text}
                  </div>
                ))}
                {transcriptions.length === 0 && <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest text-center py-4">Call history will appear here</p>}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-8">
          <MapModule lat={location.lat} lng={location.lng} t={t} placeName={location.placeName} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-8">
            <WeatherCard temp="29" condition="Mostly Sunny" t={t} />
            <MarketPriceList t={t} commodities={localizedMarket} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-8">
            <StoreCard onClick={() => setShowStore(true)} t={t} />
            <NewsCard onClick={() => setShowNews(true)} t={t} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
