import { DayPeriod } from '@/lib/_model/enums-sim';
import { getUiIconPath } from '@/lib/_utils/asset-paths';

const PERIOD_ICON: Record<DayPeriod, string> = {
  [DayPeriod.Morning]: 'sunrise',
  [DayPeriod.Afternoon]: 'sun',
  [DayPeriod.Evening]: 'moon',
};

export function periodIconPath(period: DayPeriod): string {
  return getUiIconPath(PERIOD_ICON[period]);
}
