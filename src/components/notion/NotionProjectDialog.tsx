import React, { useState } from "react";
import { Folder, Hash, Circle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Project } from "./types";

interface NotionProjectDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onCreateProject?: (project: Omit<Project, "id" | "createdAt">) => void;
}

const projectColors = [
  { name: "أحمر", value: "#eb5757" },
  { name: "برتقالي", value: "#e9a23b" },
  { name: "أخضر", value: "#0f7b6c" },
  { name: "أزرق", value: "#2383e2" },
  { name: "بنفسجي", value: "#9b59b6" },
  { name: "وردي", value: "#e91e63" },
  { name: "رمادي", value: "#9b9a97" },
];

const projectIcons = ["📁", "📋", "🎯", "💼", "🏠", "🎨", "📚", "⭐"];

export function NotionProjectDialog({
  open = false,
  onOpenChange = () => {},
  onCreateProject = () => {},
}: NotionProjectDialogProps) {
  const [name, setName] = useState("");
  const [color, setColor] = useState(projectColors[3].value);
  const [icon, setIcon] = useState(projectIcons[0]);

  const handleSubmit = () => {
    if (name.trim()) {
      onCreateProject({ name: name.trim(), color, icon });
      setName("");
      setColor(projectColors[3].value);
      setIcon(projectIcons[0]);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md" style={{ backgroundColor: "#ffffff" }}>
        <DialogHeader>
          <DialogTitle
            className="flex items-center gap-2 text-lg"
            style={{ color: "#37352f" }}
          >
            <Folder size={20} />
            إنشاء مشروع جديد
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Project Name */}
          <div>
            <label
              className="mb-2 block text-sm font-medium"
              style={{ color: "#37352f" }}
            >
              اسم المشروع
            </label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="أدخل اسم المشروع..."
              dir="rtl"
              className="text-sm"
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSubmit();
              }}
            />
          </div>

          {/* Icon Selection */}
          <div>
            <label
              className="mb-2 block text-sm font-medium"
              style={{ color: "#37352f" }}
            >
              الأيقونة
            </label>
            <div className="flex flex-wrap gap-2">
              {projectIcons.map((i) => (
                <button
                  key={i}
                  onClick={() => setIcon(i)}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg text-xl transition-all ${
                    icon === i
                      ? "ring-2 ring-blue-500 ring-offset-2"
                      : "hover:bg-black/5"
                  }`}
                  style={{ backgroundColor: "#f7f6f3" }}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div>
            <label
              className="mb-2 block text-sm font-medium"
              style={{ color: "#37352f" }}
            >
              اللون
            </label>
            <div className="flex flex-wrap gap-2">
              {projectColors.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setColor(c.value)}
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-all ${
                    color === c.value
                      ? "ring-2 ring-offset-2"
                      : "hover:scale-110"
                  }`}
                  style={{
                    backgroundColor: c.value,
                    ringColor: c.value,
                  }}
                  title={c.name}
                >
                  {color === c.value && (
                    <Circle size={12} className="fill-white text-white" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Preview */}
          <div>
            <label
              className="mb-2 block text-sm font-medium"
              style={{ color: "#37352f" }}
            >
              معاينة
            </label>
            <div
              className="flex items-center gap-3 rounded-lg border px-4 py-3"
              style={{ borderColor: "#e9e9e7" }}
            >
              <span className="text-xl">{icon}</span>
              <span className="text-sm font-medium" style={{ color }}>
                {name || "اسم المشروع"}
              </span>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="text-sm"
          >
            إلغاء
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!name.trim()}
            className="text-sm"
            style={{ backgroundColor: "#2383e2" }}
          >
            إنشاء المشروع
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
