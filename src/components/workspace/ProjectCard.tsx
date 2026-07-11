"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import CreateProjectModal from "../dashboard/CreateProjectModal";
import { apiFetch } from "@/src/libs/api";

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
  const [editOpen, setEditOpen] = useState(false);

  const router = useRouter();

  const handleDelete = async () => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this project?"
  );

  if (!confirmed) return;

  try {
    const token = localStorage.getItem("accessToken");

    const response = await apiFetch(
      `http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/project/${project.id}`,
      {
        method: "DELETE", // Use PATCH if your backend actually expects PATCH
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.ok) {
      onDelete(project.id);
    } else {
    }
  } catch (err) {
    console.error(err);
  }};

  return (
    <>
    <div
  className="card"
  onClick={() =>
    router.push(`/dashboard/workspaces/${id}/projects/${project.id}`)
  }
>
  {/* Header */}
  <div className="card-top">
  <div className="project-info min-w-0">
    <h3 className="card-title truncate">{project.name}</h3>
    <p className="card-desc line-clamp-2">{project.description}</p>
  </div>

  <div className="menu-wrapper shrink-0">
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
      <button
        className="dropdown-item"
        onClick={(e) => {
          e.stopPropagation();
          setMenuOpen(false);
          setEditOpen(true);
        }}
      >
        Edit
      </button>
        <button className="dropdown-item">Duplicate</button>
        <button
          className="dropdown-item danger"
          onClick={(e) => {
            e.stopPropagation();
            handleDelete();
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

{editOpen && (
      <CreateProjectModal
        workspaceId={id}
        project={project}
        isEdit={true}
        onClose={() => setEditOpen(false)}
      />
    )}

</>
  );

  
}