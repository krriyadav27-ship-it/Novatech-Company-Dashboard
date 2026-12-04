import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { OverviewView } from './components/dashboard/OverviewView';
import { EmployeesView } from './components/dashboard/views/EmployeesView';
import { ProjectsView } from './components/dashboard/views/ProjectsView';
import { TasksView } from './components/dashboard/views/TasksView';
import { ReportsView } from './components/dashboard/views/ReportsView';
import { SettingsView } from './components/dashboard/views/SettingsView';
import { NovaTechAssistant } from './components/chatbot/NovaTechAssistant';
import { RocketModal } from './components/modals/RocketModal';
import { ViewAllActivitiesModal } from './components/modals/ViewAllActivitiesModal';
import { ViewAllTasksModal } from './components/modals/ViewAllTasksModal';

const DashboardContent: React.FC = () => {
  const { activeSection } = useApp();

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <OverviewView />;
      case 'employees':
        return <EmployeesView />;
      case 'projects':
        return <ProjectsView />;
      case 'tasks':
        return <TasksView />;
      case 'reports':
        return <ReportsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <OverviewView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F5FA] text-[#1B1D36] flex font-sans selection:bg-[#5046E5] selection:text-white">
      {/* Dark Sidebar matching screenshot */}
      <Sidebar />

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Top Header */}
        <Header />

        {/* Dynamic Content Views */}
        <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto">
          {renderSection()}
        </main>
      </div>

      {/* Floating / Docked NovaTech Assistant Chat Widget */}
      <NovaTechAssistant />

      {/* Interactive Modals */}
      <RocketModal />
      <ViewAllActivitiesModal />
      <ViewAllTasksModal />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <DashboardContent />
    </AppProvider>
  );
}

export default App;
