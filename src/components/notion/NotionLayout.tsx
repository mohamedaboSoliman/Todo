import React, { useState, useMemo, useCallback } from "react";
import { NotionSidebar } from "./NotionSidebar";
import { NotionTopBar } from "./NotionTopBar";
import { NotionTaskList } from "./NotionTaskList";
import { Todo, FilterType } from "./types";

const createDefaultTodos = (): Todo[] => [
  { id: "1", title: "مراجعة التقرير الأسبوعي", completed: false, priority: "high", createdAt: new Date() },
  { id: "2", title: "إرسال البريد الإلكتروني للفريق", completed: true, priority: "medium", createdAt: new Date() },
  { id: "3", title: "تحديث الوثائق التقنية", completed: false, priority: "low", createdAt: new Date() },
  { id: "4", title: "اجتماع مع العميل", completed: false, priority: "high", createdAt: new Date() },
  { id: "5", title: "مراجعة الكود البرمجي", completed: true, priority: "medium", createdAt: new Date() },
];

export default function NotionLayout() {
  const [todos, setTodos] = useState<Todo[]>(() => createDefaultTodos());
  const [filter, setFilter] = useState<FilterType>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const addTodo = useCallback((title: string, priority: Todo["priority"] = "medium") => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      title,
      completed: false,
      priority,
      createdAt: new Date(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, []);

  const updateTodo = useCallback((id: string, title: string) => {
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, title } : todo)));
  }, []);

  const updatePriority = useCallback((id: string, priority: Todo["priority"]) => {
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, priority } : todo)));
  }, []);

  const handleToggleSidebar = useCallback(() => {
    setSidebarCollapsed((prev) => !prev);
  }, []);

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      const matchesFilter =
        filter === "all" ? true : filter === "active" ? !todo.completed : todo.completed;
      const matchesSearch = todo.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [todos, filter, searchQuery]);

  const stats = useMemo(() => ({
    total: todos.length,
    completed: todos.filter((t) => t.completed).length,
    active: todos.filter((t) => !t.completed).length,
  }), [todos]);

  return (
    <div
      className="flex h-screen w-full bg-white"
      style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
    >
      <NotionSidebar
        collapsed={sidebarCollapsed}
        onToggle={handleToggleSidebar}
        filter={filter}
        onFilterChange={setFilter}
        stats={stats}
      />
      <div className="flex flex-1 flex-col overflow-hidden">
        <NotionTopBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <NotionTaskList
          todos={filteredTodos}
          onAdd={addTodo}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onUpdate={updateTodo}
          onUpdatePriority={updatePriority}
          filter={filter}
        />
      </div>
    </div>
  );
}
