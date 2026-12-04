import React from 'react';
import { X, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ViewAllTasksModal: React.FC = () => {
  const { tasks, toggleTask, isViewAllTasksOpen, setIsViewAllTasksOpen, setActiveSection } = useApp();

  if (!isViewAllTasksOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl p-6 w-full max-w-lg shadow-2xl border border-gray-100 flex flex-col max-h-[80vh]">
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div>
            <h3 className="font-bold text-gray-900 text-base">All Upcoming & Completed Tasks</h3>
            <p className="text-xs text-gray-500">Click circle to mark completed or active</p>
          </div>
          <button
            onClick={() => setIsViewAllTasksOpen(false)}
            className="text-gray-400 hover:text-gray-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto py-4 space-y-3 pr-1">
          {tasks.map((task) => (
            <div
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className="flex items-center justify-between gap-3 text-xs p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer border border-gray-100"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all shrink-0 ${
                    task.completed
                      ? 'bg-[#5046E5] border-[#5046E5] text-white'
                      : 'border-gray-300 hover:border-[#5046E5]'
                  }`}
                >
                  {task.completed && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                </div>

                <div>
                  <span
                    className={`font-medium transition-colors ${
                      task.completed ? 'line-through text-gray-400' : 'text-gray-800'
                    }`}
                  >
                    {task.title}
                  </span>
                  <span className="text-[10px] text-gray-400 block mt-0.5">
                    {task.project || 'General'}
                  </span>
                </div>
              </div>

              <span
                className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full shrink-0 ${
                  task.dueText.toLowerCase().includes('tomorrow')
                    ? 'bg-[#E8F8EE] text-[#10B981]'
                    : 'bg-[#EEF0FE] text-[#5546E8]'
                }`}
              >
                {task.dueText}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-gray-100 flex justify-end">
          <button
            onClick={() => {
              setIsViewAllTasksOpen(false);
              setActiveSection('tasks');
            }}
            className="px-4 py-2 rounded-xl bg-[#5046E5] text-white text-xs font-semibold hover:bg-[#4338CA] cursor-pointer"
          >
            Open Full Task Board
          </button>
        </div>
      </div>
    </div>
  );
};
