"use client";

import { useState } from "react";
import { apiFetch } from "@/src/libs/api";

interface WorkspaceModalProps {
  mode: "create" | "update";
  workspaceId?: number;

  initialData?: {
    title: string;
    description: string;
  };

  onClose: () => void;
}

export default function WorkspaceModal({
  mode,
  workspaceId,
  initialData,
  onClose,
}: WorkspaceModalProps) {
  const [formData, setFormData] = useState({
    name: initialData?.title ?? "",
    description: initialData?.description ?? "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Workspace name is required");
      return;
    }

    setIsSubmitting(true);

    try {
      const token = localStorage.getItem("accessToken");

      const url =
        mode === "create"
          ? "http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/workspace/add"
          : `http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/workspace/update/${workspaceId}`;

      const response = await apiFetch(url, {
        method: mode === "create" ? "POST" : "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formData.name,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        (
          mode === "create"
            ? "Workspace created successfully!"
            : "Workspace updated successfully!"
        );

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
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
        <div
          className="w-full max-w-lg max-h-[92vh] overflow-y-auto bg-black border border-zinc-800 rounded-xl shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-zinc-800">
            <div>
              <h2 className="text-lg font-semibold text-white">
                {mode === "create"
                  ? "Create Workspace"
                  : "Update Workspace"}
              </h2>

              <p className="text-sm text-zinc-500 mt-1">
                {mode === "create"
                  ? "Create a new workspace for your team."
                  : "Update your workspace details."}
              </p>
            </div>

            <button
              onClick={onClose}
              className="text-zinc-500 hover:text-white transition"
            >
              ✕
            </button>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="p-4 sm:p-6 space-y-5"
          >
            {/* Workspace Name */}
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Workspace Name
              </label>

              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
                placeholder="Engineering Team"
                className="
                  w-full
                  bg-zinc-950
                  border
                  border-zinc-800
                  rounded-lg
                  px-4
                  py-3
                  text-white
                  placeholder:text-zinc-600
                  focus:outline-none
                  focus:ring-1
                  focus:ring-zinc-700
                  focus:border-zinc-700
                "
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Description
              </label>

              <textarea
                rows={4}
                value={formData.description}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    description: e.target.value,
                  })
                }
                placeholder="Describe the purpose of this workspace..."
                className="
                  w-full
                  bg-zinc-950
                  border
                  border-zinc-800
                  rounded-lg
                  px-4
                  py-3
                  text-white
                  placeholder:text-zinc-600
                  resize-none
                  focus:outline-none
                  focus:ring-1
                  focus:ring-zinc-700
                  focus:border-zinc-700
                "
              />
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3 pt-4 border-t border-zinc-800">
              <button
                type="button"
                onClick={onClose}
                className="
                  px-4
                  py-2
                  text-zinc-400
                  hover:text-white
                  transition
                "
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSubmitting || !formData.name.trim()}
                className="
                  px-4
                  py-2
                  bg-white
                  text-black
                  rounded-lg
                  font-medium
                  hover:bg-zinc-200
                  transition
                  disabled:opacity-50
                  disabled:cursor-not-allowed
                "
              >
                {isSubmitting
                  ? mode === "create"
                    ? "Creating..."
                    : "Updating..."
                  : mode === "create"
                  ? "Create Workspace"
                  : "Update Workspace"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}