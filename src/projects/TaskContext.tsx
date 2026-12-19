import { useEffect, useMemo, useReducer, type ReactNode } from "react";
import type { Task, TaskAction, TaskStatus } from "../types/task";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { TaskContext } from "../context/CreateTaskContext";

export interface TaskContextType {
  tasks: Task[];
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  moveTask: (id: string, status: TaskStatus) => void;
}

function taskReducer(state: Task[], action: TaskAction): Task[] {
  switch (action.type) {
    case "ADD_TASK": {
      return [...state, action.payload];
    }
    case "UPDATE_TASK": {
      return state.map((task) => {
        return task.id === action.payload.id ? action.payload : task;
      });
    }
    case "DELETE_TASK": {
      return state.filter((task) => {
        return task.id !== action.payload;
      });
    }
    case "MOVE_TASK": {
      return state.map((task) => {
        return task.id === action.payload.id
          ? { ...task, status: action.payload.status }
          : task;
      });
    }
    default:
      return state;
  }
}

export function TaskProvider({ children }: { children: ReactNode }) {
  const [storedTasks, setStoredTasks] = useLocalStorage<Task[]>(
    "Kanban-tasks",
    [],
  );

  const [tasks, dispatch] = useReducer(taskReducer, storedTasks);

  useEffect(() => {
    setStoredTasks(tasks);
  }, [tasks, setStoredTasks]);

  const addTask = (task: Task) => {
    dispatch({ type: "ADD_TASK", payload: task });
  };
  const updateTask = (task: Task) => {
    dispatch({ type: "UPDATE_TASK", payload: task });
  };
  const deleteTask = (id: string) => {
    dispatch({ type: "DELETE_TASK", payload: id });
  };
  const moveTask = (id: string, status: TaskStatus) => {
    dispatch({ type: "MOVE_TASK", payload: { id, status } });
  };

  const value = useMemo(
    () => ({
      tasks,
      addTask,
      updateTask,
      deleteTask,
      moveTask,
    }),
    [tasks],
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}
