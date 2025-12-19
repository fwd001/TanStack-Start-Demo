/**
 * 首页组件 - TodoList 应用主界面
 * 
 * 这个组件是应用的核心，展示了如何使用 @tanstack/react-query 实现：
 * 1. 数据获取和缓存
 * 2. 乐观更新（Optimistic Updates）
 * 3. 错误处理和回滚机制
 * 4. 用户界面交互
 */

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  addTodo as addTodoApi,
  deleteTodo as deleteTodoApi,
  fetchTodos,
  updateTodo as updateTodoApi,
} from "../services/todoService";
import type { Todo } from "../types";
import Message from "@/components/message";
import ErrorPanel from "@/components/ErrorPanel";
import TodoInput from "@/components/TodoInput";
import List from "@/components/List";

export const Route = createFileRoute("/")({ component: App });

function App() {
  // 获取 QueryClient 实例，用于管理数据缓存
  const queryClient = useQueryClient();
  
  // 状态管理
  const [inputText, setInputText] = useState(""); // 新增 todo 的输入文本
  const [editingId, setEditingId] = useState<number | null>(null); // 当前正在编辑的 todo ID
  const [editingText, setEditingText] = useState(""); // 编辑模式下的输入文本
  const [successMessage, setSuccessMessage] = useState<string | null>(null); // 成功提示消息

  // 获取待办事项列表 - 使用 useQuery 钩子
  // queryKey: ["todos"] 用于标识和缓存这个查询结果
  // queryFn: fetchTodos 是实际获取数据的函数
  const {
    data: todos = [], // 数据结果，默认为空数组
    isLoading, // 加载状态
    error, // 错误信息
  } = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });

  // 添加待办事项的mutation - 实现乐观更新
  const addTodoMutation = useMutation({
    mutationFn: addTodoApi, // 实际的API调用函数
    
    // 乐观更新核心逻辑：在请求发送前执行
    onMutate: async (newTodoText) => {
      // 1. 取消正在进行的查询，避免冲突
      await queryClient.cancelQueries({ queryKey: ["todos"] });

      // 2. 保存当前数据的快照，用于请求失败时回滚
      const previousTodos = queryClient.getQueryData<Todo[]>(["todos"]);

      // 3. 创建乐观更新的数据对象
      const optimisticTodo: Todo = {
        id: Date.now(), // 使用时间戳作为临时ID
        text: newTodoText,
        completed: false,
      };

      // 4. 立即更新缓存和UI，无需等待服务器响应
      queryClient.setQueryData<Todo[]>(["todos"], (old) => [
        ...(old || []),
        optimisticTodo,
      ]);

      // 返回上下文对象，包含之前的数据快照
      return { previousTodos };
    },
    
    // 请求失败时执行：回滚到之前的状态
    onError: (_err, _newTodo, context) => {
      queryClient.setQueryData<Todo[]>(["todos"], context?.previousTodos);
    },
    
    // 请求完成后执行（无论成功或失败）
    onSettled: () => {
      // 刷新数据，确保与服务器保持同步
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
    
    // 请求成功时执行：显示成功提示
    onSuccess() {
      setSuccessMessage("Todo 添加成功！");
      // 3秒后自动隐藏成功提示
      setTimeout(() => setSuccessMessage(null), 3000);
    },
  });

  // 删除待办事项的mutation - 实现乐观更新
  const deleteTodoMutation = useMutation({
    mutationFn: deleteTodoApi, // 实际的API调用函数
    
    // 乐观更新核心逻辑：在请求发送前执行
    onMutate: async (id) => {
      // 1. 取消正在进行的查询，避免冲突
      await queryClient.cancelQueries({ queryKey: ["todos"] });

      // 2. 保存当前数据的快照，用于请求失败时回滚
      const previousTodos = queryClient.getQueryData<Todo[]>(["todos"]);

      // 3. 立即从缓存和UI中移除要删除的项目
      queryClient.setQueryData<Todo[]>(
        ["todos"],
        (old) => old?.filter((todo) => todo.id !== id) || []
      );

      // 返回上下文对象，包含之前的数据快照
      return { previousTodos };
    },
    
    // 请求失败时执行：回滚到之前的状态
    onError: (_err, _id, context) => {
      queryClient.setQueryData<Todo[]>(["todos"], context?.previousTodos);
    },
    
    // 请求完成后执行（无论成功或失败）
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
    
    // 请求成功时执行：显示成功提示
    onSuccess() {
      setSuccessMessage("Todo 删除成功！");
      setTimeout(() => setSuccessMessage(null), 3000);
    },
  });

  // 更新待办事项的mutation - 实现乐观更新
  const updateTodoMutation = useMutation({
    // 实际的API调用函数，接收ID和更新字段
    mutationFn: ({ id, updates }: { id: number; updates: Partial<Todo> }) =>
      updateTodoApi(id, updates),
    
    // 乐观更新核心逻辑：在请求发送前执行
    onMutate: async ({ id, updates }) => {
      // 1. 取消正在进行的查询，避免冲突
      await queryClient.cancelQueries({ queryKey: ["todos"] });

      // 2. 保存当前数据的快照，用于请求失败时回滚
      const previousTodos = queryClient.getQueryData<Todo[]>(["todos"]);

      // 3. 立即更新缓存和UI中的项目
      queryClient.setQueryData<Todo[]>(
        ["todos"],
        (old) =>
          old?.map((todo) =>
            todo.id === id ? { ...todo, ...updates } : todo
          ) || []
      );

      // 返回上下文对象，包含之前的数据快照
      return { previousTodos };
    },
    
    // 请求失败时执行：回滚到之前的状态
    onError: (_err, _variables, context) => {
      queryClient.setQueryData<Todo[]>(["todos"], context?.previousTodos);
    },
    
    // 请求完成后执行（无论成功或失败）
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
    
    // 请求成功时执行：显示成功提示
    onSuccess() {
      setSuccessMessage("Todo 更新成功！");
      setTimeout(() => setSuccessMessage(null), 3000);
    },
  });

  // 事件处理函数
  
  // 添加待办事项
  const addTodo = () => {
    if (inputText.trim()) {
      addTodoMutation.mutate(inputText.trim());
      setInputText(""); // 清空输入框
    }
  };

  // 切换待办事项的完成状态
  const toggleTodo = (id: number) => {
    const todo = todos.find((t) => t.id === id);
    if (todo) {
      updateTodoMutation.mutate({
        id,
        updates: { completed: !todo.completed },
      });
    }
  };

  // 开始编辑待办事项
  const startEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditingText(todo.text);
  };

  // 保存编辑的待办事项
  const saveEdit = () => {
    if (editingId !== null && editingText.trim()) {
      updateTodoMutation.mutate({
        id: editingId,
        updates: { text: editingText.trim() },
      });
      setEditingId(null); // 退出编辑模式
      setEditingText(""); // 清空编辑文本
    }
  };

  // 取消编辑待办事项
  const cancelEdit = () => {
    setEditingId(null); // 退出编辑模式
    setEditingText(""); // 清空编辑文本
  };

  // UI 渲染
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* 成功提示消息 */}
      <Message message={successMessage} />

      <section className="relative py-16 px-6 text-center overflow-hidden">
        {/* 背景渐变效果 */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10"></div>
        
        <div className="relative max-w-4xl mx-auto">
          {/* 页面标题 */}
          <h1 className="text-4xl md:text-5xl font-black text-white [letter-spacing:-0.08em] mb-8">
            <span className="text-gray-300">TANSTACK</span> {" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              TODO LIST
            </span>
          </h1>

          {/* 待办事项输入组件 */}
          <TodoInput
            inputText={inputText}
            setInputText={setInputText}
            isPending={addTodoMutation.isPending}
            onKeyDown={addTodo}
          />

          {/* 错误测试开关面板 */}
          <ErrorPanel />

          {/* 待办事项列表组件 */}
          <List
            isLoading={isLoading}
            error={error}
            todos={todos}
            editingId={editingId}
            editingText={editingText}
            setEditingText={setEditingText}
            saveEdit={saveEdit}
            updateTodoMutation={updateTodoMutation}
            deleteTodoMutation={deleteTodoMutation}
            toggleTodo={toggleTodo}
            cancelEdit={cancelEdit}
            startEdit={startEdit}
          />
        </div>
      </section>
    </div>
  );
}
