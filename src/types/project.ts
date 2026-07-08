export type ProjectStatus = "IN PROGRESS" | "REVIEW" | "PLANNING" | "BACKLOG" | "COMPLETED";

export interface Project {
  id: string;
  title: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  dueDate: string;
  icon: string;
  iconBg: string;
}