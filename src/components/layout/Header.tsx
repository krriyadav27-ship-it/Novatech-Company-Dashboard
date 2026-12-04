import React, { useRef, useEffect } from 'react';
import { 
  Search, 
  Bell, 
  ChevronDown, 
  User, 
  LogOut, 
  Settings as SettingsIcon, 
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { USER_PROFILE } from '../../data/novatechData';

export const Header: React.FC = () => {
  const { 
    notifications, 
    unreadNotifsCount, 
    markAllNotificationsRead, 
    isNotificationsOpen, 
    setIsNotificationsOpen,
    isProfileMenuOpen,
    setIsProfileMenuOpen,
    searchQuery,
    setSearchQuery,
    projects,
    employees,
    tasks,
    setActiveSection
  } = useApp();

  const searchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close popovers when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setIsNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setIsNotificationsOpen, setIsProfileMenuOpen]);

  // Search filtered items
  const trimmedSearch = searchQuery.trim().toLowerCase();
  const matchedProjects = trimmedSearch
    ? projects.filter(p => p.name.toLowerCase().includes(trimmedSearch) || p.category.toLowerCase().includes(trimmedSearch)).slice(0, 3)
    : [];
  const matchedEmployees = trimmedSearch
    ? employees.filter(e => e.name.toLowerCase().includes(trimmedSearch) || e.role.toLowerCase().includes(trimmedSearch)).slice(0, 3)
    : [];
  const matchedTasks = trimmedSearch
    ? tasks.filter(t => t.title.toLowerCase().includes(trimmedSearch)).slice(0, 3)
    : [];

  const hasSearchResults = matchedProjects.length > 0 || matchedEmployees.length > 0 || matchedTasks.length > 0;

  return (
    <header className="h-16 px-8 flex items-center justify-between border-b border-gray-100/80 bg-white/50 backdrop-blur-md sticky top-0 z-20">
      {/* Search Input Bar */}
      <div className="relative w-full max-w-md" ref={searchRef}>
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-gray-400 absolute left-4 pointer-events-none" />
          <input
            type="text"
            placeholder="Search anything..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-9 py-2 rounded-full bg-white border border-gray-200/80 text-xs text-gray-800 placeholder-gray-400 shadow-[0_2px_6px_rgba(0,0,0,0.02)] focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all font-sans"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Live Search Popup Dropdown */}
        {trimmedSearch && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
            {hasSearchResults ? (
              <div className="space-y-3 text-xs">
                {matchedProjects.length > 0 && (
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-2 block mb-1">
                      Projects
                    </span>
                    {matchedProjects.map(p => (
                      <div
                        key={p.id}
                        onClick={() => {
                          setActiveSection('projects');
                          setSearchQuery('');
                        }}
                        className="px-2 py-1.5 rounded-lg hover:bg-indigo-50 cursor-pointer flex items-center justify-between"
                      >
                        <span className="font-medium text-gray-800">{p.name}</span>
                        <span className="text-[10px] text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">{p.status}</span>
                      </div>
                    ))}
                  </div>
                )}

                {matchedEmployees.length > 0 && (
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-2 block mb-1">
                      Employees
                    </span>
                    {matchedEmployees.map(e => (
                      <div
                        key={e.id}
                        onClick={() => {
                          setActiveSection('employees');
                          setSearchQuery('');
                        }}
                        className="px-2 py-1.5 rounded-lg hover:bg-indigo-50 cursor-pointer flex items-center justify-between"
                      >
                        <span className="font-medium text-gray-800">{e.name}</span>
                        <span className="text-[10px] text-gray-500">{e.role}</span>
                      </div>
                    ))}
                  </div>
                )}

                {matchedTasks.length > 0 && (
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-2 block mb-1">
                      Tasks
                    </span>
                    {matchedTasks.map(t => (
                      <div
                        key={t.id}
                        onClick={() => {
                          setActiveSection('tasks');
                          setSearchQuery('');
                        }}
                        className="px-2 py-1.5 rounded-lg hover:bg-indigo-50 cursor-pointer flex items-center justify-between"
                      >
                        <span className="font-medium text-gray-800">{t.title}</span>
                        <span className="text-[10px] text-indigo-600">{t.dueText}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="py-4 text-center text-xs text-gray-400">
                No matching results found for "{searchQuery}"
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right User Actions */}
      <div className="flex items-center gap-5">
        {/* Notification Bell */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setIsNotificationsOpen(prev => !prev)}
            className="w-9 h-9 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-gray-600 hover:text-indigo-600 hover:border-indigo-100 transition-all cursor-pointer relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadNotifsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#EF4444] text-white text-[9px] font-bold flex items-center justify-center shadow-sm ring-2 ring-white">
                {unreadNotifsCount}
              </span>
            )}
          </button>

          {/* Notifications Popover */}
          {isNotificationsOpen && (
            <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 z-50">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-gray-900">Notifications</h4>
                  {unreadNotifsCount > 0 && (
                    <span className="bg-red-50 text-red-600 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                      {unreadNotifsCount} unread
                    </span>
                  )}
                </div>
                {unreadNotifsCount > 0 && (
                  <button
                    onClick={markAllNotificationsRead}
                    className="text-[11px] text-indigo-600 hover:text-indigo-800 font-medium cursor-pointer"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="py-2 space-y-2 max-h-72 overflow-y-auto">
                {notifications.map(item => (
                  <div
                    key={item.id}
                    className={`p-2.5 rounded-xl transition-colors ${
                      item.read ? 'bg-gray-50/60' : 'bg-indigo-50/50 border border-indigo-100/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-gray-800">{item.title}</span>
                      <span className="text-[10px] text-gray-400">{item.timeAgo}</span>
                    </div>
                    <p className="text-[11px] text-gray-500 mt-1 leading-snug">{item.subtitle}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Capsule */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setIsProfileMenuOpen(prev => !prev)}
            className="flex items-center gap-2.5 p-1 rounded-full hover:bg-gray-100/80 transition-colors cursor-pointer group"
          >
            {/* Dark circular avatar with letter K */}
            <div className="w-8 h-8 rounded-full bg-[#1E203B] text-white flex items-center justify-center font-bold text-xs shadow-sm ring-2 ring-gray-100">
              {USER_PROFILE.avatarLetter}
            </div>

            <span className="text-xs font-semibold text-gray-800 tracking-tight font-sans">
              {USER_PROFILE.name}
            </span>

            <ChevronDown className="w-3.5 h-3.5 text-gray-500 group-hover:text-gray-700 transition-transform" />
          </button>

          {/* User Profile Dropdown Menu */}
          {isProfileMenuOpen && (
            <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 p-2 z-50">
              <div className="px-3 py-2 border-b border-gray-100 mb-1">
                <p className="text-xs font-bold text-gray-900">{USER_PROFILE.name}</p>
                <p className="text-[11px] text-gray-500">{USER_PROFILE.role}</p>
              </div>

              <button
                onClick={() => {
                  setActiveSection('settings');
                  setIsProfileMenuOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors cursor-pointer"
              >
                <User className="w-3.5 h-3.5" />
                <span>My Profile</span>
              </button>

              <button
                onClick={() => {
                  setActiveSection('settings');
                  setIsProfileMenuOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors cursor-pointer"
              >
                <SettingsIcon className="w-3.5 h-3.5" />
                <span>Account Settings</span>
              </button>

              <div className="my-1 border-t border-gray-100" />

              <button
                onClick={() => setIsProfileMenuOpen(false)}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Log out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
