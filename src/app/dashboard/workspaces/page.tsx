'use client';

import { useState } from 'react';
import Header from '@/src/components/dashboard/Header';
import Sidebar from '@/src/components/dashboard/Sidebar';
import WorkspacesGrid from '@/src/components/dashboard/WorkspacesGrid';
import RecentActivity from '@/src/components/dashboard/RecentActivity';
import WorkspaceModal from '@/src/components/dashboard/WorkspaceModal';
import JoinProjectModal from '@/src/components/workspace/JoinProjectModal';

export default function DashboardPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [createWorkspaceOpen, setCreateWorkspaceOpen] = useState(false);
  const [joinProjectOpen, setJoinProjectOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#111111] text-white overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/60 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />

          <div className="fixed left-0 top-0 z-50 h-screen lg:hidden">
            <Sidebar />
          </div>
        </>
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header
  title="Workspaces"
  actionText="Create Workspace"
  secondaryActionText="Join Project"
  onActionClick={() => setCreateWorkspaceOpen(true)}
  onSecondaryActionClick={() => setJoinProjectOpen(true)}
  showSecondaryActionButton={true}
/>

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-6 py-8">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight">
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