import React from "react";
import {
  Search,
  Clock,
  Star,
  MoreHorizontal,
  Share2,
  MessageSquare,
  ChevronDown,
  User,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface NotionTopBarProps {
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

export function NotionTopBar({
  searchQuery = "",
  onSearchChange = () => {},
}: NotionTopBarProps) {
  return (
    <div
      className="flex h-[45px] items-center justify-between border-b px-3"
      style={{ borderColor: "#e9e9e7", backgroundColor: "#ffffff" }}
    >
      {/* Left Section - Breadcrumb */}
      <div className="flex items-center gap-1">
        <button
          className="flex items-center gap-1 rounded px-2 py-1 text-sm transition-colors hover:bg-black/5"
          style={{ color: "#37352f" }}
        >
          <span className="font-medium">مهامي</span>
          <ChevronDown size={14} style={{ color: "#9b9a97" }} />
        </button>
        <span style={{ color: "#e9e9e7" }}>/</span>
        <span className="text-sm" style={{ color: "#9b9a97" }}>
          قائمة المهام
        </span>
      </div>

      {/* Center Section - Search */}
      <div className="flex flex-1 justify-center px-4">
        <div
          className="flex w-full max-w-md items-center gap-2 rounded-md border px-3 py-1.5 transition-colors focus-within:border-blue-400"
          style={{ borderColor: "#e9e9e7", backgroundColor: "#f7f6f3" }}
        >
          <Search size={14} style={{ color: "#9b9a97" }} />
          <input
            type="text"
            placeholder="بحث في المهام..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400"
            style={{ color: "#37352f" }}
            dir="rtl"
          />
          <span className="text-xs" style={{ color: "#9b9a97" }}>
            ⌘K
          </span>
        </div>
      </div>

      {/* Right Section - Actions */}
      <div className="flex items-center gap-1">
        <button
          className="flex h-7 w-7 items-center justify-center rounded transition-colors hover:bg-black/5"
          style={{ color: "#9b9a97" }}
          title="المشاركة"
        >
          <Share2 size={16} />
        </button>
        <button
          className="flex h-7 w-7 items-center justify-center rounded transition-colors hover:bg-black/5"
          style={{ color: "#9b9a97" }}
          title="التعليقات"
        >
          <MessageSquare size={16} />
        </button>
        <button
          className="flex h-7 w-7 items-center justify-center rounded transition-colors hover:bg-black/5"
          style={{ color: "#9b9a97" }}
          title="السجل"
        >
          <Clock size={16} />
        </button>
        <button
          className="flex h-7 w-7 items-center justify-center rounded transition-colors hover:bg-black/5"
          style={{ color: "#9b9a97" }}
          title="المفضلة"
        >
          <Star size={16} />
        </button>
        <button
          className="flex h-7 w-7 items-center justify-center rounded transition-colors hover:bg-black/5"
          style={{ color: "#9b9a97" }}
          title="المزيد"
        >
          <MoreHorizontal size={16} />
        </button>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="ml-2 flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:ring-2 hover:ring-black/10"
              style={{ backgroundColor: "#e9e9e7" }}
            >
              <User size={14} style={{ color: "#5f5e5b" }} />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem className="text-sm">الملف الشخصي</DropdownMenuItem>
            <DropdownMenuItem className="text-sm">الإعدادات</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-sm text-red-500">تسجيل الخروج</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
