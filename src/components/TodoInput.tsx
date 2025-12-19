/**
 * 待办事项输入组件
 * 
 * 提供用户输入新待办事项的界面，支持回车键快捷添加和加载状态显示。
 */
import { Plus } from "lucide-react";

export default function TodoInput({
  inputText,    // 输入框当前文本
  setInputText, // 更新输入文本的函数
  isPending,    // 加载状态（添加操作正在进行中）
  onKeyDown,    // 回车键按下的回调函数
}: {
  inputText: string;
  setInputText: (text: string) => void;
  onKeyDown?: () => void;
  isPending: boolean;
}) {
  return (
    <div className="flex gap-3 mb-8">
      <input
        type="text"
        placeholder="Add a new todo..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onKeyDown?.()}
        disabled={isPending}
        className="flex-1 px-4 py-3 rounded-lg border border-slate-700 bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed"
      />
      <button
        type="button"
        onClick={() => onKeyDown?.()}
        disabled={isPending || !inputText.trim()}
        className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending ? "Adding..." : <Plus className="w-5 h-5" />}
      </button>
    </div>
  );
}
