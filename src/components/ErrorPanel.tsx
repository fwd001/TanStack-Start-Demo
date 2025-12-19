/**
 * 错误测试开关面板组件
 * 
 * 用于控制各个API接口是否抛出错误，方便测试React Query的错误处理
 * 和乐观更新的回滚机制。
 * 
 * 每个开关对应一个API接口，当开关为打开状态（❌）时，该接口会抛出错误
 * 当开关为关闭状态（✅）时，该接口正常工作
 */
import { errorToggle } from "../services/todoService";
import { useId } from "react";

export default function ErrorPanel() {
  // 生成唯一ID用于表单元素关联
  // 确保每个label都能正确关联到对应的表单元素
  const errorToggleFetchId = useId();
  const errorToggleAddId = useId();
  const errorToggleDeleteId = useId();
  const errorToggleUpdateId = useId();

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 shadow-lg mb-8">
      <h3 className="text-xl font-bold text-white mb-4">错误测试开关</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex items-center justify-between">
          <label className="text-gray-300" htmlFor={errorToggleFetchId}>
            获取Todos接口错误
          </label>
          {errorToggle.fetch ? "❌" : "✅"}
        </div>
        <div className="flex items-center justify-between">
          <label className="text-gray-300" htmlFor={errorToggleAddId}>
            添加Todos接口错误
          </label>
          {errorToggle.add ? "❌" : "✅"}
        </div>
        <div className="flex items-center justify-between">
          <label className="text-gray-300" htmlFor={errorToggleDeleteId}>
            删除Todos接口错误
          </label>
          {errorToggle.delete ? "❌" : "✅"}
        </div>
        <div className="flex items-center justify-between">
          <label className="text-gray-300" htmlFor={errorToggleUpdateId}>
            更新Todos接口错误
          </label>
          {errorToggle.update ? "❌" : "✅"}
        </div>
      </div>
    </div>
  );
}
