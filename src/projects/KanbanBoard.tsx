import TaskColumn from "../components/TaskColumn";
import TaskForm from "../components/TaskForm";
import { useTasks } from "../hooks/useTasks";
import type { TaskStatus } from "../types/task";

export default function KanbanBoard() {
  const { tasks } = useTasks();

  const columns: {
    title: string;
    status: TaskStatus;
  }[] = [
    { title: "Todo", status: "todo" },
    { title: "In Progress", status: "in-progress" },
    { title: "Completed", status: "completed" },
  ];
  return (
    <main className="bg-green-50 p-6">
      <h1 className="mb-8 text-3xl font-bold text-gray-800">My Kanban Board</h1>
      <TaskForm />
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {columns.map((column) => {
          const filteredTasks = tasks.filter(
            (task) => task.status === column.status,
          );

          return (
            <TaskColumn
              key={column.status}
              title={column.title}
              status={column.status}
              tasks={filteredTasks}
            />
          );
        })}
      </div>
    </main>
  );
}
