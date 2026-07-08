"use client";

import { useState } from "react";
import { ProjectStatus } from "@/src/types/project";

const STATUSES: ProjectStatus[] = [
  "IN PROGRESS",
  "PLANNING",
  "REVIEW",
  "BACKLOG",
];

interface CreateProjectModalProps {
  workspaceId: number;
  onClose: () => void;
}

export default function CreateProjectModal({
  workspaceId,
  onClose,
}: CreateProjectModalProps) {
  

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!name.trim()) {
    alert("Project name is required");
    return;
  }

  setIsSubmitting(true);

  try {
    const token = localStorage.getItem("accessToken");

    const response = await fetch(
      "http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/project/add",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name,
          description,
          workspaceId,
        }),
      }
    );

    const result = await response.json();

    if (response.ok) {
      alert("Project created successfully");

      onClose();

      window.location.reload();
    } else {
      alert(result.message || "Failed to create project");
    }
  } catch (err) {
    console.error(err);
    alert("Something went wrong");
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <>
  <div
    className="fixed inset-0 bg-black/70 z-40"
    onClick={onClose}
  />

  <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
    <div
      className="w-full max-w-lg rounded-xl border border-zinc-800 bg-black shadow-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}

      <div className="flex items-start justify-between border-b border-zinc-800 px-6 py-5">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Create Project
          </h2>

          <p className="mt-1 text-sm text-zinc-500">
            Create a new project inside this workspace.
          </p>
        </div>

        <button
          onClick={onClose}
          className="text-zinc-500 hover:text-white"
        >
          ✕
        </button>
      </div>

      {/* Form */}

      <form
        onSubmit={handleSubmit}
        className="space-y-5 p-6"
      >
        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-300">
            Project Name
          </label>

          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Authentication Module"
            className="
              w-full
              rounded-lg
              border
              border-zinc-800
              bg-zinc-950
              px-4
              py-3
              text-white
              placeholder:text-zinc-600
              focus:border-zinc-700
              focus:outline-none
            "
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-300">
            Description
          </label>

          <textarea
            rows={5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the project..."
            className="
              w-full
              resize-none
              rounded-lg
              border
              border-zinc-800
              bg-zinc-950
              px-4
              py-3
              text-white
              placeholder:text-zinc-600
              focus:border-zinc-700
              focus:outline-none
            "
          />
        </div>

        <div className="flex justify-end gap-3 border-t border-zinc-800 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-zinc-400 hover:text-white"
          >
            Cancel
          </button>

          <button
            disabled={isSubmitting}
            className="
              rounded-lg
              bg-white
              px-5
              py-2
              font-medium
              text-black
              hover:bg-zinc-200
              disabled:opacity-50
            "
          >
            {isSubmitting ? "Creating..." : "Create Project"}
          </button>
        </div>
      </form>
    </div>
  </div>
</>
  );
}