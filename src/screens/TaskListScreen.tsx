import React from "react";
import { View, FlatList, StyleSheet, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useTasks } from "../context/TaskContext";
import { RootStackParamList } from "../types";
import { TaskItem } from "../components/TaskItem";
import { TaskInput } from "../components/TaskInput";

type TaskListNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "TaskList"
>;

export const TaskListScreen = () => {
  // 从上下文中获取任务数据和操作方法
  const { tasks, addTask, toggleTaskStatus, deleteTask } = useTasks();
  // 获取导航对象，用于页面跳转
  const navigation = useNavigation<TaskListNavigationProp>();

  return (
    <View style={styles.container}>
      {/* 头部输入框组件，传入 addTask 方法 */}
      <TaskInput onAddTask={addTask} />

      <FlatList
        data={tasks} // 列表的数据源
        keyExtractor={(item) => item.id} // 为每个列表项指定一个唯一的 key
        showsVerticalScrollIndicator={false} // 隐藏垂直滚动条
        ListEmptyComponent={ // 为空时显示的组件
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No tasks yet. Add one above!</Text>
          </View>
        }
        renderItem={({ item }) => ( // 负责渲染每一项的 UI
          <TaskItem
            task={item}
            // 点击进入详情页，并携带当前任务的数据
            onPress={() => navigation.navigate("TaskDetail", { task: item })}
            onToggleStatus={toggleTaskStatus}
            onDelete={deleteTask}
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F2F2F7", // iOS System Background Color
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: "#8E8E93",
  },
});
