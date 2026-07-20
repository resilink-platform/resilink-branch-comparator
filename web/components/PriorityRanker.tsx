"use client";

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  TrendingUp,
  Activity,
  Heart,
  Award,
  BookOpen,
  LucideIcon,
} from "lucide-react";
import type { Priority } from "@/lib/types";

const ICON_MAP: Record<string, LucideIcon> = {
  TrendingUp,
  Activity,
  Heart,
  Award,
  BookOpen,
};

const HINT_MAP: Record<string, string> = {
  income: "Earning ceiling over a career",
  procedures: "Hands-on surgical and clinical work",
  workLife: "Hours, call burden, sustainability",
  superSpec: "DM / MCh and fellowship pathways",
  prestige: "Standing among peers and patients",
};

function GripDots() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "3px 3px",
        gap: "4px",
        opacity: 0.4,
      }}
    >
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 3,
            height: 3,
            borderRadius: "50%",
            background: "var(--cream)",
          }}
        />
      ))}
    </div>
  );
}

interface SortableCardProps {
  priority: Priority;
  index: number;
}

function SortableCard({ priority, index }: SortableCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: priority.id });

  const dndStyle = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const Icon = ICON_MAP[priority.iconKey] ?? TrendingUp;
  const isTop = index === 0;
  const hint = HINT_MAP[priority.id] ?? "";

  return (
    <div
      ref={setNodeRef}
      style={dndStyle}
      {...attributes}
      {...listeners}
      className={[
        "grid items-center",
        "grid-cols-[auto_26px_1fr_auto] max-[520px]:grid-cols-[auto_1fr_auto]",
        "gap-[18px] max-[520px]:gap-[14px]",
        "bg-card border rounded-[10px] px-[18px] py-4",
        "cursor-grab active:cursor-grabbing touch-none select-none",
        "transition-[border-color] duration-150",
        isDragging ? "opacity-50" : "",
        isTop ? "border-clay" : "border-line hover:border-line-strong",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Rank numeral */}
      <div
        className={`font-display font-normal text-[30px] tabular-nums w-7 text-center leading-none ${
          isTop ? "text-clay" : "text-sage"
        }`}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {index + 1}
      </div>

      {/* Icon (hidden on mobile) */}
      <div className="text-cream-soft flex items-center max-[520px]:hidden">
        <Icon size={22} strokeWidth={1.5} />
      </div>

      {/* Name + hint */}
      <div>
        <div className="font-semibold text-base tracking-[-0.01em] text-cream leading-snug">
          {priority.label}
        </div>
        {hint && (
          <div className="text-[13px] text-cream-soft mt-[1px]">{hint}</div>
        )}
      </div>

      {/* Drag handle */}
      <GripDots />
    </div>
  );
}

interface PriorityRankerProps {
  priorities: Priority[];
  onChange: (priorities: Priority[]) => void;
  onNext: () => void;
}

export default function PriorityRanker({
  priorities,
  onChange,
  onNext,
}: PriorityRankerProps) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 100, tolerance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIdx = priorities.findIndex((p) => p.id === active.id);
      const newIdx = priorities.findIndex((p) => p.id === over.id);
      onChange(arrayMove(priorities, oldIdx, newIdx));
    }
  }

  return (
    <div>
      {/* Eyebrow */}
      <div className="text-[12px] font-semibold uppercase tracking-[0.1em] text-clay mb-[14px]">
        Step 1 of 3
      </div>

      {/* Heading */}
      <h1 className="font-display font-normal text-[40px] max-[520px]:text-[31px] leading-[1.05] tracking-[-0.02em] text-cream mb-[14px]">
        First, what do you{" "}
        <em className="italic text-sage not-italic" style={{ fontStyle: "italic" }}>
          actually
        </em>{" "}
        want?
      </h1>

      {/* Lede */}
      <p className="text-[16px] text-cream-soft mb-[34px] max-w-[46ch] leading-[1.55]">
        Rank these five factors from most to least important. Your order decides
        how each specialty is scored — no two aspirants get the same answer.
      </p>

      {/* Sortable list */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={priorities.map((p) => p.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="flex flex-col gap-[10px]">
            {priorities.map((priority, index) => (
              <SortableCard
                key={priority.id}
                priority={priority}
                index={index}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {/* Footer */}
      <div className="flex items-center justify-between gap-4 mt-8 flex-wrap">
        <p className="text-[13px] text-cream-soft">
          Drag to reorder · your top factor carries the most weight
        </p>
        <button
          onClick={onNext}
          className="bg-clay hover:bg-clay-hover text-clay-ink font-semibold text-[15px] px-[26px] py-[13px] rounded-[8px] transition-[background-color] duration-150"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
