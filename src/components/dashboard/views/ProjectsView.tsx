import React, { useState } from 'react';
import { 
  Search, 
  Clock, 
  Users, 
  AlertTriangle, 
  CheckCircle
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import type { ProjectItem } from '../../../types';

export const ProjectsView: React.FC = () => {
  const { projects } = useApp();
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [search, setSearch] = useState<string>('');

  const statuses = ['All', 'On Track', 'At Risk', 'Delayed'];

  const filtered = projects.filter((p) => {
    const matchesStatus = filterStatus === 'All' || p.status === filterStatus;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                          p.category.toLowerCase().includes(search.toLowerCase()) ||
                          p.lead.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: ProjectItem['status']) => {
    switch (status) {
      case 'On Track':
        return <span className="bg-blue-50 text-blue-600 font-semibold px-2.5 py-0.5 rounded-full text-[11px] flex items-center gap-1"><CheckCircle className="w-3 h-3" /> On Track</span>;
      case 'At Risk':
        return <span className="bg-amber-50 text-amber-600 font-semibold px-2.5 py-0.5 rounded-full text-[11px] flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> At Risk</span>;
      case 'Delayed':
        return <span className="bg-red-50 text-red-600 font-semibold px-2.5 py-0.5 rounded-full text-[11px] flex items-center gap-1"><Clock className="w-3 h-3" /> Delayed</span>;
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B1D36] tracking-tight">
            Active Projects ({projects.length})
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Real-time delivery tracking across NovaTech initiatives
          </p>
        </div>

        {/* Quick status summary pills */}
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-lg">
            9 On Track
          </span>
          <span className="px-3 py-1 bg-amber-50 text-amber-700 text-xs font-semibold rounded-lg">
            2 At Risk
          </span>
          <span className="px-3 py-1 bg-red-50 text-red-700 text-xs font-semibold rounded-lg">
            1 Delayed
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search projects, categories, leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
          {statuses.map(st => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                filterStatus === st
                  ? 'bg-indigo-50 text-indigo-700 font-semibold border border-indigo-200'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((proj) => (
          <div
            key={proj.id}
            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                  {proj.category}
                </span>
                {getStatusBadge(proj.status)}
              </div>

              <h4 className="font-bold text-gray-900 text-base">{proj.name}</h4>

              {/* Progress Bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-gray-500 font-medium">Completion</span>
                  <span className="font-bold text-gray-900">{proj.progress}%</span>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      proj.status === 'On Track'
                        ? 'bg-blue-600'
                        : proj.status === 'At Risk'
                        ? 'bg-amber-500'
                        : 'bg-red-500'
                    }`}
                    style={{ width: `${proj.progress}%` }}
                  />
                </div>
              </div>

              {/* Meta details */}
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-gray-600">
                <div className="bg-gray-50/70 p-2 rounded-xl">
                  <span className="text-[10px] text-gray-400 block font-medium">Project Lead</span>
                  <span className="font-semibold text-gray-800">{proj.lead}</span>
                </div>
                <div className="bg-gray-50/70 p-2 rounded-xl">
                  <span className="text-[10px] text-gray-400 block font-medium">Budget</span>
                  <span className="font-semibold text-gray-800">{proj.budget} ({proj.spent})</span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
              <span className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-gray-400" />
                <span>{proj.membersCount} Contributors</span>
              </span>
              <span className="flex items-center gap-1 text-gray-400">
                <Clock className="w-3 h-3" />
                <span>Due {proj.deadline}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
