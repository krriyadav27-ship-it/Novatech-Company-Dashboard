import React from 'react';
import { X, Users, CheckCircle2, Calendar, FileText } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { ActivityItem } from '../../types';

export const ViewAllActivitiesModal: React.FC = () => {
  const { activities, isViewAllActivitiesOpen, setIsViewAllActivitiesOpen } = useApp();

  if (!isViewAllActivitiesOpen) return null;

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

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl p-6 w-full max-w-lg shadow-2xl border border-gray-100 flex flex-col max-h-[80vh]">
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div>
            <h3 className="font-bold text-gray-900 text-base">Activity Stream</h3>
            <p className="text-xs text-gray-500">Chronological feed of all events across NovaTech</p>
          </div>
          <button
            onClick={() => setIsViewAllActivitiesOpen(false)}
            className="text-gray-400 hover:text-gray-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto py-4 space-y-4 pr-1">
          {activities.map((act) => (
            <div key={act.id} className="flex items-start justify-between gap-3 text-xs p-2.5 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="flex items-start gap-3">
                {getActivityIcon(act.type)}
                <div>
                  <p className="text-gray-800 font-medium leading-snug">{act.text}</p>
                  <span className="text-[10px] text-gray-400 mt-0.5 block">{act.timestamp}</span>
                </div>
              </div>
              <span className="text-gray-400 text-[11px] font-medium shrink-0">{act.timeAgo}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
