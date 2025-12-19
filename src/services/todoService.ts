import type { Todo } from "../types";

/**
 * Todo 服务层
 * 
 * 这是一个模拟后端API的服务层，用于演示React Query的乐观更新功能。
 * 所有接口都添加了2秒延迟，模拟真实网络环境下的API调用。
 */

// 模拟数据存储 - 实际项目中这部分数据会存储在数据库中
let mockTodos: Todo[] = [
	{ id: 1, text: "学习React", completed: false },
	{ id: 2, text: "学习TypeScript", completed: true },
	{ id: 3, text: "学习React Query", completed: false },
];

// 模拟网络延迟的函数
// 用于模拟真实网络环境下的API调用延迟
const delay = (ms: number = 2000) => 
	new Promise((resolve) => setTimeout(resolve, ms));

// 错误测试开关接口定义
// 用于测试React Query的错误处理和乐观更新的回滚机制
interface ErrorToggle {
	fetch: boolean;    // 获取数据接口是否抛出错误
	add: boolean;      // 添加数据接口是否抛出错误
	delete: boolean;   // 删除数据接口是否抛出错误
	update: boolean;   // 更新数据接口是否抛出错误
	toggle: boolean;   // 切换完成状态接口是否抛出错误
}

// 错误测试开关配置
// 将对应字段设置为true时，该接口会抛出错误
// 用于测试乐观更新的回滚机制
// 当前配置：删除接口会抛出错误，其他接口正常
// 注意：生产环境应关闭所有错误开关
export const errorToggle: ErrorToggle = {
	fetch: false,
	add: false,
	delete: true,  // 开启删除接口错误测试
	update: false,
	toggle: false,
};

/**
 * 获取所有待办事项
 * @returns Promise<Todo[]> - 待办事项列表
 * @throws Error - 当errorToggle.fetch为true时抛出错误
 */
export const fetchTodos = async (): Promise<Todo[]> => {
	await delay(); // 模拟2秒网络延迟
	
	// 模拟网络错误
	if (errorToggle.fetch) {
		throw new Error("获取Todos失败：网络错误");
	}
	
	// 返回数据副本，避免直接修改原始数据
	return [...mockTodos];
};

/**
 * 添加新的待办事项
 * @param text string - 待办事项内容
 * @returns Promise<Todo> - 新添加的待办事项
 * @throws Error - 当errorToggle.add为true时抛出错误
 */
export const addTodo = async (text: string): Promise<Todo> => {
	await delay(); // 模拟2秒网络延迟
	
	// 模拟服务器错误
	if (errorToggle.add) {
		throw new Error("添加Todo失败：服务器错误");
	}
	
	// 创建新的待办事项
	const newTodo: Todo = {
		id: Date.now(),        // 使用时间戳作为临时ID
		text,
		completed: false,
	};
	
	// 更新模拟数据
	mockTodos = [...mockTodos, newTodo];
	
	return newTodo;
};

/**
 * 删除待办事项
 * @param id number - 待办事项ID
 * @returns Promise<number> - 被删除的待办事项ID
 * @throws Error - 当errorToggle.delete为true时抛出错误
 */
export const deleteTodo = async (id: number): Promise<number> => {
	await delay(); // 模拟2秒网络延迟
	
	// 模拟权限错误
	if (errorToggle.delete) {
		throw new Error("删除Todo失败：权限错误");
	}
	
	// 更新模拟数据
	mockTodos = mockTodos.filter((todo) => todo.id !== id);
	
	return id;
};

/**
 * 更新待办事项
 * @param id number - 待办事项ID
 * @param updates Partial<Todo> - 要更新的字段
 * @returns Promise<Todo> - 更新后的待办事项
 * @throws Error - 当errorToggle.update为true或ID不存在时抛出错误
 */
export const updateTodo = async (
	id: number,
	updates: Partial<Todo>,
): Promise<Todo> => {
	await delay(); // 模拟2秒网络延迟
	
	// 模拟数据验证错误
	if (errorToggle.update) {
		throw new Error("更新Todo失败：数据验证错误");
	}
	
	// 查找待办事项
	const todoIndex = mockTodos.findIndex((todo) => todo.id === id);
	if (todoIndex === -1) {
		throw new Error(`Todo with id ${id} not found`);
	}
	
	// 更新待办事项
	mockTodos[todoIndex] = { ...mockTodos[todoIndex], ...updates };
	
	return mockTodos[todoIndex];
};

/**
 * 切换待办事项的完成状态
 * @param id number - 待办事项ID
 * @returns Promise<Todo> - 更新后的待办事项
 * @throws Error - 当errorToggle.toggle为true或ID不存在时抛出错误
 */
export const toggleTodo = async (id: number): Promise<Todo> => {
	await delay(); // 模拟2秒网络延迟
	
	// 模拟网络连接中断
	if (errorToggle.toggle) {
		throw new Error("切换Todo状态失败：网络连接中断");
	}
	
	// 查找待办事项
	const todoIndex = mockTodos.findIndex((todo) => todo.id === id);
	if (todoIndex === -1) {
		throw new Error(`Todo with id ${id} not found`);
	}
	
	// 切换完成状态
	mockTodos[todoIndex] = {
		...mockTodos[todoIndex],
		completed: !mockTodos[todoIndex].completed,
	};
	
	return mockTodos[todoIndex];
};
