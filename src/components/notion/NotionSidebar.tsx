import React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Home,
  Search,
  Settings,
  Inbox,
  Calendar,
  CheckSquare,
  ListTodo,
  Plus,
  Star,
  Clock,
  Trash2,
} from "lucide-react";
import { FilterType } from "./types";

interface NotionSidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
  filter?: FilterType;
  onFilterChange?: (filter: FilterType) => void;
  stats?: { total: number; completed: number; active: number };
}

export function NotionSidebar({
  collapsed = false,
  onToggle = () => {},
  filter = "all",
  onFilterChange = () => {},
  stats = { total: 0, completed: 0, active: 0 },
}: NotionSidebarProps) {
  const menuItems = [
    { icon: Search, label: "بحث سريع", shortcut: "⌘K" },
    { icon: Home, label: "الرئيسية", active: false },
    { icon: Inbox, label: "صندوق الوارد", badge: 3 },
    { icon: Settings, label: "الإعدادات" },
  ];

  const workspaceItems = [
    { icon: ListTodo, label: "جميع المهام", count: stats.total, filterValue: "all" as FilterType },
    { icon: Clock, label: "المهام النشطة", count: stats.active, filterValue: "active" as FilterType },
    { icon: CheckSquare, label: "المكتملة", count: stats.completed, filterValue: "completed" as FilterType },
  ];

  const favorites = [
    { icon: Star, label: "المهام المهمة", color: "#eb5757" },
    { icon: Calendar, label: "هذا الأسبوع", color: "#2383e2" },
  ];

  return (
    <div
      className={`flex flex-col border-r transition-all duration-200 ${
        collapsed ? "w-[60px]" : "w-[240px]"
      }`}
      style={{
        backgroundColor: "#f7f6f3",
        borderColor: "#e9e9e7",
      }}
    >
      {/* Header */}
      <div className="flex h-[45px] items-center justify-between px-3">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div
              className="flex h-5 w-5 items-center justify-center rounded text-xs font-semibold text-white"
              style={{ backgroundColor: "#37352f" }}
            >
              م
            </div>
            <span className="text-sm font-medium" style={{ color: "#37352f" }}>
              مهامي
            </span>
          </div>
        )}
        <button
          onClick={onToggle}
          className="flex h-6 w-6 items-center justify-center rounded transition-colors hover:bg-black/5"
          style={{ color: "#9b9a97" }}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Menu Items */}
      <div className="px-2 py-1">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-sm transition-colors hover:bg-black/5"
            style={{ color: "#5f5e5b" }}
          >
            <item.icon size={16} />
            {!collapsed && (
              <>
                <span className="flex-1 text-right">{item.label}</span>
                {item.shortcut && (
                  <span className="text-xs" style={{ color: "#9b9a97" }}>
                    {item.shortcut}
                  </span>
                )}
                {item.badge && (
                  <span
                    className="flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-xs text-white"
                    style={{ backgroundColor: "#eb5757" }}
                  >
                    {item.badge}
                  </span>
                )}
              </>
            )}
          </button>
        ))}
      </div>

      {/* Divider */}
      <div className="mx-3 my-2 h-px" style={{ backgroundColor: "#e9e9e7" }} />

      {/* Workspace */}
      {!collapsed && (
        <div className="px-2">
          <div className="flex items-center justify-between px-2 py-1">
            <span className="text-xs font-medium" style={{ color: "#9b9a97" }}>
              مساحة العمل
            </span>
            <button
              className="flex h-5 w-5 items-center justify-center rounded transition-colors hover:bg-black/5"
              style={{ color: "#9b9a97" }}
            >
              <Plus size={14} />
            </button>
          </div>
          {workspaceItems.map((item, index) => (
            <button
              key={index}
              onClick={() => onFilterChange(item.filterValue)}
              className={`flex w-full items-center gap-2 rounded px-2 py-1.5 text-sm transition-colors ${
                filter === item.filterValue ? "bg-black/5" : "hover:bg-black/5"
              }`}
              style={{ color: filter === item.filterValue ? "#37352f" : "#5f5e5b" }}
            >
              <item.icon size={16} />
              <span className="flex-1 text-right">{item.label}</span>
              <span
                className="rounded px-1.5 py-0.5 text-xs"
                style={{ backgroundColor: "#e9e9e7", color: "#9b9a97" }}
              >
                {item.count}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Divider */}
      {!collapsed && <div className="mx-3 my-2 h-px" style={{ backgroundColor: "#e9e9e7" }} />}

      {/* Favorites */}
      {!collapsed && (
        <div className="px-2">
          <div className="flex items-center justify-between px-2 py-1">
            <span className="text-xs font-medium" style={{ color: "#9b9a97" }}>
              المفضلة
            </span>
          </div>
          {favorites.map((item, index) => (
            <button
              key={index}
              className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-sm transition-colors hover:bg-black/5"
              style={{ color: "#5f5e5b" }}
            >
              <item.icon size={16} style={{ color: item.color }} />
              <span className="flex-1 text-right">{item.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Trash */}
      <div className="px-2 pb-3">
        <button
          className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-sm transition-colors hover:bg-black/5"
          style={{ color: "#9b9a97" }}
        >
          <Trash2 size={16} />
          {!collapsed && <span className="flex-1 text-right">سلة المحذوفات</span>}
        </button>
      </div>
    </div>
  );
}
