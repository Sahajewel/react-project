import { useContext } from "react";
import { TaskContext } from "../context/CreateTaskContext";

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("UseTasks must be inside TaskProvider");
  }
  return context;
}
