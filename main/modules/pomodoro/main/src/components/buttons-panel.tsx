"use client";

import { useCountdownClient } from "../providers/countdown";
import { CountdownStatusEnum } from "../providers/countdown/enum";

export function ButtonsPanel() {
  const countdown = useCountdownClient();

  const actionsBy = {
    [CountdownStatusEnum.New]: {
      callback: countdown.actions.start,
      label: "Iniciar",
      className:
        "p-4 px-24 rounded-lg text-zinc-50 text-3xl bg-green-700 hover:bg-green-800 cursor-pointer",
    },
    [CountdownStatusEnum.Paused]: {
      callback: countdown.actions.start,
      label: "Retomar",
      className:
        "p-4 px-24 rounded-lg text-zinc-50 text-3xl bg-green-700 hover:bg-green-800 cursor-pointer",
    },
    [CountdownStatusEnum.Running]: {
      callback: countdown.actions.stop,
      label: "Pausar",
      className:
        "p-4 px-24 rounded-lg text-zinc-50 text-3xl bg-blue-500 hover:bg-blue-600 cursor-pointer",
    },
    [CountdownStatusEnum.Finished]: {
      callback: countdown.actions.start,
      label: "Recomeçar",
      className:
        "p-4 px-24 rounded-lg text-zinc-50 text-3xl bg-zinc-500 hover:bg-green-600 cursor-pointer",
    },
  };

  const primaryAction = actionsBy[countdown.status];

  return (
    <div className="flex flex-col sm:flex-row lg:flex-col gap-8 justify-center">
      <button
        onClick={primaryAction.callback}
        className={primaryAction.className}
      >
        {primaryAction.label}
      </button>
      <button
        onClick={countdown.actions.reset}
        className="p-4 px-24 border-2 rounded-lg border-red-400 text-red-400 text-3xl hover:bg-red-50 cursor-pointer disabled:border-zinc-400 disabled:text-zinc-400 disabled:hover:bg-inherit disabled:cursor-default"
        disabled={countdown.status === CountdownStatusEnum.New}
      >
        Reiniciar
      </button>
    </div>
  );
}
