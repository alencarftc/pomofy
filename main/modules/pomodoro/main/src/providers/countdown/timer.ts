import { CountdownTime } from "./types";

export class Timer {
  public secondsToTime(secs: number) {
    const minutes = Math.floor(secs / 60 / 1000);
    const seconds = Math.ceil((secs % (60 * 60)) % 60);

    return {
      minutes: minutes,
      seconds: seconds,
    };
  }

  public decrementTime(time: CountdownTime) {
    const decrementBy = time.seconds - 1 === -1 ? "minute" : "second";

    const decrementAction = {
      minute: this.getTimeMinusOneMinute,
      second: this.getTimeMinusOneSecond,
    }[decrementBy];

    return decrementAction(time);
  }

  private getTimeMinusOneMinute(time: CountdownTime) {
    return {
      seconds: 59,
      minutes: time.minutes === -1 ? 0 : time.minutes - 1,
    };
  }

  private getTimeMinusOneSecond(time: CountdownTime) {
    return {
      seconds: time.seconds - 1,
      minutes: time.minutes,
    };
  }
}
