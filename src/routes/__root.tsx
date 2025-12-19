/**
 * 根路由组件
 * 
 * 这是整个应用的根路由，负责配置全局环境和布局。
 * 主要功能包括：
 * 1. 配置React Query的全局Provider
 * 2. 设置页面的head标签内容（meta、title、样式等）
 * 3. 提供应用的根HTML结构
 */

// 导入React Query相关组件
// QueryClient：React Query的客户端实例，用于管理数据缓存和请求
// QueryClientProvider：React Query的全局Provider，提供客户端实例给所有子组件
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// 导入React Query开发工具
// 用于在开发环境中调试React Query的状态和请求
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

// 导入TanStack Router相关组件
// createRootRoute：创建根路由
// HeadContent：用于管理页面的head标签内容
// Scripts：用于添加应用所需的脚本标签
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

// 导入全局样式
import appCss from "../styles.css?url";

// 创建React Query客户端实例
// 这是React Query的核心，负责管理所有的查询和缓存
const queryClient = new QueryClient();

/**
 * 创建根路由配置
 */
export const Route = createRootRoute({
	// 配置页面的head标签内容
	head: () => ({
		meta: [
			{ charSet: "utf-8" }, // 设置字符编码为UTF-8
			{ 
				name: "viewport", 
				content: "width=device-width, initial-scale=1" // 设置视口，确保响应式设计
			},
			{ title: "TanStack TodoList - React Query 乐观更新" }, // 设置页面标题
		],
		links: [
			{ 
				rel: "stylesheet", 
				href: appCss // 引入全局样式文件
			},
		],
	}),

	// 设置根组件，作为整个应用的HTML结构容器
	shellComponent: RootDocument,
});

/**
 * 根文档组件
 * 
 * 提供应用的根HTML结构，并配置React Query的全局Provider。
 * 所有路由组件都会作为children渲染在这个组件内部。
 */
function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="zh-CN"> {/* 设置页面语言为中文 */}
			<head>
				<HeadContent /> {/* 渲染在路由配置中定义的head内容 */}
			</head>
			<body>
				{/*
				 * React Query全局Provider
				 * 为整个应用提供React Query的客户端实例
				 * 所有子组件都可以访问React Query的查询和缓存功能
				 */}
				<QueryClientProvider client={queryClient}>
					{children} {/* 渲染当前激活的路由组件 */}
					
					{/*
					 * React Query开发工具
					 * 提供可视化界面，用于调试React Query的状态和请求
					 * initialIsOpen={false}：默认不打开开发工具
					 */}
					<ReactQueryDevtools initialIsOpen={false} />
					
					{/*
					 * TanStack Router的脚本标签
					 * 用于添加应用所需的客户端脚本
					 */}
					<Scripts />
				</QueryClientProvider>
			</body>
		</html>
	);
}
