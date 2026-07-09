"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Member {
  id: number;
  displayName: string;
  email: string;
}

interface ProjectCardProps {
  project: any;
  members: Member[];
  id : number
  onDelete: (id: string) => void;
}

export default function ProjectCard({ project, id,onDelete, members }: ProjectCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const router = useRouter();

  return (
    <div
  className="card"
  onClick={() =>
    router.push(`/dashboard/workspaces/${id}/projects/${project.id}`)
  }
>
  {/* Header */}
  <div className="card-top">
  <div className="project-info">
    <h3 className="card-title">{project.name}</h3>
    <p className="card-desc">{project.description}</p>
  </div>

  <div className="menu-wrapper">
    <button
      className="menu-btn"
      onClick={(e) => {
        e.stopPropagation();
        setMenuOpen((o) => !o);
      }}
    >
      ⋯
    </button>

    {menuOpen && (
      <div className="dropdown">
        <button className="dropdown-item">Edit</button>
        <button className="dropdown-item">Duplicate</button>
        <button
          className="dropdown-item danger"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(project.id);
          }}
        >
          Delete
        </button>
      </div>
    )}
  </div>
</div>

    
  

  {/* Footer */}

  <div className="card-footer">

    <div className="member-list">
      {members.slice(0, 4).map((member, index) => (
        <div
          key={member.id}
          className="member-avatar"
          style={{
            marginLeft: index === 0 ? 0 : -8,
          }}
          title={member.displayName}
        >
          {member.displayName.charAt(0).toUpperCase()}
        </div>
      ))}

      {members.length > 4 && (
        <div className="member-avatar more">
          +{members.length - 4}
        </div>
      )}
    </div>

    <span className="view-text">
      View →
    </span>

  </div>
</div>
  );
}