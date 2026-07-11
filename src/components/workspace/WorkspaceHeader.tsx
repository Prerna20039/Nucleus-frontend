"use client";

import { ArrowLeft, Plus } from "lucide-react";
import JoinProjectModal from "@/src/components/workspace/JoinProjectModal";
import { useState } from "react";
import { apiFetch } from "@/src/libs/api";



interface WorkspaceHeaderProps {
  workspace: any;
  onBack: () => void;
  onCreateProject: () => void;
  onJoinProject: () => void;
}

export default function WorkspaceHeader({
  workspace,
  onBack,
  onCreateProject,
  onJoinProject
}: WorkspaceHeaderProps) {
  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Workspaces
      </button>

      {/* Header Card */}
    <div className="mb-8">
  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 sm:gap-6">

    {/* Left */}
    <div className="flex items-center gap-4 min-w-0">
      

      <div className="min-w-0">
        <h1 className="text-2xl sm:text-3xl font-bold text-white truncate">
          {workspace?.name || "Workspace"}
        </h1>

        <p className="mt-1 text-sm text-zinc-400">
          {workspace?.description ||
            "Manage all projects inside this workspace."}
        </p>
      </div>
    </div>

    {/* Right */}
    <div className="flex flex-wrap items-center gap-3">
  <button
    onClick={onJoinProject}
    className="
      flex items-center gap-2
      rounded-lg
      border border-zinc-700
      bg-zinc-900
      px-4 sm:px-5
      py-2 sm:py-2.5
      text-sm
      font-medium
      text-white
      hover:bg-zinc-800
      transition
      whitespace-nowrap
    "
  >
    Join Project
  </button>

  <button
    onClick={onCreateProject}
    className="
      flex items-center gap-2
      rounded-lg
      bg-white
      px-4 sm:px-5
      py-2 sm:py-2.5
      text-sm
      font-medium
      text-black
      hover:bg-zinc-200
      transition
      whitespace-nowrap
    "
  >
    <Plus size={16} />
    New Project
  </button>
</div>

      
  </div>
</div>
    </div>
  );
}