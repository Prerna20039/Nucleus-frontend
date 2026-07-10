export interface TaskMember {
    id: number;
    displayName: string;
    email: string;
}

export interface Task {
    id: number;
    title: string;
    description: string;
    priority: "LOW" | "MEDIUM" | "HIGH";
    status: "TODO" | "IN_PROGRESS" | "REVIEW" | "DONE";
    startDate: string;
    endDate: string;
    assignTo: TaskMember[];
}