"use client";

import { AlertTriangle, Lightbulb, Star } from "lucide-react";
import type { BranchResult } from "@/lib/types";

const RANK_LABEL: Record<number, string> = {
  1: "Top match",
  2: "Strong contender",
  3: "Third choice",
};

function DrawnStars({ count }: { count: number }) {
  const filled = Math.max(0, Math.min(5, count));
  return (
    <div className="flex gap-[3px]">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={18}
          strokeWidth={1.5}
          className={i < filled ? "text-clay fill-clay" : "fill-none"}
          style={i < filled ? undefined : { color: "var(--line)" }}
        />
      ))}
    </div>
  );
}

interface ResultCardProps {
  result: BranchResult;
}

export default function ResultCard({ result }: ResultCardProps) {
  const isTop = result.rank === 1;

  return (
    <div
      className={`bg-card border rounded-[10px] p-[18px] ${
        isTop ? "border-clay" : "border-line"
      }`}
    >
      {/* Header */}
      <div className="mb-5 pb-5 border-b border-line">
        <div className="text-[12px] font-semibold uppercase tracking-[0.1em] text-clay mb-2">
          {RANK_LABEL[result.rank] ?? "Result"}
        </div>
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display font-medium leading-tight text-cream flex-1 text-[28px]">
            {result.label}
          </h3>
          <div className="text-right flex-shrink-0">
            <div className="font-display text-cream leading-none tabular-nums" style={{ fontVariantNumeric: "tabular-nums" }}>
              <span className="text-5xl">{result.score}</span>
              <span className="text-xl text-cream-soft ml-1">/100</span>
            </div>
          </div>
        </div>
        <div className="mt-3">
          <DrawnStars count={result.stars} />
        </div>
      </div>

      {/* Why it ranked */}
      <div className="mb-5">
        <div className="text-[12px] font-semibold uppercase tracking-[0.1em] text-clay mb-3">
          Why it ranked #{result.rank}
        </div>
        <p className="text-cream text-base leading-relaxed">{result.explanation}</p>

        {result.tradeoff && (
          <div className="mt-4 grid md:grid-cols-2 gap-3">
            {/* Trading */}
            <div className="border border-line rounded-[10px] p-4">
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="w-[6px] h-[6px] rounded-full flex-shrink-0"
                  style={{ background: "var(--sage)" }}
                />
                <span className="text-[13px] text-cream-soft font-semibold">
                  You&apos;re trading
                </span>
              </div>
              <p className="text-cream-soft text-[13px] leading-relaxed">
                {result.tradeoff.trading.join(", ")}
              </p>
            </div>
            {/* Gaining */}
            <div className="border border-line rounded-[10px] p-4">
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="w-[6px] h-[6px] rounded-full flex-shrink-0 bg-clay"
                />
                <span className="text-[13px] text-clay font-semibold">
                  You&apos;re gaining
                </span>
              </div>
              <p className="text-cream text-[13px] leading-relaxed">
                {result.tradeoff.gaining.join(", ")}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Surprising insight */}
      <div className="mb-5">
        <div
          className="rounded-[10px] p-5 border"
          style={{
            background: "#142A20",
            borderColor: "rgba(208,122,78,0.2)",
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb size={18} strokeWidth={1.5} className="text-clay flex-shrink-0" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-clay">
              Surprising insight
            </span>
          </div>
          <p className="text-cream text-base leading-relaxed">{result.insight}</p>
        </div>
      </div>

      {/* Shadow reality */}
      <div
        className="rounded-[10px] p-5"
        style={{
          background: "var(--panel)",
          borderTop: "1px solid var(--line)",
          borderRight: "1px solid var(--line)",
          borderBottom: "1px solid var(--line)",
          borderLeft: "3px solid var(--clay)",
        }}
      >
        <div className="flex items-center gap-2 mb-2">
          <AlertTriangle size={18} strokeWidth={1.5} className="text-clay flex-shrink-0" />
          <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-clay">
            Shadow reality
          </span>
        </div>
        <p className="text-cream text-base leading-relaxed">
          <em
            className="text-sage"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {result.shadowReality.split(".")[0]}.
          </em>
          {result.shadowReality.indexOf(".") !== -1 &&
          result.shadowReality.indexOf(".") < result.shadowReality.length - 1
            ? result.shadowReality.slice(result.shadowReality.indexOf(".") + 1)
            : ""}
        </p>
      </div>
    </div>
  );
}
