"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import Sidebar from "@/src/components/dashboard/Sidebar";
import Header from "@/src/components/dashboard/Header";

import WorkspaceHeader from "@/src/components/workspace/WorkspaceHeader";
import ProjectsGrid from "@/src/components/workspace/ProjectsGrid";
import CreateProjectModal from "@/src/components/dashboard/CreateProjectModal";
import JoinProjectModal from "@/src/components/workspace/JoinProjectModal";

import { apiFetch } from "@/src/libs/api";

export default function WorkspaceDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const workspaceId = Number(params.workspaceId);

  console.log("Workspace ID:", workspaceId);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [workspace, setWorkspace] = useState<any>(null);

  const [projects, setProjects] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);
  const [joinOpen, setJoinOpen] = useState(false);
  const [showCreateProject, setShowCreateProject] = useState(false);

  useEffect(() => {
    apiFetchWorkspace();
    apiFetchProjects();
  }, []);

  const apiFetchWorkspace = async () => {
    try {
      const token = localStorage.getItem("accessToken");

      const response = await apiFetch(
        `http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/workspace/${workspaceId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (response.ok) {
        setWorkspace(result.data ?? result);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const apiFetchProjects = async () => {
    try {
      const token = localStorage.getItem("accessToken");

      const response = await apiFetch(
        `http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/project/workspace/${workspaceId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (response.ok) {
        setProjects(result.data ?? result);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#111111] text-white overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
        />
      </div>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/70 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />

          <div className="fixed left-0 top-0 z-50 h-screen lg:hidden">
            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />
          </div>
        </>
      )}

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header
          title={workspace?.name}
          searchPlaceholder="Search projects..."
          actionText="New Project"
          onActionClick={() => setShowCreateProject(true)}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">

            <WorkspaceHeader
              workspace={workspace}
              onBack={() => router.back()}
              onCreateProject={() => setShowCreateProject(true)}
              onJoinProject={() => setJoinOpen(true)}
            />

            <div className="mt-8 sm:mt-10">
              <ProjectsGrid
                loading={loading}
                projects={projects}
                workspaceId={workspaceId}
                onCreateProject={() => setShowCreateProject(true)}
              />
            </div>

          </div>
        </main>
      </div>

      {showCreateProject && (
        <CreateProjectModal
          workspaceId={workspaceId}
          onClose={() => setShowCreateProject(false)}
        />
      )}

      <JoinProjectModal
        isOpen={joinOpen}
        onClose={() => setJoinOpen(false)}
        onSuccess={apiFetchProjects}
      />
    </div>
  );
}