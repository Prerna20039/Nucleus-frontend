'use client';

import { useState, useEffect } from 'react';
import WorkspaceCard from './WorkspaceCard';
import WorkspaceModal from './WorkspaceModal';

interface WorkspacesGridProps {
  viewMode: 'grid' | 'list';
}

export default function WorkspacesGrid({ viewMode }: WorkspacesGridProps) {
  const [workspaces, setWorkspaces] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [selectedWorkspace, setSelectedWorkspace] = useState<any>(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);

  useEffect(() => {
    const fetchWorkspaces = async () => {
      try {
        const token = localStorage.getItem("accessToken");

        // ✅ Get userId from localStorage
        const user = JSON.parse(localStorage.getItem("user") || "{}");
        const userId = user?.id;

        if (!userId) {
          console.error("User ID not found");
          return;
        }

        const response = await fetch(
          `http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/workspace/user/${userId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const result = await response.json();

        if (response.ok) {
          console.log("Fetched workspaces:", result);

          // ✅ Adjust based on backend response
          const data = result.data || result;

          const formatted = data.map((ws: any) => ({
            id: ws.id,
            title: ws.name,
            description: ws.description,
            color: ws.color || 'purple',
            members: ['A', 'B'], // temporary placeholder
            status: 'active',
            memberCount: ws.memberCount || 1,
          }));

          setWorkspaces(formatted);
        } else {
          console.error(result.message);
        }
      } catch (error) {
        console.error("Error fetching workspaces:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWorkspaces();
  }, []);

  // ✅ Loading UI
  if (loading) {
    return <p className="text-white">Loading workspaces...</p>;
  }

  // ✅ LIST VIEW
  if (viewMode === "list") {
  return (
    <>
      {showUpdateModal && selectedWorkspace && (
        <WorkspaceModal
          mode="update"
          workspaceId={selectedWorkspace.id}
          initialData={{
            title: selectedWorkspace.title,
            description: selectedWorkspace.description,
          }}
          onClose={() => {
            setShowUpdateModal(false);
            setSelectedWorkspace(null);
          }}
        />
      )}

      <div className="space-y-3 mb-12">
        {workspaces.map((workspace) => (
          <div
            key={workspace.id}
            className="group rounded-xl p-5 flex items-center justify-between border border-slate-700/50 hover:border-violet-500/40 hover:bg-slate-800/80 transition-all duration-300"
          >
            <div>
              <h3 className="font-semibold text-white">
                {workspace.title}
              </h3>

              <p className="text-sm text-zinc-400 mt-1">
                {workspace.description}
              </p>
            </div>

            {/* Three Dots */}
            <div className="relative">
              <button
                onClick={() =>
                  setOpenMenuId(
                    openMenuId === workspace.id ? null : workspace.id
                  )
                }
                className="text-zinc-400 hover:text-white text-xl px-2"
              >
                ⋯
              </button>

              {openMenuId === workspace.id && (
                <div className="absolute right-0 mt-2 w-48 bg-[#1b1b1b] border border-zinc-700 rounded-lg shadow-xl z-50">
                  <button
                    className="w-full text-left px-4 py-3 hover:bg-zinc-800 text-white rounded-lg"
                    onClick={() => {
                      setSelectedWorkspace(workspace);
                      setShowUpdateModal(true);
                      setOpenMenuId(null);
                    }}
                  >
                   Update Workspace
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

  // ✅ GRID VIEW

return (
  <>
    {/* Modal */}
    {isModalOpen && (
  <WorkspaceModal
    mode="create"
    onClose={() => setIsModalOpen(false)}
  />
)}

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
      {workspaces.map((workspace) => (
        <WorkspaceCard
          key={workspace.id}
          id={workspace.id}
          title={workspace.title}
          description={workspace.description}
          members={workspace.members}
          status={workspace.status}
          memberCount={workspace.memberCount}
        />
      ))}

      {/* ➕ Add Workspace Card */}
      <div
        className="group cursor-pointer"
        onClick={() => setIsModalOpen(true)}
      >
        <div className="rounded-xl overflow-hidden hover:scale-105 transition-transform">
          <div className="bg-slate-800 hover:bg-slate-700 h-56 flex flex-col items-center justify-center gap-4 border-2 border-dashed border-gray-700 hover:border-gray-600">
            <div className="w-12 h-12 rounded-full border-2 border-gray-600 flex items-center justify-center text-gray-400">
              <span className="text-2xl">+</span>
            </div>

            <p className="text-gray-400 text-center">
              <span className="block font-medium">Add Workspace</span>
              <span className="text-sm">Create a new workspace</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  </>
);
}