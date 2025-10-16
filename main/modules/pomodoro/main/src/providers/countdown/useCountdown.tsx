import { useEffect, useRef } from "react";
import { useCountdownClient } from "./provider";
import { Timer } from "./timer";
import { CountdownStatusEnum } from "./enum";

const timer = new Timer();

export const useCountdown = () => {
  const countdown = useCountdownClient();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const stopTimer = () => {
      clearTimeout(intervalRef.current as NodeJS.Timeout);
    };

    const startTimer = () => {
      intervalRef.current = setTimeout(() => {
        countdown.time.update(timer.decrementTime(countdown.time.value));
      }, 1000);
    };

    if (countdown.status === CountdownStatusEnum.Running) {
      startTimer();
    } else {
      stopTimer();
    }

    const isTimerReachedZero =
      countdown.time.value.minutes === 0 && countdown.time.value.seconds === 0;
    if (isTimerReachedZero) {
      stopTimer();
    }
  }, [countdown.status, countdown.time]);

  return countdown;
};
