import React, { createContext, useContext, useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import type { 
  NavSection, 
  StatMetric, 
  TaskItem, 
  ProjectItem, 
  EmployeeItem, 
  ActivityItem, 
  NotificationItem, 
  ChatMessage 
} from '../types';
import { 
  INITIAL_METRICS, 
  INITIAL_TASKS, 
  INITIAL_PROJECTS, 
  INITIAL_EMPLOYEES, 
  INITIAL_ACTIVITIES, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_CHAT_MESSAGES 
} from '../data/novatechData';
import { generateAssistantReply } from '../data/chatbotEngine';

interface AppContextType {
  activeSection: NavSection;
  setActiveSection: (sec: NavSection) => void;
  metrics: StatMetric[];
  tasks: TaskItem[];
  toggleTask: (id: string) => void;
  addTask: (title: string, dueText: string, priority?: 'High' | 'Medium' | 'Low', project?: string) => void;
  deleteTask: (id: string) => void;
  projects: ProjectItem[];
  setProjects: React.Dispatch<React.SetStateAction<ProjectItem[]>>;
  employees: EmployeeItem[];
  addEmployee: (name: string, role: string, department: string, email: string) => void;
  activities: ActivityItem[];
  addActivity: (text: string, type: 'employee' | 'project' | 'meeting' | 'report', highlightText?: string) => void;
  notifications: NotificationItem[];
  unreadNotifsCount: number;
  markAllNotificationsRead: () => void;
  isNotificationsOpen: boolean;
  setIsNotificationsOpen: (val: boolean | ((prev: boolean) => boolean)) => void;
  isProfileMenuOpen: boolean;
  setIsProfileMenuOpen: (val: boolean | ((prev: boolean) => boolean)) => void;
  isChatOpen: boolean;
  setIsChatOpen: (val: boolean | ((prev: boolean) => boolean)) => void;
  chatMessages: ChatMessage[];
  sendChatMessage: (text: string) => void;
  resetChat: () => void;
  salesPeriod: string;
  setSalesPeriod: (period: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  // Modals
  isRocketModalOpen: boolean;
  setIsRocketModalOpen: (val: boolean) => void;
  isViewAllTasksOpen: boolean;
  setIsViewAllTasksOpen: (val: boolean) => void;
  isViewAllActivitiesOpen: boolean;
  setIsViewAllActivitiesOpen: (val: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [metrics, setMetrics] = useState<StatMetric[]>(INITIAL_METRICS);
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);
  const [projects, setProjects] = useState<ProjectItem[]>(INITIAL_PROJECTS);
  const [employees, setEmployees] = useState<EmployeeItem[]>(INITIAL_EMPLOYEES);
  const [activities, setActivities] = useState<ActivityItem[]>(INITIAL_ACTIVITIES);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [unreadNotifsCount, setUnreadNotifsCount] = useState<number>(2);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  
  // Chat state: starts open, exactly as in screenshot!
  const [isChatOpen, setIsChatOpen] = useState<boolean>(true);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  
  // Period filter for Sales chart
  const [salesPeriod, setSalesPeriod] = useState<string>('Last 6 Months');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals
  const [isRocketModalOpen, setIsRocketModalOpen] = useState(false);
  const [isViewAllTasksOpen, setIsViewAllTasksOpen] = useState(false);
  const [isViewAllActivitiesOpen, setIsViewAllActivitiesOpen] = useState(false);
  const nextIdRef = useRef(100);

  const getNextId = (prefix: string) => {
    nextIdRef.current += 1;
    return `${prefix}-${nextIdRef.current}`;
  };

  // Baseline historical tasks (17 completed of 17) so initial 2/5 tasks = 19/22 = 86%
  const syncTaskMetric = (updatedTasks: TaskItem[]) => {
    const total = 17 + updatedTasks.length;
    const completed = 17 + updatedTasks.filter(t => t.completed).length;
    const pct = Math.round((completed / total) * 100);
    setMetrics(prev => prev.map(m => m.id === 'tasks' ? { ...m, value: `${pct}%` } : m));
  };

  const toggleTask = (id: string) => {
    setTasks(prev => {
      const updated = prev.map(t => {
        if (t.id === id) {
          const nextCompleted = !t.completed;
          if (nextCompleted) {
            confetti({
              particleCount: 50,
              spread: 60,
              origin: { y: 0.8 }
            });
          }
          return { ...t, completed: nextCompleted };
        }
        return t;
      });
      syncTaskMetric(updated);
      return updated;
    });
  };

  const addTask = (title: string, dueText: string, priority: 'High' | 'Medium' | 'Low' = 'Medium', project?: string) => {
    const newTask: TaskItem = {
      id: getNextId('task'),
      title,
      dueText,
      dueDate: new Date().toISOString(),
      badgeType: dueText.toLowerCase().includes('tomorrow') ? 'green' : 'purple',
      completed: false,
      priority,
      project: project || 'General',
      assignedTo: 'Krritika Yadav'
    };
    setTasks(prev => {
      const updated = [newTask, ...prev];
      syncTaskMetric(updated);
      return updated;
    });

    // Also record activity
    addActivity(`New task assigned: ${title}`, 'meeting', title);
  };

  const deleteTask = (id: string) => {
    setTasks(prev => {
      const updated = prev.filter(t => t.id !== id);
      syncTaskMetric(updated);
      return updated;
    });
  };

  const addEmployee = (name: string, role: string, department: string, email: string) => {
    const colors = ['bg-indigo-600', 'bg-blue-600', 'bg-purple-600', 'bg-teal-600', 'bg-emerald-600', 'bg-amber-600'];
    const avatarColor = colors[employees.length % colors.length];
    const newEmp: EmployeeItem = {
      id: getNextId('emp'),
      name,
      role,
      department,
      email,
      avatarBg: avatarColor,
      status: 'Active',
      joinedDate: 'Nov 2025',
      performance: 'New Hire'
    };
    setEmployees(prev => [newEmp, ...prev]);
    // Increase employee metric
    setMetrics(prev => prev.map(m => m.id === 'employees' ? { ...m, value: `${parseInt(m.value) + 1}` } : m));
    // Add activity
    addActivity(`New employee added: ${name}`, 'employee', name);
  };

  const addActivity = (text: string, type: 'employee' | 'project' | 'meeting' | 'report', highlightText?: string) => {
    const newAct: ActivityItem = {
      id: getNextId('act'),
      text,
      highlightText: highlightText || text,
      type,
      timeAgo: 'Just now',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setActivities(prev => [newAct, ...prev]);
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    setUnreadNotifsCount(0);
  };

  const sendChatMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: getNextId('msg'),
      sender: 'user',
      text: text.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);

    // Simulate realistic AI assistant response
    setTimeout(() => {
      const response = generateAssistantReply(text);
      const botMsg: ChatMessage = {
        id: getNextId('msg'),
        sender: 'bot',
        text: response.text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: response.suggestions
      };
      setChatMessages(prev => [...prev, botMsg]);
    }, 450);
  };

  const resetChat = () => {
    setChatMessages(INITIAL_CHAT_MESSAGES);
  };

  return (
    <AppContext.Provider
      value={{
        activeSection,
        setActiveSection,
        metrics,
        tasks,
        toggleTask,
        addTask,
        deleteTask,
        projects,
        setProjects,
        employees,
        addEmployee,
        activities,
        addActivity,
        notifications,
        unreadNotifsCount,
        markAllNotificationsRead,
        isNotificationsOpen,
        setIsNotificationsOpen,
        isProfileMenuOpen,
        setIsProfileMenuOpen,
        isChatOpen,
        setIsChatOpen,
        chatMessages,
        sendChatMessage,
        resetChat,
        salesPeriod,
        setSalesPeriod,
        searchQuery,
        setSearchQuery,
        isRocketModalOpen,
        setIsRocketModalOpen,
        isViewAllTasksOpen,
        setIsViewAllTasksOpen,
        isViewAllActivitiesOpen,
        setIsViewAllActivitiesOpen
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
