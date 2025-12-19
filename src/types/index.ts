// Todo 接口定义
// 用于描述待办事项的数据结构
export interface Todo {
	// 唯一标识符
	id: number;
	// 待办事项内容
	text: string;
	// 完成状态
	completed: boolean;
}
