import React, { useState } from 'react';
import { 
  Check, 
  Save 
} from 'lucide-react';
import { USER_PROFILE } from '../../../data/novatechData';

export const SettingsView: React.FC = () => {
  const [name, setName] = useState(USER_PROFILE.name);
  const [role, setRole] = useState(USER_PROFILE.role);
  const [email, setEmail] = useState(USER_PROFILE.email);
  const [department, setDepartment] = useState(USER_PROFILE.department);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [taskAlerts, setTaskAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl">
      <div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B1D36] tracking-tight">
          Account & Preferences
        </h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Manage your executive profile, notifications, and NovaTech credentials
        </p>
      </div>

      {saved && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4 text-emerald-600" />
          <span>Your settings have been saved successfully!</span>
        </div>
      )}

      {/* Profile Card */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-6">
        <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
          <div className="w-16 h-16 rounded-2xl bg-[#1E203B] text-white flex items-center justify-center font-extrabold text-2xl shadow-md">
            {USER_PROFILE.avatarLetter}
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-base">{name}</h3>
            <p className="text-xs text-gray-500">{role}</p>
            <span className="inline-block mt-1 text-[10px] font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full">
              {department}
            </span>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Display Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">Role / Title</label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">Department</label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Notifications Toggles */}
          <div className="pt-4 border-t border-gray-100 space-y-3">
            <h4 className="font-bold text-gray-900 text-xs">Notification Preferences</h4>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-gray-700">Project milestone & sprint alert updates</span>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="w-4 h-4 accent-indigo-600 rounded"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-gray-700">Daily upcoming task reminders at 9:00 AM</span>
              <input
                type="checkbox"
                checked={taskAlerts}
                onChange={(e) => setTaskAlerts(e.target.checked)}
                className="w-4 h-4 accent-indigo-600 rounded"
              />
            </label>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#5046E5] text-white font-semibold hover:bg-[#4338CA] transition-all shadow-md shadow-indigo-600/30 flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
