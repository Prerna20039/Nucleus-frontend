"use client";

import { MoreHorizontal } from "lucide-react";

interface AssignedUser {
  id: number;
  displayName: string;
}

interface TaskCardProps {
  task: {
    title: string;
    description?: string;
    priority: "LOW" | "MEDIUM" | "HIGH";
    assignTo: {
      id: number;
      displayName: string;
    }[];
  };
}

export default function TaskCard({
  task,
}: TaskCardProps) {
  const priorityStyle = {
    HIGH: "bg-red-500/15 text-red-400 border border-red-500/20",
    MEDIUM: "bg-yellow-500/15 text-yellow-400 border border-yellow-500/20",
    LOW: "bg-green-500/15 text-green-400 border border-green-500/20",
  };

  return (
    <div className="rounded-xl border border-zinc-800 bg-[#111111] p-4 transition-all hover:border-zinc-700 hover:bg-[#151515]">

      {/* Header */}
      <div className="flex items-start justify-between gap-3">

        <h4 className="flex-1 text-sm font-semibold text-white leading-6">
          {task.title}
        </h4>

        <button className="rounded-md p-1 text-zinc-500 transition hover:bg-zinc-800 hover:text-white">
          <MoreHorizontal size={18} />
        </button>

      </div>

      
      {/* Footer */}

      <div className="mt-5 flex items-center justify-between">

        {/* Priority */}

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityStyle[task.priority]}`}
        >
          {task.priority}
        </span>

        {/* Assigned Users */}

        <div className="flex -space-x-2">

          {task.assignTo.length > 0 ? (
            <>
              {task.assignTo.slice(0, 3).map((user) => (
                <div
                  key={user.id}
                  title={user.displayName}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#111111] bg-white text-xs font-semibold text-black"
                >
                  {user.displayName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .substring(0, 2)
                    .toUpperCase()}
                </div>
              ))}

              {task.assignTo.length > 3 && (
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#111111] bg-zinc-700 text-xs text-white">
                  +{task.assignTo.length - 3}
                </div>
              )}
            </>
          ) : (
            <span className="text-xs text-zinc-500">
              Unassigned
            </span>
          )}

        </div>

      </div>
    </div>
  );
}