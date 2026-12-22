import { useState, type SyntheticEvent } from "react";
import type { Task, TaskPriority, TaskStatus } from "../types/task";

import { Plus } from "lucide-react";
import { useTasks } from "../hooks/useTasks";

export default function TaskForm() {
  const { addTask } = useTasks();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TaskStatus>("todo");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [error, setError] = useState("");

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Task title is required!");
      return;
    }

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      createdAt: new Date().toISOString(),
    };

    addTask(newTask);
    console.log(addTask);
    setTitle("");
    setDescription("");
    setStatus("todo");
    setPriority("medium");
    setError("");
  };

  return (
    <div>
      <div className="mx-auto max-w-lg rounded-xl bg-white p-6 shadow">
        <h1 className="mb-5 text-2xl font-bold">Create New Task</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label>Task Title</label>
            <input
              className="w-full rounded border p-2"
              value={title}
              placeholder="Enter task title..."
              onChange={(e) => {
                setTitle(e.target.value);
                setError("");
              }}
            />
          </div>

          <div>
            <label>Description</label>
            <textarea
              className="w-full rounded border p-2"
              value={description}
              placeholder="Enter description..."
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div>
            <label>Status</label>
            <select
              className="w-full rounded border p-2"
              value={status}
              onChange={(e) => setStatus(e.target.value as TaskStatus)}
            >
              <option value="todo">Todo</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div>
            <label>Priority</label>
            <select
              className="w-full rounded border p-2"
              value={priority}
              onChange={(e) => setPriority(e.target.value as TaskPriority)}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded bg-blue-600 p-2 text-white"
          >
            <Plus size={18} />
            Create Task
          </button>
        </form>
      </div>
    </div>
  );
}
