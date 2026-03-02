import React, { useState } from "react";
import { Button, Keyboard, StyleSheet, TextInput, View } from "react-native";

interface TaskFormProps {
  onAddTask: (text: string) => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ onAddTask }) => {
  const [text, setText] = useState("");
  const handleAdd = () => {
    if (text.trim() === "") return;
    onAddTask(text);
    setText("");
    Keyboard.dismiss();
  };
  return (
    <View style={styles.form}>
      <TextInput
        style={styles.Input}
        placeholder="Add a new task"
        value={text}
        onChangeText={setText}
      />
      <Button title="Add" onPress={handleAdd} />
    </View>
  );
};

export default TaskForm;

const styles = StyleSheet.create({
  form: {
    flexDirection: "row",
    alignItems: "center",
  },
  Input: {
    flex: 1,
    borderColor: "#ffffff",
    borderWidth: 1,
    padding: 10,
    marginRight: 10,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
});
