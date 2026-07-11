"use client";

import { useState } from "react";
import { X } from "lucide-react";

interface JoinProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

import { apiFetch } from "@/src/libs/api";

export default function JoinProjectModal({
  isOpen,
  onClose,
  onSuccess,
}: JoinProjectModalProps) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleJoin = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("accessToken");

      const response = await apiFetch(
        "http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/project/joinProject",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            code: code.trim(),
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.status) {
        throw new Error(result.message || "Failed to join project");
      }


      setCode("");
      onSuccess?.();
      onClose();
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-[#111111] shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 px-4 sm:px-6 py-4 sm:py-5">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-white">
              Join Project
            </h2>

            <p className="mt-1 text-sm text-zinc-400">
              Enter the invitation code shared by your teammate.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="px-4 sm:px-6 py-5 sm:py-6">
          <label className="mb-2 block text-sm font-medium text-zinc-300">
            Join Code
          </label>

          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter join code"
            className="
              w-full
              rounded-lg
              border
              border-zinc-700
              bg-zinc-950
              px-4
              py-3
              text-white
              placeholder:text-zinc-500
              focus:border-white
              focus:outline-none
            "
          />
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row justify-end gap-3 border-t border-zinc-800 px-4 sm:px-6 py-4">
          <button
            onClick={onClose}
            className="
              rounded-lg
              border
              border-zinc-700
              px-5
              py-2.5
              text-sm
              font-medium
              text-zinc-300
              transition
              hover:bg-zinc-800
            "
          >
            Cancel
          </button>

          <button
            onClick={handleJoin}
            disabled={loading || !code.trim()}
            className="
              rounded-lg
              bg-white
              px-5
              py-2.5
              text-sm
              font-medium
              text-black
              transition
              hover:bg-zinc-200
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            {loading ? "Joining..." : "Join Project"}
          </button>
        </div>

      </div>
    </div>
  );
}