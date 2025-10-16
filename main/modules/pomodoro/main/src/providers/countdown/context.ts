import { createContext } from "react";
import { CountdownContextValues } from "./types";

export const CountdownContext = createContext<CountdownContextValues | null>(
  null
);
