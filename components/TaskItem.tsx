import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Task } from '../types/Task';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete }) => {
  return (
    <View style={styles.item}>
      <Text style={[styles.text, task.completed && styles.completed]}>
        {task.text}
      </Text>
      <View style={styles.buttons}>
        <TouchableOpacity onPress={() => onToggle(task.id)}>
          <Text style={styles.completeBtn}>✔</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(task.id)}>
          <Text style={styles.deleteBtn}>❌</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TaskItem;

const styles = StyleSheet.create({
  item: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },
  text: {
    flex: 1,
    fontSize: 16,
  },
  completed: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  buttons: {
    flexDirection: 'row',
  },
  completeBtn: {
    fontSize: 20,
    color: 'green',
    marginRight: 10,
  },
  deleteBtn: {
    fontSize: 20,
    color: 'red',
  },
});