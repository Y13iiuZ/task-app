import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Task } from '../types';

interface TaskContextType {
  tasks: Task[];
  addTask: (title: string, description: string) => void;
  toggleTaskStatus: (id: string) => void;
  deleteTask: (id: string) => void;
}

// 创建 Context 对象，用于跨组件共享状态
const TaskContext = createContext<TaskContextType | undefined>(undefined);

// 包裹在应用入口，为其子组件提供状态和方法
export const TaskProvider = ({ children }: { children: ReactNode }) => {
  // useState 用于声明状态，这里存储所有的任务列表
  const [tasks, setTasks] = useState<Task[]>([]);

  // 添加任务
  const addTask = (title: string, description: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      description,
      status: 'Not Done',
    };
    setTasks((prev) => [...prev, newTask]);
  };

  // 切换状态
  const toggleTaskStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, status: task.status === 'Done' ? 'Not Done' : 'Done' }
          : task
      )
    );
  };

  // 删除任务
  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, toggleTaskStatus, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
};

// 方便组件中直接调用 useTasks() 自定义 hooks 来获取数据
export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};
