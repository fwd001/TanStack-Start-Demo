# TanStack React Start + React Query 乐观更新学习Demo

这是一个基于 TanStack React Start 框架和 TanStack React Query 构建的 TodoList 应用，主要用于学习和展示 React Query 的乐观更新功能。

## 🌟 项目特点

### 🎯 核心功能
- **完整的 TodoList CRUD 操作**：创建、读取、更新、删除待办事项
- **React Query 乐观更新**：操作即时反馈，提升用户体验
- **Mock API 模拟**：使用带 2 秒延迟的模拟接口，模拟真实网络环境
- **现代化 UI 设计**：使用 Tailwind CSS 和 Lucide React 图标构建美观界面
- **TypeScript 类型安全**：完整的类型定义确保代码质量

### 🚀 技术栈
- **框架**：TanStack React Start
- **路由**：TanStack React Router
- **数据管理**：TanStack React Query
- **UI 组件**：Lucide React 图标库
- **样式**：Tailwind CSS
- **开发工具**：Biome (代码检查和格式化)
- **构建工具**：Vite

### 🎨 用户体验亮点
- 操作成功后显示临时提示消息
- 加载状态和错误处理
- 响应式设计，适配不同屏幕尺寸
- 编辑模式和取消功能
- 任务完成状态切换
- 统计信息展示（总数、已完成、待处理）

## 📚 学习重点

### 1. TanStack React Query 乐观更新

乐观更新是 React Query 的核心特性之一，它允许我们：
- **即时更新 UI**：在服务器响应之前立即更新界面
- **提升用户体验**：用户无需等待服务器响应即可看到操作结果
- **自动错误回滚**：如果服务器请求失败，自动恢复到之前的状态
- **数据一致性**：请求完成后自动同步最新数据

### 2. TanStack React Start 框架

TanStack React Start 提供了：
- **文件系统路由**：自动生成路由配置
- **TypeScript 支持**：完善的类型定义
- **现代化构建流程**：基于 Vite 的快速开发体验
- **组件拆分**：优化的组件加载策略

## 🛠️ 快速开始

### 安装依赖

```bash
npm install
# 或使用 pnpm
pnpm install
```

### 启动开发服务器

```bash
npm run dev
# 或使用 pnpm
pnpm dev
```

服务器将在 `http://localhost:3000` 启动。

### 构建生产版本

```bash
npm run build
# 或使用 pnpm
pnpm build
```

### 代码检查

```bash
npm run lint
# 或使用 pnpm
pnpm lint
```

## 📁 项目结构

```
src/
├── routes/                 # 路由组件
│   ├── __root.tsx         # 根路由（配置 React Query Provider）
│   └── index.tsx          # 首页 TodoList 组件
├── services/              # 服务层
│   └── todoService.ts     # Todo 相关的 Mock API
├── types/                 # 类型定义
│   └── index.ts           # Todo 接口定义
├── router.tsx             # 路由配置
└── styles.css             # 全局样式
```

## 🔍 核心代码解析

### TodoList 主组件 (`src/routes/index.tsx`)

该组件是应用的核心，实现了：
- 使用 `useQuery` 获取 Todo 列表
- 使用 `useMutation` 实现添加、删除、更新操作
- 每个操作都配置了乐观更新
- UI 渲染和用户交互处理

### Mock API 服务 (`src/services/todoService.ts`)

模拟后端 API，提供：
- 获取 Todo 列表
- 添加新 Todo
- 删除 Todo
- 更新 Todo
- 每个请求都添加 2 秒延迟，模拟真实网络环境

### React Query 配置 (`src/routes/__root.tsx`)

在根路由中配置 `QueryClientProvider`，为整个应用提供 React Query 支持。

## 🎯 乐观更新实现细节

以添加 Todo 为例：

```typescript
const addTodoMutation = useMutation({
  mutationFn: addTodoApi,
  // 乐观更新开始
  onMutate: async (newTodoText) => {
    // 取消正在进行的查询
    await queryClient.cancelQueries({ queryKey: ["todos"] });
    
    // 保存之前的数据用于回滚
    const previousTodos = queryClient.getQueryData<Todo[]>(["todos"]);
    
    // 立即更新 UI
    const optimisticTodo: Todo = {
      id: Date.now(),
      text: newTodoText,
      completed: false,
    };
    
    queryClient.setQueryData<Todo[]>(["todos"], (old) => [
      ...(old || []),
      optimisticTodo,
    ]);
    
    // 返回上下文用于错误处理
    return { previousTodos };
  },
  // 错误回滚
  onError: (_err, _newTodo, context) => {
    queryClient.setQueryData<Todo[]>(["todos"], context?.previousTodos);
  },
  // 请求完成后刷新数据
  onSettled: () => {
    queryClient.invalidateQueries({ queryKey: ["todos"] });
  },
  // 操作成功提示
  onSuccess() {
    setSuccessMessage("Todo 添加成功！");
    setTimeout(() => setSuccessMessage(null), 3000);
  },
});
```

## 📝 使用说明

1. **添加 Todo**：在输入框中输入内容，按 Enter 或点击加号按钮
2. **标记完成**：点击复选框切换任务完成状态
3. **编辑 Todo**：点击编辑按钮修改任务内容
4. **删除 Todo**：点击删除按钮移除任务
5. **查看统计**：底部显示任务总数、已完成和待处理数量

## 🎨 界面展示

- **简洁的输入区域**：添加新任务
- **任务列表**：显示所有任务，区分已完成和待处理
- **操作按钮**：使用 Lucide React 图标，直观易用
- **成功提示**：操作完成后显示临时通知

## 🔧 自定义配置

### 修改 Mock API 延迟

在 `src/services/todoService.ts` 中修改 `DELAY` 常量：

```typescript
// 默认 2 秒延迟
const DELAY = 2000;
```

### 错误测试

应用内置了错误测试功能，可以模拟 API 请求失败的情况，用于测试乐观更新的回滚机制。

## 📚 学习资源

- [TanStack React Query 文档](https://tanstack.com/query/latest/docs/framework/react/overview)
- [TanStack React Start 文档](https://tanstack.com/start/latest)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [Lucide React 图标库](https://lucide.dev/icons/)

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**学习愉快！** 🚀