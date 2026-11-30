import { useEffect, useState } from "react";

export default function DigitalTimer() {
  const [seconds, setSeconds] = useState<number>(0);
  const [isRunning, setIsrunning] = useState<boolean>(false);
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
    setIsrunning(true);
  };
  const handlePause = (): void => {
    setIsrunning(false);
  };
  const handleReset = (): void => {
    setIsrunning(false);
    setSeconds(0);
  };
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const formatedTime = `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;

  return (
    <div>
      <h1>Digital Timer</h1>
      <p>{formatedTime}</p>
      <button onClick={handleStart}>Start</button>
      <button onClick={handlePause}>Pause</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}
