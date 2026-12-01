import { useEffect, useState } from "react";

export default function DigitalTimer() {
  const [seconds, setSeconds] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!isRunning) return;
    const timer: ReturnType<typeof setInterval> = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => {
      clearInterval(timer);
    };
  }, [isRunning]);
  const handleStart = (): void => {
    if (seconds > 0) return;
    setIsRunning(true);
  };
  const handlePause = (): void => {
    setIsRunning(false);
  };
  const handleResume = (): void => {
    if (seconds === 0) return;
    setIsRunning(true);
  };
  const handleReset = (): void => {
    setIsRunning(false);
    setSeconds(0);
  };

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  const formatedTime = `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  return (
    <div className="py-20">
      <div className="text-center py-10">
        <h1 className="text-4xl font-bold">Digital Timer</h1>
        <h2 className="text-2xl py-2">{formatedTime}</h2>
        <p>{isRunning ? "Time is running" : "Time paused"}</p>
      </div>
      <div className="flex justify-center gap-4">
        <button
          onClick={handleStart}
          disabled={isRunning || seconds > 0}
          className="rounded-lg bg-green-600 px-5 py-2 text-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          Start
        </button>
        <button
          onClick={isRunning ? handlePause : handleResume}
          disabled={!isRunning && seconds === 0}
          className="rounded-lg bg-yellow-500 px-5 py-2 text-white  cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isRunning ? "Pause" : "Resume"}
        </button>
        <button
          onClick={handleReset}
          disabled={!isRunning && seconds === 0}
          className="rounded-lg bg-red-600 px-5 py-2 text-white cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
