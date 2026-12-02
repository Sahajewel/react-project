import { useEffect, useState } from "react";

export default function DigitalTimer() {
  const [seconds, setSeconds] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!isRunning) return;
    const timer: ReturnType<typeof setInterval> = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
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
    <div className="py-20 ">
      <div className=" text-center pb-10 ">
        <h1 className="text-4xl font-bold">DigitalTimer</h1>
        <p className="text-2xl py-2">{formatedTime}</p>
        <p>{isRunning ? "Timer is running" : "Timer paused"}</p>
      </div>
      <div className="flex justify-center gap-3 pb-2">
        <button
          onClick={handleStart}
          disabled={isRunning || seconds > 0}
          className="rounded-lg text-white bg-green-500 disabled:cursor-not-allowed cursor-pointer disabled:opacity-40 px-3 py-1"
        >
          Start
        </button>
        <button
          onClick={isRunning ? handlePause : handleResume}
          disabled={!isRunning && seconds === 0}
          className="rounded-lg text-white bg-yellow-500 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed px-3 py-1"
        >
          {isRunning ? "Pause" : "Resume"}
        </button>
        <button
          onClick={handleReset}
          disabled={!isRunning && seconds === 0}
          className="text-white rounded-lg disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed bg-red-500 px-3 py-1"
        >
          Reset
        </button>
      </div>
      <div>
        <hr />
      </div>
    </div>
  );
}
