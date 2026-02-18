import { differenceInDays, parseISO, isYesterday, isToday } from 'date-fns';

export interface ActivityRecord {
  date: string; // YYYY-MM-DD
  solved: boolean;
}

export function calculateStreak(activityList: ActivityRecord[]): number {
  if (!activityList || activityList.length === 0) return 0;

  // Sort by date descending
  const sorted = [...activityList]
    .filter(a => a.solved)
    .sort((a, b) => b.date.localeCompare(a.date));

  if (sorted.length === 0) return 0;

  const lastActivityDate = parseISO(sorted[0].date);
  
  // If last activity wasn't today or yesterday, streak is broken
  if (!isToday(lastActivityDate) && !isYesterday(lastActivityDate)) {
    return 0;
  }

  let streak = 0;
  let currentDate = isToday(lastActivityDate) ? new Date() : lastActivityDate;

  for (let i = 0; i < sorted.length; i++) {
    const activityDate = parseISO(sorted[i].date);
    const diff = differenceInDays(currentDate, activityDate);

    if (diff === 0 || diff === 1) {
      streak++;
      currentDate = activityDate;
    } else {
      break;
    }
  }

  return streak;
}
