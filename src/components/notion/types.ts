export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  priority: "high" | "medium" | "low";
  createdAt: Date;
  projectId?: string;
  isImportant?: boolean;
  dueDate?: Date;
  deletedAt?: Date;
}

export interface Project {
  id: string;
  name: string;
  color: string;
  icon: string;
  createdAt: Date;
}

export interface InboxItem {
  id: string;
  title: string;
  type: "notification" | "mention" | "reminder";
  read: boolean;
  createdAt: Date;
}

export type FilterType = "all" | "active" | "completed" | "important" | "thisWeek" | "trash";
export type ViewType = "tasks" | "inbox" | "settings" | "search" | "project";
