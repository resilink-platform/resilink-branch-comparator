"use client";

import { useEffect, useState } from "react";
import { fetchCompare, fetchConfig } from "@/lib/api";
import type { BranchOption, CompareResponse, Priority } from "@/lib/types";
import PriorityRanker from "@/components/PriorityRanker";
import BranchSelector from "@/components/BranchSelector";
import ResultsView from "@/components/ResultsView";

type Step = 1 | 2 | 3;

const STEP_LABELS = ["Priorities", "Branches", "Reality check"];

export default function ComparePage() {
  const [step, setStep] = useState<Step>(1);
  const [priorities, setPriorities] = useState<Priority[]>([]);
  const [branches, setBranches] = useState<BranchOption[]>([]);
  const [selected, setSelected] = useState<[string, string, string]>(["", "", ""]);
  const [results, setResults] = useState<CompareResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchConfig()
      .then((cfg) => {
        setPriorities(cfg.priorities);
        setBranches(cfg.branches);
      })
      .catch(() => setError("Failed to load configuration. Is the backend running?"));
  }, []);

  async function handleCompare() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCompare({
        priorityOrder: priorities.map((p) => p.id),
        branches: selected as unknown as string[],
      });
      setResults(data);
      setStep(3);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setStep(1);
    setSelected(["", "", ""]);
    setResults(null);
    setError(null);
  }

  return (
    <div className="min-h-screen bg-bg text-cream">
      <div className="max-w-[640px] mx-auto px-5 pb-16">
        {/* Masthead */}
        <div className="flex items-baseline justify-between border-b border-line py-4 mb-10">
          <div className="font-display font-semibold text-[19px] tracking-[-0.01em] text-cream">
            Resilink<span className="text-clay">.</span>
          </div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sage">
            Branch Reality Score
          </div>
        </div>

        {/* Progress steps */}
        <div className="flex gap-2 mb-9">
          {([1, 2, 3] as Step[]).map((s) => (
            <div key={s} className="flex-1">
              <div
                className={`h-[3px] rounded-sm transition-colors duration-300 ${
                  s <= step ? "bg-clay" : "bg-line"
                }`}
              />
              <div
                className={`mt-2 text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors duration-300 ${
                  s <= step ? "text-clay" : "text-cream-soft"
                }`}
              >
                {STEP_LABELS[s - 1]}
              </div>
            </div>
          ))}
        </div>

        {error && (
          <div className="mb-6 bg-card border border-line rounded-[10px] p-4 text-cream-soft text-center text-sm">
            {error}
          </div>
        )}

        {priorities.length === 0 && !error && (
          <div className="text-center text-cream-soft py-20 text-base">Loading…</div>
        )}

        {priorities.length > 0 && (
          <>
            {step === 1 && (
              <PriorityRanker
                priorities={priorities}
                onChange={setPriorities}
                onNext={() => setStep(2)}
              />
            )}

            {step === 2 && (
              <BranchSelector
                allBranches={branches}
                selected={selected}
                onChange={setSelected}
                onNext={handleCompare}
                onBack={() => setStep(1)}
              />
            )}

            {step === 3 && results && (
              <ResultsView data={results} onReset={handleReset} />
            )}
          </>
        )}

        {loading && (
          <div className="fixed inset-0 bg-bg/90 flex items-center justify-center z-50">
            <div className="text-cream-soft text-base">Calculating your reality…</div>
          </div>
        )}
      </div>
    </div>
  );
}
