import { calculateStreak, ActivityRecord } from '../utils/streakLogic';
import { format, subDays } from 'date-fns';

describe('Streak Logic', () => {
  const today = format(new Date(), 'yyyy-MM-dd');
  const yesterday = format(subDays(new Date(), 1), 'yyyy-MM-dd');
  const twoDaysAgo = format(subDays(new Date(), 2), 'yyyy-MM-dd');

  it('should return 0 for empty list', () => {
    expect(calculateStreak([])).toBe(0);
  });

  it('should calculate streak for consecutive days including today', () => {
    const activities: ActivityRecord[] = [
      { date: today, solved: true },
      { date: yesterday, solved: true },
      { date: twoDaysAgo, solved: true }
    ];
    expect(calculateStreak(activities)).toBe(3);
  });

  it('should calculate streak if last activity was yesterday', () => {
    const activities: ActivityRecord[] = [
      { date: yesterday, solved: true },
      { date: twoDaysAgo, solved: true }
    ];
    expect(calculateStreak(activities)).toBe(2);
  });

  it('should reset streak if a day is missed', () => {
    const activities: ActivityRecord[] = [
      { date: today, solved: true },
      { date: twoDaysAgo, solved: true }
    ];
    expect(calculateStreak(activities)).toBe(1);
  });

  it('should return 0 if last activity was more than 1 day ago', () => {
    const activities: ActivityRecord[] = [
      { date: twoDaysAgo, solved: true }
    ];
    expect(calculateStreak(activities)).toBe(0);
  });
});
