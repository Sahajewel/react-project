import { createContext } from "react";
import type { TaskContextType } from "../projects/TaskContext";

export const TaskContext = createContext<TaskContextType | null>(null);
