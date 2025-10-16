import { CountdownStatusEnum } from "./enum";

export type CountdownTime = {
  minutes: number;
  seconds: number;
};

export type CountdownActions = "start" | "stop" | "reset" | "finish";

export type CountdownContextValues = {
  time: {
    value: CountdownTime;
    update: (value: CountdownTime) => void;
  };
  status: CountdownStatusEnum;
  actions: Record<CountdownActions, () => void>;
};
