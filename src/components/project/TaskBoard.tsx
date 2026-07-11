"use client";

import {
  DndContext,
  DragOverlay,
  DragStartEvent,
  DragEndEvent,
} from "@dnd-kit/core";
import TaskColumn from "./TaskColumn";
import { useEffect, useState } from "react";
import TaskCard from "./TaskCard";
import { apiFetch } from "@/src/libs/api";

interface TaskBoardProps {
  tasks: any[];
  refreshTasks: () => void;
  projectId: number;
}

export default function TaskBoard({
  tasks,
  refreshTasks,
  projectId,
}: TaskBoardProps)

{

  const [boardTasks, setBoardTasks] = useState(tasks);
  const [activeTask, setActiveTask] = useState<any>(null);

  useEffect(() => {
    setBoardTasks(tasks);
  }, [tasks]);

  const columns = [
    {
      title: "TODO",
      color: "bg-zinc-500",
      tasks: boardTasks.filter((task) => task.status === "TODO"),
    },
    {
      title: "IN_PROGRESS",
      color: "bg-blue-500",
      tasks: boardTasks.filter((task) => task.status === "IN_PROGRESS"),
    },
    {
      title: "BACKLOG",
      color: "bg-purple-500",
      tasks: boardTasks.filter((task) => task.status === "BACKLOG"),
    },
    {
      title: "DONE",
      color: "bg-green-500",
      tasks: boardTasks.filter((task) => task.status === "DONE"),
    },
    {
      title: "CANCELLED",
      color: "bg-red-500",
      tasks: boardTasks.filter((task) => task.status === "CANCELLED"),
    },
  ];
const handleDragStart = (event: DragStartEvent) => {
  const task = boardTasks.find(
    (t) => t.id === Number(event.active.id)
  );

  setActiveTask(task);
};
  const handleDragEnd = async (event: DragEndEvent) => {
  const { active, over } = event;

  if (!over) return;

  const taskId = Number(active.id);
  const newStatus = String(over.id);

  const task = boardTasks.find((t) => t.id === taskId);

  if (!task) return;

  if (task.status === newStatus) return;

  // Move instantly in the UI
  setBoardTasks((prev) =>
    prev.map((t) =>
      t.id === taskId
        ? {
            ...t,
            status: newStatus,
          }
        : t
    )
  );

  const token = localStorage.getItem("accessToken");

  try {
    const response = await apiFetch(
      `http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/task/updateStatus/${taskId}`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: newStatus,
        }),
      }
    );

    if (!response.ok) {
      refreshTasks();
    }
  } catch {
    refreshTasks();
  }
  setActiveTask(null);
};

  return (
    <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="overflow-x-auto pb-2">
        <div className="flex gap-4 sm:gap-6 min-w-max px-3 sm:px-0">
          {columns.map((column) => (
            <div
              key={column.title}
              className="w-[80vw] sm:w-[340px] flex-shrink-0"
            >
              <TaskColumn
                title={column.title}
                color={column.color}
                tasks={column.tasks}
                refreshTasks={refreshTasks}
                projectId={projectId}
              />
            </div>
          ))}
        </div>
      </div>
      <DragOverlay>
  {activeTask ? (
    <div className="rotate-2 scale-105 opacity-95 shadow-2xl">
      <TaskCard task={activeTask} />
    </div>
  ) : null}
</DragOverlay>
    </DndContext>
  );
}