import React, { useState } from "react";
import {
  Settings,
  User,
  Bell,
  Palette,
  Globe,
  Shield,
  HelpCircle,
  ChevronRight,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";

interface NotionSettingsProps {
  onClose?: () => void;
}

export function NotionSettings({ onClose = () => {} }: NotionSettingsProps) {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("ar");

  const settingsSections = [
    {
      title: "الحساب",
      items: [
        {
          icon: User,
          label: "الملف الشخصي",
          description: "تعديل معلومات الحساب",
          action: "navigate",
        },
        {
          icon: Shield,
          label: "الأمان",
          description: "كلمة المرور والمصادقة",
          action: "navigate",
        },
      ],
    },
    {
      title: "التفضيلات",
      items: [
        {
          icon: Bell,
          label: "الإشعارات",
          description: "إدارة إشعارات التطبيق",
          action: "toggle",
          value: notifications,
          onChange: setNotifications,
        },
        {
          icon: Palette,
          label: "الوضع الداكن",
          description: "تفعيل المظهر الداكن",
          action: "toggle",
          value: darkMode,
          onChange: setDarkMode,
        },
        {
          icon: Globe,
          label: "اللغة",
          description: "العربية",
          action: "select",
          value: language,
        },
      ],
    },
    {
      title: "الدعم",
      items: [
        {
          icon: HelpCircle,
          label: "المساعدة",
          description: "الأسئلة الشائعة والدعم",
          action: "navigate",
        },
      ],
    },
  ];

  return (
    <div className="flex-1 overflow-auto" style={{ backgroundColor: "#ffffff" }}>
      <div className="mx-auto max-w-3xl px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-lg"
              style={{ backgroundColor: "#f7f6f3" }}
            >
              <Settings size={24} style={{ color: "#37352f" }} />
            </div>
            <div>
              <h1 className="text-3xl font-bold" style={{ color: "#37352f" }}>
                الإعدادات
              </h1>
              <p className="text-sm" style={{ color: "#9b9a97" }}>
                إدارة تفضيلات التطبيق
              </p>
            </div>
          </div>
        </div>

        {/* Settings Sections */}
        <div className="space-y-8">
          {settingsSections.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              <h2
                className="mb-3 text-xs font-semibold uppercase tracking-wider"
                style={{ color: "#9b9a97" }}
              >
                {section.title}
              </h2>
              <div
                className="rounded-lg border"
                style={{ borderColor: "#e9e9e7" }}
              >
                {section.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className={`flex items-center gap-4 px-4 py-3 transition-colors hover:bg-black/5 ${
                      itemIndex !== section.items.length - 1 ? "border-b" : ""
                    }`}
                    style={{ borderColor: "#e9e9e7" }}
                  >
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-lg"
                      style={{ backgroundColor: "#f7f6f3" }}
                    >
                      <item.icon size={18} style={{ color: "#5f5e5b" }} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium" style={{ color: "#37352f" }}>
                        {item.label}
                      </p>
                      <p className="text-xs" style={{ color: "#9b9a97" }}>
                        {item.description}
                      </p>
                    </div>
                    {item.action === "toggle" && (
                      <Switch
                        checked={item.value}
                        onCheckedChange={item.onChange}
                      />
                    )}
                    {item.action === "navigate" && (
                      <ChevronRight size={18} style={{ color: "#9b9a97" }} />
                    )}
                    {item.action === "select" && (
                      <span className="text-sm" style={{ color: "#9b9a97" }}>
                        {item.value === "ar" ? "العربية" : "English"}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Version Info */}
        <div className="mt-8 text-center">
          <p className="text-xs" style={{ color: "#c3c2c0" }}>
            الإصدار 1.0.0
          </p>
        </div>
      </div>
    </div>
  );
}
