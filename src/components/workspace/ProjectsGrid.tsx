"use client";

import { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";
import { apiFetch } from "@/src/libs/api";

interface ProjectsGridProps {
  loading: boolean;
  projects: any[];
  workspaceId: number;
  onCreateProject: () => void;
}

export default function ProjectsGrid({
  loading,
  projects,
  workspaceId,
  onCreateProject,
}: ProjectsGridProps) {

  const [projectMembers, setProjectMembers] = useState<
    Record<number, any[]>
  >({});

  useEffect(() => {
    if (projects.length) {
        apiFetchAllProjectMembers();
    }
}, [projects]);

console.log("Projects in ProjectsGrid:", projects);
console.log("workspace is : ",workspaceId)

console.table(
  projects.map((p) => ({
    id: p.id,
    name: p.name,
  }))
);

  const apiFetchAllProjectMembers = async () => {
    const token = localStorage.getItem("accessToken");

    const membersMap: Record<number, any[]> = {};

    await Promise.all(
        projects.map(async (project) => {
            try {
                const response = await apiFetch(
                    `http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/project/users/${project.id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const result = await response.json();

                membersMap[project.id] =
                    response.ok && result.status ? result.data : [];
            } catch {
                membersMap[project.id] = [];
            }
        })
    );

    setProjectMembers(membersMap);
};

  

  return (
    <div className="grid-wrapper">
      
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onDelete={() => {}}
          id={workspaceId}
          members={projectMembers[project.id] || []}
        />
      ))}

      <button className="add-card" onClick={onCreateProject}>
  <span className="add-icon">+</span>
  <span className="add-label">Add New Project</span>
</button>

      <style jsx>{`
        .grid-wrapper {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        @media (max-width: 1100px) {
          .grid-wrapper {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 700px) {
          .grid-wrapper {
            grid-template-columns: 1fr;
            gap: 14px;
          }
        }

        .add-card {
          background: transparent;
          border: 2px dashed #1e293b;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          cursor: pointer;
          min-height: 190px;
          transition: border-color 0.2s, background 0.2s;
          color: #475569;
        }

        .add-card:hover {
          border-color: #6366f1;
          background: #1a1d2e;
          color: #a5b4fc;
        }

        .add-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 2px solid currentColor;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
        }

        .add-label {
          font-size: 14px;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
}