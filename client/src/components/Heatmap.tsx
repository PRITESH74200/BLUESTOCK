import React, { useMemo } from 'react';
import { generateYearlyGrid, getIntensityClass } from '../utils/heatmapGenerator';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface HeatmapProps {
  data: Record<string, number>; // { '2026-01-01': 3 }
  year: number;
}

const HeatmapCell = React.memo(({ date, intensity }: { date: string | null; intensity: number }) => {
  if (!date) return <div className="w-3 h-3 m-0.5 rounded-[2px]" />;

  return (
    <div
      className={cn(
        "w-3 h-3 m-0.5 rounded-[2px] transition-colors duration-300",
        getIntensityClass(intensity)
      )}
      title={`${date}: ${intensity}`}
    />
  );
});

const Heatmap: React.FC<HeatmapProps> = ({ data, year }) => {
  const grid = useMemo(() => generateYearlyGrid(year), [year]);

  return (
    <div className="glass-card p-6 overflow-x-auto">
      <h3 className="text-sm font-semibold mb-4 text-muted">Contribution Heatmap ({year})</h3>
      <div className="flex flex-col">
        {grid.map((row, rowIdx) => (
          <div key={rowIdx} className="flex">
            {row.map((date, colIdx) => (
              <HeatmapCell
                key={`${rowIdx}-${colIdx}`}
                date={date}
                intensity={date ? (data[date] || 0) : 0}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs text-muted">
        <span>Less</span>
        <div className="w-3 h-3 rounded-[2px] bg-[#E5E7EB]" />
        <div className="w-3 h-3 rounded-[2px] bg-[#D9E2FF]" />
        <div className="w-3 h-3 rounded-[2px] bg-[#7752FE] opacity-60" />
        <div className="w-3 h-3 rounded-[2px] bg-[#414BEA]" />
        <div className="w-3 h-3 rounded-[2px] bg-[#190482]" />
        <span>More</span>
      </div>
    </div>
  );
};

export default Heatmap;
