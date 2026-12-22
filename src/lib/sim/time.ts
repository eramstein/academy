import { DayPeriod } from '../_model';
import { gs } from '../_state';
import { narrateNewPeriod } from './narration';
import { startScene } from './scene';
import { maybeRestockShops } from './shop';

const PERIODS = [DayPeriod.Morning, DayPeriod.Afternoon, DayPeriod.Evening];
export const WEEK_DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

// assumes day 1 is monday, returns 1 for monday, 2 for tuesday... 7 for sunday
export function getWeekDay(day: number): number {
  return ((day - 1) % 7) + 1;
}

export function getNextPeriod(period: DayPeriod = gs.time.period): DayPeriod {
  const index = PERIODS.indexOf(period);
  return PERIODS[(index + 1) % PERIODS.length];
}

export function nextPeriod() {
  const index = PERIODS.indexOf(gs.time.period);
  if (index === PERIODS.length - 1) {
    gs.time.period = DayPeriod.Morning;
    gs.time.day += 1;
    gs.league.playedToday = false;
    gs.time.tradedCardsToday = false;
  } else {
    gs.time.period = PERIODS[index + 1];
  }
  gs.time.usedActions = {};
  gs.time.hungOutWith = [];
  gs.time.longActionPerformed = false;
  gs.scene.eventsThisPeriod = 0;
  maybeRestockShops();
  narrateNewPeriod(gs.time.day, gs.time.period);
}

export function isWeekDay(day: number): boolean {
  return getWeekDay(day) < 6;
}

export function goToPeriod(day: number, period: DayPeriod) {
  const dayChanged = day !== gs.time.day;
  gs.time.day = day;
  gs.time.period = period;
  gs.time.usedActions = {};
  gs.time.hungOutWith = [];
  gs.time.longActionPerformed = false;
  if (dayChanged) {
    gs.time.tradedCardsToday = false;
  }
  maybeRestockShops();
  startScene();
}
