"use client";

import { useEffect } from "react";
import { useCountdown } from "../providers/countdown";

export function Countdown() {
  const { time } = useCountdown();

  const minutes = String(time.value.minutes).padStart(2, "0");
  const seconds = String(time.value.seconds).padStart(2, "0");

  const timeAsStr = `${minutes}:${seconds}`;

  useEffect(() => {
    document.title = `${timeAsStr} - Pomofy`;
  }, [timeAsStr]);

  return (
    <div className="flex flex-col items-center justify-center h-full mx-auto">
      <span className="text-8xl sm:text-9xl font-bold text-zinc-700">
        {timeAsStr}
      </span>
    </div>
  );
}
