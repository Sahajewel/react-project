import { motion } from "motion/react";
import { Trash2, Clock, GripVertical } from "lucide-react";

import type { Task } from "../types/task";
import { useTasks } from "../hooks/useTasks";

interface TaskCardProps {
  task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
  const { deleteTask } = useTasks();

  const priorityStyles = {
    low: "bg-green-100 text-green-700",
    medium: "bg-yellow-100 text-yellow-700",
    high: "bg-red-100 text-red-700",
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="rounded-xl border bg-white p-4 shadow-sm"
    >
      <div className="mb-3 flex items-center justify-between">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            priorityStyles[task.priority]
          }`}
        >
          {task.priority.toUpperCase()}
        </span>

        <div className="flex items-center gap-2">
          <GripVertical size={18} className="text-gray-400" />

          <button
            type="button"
            onClick={() => deleteTask(task.id)}
            className="rounded p-1 text-red-500 hover:bg-red-50"
            aria-label="Delete task"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <h3 className="mb-2 font-bold text-gray-800">{task.title}</h3>

      <p className="mb-4 text-sm text-gray-500">
        {task.description || "No description"}
      </p>

      <div className="flex items-center gap-2 text-xs text-gray-400">
        <Clock size={14} />
        {new Date(task.createdAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
      </div>
    </motion.div>
  );
}
