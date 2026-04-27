import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
} from "react-native";

interface TaskInputProps {
  onAddTask: (title: string, description: string) => void;
}

export const TaskInput: React.FC<TaskInputProps> = ({ onAddTask }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleAdd = () => {
    // 判空提示
    if (!title.trim()) {
      setError("标题不能为空 (Title is required)");
      return;
    }
    // 调用父组件传入的方法
    onAddTask(title.trim(), description.trim());
    // 成功后清空输入框和错误状态
    setTitle("");
    setDescription("");
    setError("");
  };

  const handleTitleChange = (text: string) => {
    setTitle(text);
    // 用户开始输入时清除报错
    if (error) setError("");
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={[styles.input, error ? styles.inputError : null]} // 数组形式可以组合多个样式
        placeholder="Enter task title..."
        placeholderTextColor="#999"
        value={title}
        onChangeText={handleTitleChange} // 监听输入内容的变化
        autoCorrect={false} // 关闭自动纠错
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Enter task description (optional)..."
        placeholderTextColor="#999"
        value={description}
        onChangeText={setDescription}
        multiline // 开启多行输入
        numberOfLines={3} // 默认显示3行高度
      />
      {/* TouchableOpacity 是一种常用的按钮包装器，点击时会有透明度变化的反馈 */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={handleAdd}
        activeOpacity={0.8}>
        <Text style={styles.addButtonText}>Add Task</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E5EA",
    backgroundColor: "#FAFAFA",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 12,
    fontSize: 15,
    color: "#333",
  },
  inputError: {
    borderColor: "#FF3B30",
  },
  errorText: {
    color: "#FF3B30",
    fontSize: 13,
    marginBottom: 12,
    marginTop: -8,
    paddingLeft: 4,
  },
  textArea: {
    height: 80,
    textAlignVertical: "top",
  },
  addButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 16,
  },
});
