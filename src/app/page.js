
"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [isShiftActive, setIsShiftActive] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Restore an active shift when the page opens
  useEffect(() => {
    const savedStartTime = localStorage.getItem("shiftStartTime");

    if (savedStartTime) {
      const start = Number(savedStartTime);

      setStartTime(start);
      setIsShiftActive(true);
      setElapsedSeconds(Math.floor((Date.now() - start) / 1000));
    }
  }, []);

  // Update the timer every second
  useEffect(() => {
    if (!isShiftActive || !startTime) return;

    const updateTimer = () => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      setElapsedSeconds(elapsed);
    };

    updateTimer();

    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, [isShiftActive, startTime]);

  // Start a new shift
  function startShift() {
    const now = Date.now();

    localStorage.setItem("shiftStartTime", now);

    setStartTime(now);
    setElapsedSeconds(0);
    setIsShiftActive(true);
  }

  // End the current shift
  function endShift() {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);

    setElapsedSeconds(elapsed);
    setIsShiftActive(false);
    setStartTime(null);

    localStorage.removeItem("shiftStartTime");
  }

  const hours = Math.floor(elapsedSeconds / 3600);
  const minutes = Math.floor((elapsedSeconds % 3600) / 60);
  const seconds = elapsedSeconds % 60;

  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold">ShiftSense</h1>

      <p className="text-slate-300 mt-4 text-lg">
        Know your shift. Know your worth.
      </p>

      <p className="text-slate-400 mt-2">
        Your delivery earnings, made smarter.
      </p>

      <div className="mt-10 rounded-2xl bg-slate-800 p-6 w-80 text-center">
        <h2 className="text-xl font-semibold">Today's Shift</h2>

        <p className="text-slate-400 mt-2">
          {isShiftActive ? "Shift in progress" : "No active shift"}
        </p>

        <p className="text-4xl font-bold mt-6">
          {String(hours).padStart(2, "0")}:
          {String(minutes).padStart(2, "0")}:
          {String(seconds).padStart(2, "0")}
        </p>

        <button
          onClick={isShiftActive ? endShift : startShift}
          className="mt-5 rounded-lg bg-green-500 px-6 py-3 font-semibold text-white"
        >
          {isShiftActive ? "End Shift" : "Start Shift"}
        </button>
      </div>
    </main>
  );
}
