"use client";

import { ArrowLeft, Plus } from "lucide-react";

interface WorkspaceHeaderProps {
  workspace: any;
  onBack: () => void;
  onCreateProject: () => void;
}

export default function WorkspaceHeader({
  workspace,
  onBack,
  onCreateProject,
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
  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

    {/* Left */}
    <div className="flex items-center gap-4">
      

      <div>
        <h1 className="text-3xl font-bold text-white">
          {workspace?.name || "Workspace"}
        </h1>

        <p className="mt-1 text-sm text-zinc-400">
          {workspace?.description ||
            "Manage all projects inside this workspace."}
        </p>
      </div>
    </div>

    {/* Right */}
    <button
      onClick={onCreateProject}
      className="
        flex items-center gap-2
        rounded-lg
        bg-white
        px-5
        py-2.5
        text-sm
        font-medium
        text-black
        hover:bg-zinc-200
        transition
      "
    >
      <Plus size={16} />
      New Project
    </button>
  </div>
</div>
    </div>
  );
}