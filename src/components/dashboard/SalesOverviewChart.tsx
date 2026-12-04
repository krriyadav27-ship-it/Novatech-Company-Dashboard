import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SALES_PERIODS } from '../../data/novatechData';

export const SalesOverviewChart: React.FC = () => {
  const { salesPeriod, setSalesPeriod } = useApp();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const data = SALES_PERIODS[salesPeriod] || SALES_PERIODS['Last 6 Months'];
  const periods = Object.keys(SALES_PERIODS);

  // SVG coordinate dimensions
  const svgWidth = 540;
  const svgHeight = 220;
  const paddingLeft = 45;
  const paddingRight = 20;
  const paddingTop = 25;
  const paddingBottom = 35;

  const chartWidth = svgWidth - paddingLeft - paddingRight;
  const chartHeight = svgHeight - paddingTop - paddingBottom;

  // Adaptive Y-axis scale in Lakhs (keeps 0-20L for Last 6 Months & Last 30 Days)
  const maxVal = Math.max(...data.map(d => d.salesLakhs), 0);
  const maxY = maxVal > 20 ? Math.ceil(maxVal / 10) * 10 : 20;
  const step = maxY / 4;
  const yTicks = [maxY, maxY - step, maxY - step * 2, maxY - step * 3, 0];

  // Map data to SVG points
  const points = data.map((item, index) => {
    const x = paddingLeft + (index / (data.length - 1)) * chartWidth;
    const y = paddingTop + chartHeight - (item.salesLakhs / maxY) * chartHeight;
    return { x, y, item };
  });

  // Generate smooth cubic bezier SVG path
  const generateSmoothPath = (pts: { x: number; y: number }[]) => {
    if (pts.length === 0) return '';
    if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;

    let path = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;

      path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
    }
    return path;
  };

  const linePath = generateSmoothPath(points);
  const baselineY = paddingTop + chartHeight;
  const areaPath = points.length > 0
    ? `${linePath} L ${points[points.length - 1].x} ${baselineY} L ${points[0].x} ${baselineY} Z`
    : '';

  return (
    <div className="bg-white rounded-2xl p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col justify-between relative h-full">
      {/* Header with Title and Dropdown */}
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-bold text-gray-900 font-sans tracking-tight">
          Sales Overview
        </h3>

        {/* Dropdown Selector */}
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(prev => !prev)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg border border-gray-200/90 text-[11px] font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors cursor-pointer bg-white"
          >
            <span>{salesPeriod}</span>
            <ChevronDown className="w-3 h-3 text-gray-400" />
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 mt-1.5 w-36 bg-white rounded-xl shadow-lg border border-gray-100 p-1 z-30 animate-in fade-in zoom-in-95 duration-100">
              {periods.map(period => (
                <button
                  key={period}
                  onClick={() => {
                    setSalesPeriod(period);
                    setIsDropdownOpen(false);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                    salesPeriod === period ? 'bg-indigo-50 text-indigo-600 font-semibold' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* SVG Chart Area */}
      <div className="relative w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto overflow-visible select-none"
        >
          <defs>
            {/* Area gradient matching screenshot */}
            <linearGradient id="salesAreaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5046E5" stopOpacity="0.22" />
              <stop offset="65%" stopColor="#818CF8" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
            </linearGradient>

            {/* Glowing filter for active dot */}
            <filter id="pointGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#5046E5" floodOpacity="0.5" />
            </filter>
          </defs>

          {/* Horizontal Gridlines & Y-Axis Labels */}
          {yTicks.map(val => {
            const y = paddingTop + chartHeight - (val / maxY) * chartHeight;
            return (
              <g key={val}>
                <text
                  x={paddingLeft - 10}
                  y={y + 3.5}
                  textAnchor="end"
                  className="fill-gray-400 text-[10px] font-sans font-medium"
                >
                  {val === 0 ? '0L' : `${val}L`}
                </text>
                <line
                  x1={paddingLeft}
                  y1={y}
                  x2={svgWidth - paddingRight}
                  y2={y}
                  stroke="#F1F3F9"
                  strokeWidth="1"
                />
              </g>
            );
          })}

          {/* Area under the line */}
          <path
            d={areaPath}
            fill="url(#salesAreaGradient)"
            className="transition-all duration-300"
          />

          {/* Main Purple Line Curve */}
          <path
            d={linePath}
            fill="none"
            stroke="#5046E5"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-300"
          />

          {/* Data Points */}
          {points.map((pt, i) => {
            const isHovered = hoveredIndex === i;
            return (
              <g
                key={i}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Hit area */}
                <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />

                {/* Point styling */}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHovered ? 5.5 : 4}
                  fill="#5046E5"
                  stroke="#FFFFFF"
                  strokeWidth={isHovered ? 2.5 : 2}
                  filter={isHovered ? 'url(#pointGlow)' : undefined}
                  className="transition-all duration-150"
                />

                {/* X-Axis Month label */}
                <text
                  x={pt.x}
                  y={baselineY + 18}
                  textAnchor="middle"
                  className={`text-[10px] font-sans font-medium transition-colors ${
                    isHovered ? 'fill-indigo-600 font-bold' : 'fill-gray-500'
                  }`}
                >
                  {pt.item.month}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Hover Tooltip Overlay */}
        {hoveredIndex !== null && points[hoveredIndex] && (
          <div
            className="absolute z-20 pointer-events-none transform -translate-x-1/2 -translate-y-full mb-2 bg-[#0F1023] text-white px-2.5 py-1.5 rounded-lg shadow-xl text-[11px] font-medium border border-white/10"
            style={{
              left: `${(points[hoveredIndex].x / svgWidth) * 100}%`,
              top: `${(points[hoveredIndex].y / svgHeight) * 100}%`,
            }}
          >
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-indigo-400">₹{points[hoveredIndex].item.salesLakhs}L</span>
              <span className="text-gray-400">({points[hoveredIndex].item.month})</span>
            </div>
            <div className="text-[9px] text-emerald-400 flex items-center gap-1 mt-0.5">
              <span>{points[hoveredIndex].item.growth} vs target</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
