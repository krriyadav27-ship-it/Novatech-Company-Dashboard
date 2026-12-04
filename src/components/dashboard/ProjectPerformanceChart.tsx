import React, { useState } from 'react';
import { PROJECT_PERFORMANCE_DATA } from '../../data/novatechData';

export const ProjectPerformanceChart: React.FC = () => {
  const [activeItem, setActiveItem] = useState(PROJECT_PERFORMANCE_DATA[0]);

  // Donut geometry
  const size = 160;
  const strokeWidth = 22;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  // Calculate segment strokeDasharray and offsets without mutating render-local state
  const segments = PROJECT_PERFORMANCE_DATA.reduce<
    Array<(typeof PROJECT_PERFORMANCE_DATA)[number] & { dashLength: number; dashOffset: number; endPercent: number }>
  >((acc, item) => {
    const startPercent = acc.length > 0 ? acc[acc.length - 1].endPercent : 0;
    const dashLength = (item.percentage / 100) * circumference;
    const dashOffset = -((startPercent / 100) * circumference);
    acc.push({
      ...item,
      dashLength,
      dashOffset,
      endPercent: startPercent + item.percentage
    });
    return acc;
  }, []);

  return (
    <div className="bg-white rounded-2xl p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col justify-between h-full">
      {/* Title */}
      <h3 className="text-sm font-bold text-gray-900 font-sans tracking-tight mb-2">
        Project Performance
      </h3>

      <div className="flex items-center justify-between gap-4 py-2">
        {/* Donut Chart with Center Display */}
        <div className="relative flex items-center justify-center shrink-0">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="transform -rotate-90"
          >
            {/* Background subtle ring */}
            <circle
              cx={center}
              cy={center}
              r={radius}
              fill="transparent"
              stroke="#F3F4F6"
              strokeWidth={strokeWidth}
            />

            {/* Colored Segment Rings */}
            {segments.map((seg) => {
              const isSelected = activeItem.name === seg.name;
              return (
                <circle
                  key={seg.name}
                  cx={center}
                  cy={center}
                  r={radius}
                  fill="transparent"
                  stroke={seg.color}
                  strokeWidth={isSelected ? strokeWidth + 2 : strokeWidth}
                  strokeDasharray={`${seg.dashLength} ${circumference - seg.dashLength}`}
                  strokeDashoffset={seg.dashOffset}
                  className="transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setActiveItem(seg)}
                />
              );
            })}
          </svg>

          {/* Centered Stat Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none text-center">
            <span className="text-2xl font-extrabold text-gray-900 leading-none tracking-tight">
              {activeItem.percentage}%
            </span>
            <span className="text-[11px] font-medium text-gray-500 mt-1">
              {activeItem.name}
            </span>
          </div>
        </div>

        {/* Legend List on Right */}
        <div className="flex-1 space-y-3.5 pl-2">
          {PROJECT_PERFORMANCE_DATA.map((item) => {
            const isSelected = activeItem.name === item.name;
            return (
              <div
                key={item.name}
                onMouseEnter={() => setActiveItem(item)}
                className={`flex items-center justify-between cursor-pointer py-1 px-1.5 rounded-lg transition-colors ${
                  isSelected ? 'bg-gray-50' : 'hover:bg-gray-50/60'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-xs font-medium text-gray-700">
                    {item.name}
                  </span>
                </div>

                <span className="text-xs font-bold text-gray-900">
                  {item.percentage}%
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
