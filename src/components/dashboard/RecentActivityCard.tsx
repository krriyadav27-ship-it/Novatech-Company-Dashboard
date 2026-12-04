import React from 'react';
import { Users, CheckCircle2, Calendar, FileText, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { ActivityItem } from '../../types';

export const RecentActivityCard: React.FC = () => {
  const { activities, setIsViewAllActivitiesOpen } = useApp();

  const getActivityIcon = (type: ActivityItem['type']) => {
    switch (type) {
      case 'employee':
        return (
          <div className="w-8 h-8 rounded-full bg-[#E8F3FF] text-[#2563EB] flex items-center justify-center shrink-0">
            <Users className="w-4 h-4 stroke-[2.2]" />
          </div>
        );
      case 'project':
        return (
          <div className="w-8 h-8 rounded-full bg-[#E8F8EE] text-[#10B981] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-4 h-4 stroke-[2.2]" />
          </div>
        );
      case 'meeting':
        return (
          <div className="w-8 h-8 rounded-full bg-[#EEF0FE] text-[#5546E8] flex items-center justify-center shrink-0">
            <Calendar className="w-4 h-4 stroke-[2.2]" />
          </div>
        );
      case 'report':
        return (
          <div className="w-8 h-8 rounded-full bg-[#FEF5E7] text-[#F59E0B] flex items-center justify-center shrink-0">
            <FileText className="w-4 h-4 stroke-[2.2]" />
          </div>
        );
    }
  };

  // Show top 4 activities exactly matching screenshot
  const displayActivities = activities.slice(0, 4);

  return (
    <div className="bg-white rounded-2xl p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between mb-3.5">
        <h3 className="text-sm font-bold text-gray-900 font-sans tracking-tight">
          Recent Activity
        </h3>
        <button
          onClick={() => setIsViewAllActivitiesOpen(true)}
          className="text-xs font-semibold text-[#5046E5] hover:text-[#4338CA] flex items-center gap-1 cursor-pointer hover:underline"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Activity Items List */}
      <div className="space-y-3.5">
        {displayActivities.map((act) => (
          <div key={act.id} className="flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3 min-w-0">
              {getActivityIcon(act.type)}
              <span className="text-gray-700 font-normal truncate">
                {act.text}
              </span>
            </div>

            <span className="text-gray-400 text-[11px] font-medium shrink-0">
              {act.timeAgo}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
