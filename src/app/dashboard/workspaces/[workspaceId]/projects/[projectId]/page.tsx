"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import Sidebar from "@/src/components/dashboard/Sidebar";
import ProjectHeader from "@/src/components/project/ProjectHeader";
import TaskBoard from "@/src/components/project/TaskBoard";
import CreateTaskModal from "@/src/components/project/CreateTaskModal";
import GenerateJoinCodeModal from "@/src/components/project/GenerateJoinCodeModal";

export default function ProjectPage() {
  const params = useParams();

  const projectId = Number(params.projectId);
  const workspaceId = Number(params.workspaceId);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showCreateTask, setShowCreateTask] = useState(false);

  const [shareOpen, setShareOpen] = useState(false);

  const [project, setProject] = useState<any>(null);
  const [tasks, setTasks] = useState<any[]>([]);

  useEffect(() => {
    fetchProject();
    fetchTasks();
  }, []);

  const fetchProject = async () => {
  try {
    const token = localStorage.getItem("accessToken");

    const response = await fetch(
      `http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/project/workspace/${workspaceId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = await response.json();

    if (response.ok) {
      const projects = result.data || [];

      const selectedProject = projects.find(
        (project: any) => project.id === projectId
      );

      if (selectedProject) {
        setProject(selectedProject);
      } else {
        console.error("Project not found");
      }
    } else {
      console.error(result.message);
    }
  } catch (err) {
    console.error(err);
  }
};

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("accessToken");

      const response = await fetch(
        `http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/task/taskByProject/2`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (response.ok) {
        setTasks([result.data ?? result].flat());
      } else {
        console.error(result.message);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!project) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#111111] text-white">
        Loading Project...
      </div>
    );
  }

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
        
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-7xl px-6 py-8">
        <ProjectHeader
            title={project.name}
            buttonText="New Task"
            onCreateWorkspace={() => setShowCreateTask(true)}
            onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
            onShareProject={() => setShareOpen(true)}
            />

            <div className="mt-8">
              <TaskBoard tasks={tasks} />
            </div>
          </div>
        </main>
      </div>

      {showCreateTask && (
        <CreateTaskModal
          projectId={projectId}
          onClose={() => {
            setShowCreateTask(false);
            fetchTasks();
          }}
        />
      )}

      <GenerateJoinCodeModal
    isOpen={shareOpen}
    onClose={() => setShareOpen(false)}
    projectId={Number(projectId)}
/>
    </div>
  );
}