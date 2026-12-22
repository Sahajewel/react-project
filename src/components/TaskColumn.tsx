import { CircleCheck, Clock, ListTodo } from "lucide-react";
import type { Task, TaskStatus } from "../types/task";
import { AnimatePresence, motion } from "motion/react";
import TaskCard from "./TaskCard";

interface TaskColumnProps {
  title: string;
  status: TaskStatus;
  tasks: Task[];
}

const columnIcons = {
  todo: ListTodo,
  "in-progress": Clock,
  completed: CircleCheck,
};

export default function TaskColumn({ title, status, tasks }: TaskColumnProps) {
  const Icon = columnIcons[status];
  return (
    <div className="rounded-xl bg-gray-100 p-4">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon size={20} />
          <h2 className="font-bold text-gray-800">{title}</h2>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold">
          {tasks.length}
        </span>
      </div>
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {tasks.map((task) => {
            return (
              <motion.div key={task.id} layout>
                <TaskCard task={task} />
              </motion.div>
            );
          })}
        </AnimatePresence>
        {tasks.length === 0 && (
          <p className="py-8 text-center text-sm text-gray-400">No tasks yet</p>
        )}
      </div>
    </div>
  );
}
