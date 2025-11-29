import React, { useState } from "react";
import { Plus, Flag, ChevronDown } from "lucide-react";
import { Todo } from "./types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface NotionAddTaskProps {
  onAdd?: (title: string, priority: Todo["priority"]) => void;
}

const priorityOptions = [
  { value: "high" as const, label: "عالية", color: "#eb5757" },
  { value: "medium" as const, label: "متوسطة", color: "#e9a23b" },
  { value: "low" as const, label: "منخفضة", color: "#0f7b6c" },
];

export function NotionAddTask({ onAdd = () => {} }: NotionAddTaskProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Todo["priority"]>("medium");

  const handleSubmit = () => {
    if (title.trim()) {
      onAdd(title.trim(), priority);
      setTitle("");
      setPriority("medium");
      setIsExpanded(false);
    }
  };

  const selectedPriority = priorityOptions.find((p) => p.value === priority)!;

  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm transition-colors hover:bg-black/5"
        style={{ color: "#9b9a97" }}
      >
        <Plus size={16} />
        <span>إضافة مهمة جديدة</span>
      </button>
    );
  }

  return (
    <div
      className="rounded-lg border p-3 transition-all"
      style={{ borderColor: "#e9e9e7", backgroundColor: "#ffffff" }}
    >
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSubmit();
          if (e.key === "Escape") {
            setTitle("");
            setIsExpanded(false);
          }
        }}
        placeholder="اكتب عنوان المهمة..."
        className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
        style={{ color: "#37352f" }}
        autoFocus
        dir="rtl"
      />

      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Priority Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className="flex items-center gap-1 rounded px-2 py-1 text-xs transition-colors hover:bg-black/5"
                style={{ color: "#5f5e5b" }}
              >
                <Flag size={12} style={{ color: selectedPriority.color }} />
                <span>{selectedPriority.label}</span>
                <ChevronDown size={12} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-32">
              {priorityOptions.map((option) => (
                <DropdownMenuItem
                  key={option.value}
                  onClick={() => setPriority(option.value)}
                  className="text-sm"
                >
                  <span
                    className="mr-2 h-2 w-2 rounded-full"
                    style={{ backgroundColor: option.color }}
                  />
                  {option.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setTitle("");
              setIsExpanded(false);
            }}
            className="rounded px-3 py-1.5 text-xs transition-colors hover:bg-black/5"
            style={{ color: "#5f5e5b" }}
          >
            إلغاء
          </button>
          <button
            onClick={handleSubmit}
            disabled={!title.trim()}
            className="rounded px-3 py-1.5 text-xs text-white transition-colors disabled:opacity-50"
            style={{ backgroundColor: "#2383e2" }}
          >
            إضافة مهمة
          </button>
        </div>
      </div>
    </div>
  );
}
