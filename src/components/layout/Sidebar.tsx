import React from 'react';
import { 
  Home, 
  Users, 
  Folder, 
  CheckCircle2, 
  BarChart3, 
  Settings, 
  ArrowRight 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NovaLogo } from '../common/NovaLogo';
import { RocketIllustration } from '../common/RocketIllustration';
import type { NavSection } from '../../types';

export const Sidebar: React.FC = () => {
  const { activeSection, setActiveSection, setIsRocketModalOpen } = useApp();

  const navItems: { id: NavSection; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <Home className="w-4 h-4 stroke-[2.2]" /> },
    { id: 'employees', label: 'Employees', icon: <Users className="w-4 h-4 stroke-[2.2]" /> },
    { id: 'projects', label: 'Projects', icon: <Folder className="w-4 h-4 stroke-[2.2]" /> },
    { id: 'tasks', label: 'Tasks', icon: <CheckCircle2 className="w-4 h-4 stroke-[2.2]" /> },
    { id: 'reports', label: 'Reports', icon: <BarChart3 className="w-4 h-4 stroke-[2.2]" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4 stroke-[2.2]" /> },
  ];

  return (
    <aside className="w-60 bg-[#0F1023] text-white flex flex-col justify-between shrink-0 h-screen sticky top-0 px-4 py-6 border-r border-[#1D203F] select-none z-30">
      <div className="space-y-7">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3 px-2">
          <NovaLogo size={36} />
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white leading-tight font-sans">
              NovaTech
            </h1>
            <p className="text-[11px] text-[#8E94B0] font-normal leading-tight">
              Innovating Tomorrow
            </p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center gap-3.5 px-4 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#5046E5] text-white font-semibold shadow-lg shadow-indigo-600/35'
                    : 'text-[#9299B8] hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                <span className={isActive ? 'text-white' : 'text-[#858DAE]'}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom CTA Card: "Build. Grow. Excel. Together." */}
      <div className="rounded-2xl bg-[#191B35]/90 border border-white/10 p-4 text-center relative overflow-hidden group shadow-xl">
        {/* Subtle decorative glow */}
        <div className="absolute -top-12 -left-12 w-28 h-28 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
        
        {/* Rocket illustration */}
        <div className="flex justify-center mb-2 transition-transform duration-300 group-hover:-translate-y-1">
          <RocketIllustration size={58} />
        </div>

        <h4 className="text-white font-bold text-xs tracking-wide">
          Build. Grow. Excel.
        </h4>
        <p className="text-[11px] text-[#8E94B0] mt-0.5 font-normal">
          Together.
        </p>

        <button
          onClick={() => setIsRocketModalOpen(true)}
          className="mt-3 inline-flex items-center justify-center gap-1 px-4 py-1.5 rounded-full bg-[#5046E5] hover:bg-[#4338CA] text-white text-[11px] font-semibold transition-all duration-150 shadow-md shadow-indigo-600/30 hover:shadow-indigo-600/50 cursor-pointer w-full"
        >
          <span>Learn More</span>
          <ArrowRight className="w-3 h-3 ml-0.5" />
        </button>
      </div>
    </aside>
  );
};
