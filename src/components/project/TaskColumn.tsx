"use client";

import { CirclePlus } from "lucide-react";
import TaskCard from "./TaskCard";
import { useState } from "react";
import TaskDetailsDrawer from "./TaskDetailsDrawer";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

interface Task {
  id: number;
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
  refreshTasks: () => void;
  projectId: number;
}

export default function TaskColumn({
  title,
  color,
  tasks,
  refreshTasks,
  projectId
}: TaskColumnProps) {
  const [selectedTask, setSelectedTask] = useState<any>(null);

  const { setNodeRef, isOver } = useDroppable({
    id: title,
  });

  return (
    <>
      <div
        ref={setNodeRef}
        className={`rounded-xl border p-3 sm:p-4 transition-all ${
          isOver
            ? "border-blue-500 bg-[#1d2430]"
            : "border-zinc-800 bg-[#181818]"
        }`}
      >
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

        <SortableContext
          items={tasks.map((task) => task.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3 min-h-[300px] sm:min-h-[500px]">
            {tasks.length === 0 ? (
              <div className="flex h-32 items-center justify-center rounded-lg border border-dashed border-zinc-800">
                <div className="text-center">
                  <p className="text-sm text-zinc-500">No tasks</p>

                  <p className="mt-1 text-xs text-zinc-600">
                    Create your first task
                  </p>
                </div>
              </div>
            ) : (
              tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onClick={() => setSelectedTask(task)}
                />
              ))
            )}
          </div>
        </SortableContext>
      </div>

      {selectedTask && (
        <TaskDetailsDrawer
          task={selectedTask}
          refreshTasks={refreshTasks}
          onClose={() => setSelectedTask(null)}
          projectId={projectId}
        />
      )}
    </>
  );
}