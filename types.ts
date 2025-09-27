export enum SessionType {
    WORK = 'WORK',
    SHORT_BREAK = 'SHORT_BREAK',
    LONG_BREAK = 'LONG_BREAK',
}

export enum Page {
    TIMER,
    PROFILE,
}

export enum TimerView {
    CLASSIC,
    CANDLE,
}

export interface SubjectPreset {
  id: string;
  name: string;
  workDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
}
