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

const GRADIENT_MAP: Record<string, string> = {
  income: "from-emerald-500 to-green-600",
  procedures: "from-blue-500 to-cyan-600",
  workLife: "from-rose-500 to-pink-600",
  superSpec: "from-violet-500 to-purple-600",
  prestige: "from-amber-500 to-orange-600",
};

interface SortableCardProps {
  priority: Priority;
  index: number;
}

function SortableCard({ priority, index }: SortableCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: priority.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const Icon = ICON_MAP[priority.iconKey] ?? TrendingUp;
  const gradient = GRADIENT_MAP[priority.id] ?? "from-slate-500 to-slate-600";

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`group flex items-center gap-5 p-5 rounded-2xl cursor-grab active:cursor-grabbing
        touch-none select-none transition-all duration-200
        bg-gradient-to-r ${gradient} shadow-lg
        ${isDragging ? "opacity-50 scale-95 z-50" : "opacity-100 hover:scale-[1.02] hover:shadow-2xl"}`}
    >
      <div className="text-4xl font-black w-14 h-14 flex items-center justify-center bg-white/25 backdrop-blur-sm rounded-xl group-hover:bg-white/35 transition-colors flex-shrink-0">
        {index + 1}
      </div>
      <Icon className="w-7 h-7 flex-shrink-0" />
      <div className="flex-1 font-bold text-lg">{priority.label}</div>
      <div className="text-3xl opacity-50 group-hover:opacity-100 transition-opacity">⋮⋮</div>
    </div>
  );
}

interface PriorityRankerProps {
  priorities: Priority[];
  onChange: (priorities: Priority[]) => void;
  onNext: () => void;
}

export default function PriorityRanker({ priorities, onChange, onNext }: PriorityRankerProps) {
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
    <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-xl rounded-3xl p-8 md:p-10 border border-cyan-500/30 shadow-2xl">
      <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent">
        What drives your decision?
      </h2>
      <p className="text-cyan-200/80 mb-8 text-lg">
        Drag to rank your priorities — we'll reverse-engineer the perfect match
      </p>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={priorities.map((p) => p.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-4">
            {priorities.map((priority, index) => (
              <SortableCard key={priority.id} priority={priority} index={index} />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <button
        onClick={onNext}
        className="w-full mt-10 bg-gradient-to-r from-cyan-500 via-teal-500 to-purple-600 hover:from-cyan-400 hover:via-teal-400 hover:to-purple-500 text-white font-bold text-lg py-5 rounded-2xl transition-all transform hover:scale-[1.02] hover:shadow-2xl shadow-lg"
      >
        Continue to Branch Selection →
      </button>
    </div>
  );
}
