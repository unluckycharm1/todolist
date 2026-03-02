import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Task } from "./type";

interface TaskCardProps {
  task: Task;
  onToggle: () => void;
  onRemove: () => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onToggle, onRemove }) => {
  return (
    <View style={styles.card}>
      <TouchableOpacity
        onPress={onToggle}
        style={[styles.checkbox, task.completed && styles.checkedBox]}
      >
        {task.completed && <Text style={styles.checkMark}>✓</Text>}
      </TouchableOpacity>

      <Text style={[styles.text, task.completed && styles.completed]}>
        {task.text}
      </Text>

      <TouchableOpacity onPress={onRemove} style={styles.delete}>
        <Text style={styles.deleteText}>✕</Text>
      </TouchableOpacity>
    </View>
  );
};
export default TaskCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginBottom: 10,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 10,
  },

  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderColor: "#555",
    borderRadius: 6,
    marginRight: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  checkedBox: {
    backgroundColor: "#4CAF50",
    borderColor: "#4CAF50",
  },

  checkMark: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
  },

  text: {
    flex: 1,
    fontSize: 16,
  },

  completed: {
    textDecorationLine: "line-through",
    color: "gray",
  },

  delete: {
    paddingHorizontal: 5,
  },

  deleteText: {
    fontSize: 18,
    color: "red",
  },
});
