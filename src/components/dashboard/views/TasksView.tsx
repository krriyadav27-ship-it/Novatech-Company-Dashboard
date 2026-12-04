import React, { useState } from 'react';
import { 
  Plus, 
  Check, 
  Trash2
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';

export const TasksView: React.FC = () => {
  const { tasks, toggleTask, addTask, deleteTask } = useApp();
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'completed'>('all');
  const [newTitle, setNewTitle] = useState('');
  const [newDue, setNewDue] = useState('Today, 4 PM');
  const [newPriority, setNewPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [newProject, setNewProject] = useState('AI Analytics Dashboard');
  const [isAddOpen, setIsAddOpen] = useState(false);

  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.filter((t) => !t.completed).length;
  const completionRate = Math.round((completedCount / (tasks.length || 1)) * 100);

  const filteredTasks = tasks.filter((t) => {
    if (filterStatus === 'pending') return !t.completed;
    if (filterStatus === 'completed') return t.completed;
    return true;
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addTask(newTitle.trim(), newDue, newPriority, newProject);
    setNewTitle('');
    setIsAddOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B1D36] tracking-tight">
            Tasks & Milestones
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            {completionRate}% completed across team deliverables
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#5046E5] hover:bg-[#4338CA] text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Task</span>
        </button>
      </div>

      {/* Stats Summary Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
          <span className="text-xs text-gray-500 font-medium">Pending Tasks</span>
          <p className="text-2xl font-extrabold text-gray-900 mt-1">{pendingCount}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
          <span className="text-xs text-gray-500 font-medium">Completed Tasks</span>
          <p className="text-2xl font-extrabold text-emerald-600 mt-1">{completedCount}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
          <span className="text-xs text-gray-500 font-medium">Completion Rate</span>
          <p className="text-2xl font-extrabold text-[#5046E5] mt-1">{completionRate}%</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setFilterStatus('all')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
            filterStatus === 'all'
              ? 'bg-[#5046E5] text-white font-semibold shadow-sm'
              : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
          }`}
        >
          All Tasks ({tasks.length})
        </button>
        <button
          onClick={() => setFilterStatus('pending')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
            filterStatus === 'pending'
              ? 'bg-[#5046E5] text-white font-semibold shadow-sm'
              : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
          }`}
        >
          To Do ({pendingCount})
        </button>
        <button
          onClick={() => setFilterStatus('completed')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
            filterStatus === 'completed'
              ? 'bg-[#5046E5] text-white font-semibold shadow-sm'
              : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
          }`}
        >
          Completed ({completedCount})
        </button>
      </div>

      {/* Tasks List */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm divide-y divide-gray-100">
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className="p-4 flex items-center justify-between gap-4 hover:bg-gray-50/70 transition-colors group"
          >
            <div className="flex items-center gap-3.5 flex-1 min-w-0">
              {/* Checkbox */}
              <button
                onClick={() => toggleTask(task.id)}
                className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all cursor-pointer shrink-0 ${
                  task.completed
                    ? 'bg-[#5046E5] border-[#5046E5] text-white'
                    : 'border-gray-300 hover:border-[#5046E5]'
                }`}
              >
                {task.completed && <Check className="w-3 h-3 stroke-[3]" />}
              </button>

              <div className="min-w-0 flex-1">
                <p
                  className={`text-xs font-medium transition-colors ${
                    task.completed ? 'line-through text-gray-400' : 'text-gray-900 font-semibold'
                  }`}
                >
                  {task.title}
                </p>
                <div className="flex items-center gap-2 mt-0.5 text-[11px] text-gray-400">
                  <span>{task.project || 'General'}</span>
                  <span>•</span>
                  <span>Assigned to {task.assignedTo || 'Krritika Yadav'}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {/* Priority badge */}
              <span
                className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${
                  task.priority === 'High'
                    ? 'bg-red-50 text-red-600'
                    : task.priority === 'Medium'
                    ? 'bg-amber-50 text-amber-600'
                    : 'bg-blue-50 text-blue-600'
                }`}
              >
                {task.priority}
              </span>

              {/* Due Date Badge */}
              <span className="text-[11px] font-medium bg-[#EEF0FE] text-[#5546E8] px-2.5 py-0.5 rounded-full">
                {task.dueText}
              </span>

              {/* Delete button */}
              <button
                onClick={() => deleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 transition-all cursor-pointer"
                title="Delete task"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Add Task */}
      {isAddOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl border border-gray-100">
            <h3 className="font-bold text-gray-900 text-base mb-4">Create New Task</h3>
            <form onSubmit={handleCreate} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-gray-700 font-semibold mb-1">Task Description</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Audit cloud architecture logs"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-1">Due Date / Time</label>
                <input
                  type="text"
                  placeholder="e.g. Today, 5 PM"
                  value={newDue}
                  onChange={(e) => setNewDue(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Priority</label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value as 'High' | 'Medium' | 'Low')}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 bg-white"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Project</label>
                  <select
                    value={newProject}
                    onChange={(e) => setNewProject(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 bg-white"
                  >
                    <option value="AI Analytics Dashboard">AI Analytics Dashboard</option>
                    <option value="E-Commerce Redesign">E-Commerce Redesign</option>
                    <option value="Cloud Migration">Cloud Migration</option>
                    <option value="General">General</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#5046E5] text-white font-semibold hover:bg-[#4338CA] cursor-pointer shadow-md"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
