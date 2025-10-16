import { Circle } from "../../../../core/main/src/components/circle";
import { ButtonsPanel } from "../components/buttons-panel";
import { Countdown } from "../components/countdown";
import { CountdownProvider } from "../providers/countdown";

const TWENTY_FIVE_MIN = 1000 * 60 * 25;

export function PomodoroContainer() {
  return (
    <CountdownProvider timeInSecs={TWENTY_FIVE_MIN}>
      <Circle maxSize={800} marginH={40}>
        <Countdown />
      </Circle>

      <div className="m-auto">
        <ButtonsPanel />
      </div>
    </CountdownProvider>
  );
}
