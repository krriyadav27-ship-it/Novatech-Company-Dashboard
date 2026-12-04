import React from 'react';
import { Calendar } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { USER_PROFILE } from '../../data/novatechData';
import { MetricCard } from './MetricCard';
import { SalesOverviewChart } from './SalesOverviewChart';
import { ProjectPerformanceChart } from './ProjectPerformanceChart';
import { RecentActivityCard } from './RecentActivityCard';
import { UpcomingTasksCard } from './UpcomingTasksCard';

export const OverviewView: React.FC = () => {
  const { metrics } = useApp();

  return (
    <div className="space-y-6 pb-12">
      {/* Greeting and Date Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[26px] font-extrabold text-[#1B1D36] tracking-tight flex items-center gap-2 font-sans">
            <span>Good Morning, {USER_PROFILE.greetingName}!</span>
            <span className="inline-block transform origin-bottom-right hover:rotate-12 transition-transform cursor-default">
              👋
            </span>
          </h1>
          <p className="text-xs sm:text-[13px] text-[#717793] mt-1 font-normal font-sans">
            Here's what's happening at NovaTech today.
          </p>
        </div>

        {/* Date Pill Badge (Matches screenshot: Mon, 18 Nov 2025) */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border border-gray-200/90 rounded-xl text-xs font-medium text-gray-600 shadow-[0_2px_6px_rgba(0,0,0,0.02)] self-start sm:self-auto">
          <Calendar className="w-3.5 h-3.5 text-gray-500" />
          <span>{USER_PROFILE.activeDateText}</span>
        </div>
      </div>

      {/* Row of 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {metrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>

      {/* Middle Row: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Sales Overview Chart (Takes 7 cols on large screens) */}
        <div className="lg:col-span-7">
          <SalesOverviewChart />
        </div>

        {/* Project Performance Donut Chart (Takes 5 cols on large screens) */}
        <div className="lg:col-span-5">
          <ProjectPerformanceChart />
        </div>
      </div>

      {/* Bottom Row: Recent Activity & Upcoming Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <RecentActivityCard />
        <UpcomingTasksCard />
      </div>
    </div>
  );
};
