"use client";

import type { BranchOption } from "@/lib/types";

interface BranchSelectorProps {
  allBranches: BranchOption[];
  selected: [string, string, string];
  onChange: (updated: [string, string, string]) => void;
  onNext: () => void;
  onBack: () => void;
}

const LABELS = ["Branch 1", "Branch 2", "Branch 3"];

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
    <div>
      {/* Eyebrow */}
      <div className="text-[12px] font-semibold uppercase tracking-[0.1em] text-clay mb-[14px]">
        Step 2 of 3
      </div>

      {/* Heading */}
      <h1 className="font-display font-normal text-[40px] max-[520px]:text-[31px] leading-[1.05] tracking-[-0.02em] text-cream mb-[14px]">
        Which three are you weighing?
      </h1>

      <p className="text-[16px] text-cream-soft mb-[34px] max-w-[46ch] leading-[1.55]">
        Select 3 specialties to compare head-to-head.
      </p>

      <div className="flex flex-col gap-5">
        {([0, 1, 2] as const).map((idx) => (
          <div key={idx}>
            <label className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-clay mb-2">
              {LABELS[idx]}
            </label>
            <select
              value={selected[idx]}
              onChange={(e) => handleChange(idx, e.target.value)}
              className="w-full bg-card border border-line text-cream rounded-[8px] px-4 py-3 text-base transition-[border-color] duration-150 focus:outline-none focus:border-clay"
              style={{ colorScheme: "dark" }}
            >
              <option value="">Select a specialty…</option>
              {grouped.map((group) => (
                <optgroup key={group.category} label={group.label}>
                  {group.branches.map((branch) => (
                    <option
                      key={branch.id}
                      value={branch.id}
                      disabled={
                        selected.includes(branch.id) &&
                        selected[idx] !== branch.id
                      }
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

      <div className="flex gap-4 mt-8">
        <button
          onClick={onBack}
          className="flex-1 border border-line-strong text-cream rounded-[8px] py-[13px] font-semibold text-[15px] hover:border-clay transition-[border-color] duration-150"
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!canContinue}
          className="flex-1 bg-clay hover:bg-clay-hover disabled:opacity-40 disabled:cursor-not-allowed text-clay-ink font-semibold text-[15px] py-[13px] rounded-[8px] transition-[background-color] duration-150"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
