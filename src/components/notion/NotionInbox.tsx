import React from "react";
import { Inbox, Bell, AtSign, Clock, Check, Trash2 } from "lucide-react";
import { InboxItem } from "./types";

interface NotionInboxProps {
  items?: InboxItem[];
  onMarkRead?: (id: string) => void;
  onDelete?: (id: string) => void;
  onMarkAllRead?: () => void;
}

const defaultItems: InboxItem[] = [
  {
    id: "1",
    title: "تم تعيين مهمة جديدة لك: مراجعة التقرير",
    type: "notification",
    read: false,
    createdAt: new Date(),
  },
  {
    id: "2",
    title: "أحمد ذكرك في تعليق على المهمة",
    type: "mention",
    read: false,
    createdAt: new Date(Date.now() - 3600000),
  },
  {
    id: "3",
    title: "تذكير: اجتماع الفريق بعد ساعة",
    type: "reminder",
    read: true,
    createdAt: new Date(Date.now() - 7200000),
  },
];

const typeIcons = {
  notification: Bell,
  mention: AtSign,
  reminder: Clock,
};

const typeColors = {
  notification: "#2383e2",
  mention: "#9b59b6",
  reminder: "#e9a23b",
};

export function NotionInbox({
  items = defaultItems,
  onMarkRead = () => {},
  onDelete = () => {},
  onMarkAllRead = () => {},
}: NotionInboxProps) {
  const unreadCount = items.filter((item) => !item.read).length;

  return (
    <div className="flex-1 overflow-auto" style={{ backgroundColor: "#ffffff" }}>
      <div className="mx-auto max-w-3xl px-6 py-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-lg"
                style={{ backgroundColor: "#f7f6f3" }}
              >
                <Inbox size={24} style={{ color: "#37352f" }} />
              </div>
              <div>
                <h1
                  className="text-3xl font-bold"
                  style={{ color: "#37352f" }}
                >
                  صندوق الوارد
                </h1>
                <p className="text-sm" style={{ color: "#9b9a97" }}>
                  {unreadCount} رسالة غير مقروءة
                </p>
              </div>
            </div>
            {unreadCount > 0 && (
              <button
                onClick={onMarkAllRead}
                className="flex items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors hover:bg-black/5"
                style={{ color: "#2383e2" }}
              >
                <Check size={14} />
                تحديد الكل كمقروء
              </button>
            )}
          </div>
        </div>

        {/* Inbox Items */}
        <div className="space-y-1">
          {items.length === 0 ? (
            <div className="py-12 text-center">
              <div
                className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full"
                style={{ backgroundColor: "#f7f6f3" }}
              >
                <Inbox size={32} style={{ color: "#9b9a97" }} />
              </div>
              <p className="text-sm" style={{ color: "#9b9a97" }}>
                صندوق الوارد فارغ
              </p>
            </div>
          ) : (
            items.map((item) => {
              const Icon = typeIcons[item.type];
              const color = typeColors[item.type];
              return (
                <div
                  key={item.id}
                  className={`group flex items-start gap-3 rounded-md px-3 py-3 transition-colors hover:bg-black/5 ${
                    !item.read ? "bg-blue-50/50" : ""
                  }`}
                >
                  <div
                    className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: `${color}20` }}
                  >
                    <Icon size={16} style={{ color }} />
                  </div>
                  <div className="flex-1">
                    <p
                      className={`text-sm ${!item.read ? "font-medium" : ""}`}
                      style={{ color: "#37352f" }}
                    >
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs" style={{ color: "#9b9a97" }}>
                      {new Date(item.createdAt).toLocaleString("ar-SA")}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                    {!item.read && (
                      <button
                        onClick={() => onMarkRead(item.id)}
                        className="flex h-7 w-7 items-center justify-center rounded transition-colors hover:bg-black/5"
                        title="تحديد كمقروء"
                      >
                        <Check size={14} style={{ color: "#9b9a97" }} />
                      </button>
                    )}
                    <button
                      onClick={() => onDelete(item.id)}
                      className="flex h-7 w-7 items-center justify-center rounded transition-colors hover:bg-red-50"
                      title="حذف"
                    >
                      <Trash2 size={14} style={{ color: "#9b9a97" }} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
