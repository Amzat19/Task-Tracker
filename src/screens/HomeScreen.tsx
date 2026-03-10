import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from "react-native";
import { useTasks } from "../hooks/useTask";
import { TaskInput } from "../components/TaskInput";
import { TaskList } from "../components/TaskList";
import { FilterTabs } from "../components/FilterTabs";

export const HomeScreen: React.FC = () => {
  const {
    tasks,
    filter,
    setFilter,
    addTask,
    toggleTask,
    deleteTask,
    stats,
    isLoading,
  } = useTasks();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f9fafb" />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Task Tracker</Text>
          <Text style={styles.subtitle}>
            {stats.active === 0 && stats.completed > 0
              ? "All caught up! 🎉"
              : `You have ${stats.active} active task${stats.active !== 1 ? "s" : ""}`}
          </Text>
        </View>

        <View style={styles.content}>
          <TaskInput onAdd={addTask} />

          <FilterTabs
            currentFilter={filter}
            onFilterChange={setFilter}
            counts={{
              all: stats.total,
              active: stats.active,
              completed: stats.completed,
            }}
          />

          <TaskList
            tasks={tasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            isLoading={isLoading}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: "#6b7280",
  },
  content: {
    flex: 1,
    padding: 20,
  },
});
