"use client";

import { PropsWithChildren } from "react";

export type ResponsiveCircleProps = PropsWithChildren & {
  maxSize: number;
  marginH?: number;
};

export function Circle({ children }: ResponsiveCircleProps) {
  return (
    <div className="rounded-full bg-zinc-300 mx-8 flex w-80 h-80 sm:w-120 sm:h-120 lg:w-150 lg:h-150">
      {children}
    </div>
  );
}
