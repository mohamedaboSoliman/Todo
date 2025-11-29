import React from "react";
import { ListTodo, CheckCircle2, Circle, TrendingUp } from "lucide-react";
import { Todo, FilterType } from "./types";
import { NotionTaskItem } from "./NotionTaskItem";
import { NotionAddTask } from "./NotionAddTask";
import { Progress } from "@/components/ui/progress";

interface NotionTaskListProps {
  todos?: Todo[];
  onAdd?: (title: string, priority: Todo["priority"]) => void;
  onToggle?: (id: string) => void;
  onDelete?: (id: string) => void;
  onUpdate?: (id: string, title: string) => void;
  onUpdatePriority?: (id: string, priority: Todo["priority"]) => void;
  filter?: FilterType;
}

const filterLabels: Record<FilterType, string> = {
  all: "جميع المهام",
  active: "المهام النشطة",
  completed: "المهام المكتملة",
};

export function NotionTaskList({
  todos = [],
  onAdd = () => {},
  onToggle = () => {},
  onDelete = () => {},
  onUpdate = () => {},
  onUpdatePriority = () => {},
  filter = "all",
}: NotionTaskListProps) {
  const completedCount = todos.filter((t) => t.completed).length;
  const totalCount = todos.length;
  const progressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="flex-1 overflow-auto" style={{ backgroundColor: "#ffffff" }}>
      <div className="mx-auto max-w-3xl px-6 py-8">
        {/* Page Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-lg"
              style={{ backgroundColor: "#f7f6f3" }}
            >
              <ListTodo size={24} style={{ color: "#37352f" }} />
            </div>
            <h1
              className="text-3xl font-bold"
              style={{ color: "#37352f", fontFamily: "'Inter', sans-serif" }}
            >
              {filterLabels[filter]}
            </h1>
          </div>
          <p className="text-sm" style={{ color: "#9b9a97" }}>
            نظّم مهامك وتابع تقدمك بسهولة
          </p>
        </div>

        {/* Progress Section */}
        <div
          className="mb-6 rounded-lg border p-4"
          style={{ borderColor: "#e9e9e7", backgroundColor: "#f7f6f3" }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <TrendingUp size={16} style={{ color: "#2383e2" }} />
              <span className="text-sm font-medium" style={{ color: "#37352f" }}>
                التقدم
              </span>
            </div>
            <span className="text-sm" style={{ color: "#9b9a97" }}>
              {completedCount} من {totalCount} مهمة مكتملة
            </span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
          <div className="mt-3 flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 size={14} style={{ color: "#0f7b6c" }} />
              <span className="text-xs" style={{ color: "#5f5e5b" }}>
                مكتملة: {completedCount}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Circle size={14} style={{ color: "#e9a23b" }} />
              <span className="text-xs" style={{ color: "#5f5e5b" }}>
                متبقية: {totalCount - completedCount}
              </span>
            </div>
          </div>
        </div>

        {/* Add Task */}
        <div className="mb-4">
          <NotionAddTask onAdd={onAdd} />
        </div>

        {/* Divider */}
        <div className="mb-4 h-px" style={{ backgroundColor: "#e9e9e7" }} />

        {/* Task List */}
        <div className="space-y-1">
          {todos.length === 0 ? (
            <div className="py-12 text-center">
              <div
                className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full"
                style={{ backgroundColor: "#f7f6f3" }}
              >
                <ListTodo size={32} style={{ color: "#9b9a97" }} />
              </div>
              <p className="text-sm" style={{ color: "#9b9a97" }}>
                لا توجد مهام حالياً
              </p>
              <p className="mt-1 text-xs" style={{ color: "#c3c2c0" }}>
                أضف مهمة جديدة للبدء
              </p>
            </div>
          ) : (
            todos.map((todo) => (
              <NotionTaskItem
                key={todo.id}
                todo={todo}
                onToggle={onToggle}
                onDelete={onDelete}
                onUpdate={onUpdate}
                onUpdatePriority={onUpdatePriority}
              />
            ))
          )}
        </div>

        {/* Footer Stats */}
        {todos.length > 0 && (
          <div
            className="mt-6 flex items-center justify-between rounded-lg border px-4 py-3"
            style={{ borderColor: "#e9e9e7" }}
          >
            <span className="text-xs" style={{ color: "#9b9a97" }}>
              {totalCount} مهمة إجمالاً
            </span>
            <div className="flex items-center gap-4">
              <span className="text-xs" style={{ color: "#0f7b6c" }}>
                ✓ {completedCount} مكتملة
              </span>
              <span className="text-xs" style={{ color: "#e9a23b" }}>
                ○ {totalCount - completedCount} متبقية
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
