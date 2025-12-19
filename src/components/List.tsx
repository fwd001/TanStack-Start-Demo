/**
 * 待办事项列表组件
 * 
 * 负责渲染待办事项列表，处理列表的展示逻辑、编辑模式和操作按钮。
 * 使用 Lucide React 图标库提供直观的用户界面。
 */
import type { Todo } from "../types";
import type { UseMutationResult } from "@tanstack/react-query";
import { Check, Edit, Trash2, X } from "lucide-react";

export default function List({
  isLoading,      // 加载状态
  error,          // 错误信息
  todos,          // 待办事项列表数据
  editingId,      // 当前正在编辑的待办事项ID
  editingText,    // 编辑模式下的文本
  setEditingText, // 更新编辑文本的函数
  saveEdit,       // 保存编辑的函数
  updateTodoMutation, // 更新待办事项的mutation
  deleteTodoMutation, // 删除待办事项的mutation
  toggleTodo,     // 切换待办事项完成状态的函数
  cancelEdit,     // 取消编辑的函数
  startEdit,      // 开始编辑的函数
}: {
  isLoading?: boolean;
  error?: Error | null;
  todos: Todo[];
  editingId?: number | null;
  editingText: string;
  setEditingText: (text: string) => void;
  saveEdit: () => void;
  updateTodoMutation: UseMutationResult<
    Todo,
    Error,
    { id: number; updates: Partial<Todo> }
  >;
  deleteTodoMutation: UseMutationResult<number, Error, number>;
  toggleTodo: (id: number) => void;
  cancelEdit: () => void;
  startEdit: (todo: Todo) => void;
}) {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 shadow-lg">
      {/* 加载状态 */}
      {isLoading ? (
        <p className="text-gray-400 text-xl">加载中...</p>
      ) : error ? (
        <p className="text-red-400 text-xl">
          {/* 错误状态 */}
          加载待办事项失败，请重试。
        </p>
      ) : todos.length === 0 ? (
        <p className="text-gray-400 text-xl">
          {/* 空列表状态 */}
          还没有待办事项，添加你的第一个任务吧！
        </p>
      ) : (
        /* 待办事项列表 */
        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className={`flex items-center gap-3 p-4 rounded-lg transition-all ${
                todo.completed ? "bg-slate-700/50" : "bg-slate-800/80"
              }`}
            >
              {/* 完成状态复选框 */}
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                disabled={updateTodoMutation.isPending}
                className="w-5 h-5 rounded text-cyan-500 focus:ring-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed"
              />

              {/* 编辑模式 */}
              {editingId === todo.id ? (
                <div className="flex-1 flex gap-3">
                  <input
                    type="text"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && saveEdit()}
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-700 bg-slate-900 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <div className="flex gap-2">
                    {/* 保存按钮 */}
                    <button
                      type="button"
                      onClick={saveEdit}
                      disabled={updateTodoMutation.isPending}
                      className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {updateTodoMutation.isPending ? (
                        "保存中..."
                      ) : (
                        <Check className="w-4 h-4" />
                      )}
                    </button>
                    {/* 取消按钮 */}
                    <button
                      type="button"
                      onClick={cancelEdit}
                      disabled={updateTodoMutation.isPending}
                      className="px-3 py-1 bg-slate-600 hover:bg-slate-700 text-white text-sm rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                /* 显示模式 */
                <span
                  className={`flex-1 text-left ${
                    todo.completed ? "line-through text-gray-500" : "text-white"
                  }`}
                >
                  {todo.text}
                </span>
              )}

              {/* 操作按钮 */}
              {editingId !== todo.id && (
                <div className="flex gap-2">
                  {/* 编辑按钮 */}
                  <button
                    type="button"
                    onClick={() => startEdit(todo)}
                    disabled={updateTodoMutation.isPending}
                    className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  {/* 删除按钮 */}
                  <button
                    type="button"
                    onClick={() => deleteTodoMutation.mutate(todo.id)}
                    disabled={deleteTodoMutation.isPending}
                    className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-sm rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {deleteTodoMutation.isPending ? (
                      "删除中..."
                    ) : (
                      <Trash2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      {/* 统计信息 */}
      {!isLoading && todos.length > 0 && (
        <div className="mt-6 pt-4 border-t border-slate-700 text-gray-400 text-sm">
          <p>
            总数: {todos.length} | 已完成: {todos.filter((t) => t.completed).length} | 待处理: {
              todos.filter((t) => !t.completed).length
            }
          </p>
        </div>
      )}
    </div>
  );
}
