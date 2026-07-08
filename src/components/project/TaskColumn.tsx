"use client";

import { CirclePlus } from "lucide-react";
import TaskCard from "./TaskCard";

interface Task {
  id?: number;
  title: string;
  description?: string;
  priority: "LOW" | "MEDIUM" | "HIGH";
  status: string;
  assignTo: {
    id: number;
    displayName: string;
    email: string;
  }[];
}

interface TaskColumnProps {
  title: string;
  color: string;
  tasks: Task[];
}

export default function TaskColumn({
  title,
  color,
  tasks,
}: TaskColumnProps) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-[#181818] p-4">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${color}`} />

          <h3 className="text-sm font-semibold tracking-wide text-white">
            {title}
          </h3>

          <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-xs text-zinc-400">
            {tasks.length}
          </span>
        </div>

        <button className="text-zinc-500 hover:text-white transition">
          <CirclePlus size={18} />
        </button>
      </div>

      {/* Cards */}

      <div className="space-y-3 min-h-[500px]">
        {tasks.length === 0 ? (
          <div className="flex h-32 items-center justify-center rounded-lg border border-dashed border-zinc-800">
            <div className="text-center">
              <p className="text-sm text-zinc-500">
                No tasks
              </p>

              <p className="text-xs text-zinc-600 mt-1">
                Create your first task
              </p>
            </div>
          </div>
        ) : (
          tasks.map((task) => {
  console.log(task);

  return (
    <TaskCard
      key={task.id}
      task={task}
    />
  );
})
        )}
      </div>
    </div>
  );
}