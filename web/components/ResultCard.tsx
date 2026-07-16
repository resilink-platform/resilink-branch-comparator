"use client";

import { AlertTriangle } from "lucide-react";
import type { BranchResult } from "@/lib/types";

const MEDAL: Record<number, string> = { 1: "🥇", 2: "🥈", 3: "🥉" };
const RANK_LABEL: Record<number, string> = {
  1: "TOP MATCH",
  2: "STRONG CONTENDER",
  3: "THIRD CHOICE",
};

function Stars({ count }: { count: number }) {
  return <span>{"⭐".repeat(Math.max(0, Math.min(5, count)))}</span>;
}

interface ResultCardProps {
  result: BranchResult;
}

export default function ResultCard({ result }: ResultCardProps) {
  const borderClass =
    result.rank === 1
      ? "from-cyan-900/40 to-teal-900/40 border-cyan-400/60 shadow-cyan-500/20"
      : result.rank === 2
        ? "from-slate-900/40 to-slate-800/40 border-purple-400/40 shadow-purple-500/10"
        : "from-slate-900/30 to-slate-800/30 border-slate-600/40";

  return (
    <div
      className={`bg-gradient-to-br backdrop-blur-xl rounded-3xl p-8 md:p-10 border-2 shadow-2xl transform transition-all hover:scale-[1.01] ${borderClass}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6 pb-6 border-b border-white/10">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-5xl">{MEDAL[result.rank] ?? ""}</span>
            <div>
              <div className="text-sm font-bold text-cyan-300 uppercase tracking-wider">
                {RANK_LABEL[result.rank]}
              </div>
              <h3 className="text-3xl md:text-4xl font-black text-white">{result.label}</h3>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-5xl md:text-6xl font-black bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            {result.score}
          </div>
          <div className="text-2xl mt-1">
            <Stars count={result.stars} />
          </div>
        </div>
      </div>

      {/* Why It Ranked */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full" />
          <h4 className="text-xl font-bold text-cyan-300">Why It Ranked #{result.rank}</h4>
        </div>
        <p className="text-white/90 leading-relaxed text-lg pl-4">{result.explanation}</p>

        {result.tradeoff && (
          <div className="mt-4 pl-4 grid md:grid-cols-2 gap-4">
            <div className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-4">
              <div className="text-sm font-bold text-rose-300 mb-2">You&apos;re Trading:</div>
              <div className="text-white/80">{result.tradeoff.trading.join(", ")}</div>
            </div>
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4">
              <div className="text-sm font-bold text-emerald-300 mb-2">You&apos;re Gaining:</div>
              <div className="text-white/80">{result.tradeoff.gaining.join(", ")}</div>
            </div>
          </div>
        )}
      </div>

      {/* Surprising Insight */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">💡</span>
          <h4 className="text-xl font-bold text-amber-300">Surprising Insight</h4>
        </div>
        <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-400/30 rounded-xl p-5">
          <p className="text-amber-100/95 leading-relaxed text-lg">{result.insight}</p>
        </div>
      </div>

      {/* Shadow Reality */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="w-6 h-6 text-red-400" />
          <h4 className="text-xl font-bold text-red-300">Shadow Reality</h4>
        </div>
        <div className="bg-gradient-to-r from-red-950/30 to-orange-950/30 border-2 border-red-500/40 rounded-xl p-6 backdrop-blur-sm">
          <p className="text-red-100/95 leading-relaxed text-base md:text-lg font-light">
            {result.shadowReality}
          </p>
        </div>
      </div>
    </div>
  );
}
