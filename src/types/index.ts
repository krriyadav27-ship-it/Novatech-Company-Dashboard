export type NavSection = 'dashboard' | 'employees' | 'projects' | 'tasks' | 'reports' | 'settings';

export interface StatMetric {
  id: string;
  title: string;
  value: string;
  change: string;
  changeType: 'up' | 'down';
  accentColor: 'indigo' | 'blue' | 'emerald' | 'amber';
}

export interface SalesDataPoint {
  month: string;
  salesLakhs: number;
  targetLakhs: number;
  growth: string;
  orders: number;
}

export interface ProjectPerformanceCategory {
  name: string;
  percentage: number;
  count: number;
  color: string;
}

export interface ActivityItem {
  id: string;
  text: string;
  highlightText?: string;
  type: 'employee' | 'project' | 'meeting' | 'report';
  timeAgo: string;
  timestamp: string;
}

export interface TaskItem {
  id: string;
  title: string;
  dueText: string;
  dueDate: string;
  badgeType: 'purple' | 'green' | 'blue' | 'amber';
  completed: boolean;
  priority: 'High' | 'Medium' | 'Low';
  project?: string;
  assignedTo?: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  status: 'On Track' | 'At Risk' | 'Delayed';
  progress: number;
  lead: string;
  membersCount: number;
  deadline: string;
  budget: string;
  spent: string;
}

export interface EmployeeItem {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  avatarBg: string;
  status: 'Active' | 'On Leave' | 'Remote';
  joinedDate: string;
  performance: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  subtitle: string;
  timeAgo: string;
  read: boolean;
  type: 'employee' | 'project' | 'task' | 'alert';
}

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
  suggestedActions?: string[];
}
