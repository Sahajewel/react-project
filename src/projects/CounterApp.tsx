import { useState } from "react";

export default function CounterApp() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };
  const handleDecrement = () => {
    setCount((prev) => {
      if (prev <= 0) {
        return 0;
      }
      return prev - 1;
    });
  };
  const handleReset = () => {
    setCount(0);
  };
  return (
    <div>
      <h1 className="text-center text-blue-500 text-4xl font-bold py-10">
        Counter
      </h1>
      <h2 className="text-center text-3xl font-bold py-10">{count}</h2>
      <div className="flex justify-center gap-3 pb-2">
        <button
          onClick={handleDecrement}
          className="border-2 px-2 py-1 uppercase rounded-lg cursor-pointer"
        >
          Decrease
        </button>
        <button
          onClick={handleReset}
          className="border-2 px-2 py-1 uppercase rounded-lg border-blue-700 cursor-pointer"
        >
          Reset
        </button>
        <button
          onClick={handleIncrement}
          className="border-2 px-2 py-1 uppercase rounded-lg cursor-pointer"
        >
          Increase
        </button>
      </div>
      <div>
        <hr />
      </div>
    </div>
  );
}
