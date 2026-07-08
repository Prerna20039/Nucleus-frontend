"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MoreHorizontal } from "lucide-react";

interface ProjectsGridProps {
  loading: boolean;
  projects: any[];
  workspaceId: number;
}
export default function ProjectsGrid({
  loading,
  projects,
  workspaceId,
}: ProjectsGridProps)  {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState<number | null>(null);

  const filteredProjects = projects.filter((project) =>
    project.name?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="h-56 rounded-xl bg-[#181818] border border-zinc-800 animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <>
      

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <div className="border border-dashed border-zinc-700 rounded-xl py-20 text-center">
          <h3 className="text-lg font-semibold text-white">
            No Projects Found
          </h3>

          <p className="text-zinc-500 mt-2">
            Create your first project inside this workspace.
          </p>
        </div>
      )}

      {/* Grid */}
      {filteredProjects.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() =>
                router.push(`/dashboard/workspaces/${workspaceId}/projects/${project.id}`)
              }
              className="cursor-pointer rounded-xl border border-zinc-800 bg-[#181818] hover:bg-[#1d1d1d] hover:border-zinc-700 transition"
            >
              <div className="p-5">
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-lg font-semibold text-white">
                      {project.name}
                    </h2>

                    <p className="mt-2 text-sm text-zinc-500 line-clamp-2">
                      {project.description ||
                        "No description available."}
                    </p>
                  </div>

                  <div className="relative">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();

                        setMenuOpen(
                          menuOpen === project.id
                            ? null
                            : project.id
                        );
                      }}
                      className="text-zinc-500 hover:text-white"
                    >
                      <MoreHorizontal size={18} />
                    </button>

                    {menuOpen === project.id && (
                      <div
                        className="absolute right-0 mt-2 w-40 rounded-lg border border-zinc-700 bg-[#1b1b1b] shadow-xl z-20"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button className="w-full text-left px-4 py-3 hover:bg-zinc-800 text-sm text-white">
                          Edit Project
                        </button>

                        <button className="w-full text-left px-4 py-3 hover:bg-zinc-800 text-sm text-red-400">
                          Delete Project
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Divider */}
                <div className="my-5 border-t border-zinc-800" />

                {/* Status */}
                <div className="flex justify-between">
                  <div>
                    <p className="text-xs uppercase text-zinc-500">
                      Status
                    </p>

                    <span className="mt-2 inline-flex rounded-full bg-green-500/15 px-3 py-1 text-xs font-medium text-green-400">
                      {project.status || "PLANNING"}
                    </span>
                  </div>

                  <div className="text-right">
                    <p className="text-xs uppercase text-zinc-500">
                      Due Date
                    </p>

                    <p className="mt-2 text-sm text-white">
                      {project.dueDate || "--"}
                    </p>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-6 flex items-center justify-between border-t border-zinc-800 pt-4">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="h-8 w-8 rounded-full border-2 border-[#181818] bg-zinc-700"
                      />
                    ))}
                  </div>

                  <span className="text-xs text-zinc-500">
                    Open →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}