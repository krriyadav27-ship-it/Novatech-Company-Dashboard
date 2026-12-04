import React, { useState } from 'react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const UpcomingTasksCard: React.FC = () => {
  const { tasks, toggleTask, addTask, setIsViewAllTasksOpen } = useApp();
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDue, setNewDue] = useState('Today, 6 PM');

  // Display top 3 tasks to match screenshot
  const displayTasks = tasks.slice(0, 3);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addTask(newTitle.trim(), newDue);
    setNewTitle('');
    setIsAdding(false);
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-bold text-gray-900 font-sans tracking-tight">
            Upcoming Tasks
          </h3>
          <button
            onClick={() => setIsAdding(prev => !prev)}
            className="w-5 h-5 rounded-full bg-gray-100 hover:bg-indigo-50 text-gray-600 hover:text-indigo-600 flex items-center justify-center transition-colors cursor-pointer"
            title="Add task"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>

        <button
          onClick={() => setIsViewAllTasksOpen(true)}
          className="text-xs font-semibold text-[#5046E5] hover:text-[#4338CA] flex items-center gap-1 cursor-pointer hover:underline"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Inline Quick Add Form */}
      {isAdding && (
        <form onSubmit={handleAddSubmit} className="mb-3 p-2 bg-indigo-50/60 rounded-xl flex items-center gap-2">
          <input
            type="text"
            placeholder="Task description..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="flex-1 px-2.5 py-1 text-xs bg-white border border-indigo-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
            autoFocus
          />
          <input
            type="text"
            placeholder="e.g. Today, 4 PM"
            value={newDue}
            onChange={(e) => setNewDue(e.target.value)}
            className="w-24 px-2 py-1 text-xs bg-white border border-indigo-200 rounded-lg focus:outline-none"
          />
          <button
            type="submit"
            className="px-2.5 py-1 bg-[#5046E5] text-white text-xs font-medium rounded-lg hover:bg-indigo-700 cursor-pointer"
          >
            Add
          </button>
        </form>
      )}

      {/* Tasks List */}
      <div className="space-y-3.5">
        {displayTasks.map((task) => {
          const isTomorrow = task.dueText.toLowerCase().includes('tomorrow');
          return (
            <div
              key={task.id}
              className="flex items-center justify-between gap-3 text-xs group cursor-pointer"
              onClick={() => toggleTask(task.id)}
            >
              <div className="flex items-center gap-3 min-w-0">
                {/* Circle Checkbox Outline */}
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all shrink-0 ${
                    task.completed
                      ? 'bg-[#5046E5] border-[#5046E5] text-white'
                      : 'border-gray-300 group-hover:border-[#5046E5]'
                  }`}
                >
                  {task.completed && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                </div>

                {/* Task Title */}
                <span
                  className={`font-medium transition-colors truncate ${
                    task.completed ? 'line-through text-gray-400' : 'text-gray-800'
                  }`}
                >
                  {task.title}
                </span>
              </div>

              {/* Time Badge (soft purple or green) */}
              <span
                className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full shrink-0 transition-colors ${
                  isTomorrow
                    ? 'bg-[#E8F8EE] text-[#10B981]'
                    : 'bg-[#EEF0FE] text-[#5546E8]'
                }`}
              >
                {task.dueText}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
