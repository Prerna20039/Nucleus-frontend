"use client";

import { useState } from "react";
import { Project, ProjectStatus } from "@/src/types/Project";

const STATUS_CONFIG: Record<
  ProjectStatus,
  { label: string; color: string; bg: string }
> = {
  "IN PROGRESS": { label: "IN PROGRESS", color: "#34d399", bg: "#052e1e" },
  REVIEW: { label: "REVIEW", color: "#fbbf24", bg: "#2d1f00" },
  PLANNING: { label: "PLANNING", color: "#60a5fa", bg: "#0c1e3a" },
  BACKLOG: { label: "BACKLOG", color: "#94a3b8", bg: "#1e293b" },
  COMPLETED: { label: "COMPLETED", color: "#a78bfa", bg: "#1e1040" },
};

interface ProjectCardProps {
  project: Project;
  onDelete: (id: string) => void;
}

export default function ProjectCard({ project, onDelete }: ProjectCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const status = STATUS_CONFIG[project.status];

  return (
    <div className="card">
      {/* Top row: icon + status + menu */}
      <div className="card-top">
        <div
          className="project-icon"
          style={{ background: project.iconBg + "33" }}
        >
          <span>{project.icon}</span>
        </div>

        <div className="card-top-right">
          <span
            className="status-badge"
            style={{ color: status.color, background: status.bg }}
          >
            {status.label}
          </span>

          <div className="menu-wrapper">
            <button
              className="menu-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Project options"
            >
              ···
            </button>
            {menuOpen && (
              <div className="dropdown">
                <button className="dropdown-item">✏️ Edit</button>
                <button className="dropdown-item">📋 Duplicate</button>
                <button
                  className="dropdown-item danger"
                  onClick={() => onDelete(project.id)}
                >
                  🗑️ Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Title & description */}
      <h3 className="card-title">{project.title}</h3>
      <p className="card-desc">{project.description}</p>

      {/* Progress bar */}
      <div className="progress-wrapper">
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="card-footer">
        <div className="due-date">
          <span className="cal-icon">📅</span>
          {project.dueDate}
        </div>
        <span className="pct">{project.progress}%</span>
      </div>

      <style jsx>{`
        .card {
          background: #161b2e;
          border: 1px solid #1e2a40;
          border-radius: 12px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          transition: border-color 0.2s, transform 0.2s, box-shadow 0.2s;
          cursor: default;
          position: relative;
        }

        .card:hover {
          border-color: #6366f155;
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(99, 102, 241, 0.08);
        }

        .card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .project-icon {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
        }

        .card-top-right {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .status-badge {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.5px;
          padding: 3px 8px;
          border-radius: 4px;
        }

        .menu-wrapper {
          position: relative;
        }

        .menu-btn {
          background: transparent;
          border: none;
          color: #475569;
          font-size: 16px;
          cursor: pointer;
          padding: 2px 6px;
          border-radius: 4px;
          line-height: 1;
          letter-spacing: 1px;
          transition: background 0.15s, color 0.15s;
        }

        .menu-btn:hover {
          background: #1e293b;
          color: #e2e8f0;
        }

        .dropdown {
          position: absolute;
          right: 0;
          top: calc(100% + 6px);
          background: #1e293b;
          border: 1px solid #334155;
          border-radius: 8px;
          padding: 6px;
          min-width: 150px;
          z-index: 50;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
        }

        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 100%;
          background: transparent;
          border: none;
          color: #94a3b8;
          font-size: 13px;
          padding: 8px 10px;
          border-radius: 6px;
          cursor: pointer;
          text-align: left;
          transition: background 0.15s, color 0.15s;
        }

        .dropdown-item:hover {
          background: #0f172a;
          color: #e2e8f0;
        }

        .dropdown-item.danger:hover {
          color: #f87171;
        }

        .card-title {
          font-size: 15px;
          font-weight: 700;
          color: #f1f5f9;
          margin: 0;
          line-height: 1.3;
        }

        .card-desc {
          font-size: 12.5px;
          color: #64748b;
          margin: 0;
          line-height: 1.6;
          flex: 1;
        }

        .progress-wrapper {
          margin-top: 4px;
        }

        .progress-track {
          height: 4px;
          background: #1e293b;
          border-radius: 99px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #6366f1, #818cf8);
          border-radius: 99px;
          transition: width 0.6s ease;
        }

        .card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 2px;
        }

        .due-date {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          color: #475569;
        }

        .cal-icon {
          font-size: 11px;
        }

        .pct {
          font-size: 12px;
          font-weight: 600;
          color: #818cf8;
        }
      `}</style>
    </div>
  );
}