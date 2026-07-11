"use client";

import { useState } from "react";
import { ProjectStatus } from "@/src/types/project";
import { apiFetch } from "@/src/libs/api";

const STATUSES: ProjectStatus[] = [
  "IN PROGRESS",
  "PLANNING",
  "REVIEW",
  "BACKLOG",
];

interface CreateProjectModalProps {
  workspaceId: number;
  onClose: () => void;

  // NEW
  project?: any;
  isEdit?: boolean;
}

export default function CreateProjectModal({
  workspaceId,
  onClose,
  project,
  isEdit
}: CreateProjectModalProps) {
  

  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [name, setName] = useState(project?.name || "");
  const [description, setDescription] = useState(project?.description || "");

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!name.trim()) {
    alert("Project name is required");
    return;
  }

  setIsSubmitting(true);

  try {
    const token = localStorage.getItem("accessToken");

    const url = isEdit
      ? `http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/project/update/${project.id}`
      : 'http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/project/add';

    const method = isEdit ? "PATCH" : "POST";

    const body = isEdit
      ? {
          name,
          description,
        }
      : {
          name,
          description,
          workspaceId,
        };

    const response = await apiFetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    const result = await response.json();

    if (response.ok) {

      onClose();

      window.location.reload();
    } else {
    }
  } catch (err) {
    console.error(err);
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

  <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
    <div
      className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-xl border border-zinc-800 bg-black shadow-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}

      <div className="flex items-start justify-between border-b border-zinc-800 px-4 sm:px-6 py-4 sm:py-5">
        <div>
          <h2>
          {isEdit ? "Edit Project" : "Create Project"}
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
        className="space-y-5 p-4 sm:p-6"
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

          <button disabled={isSubmitting}>
  {isSubmitting
    ? isEdit
      ? "Updating..."
      : "Creating..."
    : isEdit
    ? "Update Project"
    : "Create Project"}
</button>
        </div>
      </form>
    </div>
  </div>
</>
  );
}