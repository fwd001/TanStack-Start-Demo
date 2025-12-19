/**
 * 成功提示消息组件
 * 
 * 用于显示操作成功后的临时提示消息，包含一个绿色的背景和对勾图标。
 * 消息会固定显示在页面右上角，自动在3秒后消失。
 */
import { Check } from "lucide-react";

export default function Message({ message }: { message: string | null }) {
  return (
    <>
      {/* 成功提示消息 */}
      {message && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50">
          <Check className="w-5 h-5" />
          <span className="font-medium">{message}</span>
        </div>
      )}
    </>
  );
}
