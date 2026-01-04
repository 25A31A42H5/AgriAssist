
import React from 'react';

interface VoiceVisualizerProps {
  isActive: boolean;
  isSpeaking: boolean;
}

const VoiceVisualizer: React.FC<VoiceVisualizerProps> = ({ isActive, isSpeaking }) => {
  return (
    <div className="relative flex items-center justify-center w-64 h-64 mx-auto">
      {/* Background Rings */}
      <div className={`absolute inset-0 border-4 border-emerald-200 rounded-full transition-all duration-1000 ${isActive ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`} />
      <div className={`absolute inset-4 border-2 border-emerald-100 rounded-full transition-all duration-700 delay-100 ${isActive ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`} />
      
      {/* Animated Pulses */}
      {isActive && (
        <>
          <div className="absolute inset-0 bg-emerald-400 rounded-full opacity-10 animate-ping" />
          <div className="absolute inset-8 bg-emerald-500 rounded-full opacity-20 animate-pulse-slow" />
        </>
      )}

      {/* Center Icon */}
      <div className={`relative z-10 w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 ${isSpeaking ? 'bg-emerald-600 scale-110 shadow-xl' : 'bg-emerald-500 shadow-lg'}`}>
        {isSpeaking ? (
          <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
          </svg>
        ) : (
          <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2 2 2m-2-2v6" />
          </svg>
        )}
      </div>

      {/* Waveforms (Visual Representation) */}
      {isActive && (
        <div className="absolute bottom-0 flex gap-1 h-12 items-end">
          {[...Array(12)].map((_, i) => (
            <div 
              key={i}
              className="w-1 bg-emerald-400 rounded-full"
              style={{ 
                height: `${Math.random() * 100}%`,
                animation: `bounce 0.5s ease-in-out infinite alternate ${i * 0.05}s`
              }}
            />
          ))}
        </div>
      )}

      <style>{`
        @keyframes bounce {
          from { height: 10%; }
          to { height: 100%; }
        }
      `}</style>
    </div>
  );
};

export default VoiceVisualizer;
