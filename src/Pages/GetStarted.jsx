import React, { useState } from 'react';
import { generateAnswer } from '../App';

function GetStarted() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!question.trim()) return;
    setLoading(true);
    await generateAnswer({ question, setAnswer });
    setLoading(false);
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white font-sans px-8 py-20 overflow-hidden">

      {/* Dynamic animated gradient blobs */}
      <div className="absolute -top-32 -left-32 w-72 h-72 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-600 to-blue-500 opacity-40 filter blur-3xl animate-blob2 animation-delay-2000"></div>
      <div className="absolute top-20 -right-32 w-56 h-56 rounded-full bg-gradient-to-tr from-pink-500 via-red-600 to-yellow-400 opacity-30 filter blur-2xl animate-blob animation-delay-4000"></div>
      <div className="absolute bottom-10 left-20 w-80 h-80 rounded-full bg-gradient-to-tr from-indigo-700 via-blue-700 to-purple-700 opacity-40 filter blur-xl animate-blob2"></div>

      {/* Main Header with glow and subtle flicker */}
      <h1 className="relative z-10 text-7xl font-extrabold tracking-tighter mb-12 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-400 drop-shadow-lg animate-flicker select-none">
        AI Travel Assistant
      </h1>

      {/* Textarea */}
      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="🌍 Enter destination & trip duration (e.g., 'Tokyo, 5 days')"
        rows={6}
        className="
          relative z-10
          w-full max-w-5xl
          rounded-3xl
          bg-gray-900 bg-opacity-90
          placeholder-gray-400 placeholder-opacity-70
          text-white text-2xl font-semibold
          p-8
          shadow-2xl
          focus:outline-none focus:ring-8 focus:ring-pink-500 focus:ring-opacity-50
          resize-none
          transition-all duration-500
          hover:shadow-pink-500 hover:shadow-lg
        "
      />

      {/* Generate button */}
      <button
        disabled={!question.trim() || loading}
        onClick={handleGenerate}
        className={`
          relative z-10
          mt-14
          bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600
          hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600
          text-white font-extrabold text-2xl
          py-5 px-20 rounded-full
          shadow-2xl shadow-pink-500/60
          transition-all duration-500
          active:scale-95
          disabled:opacity-60 disabled:cursor-not-allowed
          select-none
        `}
      >
        {loading ? "Planning your dream trip..." : "Generate Itinerary"}
      </button>

      {/* Answer box */}
      <div
        className="
          relative z-10
          mt-16
          max-w-5xl
          bg-gradient-to-br from-gray-900/90 via-gray-800/80 to-gray-900/90
          rounded-3xl
          p-10
          shadow-2xl shadow-indigo-700
          text-xl
          leading-relaxed
          whitespace-pre-line
          select-text
          max-h-[360px]
          overflow-y-auto
          backdrop-blur-md
          border border-indigo-700/40
          transition-all
          text-slate-100
        "
      >
        {answer ? answer : <p className="text-indigo-400 italic select-none text-center">Your AI travel assistant’s response will appear here.</p>}
      </div>

      {/* Animation Keyframes */}
      <style>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -20px) scale(1.15);
          }
          66% {
            transform: translate(-25px, 30px) scale(0.95);
          }
        }
        @keyframes blob2 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(-20px, 20px) scale(1.1);
          }
          50% {
            transform: translate(25px, -30px) scale(1);
          }
          75% {
            transform: translate(-15px, 15px) scale(0.9);
          }
        }
        @keyframes flicker {
          0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% {
              opacity: 1;
          }
          20%, 22%, 24%, 55% {
              opacity: 0.4;
          }
        }
        .animate-blob {
          animation: blob 8s ease-in-out infinite;
        }
        .animate-blob2 {
          animation: blob2 9s ease-in-out infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animate-flicker {
          animation: flicker 3s linear infinite;
        }
      `}</style>
    </div>
  );
}

export default GetStarted;
