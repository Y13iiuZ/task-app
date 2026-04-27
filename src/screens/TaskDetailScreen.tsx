import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../types";
import { useTasks } from "../context/TaskContext";

type TaskDetailRouteProp = RouteProp<RootStackParamList, "TaskDetail">;
type TaskDetailNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "TaskDetail"
>;

export const TaskDetailScreen = () => {
  // 获取上一个页面传递过来的参数 (params)
  const route = useRoute<TaskDetailRouteProp>();
  const navigation = useNavigation<TaskDetailNavigationProp>();
  const { tasks } = useTasks();

  // 尝试从全局状态中获取最新任务数据，如果找不到则使用路由传递过来的原始数据 fallback
  const task =
    tasks.find((t) => t.id === route.params.task.id) || route.params.task;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Title</Text>
        <Text style={styles.title}>{task.title}</Text>

        <Text style={styles.label}>Status</Text>
        <Text
          style={[
            styles.status,
            task.status === "Done" ? styles.statusDone : styles.statusNotDone, // 动态样式绑定
          ]}>
          {task.status}
        </Text>

        <Text style={styles.label}>Description</Text>
        <Text style={styles.description}>
          {task.description ? task.description : "No description provided."}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>Go Back to List</Text>
      </TouchableOpacity>
    </View>
  );
};

// Style
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f5f5f5",
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
    marginTop: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  status: {
    fontSize: 18,
    fontWeight: "600",
  },
  statusDone: {
    color: "#34C759",
  },
  statusNotDone: {
    color: "#FF9500",
  },
  description: {
    fontSize: 16,
    color: "#444",
    lineHeight: 24,
  },
  backButton: {
    backgroundColor: "#007AFF",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  backButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
