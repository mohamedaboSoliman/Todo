import React, { useState, useEffect, useCallback } from "react";
import { Search, FileText, Clock, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Todo } from "./types";

interface NotionSearchDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  todos?: Todo[];
  onSelectTodo?: (id: string) => void;
}

export function NotionSearchDialog({
  open = false,
  onOpenChange = () => {},
  todos = [],
  onSelectTodo = () => {},
}: NotionSearchDialogProps) {
  const [query, setQuery] = useState("");
  const [recentSearches] = useState(["مراجعة", "اجتماع", "تقرير"]);

  const filteredTodos = todos.filter((todo) =>
    todo.title.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    },
    [open, onOpenChange]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-lg p-0 gap-0"
        style={{ backgroundColor: "#ffffff" }}
      >
        <DialogHeader className="p-0">
          <DialogTitle className="sr-only">بحث سريع</DialogTitle>
        </DialogHeader>
        <div
          className="flex items-center gap-3 border-b px-4 py-3"
          style={{ borderColor: "#e9e9e7" }}
        >
          <Search size={18} style={{ color: "#9b9a97" }} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث في المهام..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400"
            style={{ color: "#37352f" }}
            autoFocus
            dir="rtl"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="flex h-5 w-5 items-center justify-center rounded hover:bg-black/5"
            >
              <X size={14} style={{ color: "#9b9a97" }} />
            </button>
          )}
        </div>

        <div className="max-h-[400px] overflow-auto p-2">
          {query ? (
            <>
              {filteredTodos.length > 0 ? (
                <div>
                  <div
                    className="px-2 py-1 text-xs font-medium"
                    style={{ color: "#9b9a97" }}
                  >
                    نتائج البحث
                  </div>
                  {filteredTodos.map((todo) => (
                    <button
                      key={todo.id}
                      onClick={() => {
                        onSelectTodo(todo.id);
                        onOpenChange(false);
                        setQuery("");
                      }}
                      className="flex w-full items-center gap-3 rounded-md px-2 py-2 text-sm transition-colors hover:bg-black/5"
                      style={{ color: "#37352f" }}
                    >
                      <FileText size={16} style={{ color: "#9b9a97" }} />
                      <span className="flex-1 text-right">{todo.title}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center">
                  <p className="text-sm" style={{ color: "#9b9a97" }}>
                    لا توجد نتائج لـ "{query}"
                  </p>
                </div>
              )}
            </>
          ) : (
            <div>
              <div
                className="px-2 py-1 text-xs font-medium"
                style={{ color: "#9b9a97" }}
              >
                عمليات البحث الأخيرة
              </div>
              {recentSearches.map((search, index) => (
                <button
                  key={index}
                  onClick={() => setQuery(search)}
                  className="flex w-full items-center gap-3 rounded-md px-2 py-2 text-sm transition-colors hover:bg-black/5"
                  style={{ color: "#5f5e5b" }}
                >
                  <Clock size={16} style={{ color: "#9b9a97" }} />
                  <span className="flex-1 text-right">{search}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div
          className="flex items-center justify-between border-t px-4 py-2"
          style={{ borderColor: "#e9e9e7" }}
        >
          <span className="text-xs" style={{ color: "#9b9a97" }}>
            اضغط ⌘K للبحث السريع
          </span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
