import CounterApp from "./projects/CounterApp";
import DebouncedSearch from "./projects/DebouncedSearch";
import DigitalTimer from "./projects/DigitalTimer";
import ShoppingCart from "./projects/ShoppingCart";

function App() {
  return (
    <div>
      <CounterApp />
      <DigitalTimer />
      <DebouncedSearch />
      <ShoppingCart />
    </div>
  );
}

export default App;
