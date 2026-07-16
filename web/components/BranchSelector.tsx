"use client";

import type { BranchOption } from "@/lib/types";

interface BranchSelectorProps {
  allBranches: BranchOption[];
  selected: [string, string, string];
  onChange: (updated: [string, string, string]) => void;
  onNext: () => void;
  onBack: () => void;
}

const LABELS = [
  "Branch 1 (Primary Consideration)",
  "Branch 2",
  "Branch 3",
];

const CATEGORY_LABELS: Record<string, string> = {
  MS: "MS Surgical",
  MD: "MD Clinical",
  Para: "Para-clinical",
  Pre: "Pre-clinical",
};

const CATEGORY_ORDER = ["MS", "MD", "Para", "Pre"];

export default function BranchSelector({
  allBranches,
  selected,
  onChange,
  onNext,
  onBack,
}: BranchSelectorProps) {
  const canContinue = selected.every((b) => b !== "");

  function handleChange(index: number, value: string) {
    const updated = [...selected] as [string, string, string];
    updated[index] = value;
    onChange(updated);
  }

  const grouped = CATEGORY_ORDER.map((cat) => ({
    category: cat,
    label: CATEGORY_LABELS[cat],
    branches: allBranches.filter((b) => b.category === cat),
  })).filter((g) => g.branches.length > 0);

  return (
    <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-xl rounded-3xl p-8 md:p-10 border border-cyan-500/30 shadow-2xl">
      <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent">
        Which branches are you weighing?
      </h2>
      <p className="text-cyan-200/80 mb-8 text-lg">
        Select 3 specialties to compare head-to-head
      </p>

      <div className="space-y-5">
        {([0, 1, 2] as const).map((idx) => (
          <div key={idx}>
            <label className="block text-sm font-bold mb-2 text-cyan-300 uppercase tracking-wide">
              {LABELS[idx]}
            </label>
            <select
              value={selected[idx]}
              onChange={(e) => handleChange(idx, e.target.value)}
              className="w-full bg-slate-800/80 border-2 border-cyan-500/40 rounded-2xl px-5 py-4 text-white text-lg font-medium focus:outline-none focus:ring-4 focus:ring-cyan-400/50 focus:border-cyan-400 transition-all"
            >
              <option value="">Select a specialty...</option>
              {grouped.map((group) => (
                <optgroup key={group.category} label={group.label}>
                  {group.branches.map((branch) => (
                    <option
                      key={branch.id}
                      value={branch.id}
                      disabled={selected.includes(branch.id) && selected[idx] !== branch.id}
                    >
                      {branch.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
        ))}
      </div>

      <div className="flex gap-4 mt-10">
        <button
          onClick={onBack}
          className="flex-1 bg-slate-700/80 hover:bg-slate-600/80 text-white font-bold text-lg py-5 rounded-2xl transition-all backdrop-blur-sm"
        >
          ← Adjust Priorities
        </button>
        <button
          onClick={onNext}
          disabled={!canContinue}
          className="flex-1 bg-gradient-to-r from-cyan-500 via-teal-500 to-purple-600 hover:from-cyan-400 hover:via-teal-400 hover:to-purple-500 disabled:from-slate-700 disabled:to-slate-700 disabled:cursor-not-allowed text-white font-bold text-lg py-5 rounded-2xl transition-all transform hover:scale-[1.02] shadow-lg hover:shadow-2xl"
        >
          Generate Reality Check 🎯
        </button>
      </div>
    </div>
  );
}
