"use client";

import { useEffect, useState } from "react";
import { fetchCompare, fetchConfig } from "@/lib/api";
import type { BranchOption, CompareResponse, Priority } from "@/lib/types";
import PriorityRanker from "@/components/PriorityRanker";
import BranchSelector from "@/components/BranchSelector";
import ResultsView from "@/components/ResultsView";

type Step = 1 | 2 | 3;

const STEP_LABELS = ["Priorities", "Branches", "Reality Check"];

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
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-teal-950 to-slate-950 text-white p-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 via-teal-300 to-purple-500 rounded-2xl flex items-center justify-center transform rotate-3">
                <span className="text-3xl font-black text-slate-900">R</span>
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-400 rounded-full" />
              <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-purple-500 rounded-full" />
            </div>
            <div className="text-left">
              <div className="text-3xl font-black tracking-tight bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-400 bg-clip-text text-transparent">
                RESILINK
              </div>
              <div className="text-xs text-cyan-300 tracking-widest font-semibold">
                RESIDENTS INTELLIGENCE NETWORK
              </div>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-3 bg-gradient-to-r from-cyan-300 via-teal-200 to-purple-300 bg-clip-text text-transparent leading-tight">
            Branch Reality Score
          </h1>
          <p className="text-lg text-cyan-200/90 font-light">
            Discover which specialty truly aligns with your priorities—and what nobody tells you
          </p>
        </div>

        {/* Progress Bar */}
        <div className="flex gap-3 mb-10">
          {([1, 2, 3] as Step[]).map((s) => (
            <div key={s} className="flex-1 flex flex-col gap-1">
              <div
                className={`h-2.5 rounded-full transition-all duration-500 ${
                  s < step
                    ? "bg-gradient-to-r from-cyan-400 to-purple-500"
                    : s === step
                      ? "bg-gradient-to-r from-cyan-400 to-purple-500 animate-pulse"
                      : "bg-slate-800"
                }`}
              />
              <div
                className={`text-xs font-semibold text-center transition-colors ${
                  s <= step ? "text-cyan-300" : "text-slate-600"
                }`}
              >
                {STEP_LABELS[s - 1]}
              </div>
            </div>
          ))}
        </div>

        {error && (
          <div className="mb-6 bg-red-900/40 border border-red-500/50 rounded-2xl p-4 text-red-300 text-center">
            {error}
          </div>
        )}

        {priorities.length === 0 && !error && (
          <div className="text-center text-cyan-300 py-20 text-xl animate-pulse">
            Loading…
          </div>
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

            {loading && (
              <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center z-50">
                <div className="text-cyan-300 text-2xl animate-pulse font-bold">
                  Calculating your reality…
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
