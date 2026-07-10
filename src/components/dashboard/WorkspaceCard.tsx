"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import WorkspaceModal from "./WorkspaceModal";

interface WorkspaceCardProps {
  id: number;
  title: string;
  description: string;
  members: string[];
  status: "active" | "inactive";
  memberCount: number;
}

export default function WorkspaceCard({
  id,
  title,
  description,
  members,
  status,
  memberCount,
}: WorkspaceCardProps) {
  const router = useRouter();

  

  const [showMenu, setShowMenu] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  return (
    <>
      <div
        onClick={() => router.push("/dashboard/workspaces/" + id)}
        className="cursor-pointer"
      >
        <div className="relative bg-[#181818] border border-zinc-800 rounded-xl p-4 sm:p-5 hover:border-zinc-700 hover:bg-[#1c1c1c] transition-all duration-200">

          {/* Header */}
          <div className="flex items-start justify-between mb-5 gap-3">
            <div className="min-w-0">
              <h3 className="text-white font-medium text-lg truncate">{title}</h3>
            </div>

            {/* Three Dots */}
            <div className="relative shrink-0">
  <button
    className="text-zinc-500 hover:text-white px-2"
    onClick={(e) => {
      e.stopPropagation();
      setShowMenu(!showMenu);
    }}
  >
    ⋯
  </button>

  {showMenu && (
    <div
      className="absolute right-0 mt-2 w-44 sm:w-48 rounded-lg border border-zinc-700 bg-[#1b1b1b] shadow-xl z-10"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="w-full px-4 py-3 text-left text-sm text-white hover:bg-zinc-800 rounded-lg"
        onClick={() => {
          setShowMenu(false);
          setShowUpdateModal(true);
        }}
      >
        Update Workspace
      </button>
    </div>
  )}
</div>
            
          </div>
        </div>
      </div>

      {showUpdateModal && (
      <WorkspaceModal
      mode="update"
      workspaceId={id}
      initialData={{
        title,
        description,
      }}
      onClose={() => setShowUpdateModal(false)}
    />
    )}
    </>
  );
}