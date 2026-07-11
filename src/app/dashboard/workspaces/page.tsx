'use client';

import { useState } from 'react';
import Header from '@/src/components/dashboard/Header';
import Sidebar from '@/src/components/dashboard/Sidebar';
import WorkspacesGrid from '@/src/components/dashboard/WorkspacesGrid';
import RecentActivity from '@/src/components/dashboard/RecentActivity';
import WorkspaceModal from '@/src/components/dashboard/WorkspaceModal';
import JoinProjectModal from '@/src/components/workspace/JoinProjectModal';

import { apiFetch } from '@/src/libs/api';

export default function DashboardPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [createWorkspaceOpen, setCreateWorkspaceOpen] = useState(false);
  const [joinProjectOpen, setJoinProjectOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#111111] text-white overflow-hidden">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header
          title="Workspaces"
          actionText="Create Workspace"
          secondaryActionText="Join Project"
          onActionClick={() => setCreateWorkspaceOpen(true)}
          onSecondaryActionClick={() => setJoinProjectOpen(true)}
          showSecondaryActionButton={true}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
                  Workspaces
                </h1>

                <p className="text-sm text-zinc-500 mt-1">
                  Manage your workspaces and projects.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`px-4 py-2 text-sm rounded-md border transition ${
                    viewMode === 'grid'
                      ? 'bg-white text-black border-white'
                      : 'bg-[#181818] text-zinc-400 border-zinc-800 hover:text-white'
                  }`}
                >
                  Grid
                </button>

                <button
                  onClick={() => setViewMode('list')}
                  className={`px-4 py-2 text-sm rounded-md border transition ${
                    viewMode === 'list'
                      ? 'bg-white text-black border-white'
                      : 'bg-[#181818] text-zinc-400 border-zinc-800 hover:text-white'
                  }`}
                >
                  List
                </button>
              </div>
            </div>

            {/* Workspace Grid */}
            <div className="mb-10">
              <WorkspacesGrid viewMode={viewMode} />
            </div>

          </div>
        </main>
      </div>

      {/* Create Workspace Modal */}
      {createWorkspaceOpen && (
        <WorkspaceModal
          mode="create"
          onClose={() => setCreateWorkspaceOpen(false)}
        />
      )}

      <JoinProjectModal
        isOpen={joinProjectOpen}
        onClose={() => setJoinProjectOpen(false)}
        onSuccess={() => window.location.reload()}
      />

    </div>

  );
}