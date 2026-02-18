import { generateYearlyGrid } from '../utils/heatmapGenerator';

describe('Heatmap Generator', () => {
  it('should generate a grid for a standard year (2025)', () => {
    const grid = generateYearlyGrid(2025);
    expect(grid.length).toBe(7); // 7 days
    expect(grid[0].length).toBe(53); // max weeks
  });

  it('should handle leap years correctly (2024)', () => {
    const grid = generateYearlyGrid(2024);
    let count = 0;
    grid.forEach(row => {
      row.forEach(cell => {
        if (cell) count++;
      });
    });
    expect(count).toBe(366);
  });

  it('should have 365 days for 2026', () => {
    const grid = generateYearlyGrid(2026);
    let count = 0;
    grid.forEach(row => {
      row.forEach(cell => {
        if (cell) count++;
      });
    });
    expect(count).toBe(365);
  });
});
