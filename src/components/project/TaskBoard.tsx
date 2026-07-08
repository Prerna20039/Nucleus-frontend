"use client";

import TaskColumn from "./TaskColumn";

interface TaskBoardProps {
  tasks: any[];
}

export default function TaskBoard({ tasks }: TaskBoardProps) {
  const columns = [
    {
      title: "TODO",
      color: "bg-zinc-500",
      tasks: tasks.filter((task) => task.status === "TODO"),
    },
    {
      title: "IN_PROGRESS",
      color: "bg-blue-500",
      tasks: tasks.filter((task) => task.status === "IN_PROGRESS"),
    },
    {
      title: "REVIEW",
      color: "bg-yellow-500",
      tasks: tasks.filter((task) => task.status === "REVIEW"),
    },
    {
      title: "DONE",
      color: "bg-green-500",
      tasks: tasks.filter((task) => task.status === "DONE"),
    },
  ];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
      {columns.map((column) => (
        <TaskColumn
          key={column.title}
          title={column.title}
          color={column.color}
          tasks={column.tasks}
        />
      ))}
    </div>
  );
}