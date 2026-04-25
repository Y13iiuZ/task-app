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
  const { tasks, addTask, toggleTaskStatus, deleteTask } = useTasks();
  const navigation = useNavigation<TaskListNavigationProp>();

  return (
    <View style={styles.container}>
      <TaskInput onAddTask={addTask} />

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No tasks yet. Add one above!</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TaskItem
            task={item}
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
