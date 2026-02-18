import { startOfYear, endOfYear, eachDayOfInterval, format, getDay, subDays } from 'date-fns';

export interface HeatmapData {
  date: string;
  count: number; // Intensity 0-4
}

export function generateYearlyGrid(year: number) {
  const start = startOfYear(new Date(year, 0, 1));
  const end = endOfYear(new Date(year, 11, 31));
  const allDays = eachDayOfInterval({ start, end });

  // Grid is 53 columns (weeks) x 7 rows (days)
  const grid: (string | null)[][] = Array.from({ length: 7 }, () => Array(53).fill(null));

  allDays.forEach((day) => {
    const dateStr = format(day, 'yyyy-MM-dd');
    const dayOfWeek = getDay(day); // 0 (Sun) to 6 (Sat)
    
    // Calculate week index
    const firstDayOfYear = startOfYear(day);
    const daysSinceStart = Math.floor((day.getTime() - firstDayOfYear.getTime()) / (1000 * 60 * 60 * 24));
    const weekIdx = Math.floor((daysSinceStart + getDay(firstDayOfYear)) / 7);

    if (weekIdx < 53) {
      grid[dayOfWeek][weekIdx] = dateStr;
    }
  });

  return grid;
}

export function getIntensityClass(score: number): string {
  if (score <= 0) return 'bg-[#E5E7EB]'; // Gray-200
  if (score === 1) return 'bg-[#D9E2FF]'; // Border Light
  if (score === 2) return 'bg-[#7752FE] opacity-60'; // Soft Purple
  if (score === 3) return 'bg-[#414BEA]'; // Primary Indigo
  return 'bg-[#190482]'; // Primary Dark
}
