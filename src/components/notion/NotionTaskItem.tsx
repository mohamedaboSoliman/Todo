import React, { useState } from "react";
import { GripVertical, Trash2, Check, Flag, MoreHorizontal, Star } from "lucide-react";
import { Todo } from "./types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface NotionTaskItemProps {
  todo: Todo;
  index?: number;
  onToggle?: (id: string) => void;
  onDelete?: (id: string) => void;
  onUpdate?: (id: string, title: string) => void;
  onUpdatePriority?: (id: string, priority: Todo["priority"]) => void;
  onToggleImportant?: (id: string) => void;
  onDragStart?: (e: React.DragEvent, index: number) => void;
  onDragOver?: (e: React.DragEvent, index: number) => void;
  onDragEnd?: () => void;
  isDragging?: boolean;
  isDragOver?: boolean;
}

const priorityColors = {
  high: { bg: "#fbe4e4", text: "#eb5757", label: "عالية" },
  medium: { bg: "#fdecc8", text: "#e9a23b", label: "متوسطة" },
  low: { bg: "#ddedea", text: "#0f7b6c", label: "منخفضة" },
};

export function NotionTaskItem({
  todo,
  index = 0,
  onToggle = () => {},
  onDelete = () => {},
  onUpdate = () => {},
  onUpdatePriority = () => {},
  onToggleImportant = () => {},
  onDragStart = () => {},
  onDragOver = () => {},
  onDragEnd = () => {},
  isDragging = false,
  isDragOver = false,
}: NotionTaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.title);
  const [isHovered, setIsHovered] = useState(false);

  const handleSubmit = () => {
    if (editValue.trim()) {
      onUpdate(todo.id, editValue.trim());
    } else {
      setEditValue(todo.title);
    }
    setIsEditing(false);
  };

  const priority = priorityColors[todo.priority];

  return (
    <div
      className="group flex items-center gap-2 rounded-md px-2 py-2 transition-all duration-150"
      style={{
        backgroundColor: isHovered ? "#f7f6f3" : "transparent",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Drag Handle */}
      <div
        className="flex h-6 w-6 cursor-grab items-center justify-center rounded opacity-0 transition-opacity group-hover:opacity-100"
        style={{ color: "#9b9a97" }}
      >
        <GripVertical size={14} />
      </div>

      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className="flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center rounded border-2 transition-all duration-200"
        style={{
          borderColor: todo.completed ? "#2383e2" : "#c3c2c0",
          backgroundColor: todo.completed ? "#2383e2" : "transparent",
        }}
      >
        {todo.completed && <Check size={12} className="text-white" strokeWidth={3} />}
      </button>

      {/* Task Content */}
      <div className="flex flex-1 items-center gap-2">
        {isEditing ? (
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleSubmit}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSubmit();
              if (e.key === "Escape") {
                setEditValue(todo.title);
                setIsEditing(false);
              }
            }}
            className="flex-1 bg-transparent text-sm outline-none"
            style={{ color: "#37352f" }}
            autoFocus
            dir="rtl"
          />
        ) : (
          <span
            onClick={() => setIsEditing(true)}
            className={`flex-1 cursor-text text-sm transition-colors ${
              todo.completed ? "line-through" : ""
            }`}
            style={{ color: todo.completed ? "#9b9a97" : "#37352f" }}
          >
            {todo.title}
          </span>
        )}

        {/* Priority Tag */}
        <span
          className="rounded px-2 py-0.5 text-xs font-medium"
          style={{ backgroundColor: priority.bg, color: priority.text }}
        >
          {priority.label}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
        {/* Priority Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="flex h-6 w-6 items-center justify-center rounded transition-colors hover:bg-black/5"
              style={{ color: "#9b9a97" }}
            >
              <Flag size={14} />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-32">
            <DropdownMenuItem
              onClick={() => onUpdatePriority(todo.id, "high")}
              className="text-sm"
            >
              <span
                className="mr-2 h-2 w-2 rounded-full"
                style={{ backgroundColor: priorityColors.high.text }}
              />
              عالية
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onUpdatePriority(todo.id, "medium")}
              className="text-sm"
            >
              <span
                className="mr-2 h-2 w-2 rounded-full"
                style={{ backgroundColor: priorityColors.medium.text }}
              />
              متوسطة
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onUpdatePriority(todo.id, "low")}
              className="text-sm"
            >
              <span
                className="mr-2 h-2 w-2 rounded-full"
                style={{ backgroundColor: priorityColors.low.text }}
              />
              منخفضة
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* More Options */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="flex h-6 w-6 items-center justify-center rounded transition-colors hover:bg-black/5"
              style={{ color: "#9b9a97" }}
            >
              <MoreHorizontal size={14} />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuItem onClick={() => setIsEditing(true)} className="text-sm">
              تعديل
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onToggle(todo.id)} className="text-sm">
              {todo.completed ? "إلغاء الإكمال" : "تحديد كمكتمل"}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => onDelete(todo.id)}
              className="text-sm text-red-500"
            >
              حذف
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Delete Button */}
        <button
          onClick={() => onDelete(todo.id)}
          className="flex h-6 w-6 items-center justify-center rounded transition-colors hover:bg-red-50"
          style={{ color: "#9b9a97" }}
        >
          <Trash2 size={14} className="hover:text-red-500" />
        </button>
      </div>
    </div>
  );
}
