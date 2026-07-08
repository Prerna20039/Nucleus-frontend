"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import { Project } from "@/src/types/project";

const INITIAL_PROJECTS: Project[] = [
  {
    id: "1",
    title: "Marketing Q4 Launch",
    description:
      "Strategic rollout of the new product suite across EMEA and NA markets...",
    status: "IN PROGRESS",
    progress: 65,
    dueDate: "Dec 15, 2023",
    icon: "📊",
    iconBg: "#6366f1",
  },
  {
    id: "2",
    title: "API Integration Docs",
    description:
      "Updating the developer portal with new endpoint documentation and...",
    status: "REVIEW",
    progress: 88,
    dueDate: "Dec 22, 2023",
    icon: "📄",
    iconBg: "#3b82f6",
  },
  {
    id: "3",
    title: "Security Audit 2024",
    description:
      "Internal review of all authentication protocols and data encryption...",
    status: "PLANNING",
    progress: 15,
    dueDate: "Jan 10, 2024",
    icon: "🔒",
    iconBg: "#6366f1",
  },
  {
    id: "4",
    title: "Design System v2.0",
    description:
      "Migrating the legacy component library to a modern, headless...",
    status: "IN PROGRESS",
    progress: 42,
    dueDate: "Feb 05, 2024",
    icon: "✏️",
    iconBg: "#8b5cf6",
  },
  {
    id: "5",
    title: "Database Migration",
    description:
      "Transitioning from legacy storage to a high-availability distributed databa...",
    status: "BACKLOG",
    progress: 5,
    dueDate: "TBD",
    icon: "🗄️",
    iconBg: "#3b82f6",
  },
];

interface ProjectsGridProps {
  onCreateProject: () => void;
}

export default function ProjectsGrid({ onCreateProject }: ProjectsGridProps) {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);

  const handleDelete = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="grid-wrapper">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} onDelete={handleDelete} />
      ))}

      {/* Add New Project card */}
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
          line-height: 1;
        }

        .add-label {
          font-size: 14px;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
}