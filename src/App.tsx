import { ExpenseProvider } from "./context/ExpenseContext";
import CounterApp from "./projects/CounterApp";
import DebouncedSearch from "./projects/DebouncedSearch";
import DigitalTimer from "./projects/DigitalTimer";
import ExpenseTracker from "./projects/ExpenseTracker";
import ShoppingCart from "./projects/ShoppingCart";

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
    </div>
  );
}

export default App;
