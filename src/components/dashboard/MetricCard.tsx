import React from 'react';
import { Users, Folder, CheckCircle2, IndianRupee } from 'lucide-react';
import type { StatMetric } from '../../types';

export const MetricCard: React.FC<{ metric: StatMetric }> = ({ metric }) => {
  const getIconAndStyle = () => {
    switch (metric.accentColor) {
      case 'indigo':
        return {
          icon: <Users className="w-5 h-5 stroke-[2.2]" />,
          iconBg: 'bg-[#EEF0FE] text-[#5546E8]',
          waveFill: '#EEF0FE',
          waveFill2: '#E0E4FE'
        };
      case 'blue':
        return {
          icon: <Folder className="w-5 h-5 stroke-[2.2]" />,
          iconBg: 'bg-[#E8F3FF] text-[#2563EB]',
          waveFill: '#E8F3FF',
          waveFill2: '#D6E9FF'
        };
      case 'emerald':
        return {
          icon: <CheckCircle2 className="w-5 h-5 stroke-[2.2]" />,
          iconBg: 'bg-[#E8F8EE] text-[#10B981]',
          waveFill: '#E8F8EE',
          waveFill2: '#D1F2DC'
        };
      case 'amber':
        return {
          icon: <IndianRupee className="w-5 h-5 stroke-[2.5]" />,
          iconBg: 'bg-[#FEF5E7] text-[#F59E0B]',
          waveFill: '#FEF5E7',
          waveFill2: '#FDECC8'
        };
    }
  };

  const style = getIconAndStyle();

  return (
    <div className="bg-white rounded-2xl p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-gray-100/90 relative overflow-hidden flex flex-col justify-between group hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all duration-300">
      {/* Soft Decorative Wave in Bottom-Right Corner (Matches screenshot exact flourish) */}
      <div className="absolute right-0 bottom-0 w-28 h-20 pointer-events-none opacity-80 group-hover:scale-105 transition-transform duration-300">
        <svg viewBox="0 0 120 90" fill="none" className="w-full h-full">
          <path
            d="M30 90C45 60 70 55 120 40V90H30Z"
            fill={style.waveFill}
          />
          <path
            d="M60 90C75 70 90 65 120 55V90H60Z"
            fill={style.waveFill2}
            fillOpacity="0.6"
          />
        </svg>
      </div>

      {/* Top Row: Icon Container and Percentage Pill Badge */}
      <div className="flex items-center justify-between relative z-10">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${style.iconBg} shadow-xs`}>
          {style.icon}
        </div>

        {/* Green pill with up arrow: ↑ 5% */}
        <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#10B981] bg-[#EAF8F1] px-2 py-0.5 rounded-full">
          {metric.change}
        </span>
      </div>

      {/* Bottom Content: Number and Label */}
      <div className="mt-4 relative z-10">
        <div className="text-2xl font-extrabold text-gray-900 tracking-tight leading-none font-sans">
          {metric.value}
        </div>
        <div className="text-xs text-gray-500 font-medium mt-1 font-sans">
          {metric.title}
        </div>
      </div>
    </div>
  );
};
