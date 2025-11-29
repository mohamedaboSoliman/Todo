import React from "react";
import { Trash2, RotateCcw, X, AlertTriangle } from "lucide-react";
import { Todo } from "./types";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface NotionTrashProps {
  items?: Todo[];
  onRestore?: (id: string) => void;
  onPermanentDelete?: (id: string) => void;
  onEmptyTrash?: () => void;
}

export function NotionTrash({
  items = [],
  onRestore = () => {},
  onPermanentDelete = () => {},
  onEmptyTrash = () => {},
}: NotionTrashProps) {
  return (
    <div className="flex-1 overflow-auto" style={{ backgroundColor: "#ffffff" }}>
      <div className="mx-auto max-w-3xl px-6 py-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-lg"
                style={{ backgroundColor: "#fbe4e4" }}
              >
                <Trash2 size={24} style={{ color: "#eb5757" }} />
              </div>
              <div>
                <h1 className="text-3xl font-bold" style={{ color: "#37352f" }}>
                  سلة المحذوفات
                </h1>
                <p className="text-sm" style={{ color: "#9b9a97" }}>
                  {items.length} عنصر في السلة
                </p>
              </div>
            </div>
            {items.length > 0 && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <button
                    className="flex items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors hover:bg-red-50"
                    style={{ color: "#eb5757" }}
                  >
                    <Trash2 size={14} />
                    إفراغ السلة
                  </button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>إفراغ سلة المحذوفات؟</AlertDialogTitle>
                    <AlertDialogDescription>
                      سيتم حذف جميع العناصر نهائياً ولا يمكن استعادتها.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>إلغاء</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={onEmptyTrash}
                      className="bg-red-500 hover:bg-red-600"
                    >
                      حذف نهائياً
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </div>
        </div>

        {/* Warning */}
        {items.length > 0 && (
          <div
            className="mb-6 flex items-center gap-3 rounded-lg border px-4 py-3"
            style={{ borderColor: "#fdecc8", backgroundColor: "#fef9f3" }}
          >
            <AlertTriangle size={18} style={{ color: "#e9a23b" }} />
            <p className="text-sm" style={{ color: "#5f5e5b" }}>
              سيتم حذف العناصر نهائياً بعد 30 يوماً
            </p>
          </div>
        )}

        {/* Trash Items */}
        <div className="space-y-1">
          {items.length === 0 ? (
            <div className="py-12 text-center">
              <div
                className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full"
                style={{ backgroundColor: "#f7f6f3" }}
              >
                <Trash2 size={32} style={{ color: "#9b9a97" }} />
              </div>
              <p className="text-sm" style={{ color: "#9b9a97" }}>
                سلة المحذوفات فارغة
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="group flex items-center gap-3 rounded-md px-3 py-3 transition-colors hover:bg-black/5"
              >
                <div
                  className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded"
                  style={{ backgroundColor: "#f7f6f3" }}
                >
                  <Trash2 size={16} style={{ color: "#9b9a97" }} />
                </div>
                <div className="flex-1">
                  <p
                    className="text-sm line-through"
                    style={{ color: "#9b9a97" }}
                  >
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs" style={{ color: "#c3c2c0" }}>
                    تم الحذف: {item.deletedAt ? new Date(item.deletedAt).toLocaleDateString("ar-SA") : "غير معروف"}
                  </p>
                </div>
                <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                  <button
                    onClick={() => onRestore(item.id)}
                    className="flex h-7 items-center gap-1 rounded px-2 text-xs transition-colors hover:bg-black/5"
                    style={{ color: "#2383e2" }}
                  >
                    <RotateCcw size={12} />
                    استعادة
                  </button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <button
                        className="flex h-7 items-center gap-1 rounded px-2 text-xs transition-colors hover:bg-red-50"
                        style={{ color: "#eb5757" }}
                      >
                        <X size={12} />
                        حذف نهائي
                      </button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>حذف نهائي؟</AlertDialogTitle>
                        <AlertDialogDescription>
                          سيتم حذف هذا العنصر نهائياً ولا يمكن استعادته.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>إلغاء</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => onPermanentDelete(item.id)}
                          className="bg-red-500 hover:bg-red-600"
                        >
                          حذف نهائياً
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
