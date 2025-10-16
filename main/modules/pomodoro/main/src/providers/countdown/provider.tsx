import { PropsWithChildren, useContext, useState } from "react";
import { CountdownTime } from "./types";
import { CountdownContext } from "./context";
import { Timer } from "./timer";
import { CountdownStatusEnum } from "./enum";

type CountdownProviderProps = PropsWithChildren & {
  timeInSecs: number;
};

export function CountdownProvider({
  children,
  timeInSecs,
}: CountdownProviderProps) {
  const initialTime = new Timer().secondsToTime(timeInSecs);

  const [status, setStatus] = useState<CountdownStatusEnum>(
    CountdownStatusEnum.New
  );
  const [time, setTime] = useState<CountdownTime>(initialTime);

  const start = () => {
    setStatus(CountdownStatusEnum.Running);
  };

  const stop = () => {
    setStatus(CountdownStatusEnum.Paused);
  };

  const reset = () => {
    setStatus(CountdownStatusEnum.New);
    setTime(initialTime);
  };

  const finish = () => {
    setStatus(CountdownStatusEnum.Finished);
    setTime(initialTime);
  };

  return (
    <CountdownContext.Provider
      value={{
        status,
        time: { value: time, update: setTime },
        actions: {
          start,
          stop,
          reset,
          finish,
        },
      }}
    >
      {children}
    </CountdownContext.Provider>
  );
}

export function useCountdownClient() {
  const countdown = useContext(CountdownContext);

  if (!countdown) {
    throw "must be wrapped inside a CountdownProviderStatus container";
  }
  return countdown;
}
