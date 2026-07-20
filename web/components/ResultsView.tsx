"use client";

import { MessageCircle, Share2, Download } from "lucide-react";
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
      `using Resilink's Branch Reality Score.\n\n` +
      `The Shadow Reality: "${top.shadowReality.substring(0, 100)}..."\n\n` +
      `Check your match: resilink.co.in/compare`;

    if (typeof navigator !== "undefined" && navigator.share) {
      navigator.share({ text }).catch(() => {
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
      });
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
    }
  }

  function handleDownload() {
    window.print();
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Header block */}
      <div className="mb-1">
        <div className="text-[12px] font-semibold uppercase tracking-[0.1em] text-clay mb-3">
          Your reality check
        </div>
        <h1 className="font-display font-normal text-[40px] max-[520px]:text-[31px] leading-[1.05] tracking-[-0.02em] text-cream mb-3">
          Your branch reality
        </h1>
        <p className="text-base text-cream-soft">
          Ranked by:{" "}
          <span className="text-clay font-semibold">{data.topPriorityLabel}</span>
        </p>
      </div>

      {/* Result cards */}
      {data.results.map((result) => (
        <ResultCard key={result.id} result={result} />
      ))}

      {/* Action buttons */}
      <div className="grid md:grid-cols-2 gap-3 pt-2">
        <button
          onClick={handleShare}
          className="flex items-center justify-center gap-2 border border-line-strong text-cream rounded-[8px] py-[13px] px-5 font-semibold text-[15px] hover:border-clay transition-[border-color] duration-150"
        >
          <Share2 size={18} strokeWidth={1.5} />
          Share on WhatsApp
        </button>
        <button
          onClick={handleDownload}
          className="flex items-center justify-center gap-2 border border-line-strong text-cream rounded-[8px] py-[13px] px-5 font-semibold text-[15px] hover:border-clay transition-[border-color] duration-150"
        >
          <Download size={18} strokeWidth={1.5} />
          Download report
        </button>
      </div>

      {/* CTA block */}
      <div className="border border-line rounded-[10px] p-6">
        <h2 className="font-display font-normal text-[28px] leading-tight text-cream mb-3">
          Book Branch Compass
        </h2>
        <p className="text-cream-soft text-base mb-5 max-w-[46ch] leading-[1.55]">
          Book a session with a current PG resident who chose this specialty. Get
          personalized guidance beyond what data can tell you.
        </p>
        <a
          href="https://resilink.co.in/sessions"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-clay hover:bg-clay-hover text-clay-ink font-semibold text-[15px] px-[26px] py-[13px] rounded-[8px] transition-[background-color] duration-150"
        >
          <MessageCircle size={18} strokeWidth={1.5} />
          Book a session · &#8377;499
        </a>
      </div>

      {/* Ghost reset */}
      <button
        onClick={onReset}
        className="w-full text-cream-soft text-base py-3 hover:underline underline-offset-4 transition-all"
      >
        Start new comparison
      </button>
    </div>
  );
}
