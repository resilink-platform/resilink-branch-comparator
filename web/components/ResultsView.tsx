"use client";

import { MessageCircle, Share2 } from "lucide-react";
import type { CompareResponse } from "@/lib/types";
import ResultCard from "./ResultCard";

interface ResultsViewProps {
  data: CompareResponse;
  onReset: () => void;
}

export default function ResultsView({ data, onReset }: ResultsViewProps) {
  function handleShare() {
    const top = data.results[0];
    const text =
      `Just discovered ${top.label} is a ${top.score}/100 match for my career goals ` +
      `using Resilink's Branch Reality Score 🎯\n\n` +
      `The Shadow Reality hit different: "${top.shadowReality.substring(0, 100)}..."\n\n` +
      `Check your match: resilink.co.in/compare`;

    if (typeof navigator !== "undefined" && navigator.share) {
      navigator.share({ text }).catch(() => {
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
      });
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center bg-gradient-to-r from-slate-900/90 to-slate-800/90 backdrop-blur-xl rounded-3xl p-6 border border-cyan-500/30">
        <h2 className="text-3xl md:text-4xl font-black mb-2 bg-gradient-to-r from-cyan-300 via-teal-200 to-purple-300 bg-clip-text text-transparent">
          YOUR BRANCH REALITY CHECK
        </h2>
        <p className="text-cyan-200/80 text-lg">
          Ranked by:{" "}
          <span className="font-bold text-cyan-300">{data.topPriorityLabel}</span>{" "}
          (your #1 priority)
        </p>
      </div>

      {data.results.map((result) => (
        <ResultCard key={result.id} result={result} />
      ))}

      {/* Action Buttons */}
      <div className="grid md:grid-cols-2 gap-4 mt-8">
        <button
          onClick={handleShare}
          className="flex items-center justify-center gap-3 bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-500 hover:to-emerald-600 text-white font-bold text-lg py-5 rounded-2xl transition-all transform hover:scale-[1.02] shadow-lg hover:shadow-2xl"
        >
          <Share2 className="w-6 h-6" />
          Share on WhatsApp
        </button>
        <a
          href="https://resilink.co.in/sessions"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 text-white font-bold text-lg py-5 rounded-2xl transition-all transform hover:scale-[1.02] shadow-lg hover:shadow-2xl"
        >
          <MessageCircle className="w-6 h-6" />
          Book Branch Compass (₹499)
        </a>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 rounded-3xl p-8 text-center shadow-2xl border border-purple-400/30">
        <div className="text-2xl md:text-3xl font-black mb-3 text-white">
          Still navigating the trade-offs?
        </div>
        <p className="text-purple-100/90 mb-6 text-lg font-light max-w-2xl mx-auto">
          Book a Branch Compass session with a current PG resident who chose this specialty. Get
          personalized guidance beyond what data can tell you.
        </p>
        <a
          href="https://resilink.co.in/sessions"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-purple-600 hover:bg-purple-50 font-bold text-lg py-4 px-10 rounded-2xl transition-all inline-flex items-center gap-3 shadow-xl hover:shadow-2xl transform hover:scale-105"
        >
          <MessageCircle className="w-6 h-6" />
          Book Branch Compass (₹499)
        </a>
      </div>

      <button
        onClick={onReset}
        className="w-full bg-slate-800/80 hover:bg-slate-700/80 text-white font-bold text-lg py-4 rounded-2xl transition-all backdrop-blur-sm"
      >
        ← Start New Comparison
      </button>
    </div>
  );
}
