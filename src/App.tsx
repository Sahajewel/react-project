import { ExpenseProvider } from "./context/ExpenseContext";
import CounterApp from "./projects/CounterApp";
import DebouncedSearch from "./projects/DebouncedSearch";
import DigitalTimer from "./projects/DigitalTimer";
import ExpenseTracker from "./projects/ExpenseTracker";
import ShoppingCart from "./projects/ShoppingCart";
import { TaskProvider } from "./context/TaskContext";

import WeatherDashboard from "./projects/WeatherDashboard";
import KanbanBoard from "./projects/KanbanBoard";

function App() {
  return (
    <div>
      <CounterApp />
      <DigitalTimer />
      <DebouncedSearch />
      <ShoppingCart />
      <ExpenseProvider>
        <ExpenseTracker />
      </ExpenseProvider>
      <WeatherDashboard />
      <TaskProvider>
        <KanbanBoard />
      </TaskProvider>
    </div>
  );
}

export default App;
