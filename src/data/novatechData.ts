import type { 
  StatMetric, 
  SalesDataPoint, 
  ProjectPerformanceCategory, 
  ActivityItem, 
  TaskItem, 
  ProjectItem, 
  EmployeeItem, 
  NotificationItem,
  ChatMessage 
} from '../types';

export const USER_PROFILE = {
  name: "Krritika Yadav",
  greetingName: "Krritika",
  role: "VP of Product & Strategy",
  email: "krritika.yadav@novatech.io",
  avatarLetter: "K",
  department: "Executive Leadership",
  location: "Bangalore HQ / Hybrid",
  activeDateText: "Mon, 18 Nov 2025"
};

export const INITIAL_METRICS: StatMetric[] = [
  {
    id: "employees",
    title: "Total Employees",
    value: "124",
    change: "↑ 5%",
    changeType: "up",
    accentColor: "indigo"
  },
  {
    id: "projects",
    title: "Active Projects",
    value: "12",
    change: "↑ 2%",
    changeType: "up",
    accentColor: "blue"
  },
  {
    id: "tasks",
    title: "Completed Tasks",
    value: "86%",
    change: "↑ 4%",
    changeType: "up",
    accentColor: "emerald"
  },
  {
    id: "revenue",
    title: "Total Revenue",
    value: "₹24.5L",
    change: "↑ 8%",
    changeType: "up",
    accentColor: "amber"
  }
];

export const SALES_PERIODS: Record<string, SalesDataPoint[]> = {
  'Last 6 Months': [
    { month: 'Jun', salesLakhs: 8.2, targetLakhs: 7.5, growth: '+6%', orders: 124 },
    { month: 'Jul', salesLakhs: 10.4, targetLakhs: 9.0, growth: '+26%', orders: 156 },
    { month: 'Aug', salesLakhs: 12.6, targetLakhs: 11.5, growth: '+21%', orders: 182 },
    { month: 'Sep', salesLakhs: 15.8, targetLakhs: 14.0, growth: '+25%', orders: 215 },
    { month: 'Oct', salesLakhs: 14.5, targetLakhs: 15.0, growth: '-8%', orders: 198 },
    { month: 'Nov', salesLakhs: 18.9, targetLakhs: 16.5, growth: '+30%', orders: 245 }
  ],
  'Last 30 Days': [
    { month: 'Week 1', salesLakhs: 4.2, targetLakhs: 3.8, growth: '+10%', orders: 54 },
    { month: 'Week 2', salesLakhs: 5.1, targetLakhs: 4.5, growth: '+21%', orders: 67 },
    { month: 'Week 3', salesLakhs: 6.8, targetLakhs: 5.5, growth: '+33%', orders: 88 },
    { month: 'Week 4', salesLakhs: 8.4, targetLakhs: 7.0, growth: '+23%', orders: 112 }
  ],
  'This Year': [
    { month: 'Q1', salesLakhs: 18.5, targetLakhs: 16.0, growth: '+15%', orders: 380 },
    { month: 'Q2', salesLakhs: 22.0, targetLakhs: 20.0, growth: '+18%', orders: 460 },
    { month: 'Q3', salesLakhs: 28.4, targetLakhs: 25.0, growth: '+29%', orders: 590 },
    { month: 'Q4', salesLakhs: 32.5, targetLakhs: 30.0, growth: '+14%', orders: 680 }
  ]
};

export const PROJECT_PERFORMANCE_DATA: ProjectPerformanceCategory[] = [
  { name: 'On Track', percentage: 78, count: 9, color: '#2563EB' },
  { name: 'At Risk', percentage: 14, count: 2, color: '#F59E0B' },
  { name: 'Delayed', percentage: 8, count: 1, color: '#EF4444' }
];

export const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    text: 'New employee added: Riya Sharma',
    highlightText: 'Riya Sharma',
    type: 'employee',
    timeAgo: '2m ago',
    timestamp: '11:42 AM'
  },
  {
    id: 'act-2',
    text: 'Project “AI Analytics Dashboard” updated',
    highlightText: '“AI Analytics Dashboard”',
    type: 'project',
    timeAgo: '15m ago',
    timestamp: '11:29 AM'
  },
  {
    id: 'act-3',
    text: 'Team meeting scheduled for today at 4 PM',
    highlightText: 'today at 4 PM',
    type: 'meeting',
    timeAgo: '1h ago',
    timestamp: '10:45 AM'
  },
  {
    id: 'act-4',
    text: 'Monthly report is ready for review',
    highlightText: 'Monthly report',
    type: 'report',
    timeAgo: '2h ago',
    timestamp: '09:30 AM'
  },
  {
    id: 'act-5',
    text: 'Client approved sprint milestone for E-Commerce Redesign',
    highlightText: 'E-Commerce Redesign',
    type: 'project',
    timeAgo: '4h ago',
    timestamp: '07:15 AM'
  },
  {
    id: 'act-6',
    text: 'Security patch v2.4.1 deployed to Cloud Migration cluster',
    highlightText: 'Cloud Migration',
    type: 'project',
    timeAgo: 'Yesterday',
    timestamp: '06:00 PM'
  }
];

export const INITIAL_TASKS: TaskItem[] = [
  {
    id: 'task-1',
    title: 'Review project proposal',
    dueText: 'Today, 2 PM',
    dueDate: '2025-11-18T14:00:00',
    badgeType: 'purple',
    completed: false,
    priority: 'High',
    project: 'AI Analytics Dashboard',
    assignedTo: 'Krritika Yadav'
  },
  {
    id: 'task-2',
    title: 'Update client report',
    dueText: 'Today, 5 PM',
    dueDate: '2025-11-18T17:00:00',
    badgeType: 'purple',
    completed: false,
    priority: 'Medium',
    project: 'E-Commerce Redesign',
    assignedTo: 'Riya Sharma'
  },
  {
    id: 'task-3',
    title: 'Plan next sprint',
    dueText: 'Tomorrow',
    dueDate: '2025-11-19T10:00:00',
    badgeType: 'green',
    completed: false,
    priority: 'High',
    project: 'Cloud Migration',
    assignedTo: 'Vikram Malhotra'
  },
  {
    id: 'task-4',
    title: 'Q3 Financial audit reconciliation',
    dueText: '20 Nov',
    dueDate: '2025-11-20T16:00:00',
    badgeType: 'blue',
    completed: true,
    priority: 'Medium',
    project: 'Finance & Compliance',
    assignedTo: 'Ananya Deshmukh'
  },
  {
    id: 'task-5',
    title: 'Conduct architecture sync with DevOps team',
    dueText: '22 Nov',
    dueDate: '2025-11-22T11:00:00',
    badgeType: 'amber',
    completed: true,
    priority: 'Low',
    project: 'Cloud Migration',
    assignedTo: 'Sameer Sen'
  }
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    name: 'AI Analytics Dashboard',
    category: 'Enterprise AI & BI',
    status: 'On Track',
    progress: 88,
    lead: 'Krritika Yadav',
    membersCount: 14,
    deadline: '15 Dec 2025',
    budget: '₹8.5L',
    spent: '₹6.2L'
  },
  {
    id: 'proj-2',
    name: 'E-Commerce Redesign',
    category: 'Web Platform',
    status: 'On Track',
    progress: 74,
    lead: 'Aditya Roy',
    membersCount: 9,
    deadline: '28 Nov 2025',
    budget: '₹5.2L',
    spent: '₹4.1L'
  },
  {
    id: 'proj-3',
    name: 'Cloud Migration',
    category: 'Infrastructure & DevOps',
    status: 'At Risk',
    progress: 46,
    lead: 'Vikram Malhotra',
    membersCount: 12,
    deadline: '10 Jan 2026',
    budget: '₹9.0L',
    spent: '₹5.8L'
  },
  {
    id: 'proj-4',
    name: 'Mobile Banking App v3',
    category: 'Fintech Mobile',
    status: 'On Track',
    progress: 92,
    lead: 'Pooja Hegde',
    membersCount: 8,
    deadline: '05 Dec 2025',
    budget: '₹4.8L',
    spent: '₹4.5L'
  },
  {
    id: 'proj-5',
    name: 'Internal HR Portal',
    category: 'Internal Tools',
    status: 'Delayed',
    progress: 35,
    lead: 'Rohan Mehra',
    membersCount: 5,
    deadline: '18 Dec 2025',
    budget: '₹2.4L',
    spent: '₹1.9L'
  },
  {
    id: 'proj-6',
    name: 'Supply Chain AI Tracker',
    category: 'Logistics ML',
    status: 'On Track',
    progress: 65,
    lead: 'Sneha Patel',
    membersCount: 11,
    deadline: '22 Jan 2026',
    budget: '₹7.6L',
    spent: '₹4.2L'
  },
  {
    id: 'proj-7',
    name: 'Security Shield & IAM',
    category: 'Cybersecurity',
    status: 'On Track',
    progress: 82,
    lead: 'Karan Singhania',
    membersCount: 7,
    deadline: '30 Nov 2025',
    budget: '₹3.9L',
    spent: '₹3.1L'
  },
  {
    id: 'proj-8',
    name: 'Customer CRM Automation',
    category: 'CRM & Marketing',
    status: 'At Risk',
    progress: 54,
    lead: 'Tanvi Joshi',
    membersCount: 6,
    deadline: '12 Dec 2025',
    budget: '₹3.1L',
    spent: '₹2.4L'
  },
  {
    id: 'proj-9',
    name: 'Payment Gateway Integration',
    category: 'Fintech APIs',
    status: 'On Track',
    progress: 95,
    lead: 'Devendra Nair',
    membersCount: 4,
    deadline: '24 Nov 2025',
    budget: '₹2.8L',
    spent: '₹2.7L'
  },
  {
    id: 'proj-10',
    name: 'Design System & Component Library',
    category: 'UX / Frontend',
    status: 'On Track',
    progress: 90,
    lead: 'Neha Verma',
    membersCount: 8,
    deadline: '30 Nov 2025',
    budget: '₹3.0L',
    spent: '₹2.6L'
  },
  {
    id: 'proj-11',
    name: 'IoT Telemetry Fleet Platform',
    category: 'IoT & Telemetry',
    status: 'On Track',
    progress: 60,
    lead: 'Arjun Das',
    membersCount: 10,
    deadline: '15 Feb 2026',
    budget: '₹6.5L',
    spent: '₹3.4L'
  },
  {
    id: 'proj-12',
    name: 'Data Lakehouse & Warehouse',
    category: 'Data Engineering',
    status: 'On Track',
    progress: 70,
    lead: 'Meera Iyer',
    membersCount: 9,
    deadline: '20 Jan 2026',
    budget: '₹5.5L',
    spent: '₹3.8L'
  }
];

export const INITIAL_EMPLOYEES: EmployeeItem[] = [
  {
    id: 'emp-1',
    name: 'Krritika Yadav',
    role: 'VP of Product & Strategy',
    department: 'Product',
    email: 'krritika.yadav@novatech.io',
    avatarBg: 'bg-indigo-600',
    status: 'Active',
    joinedDate: 'Jan 2023',
    performance: 'Exceptional (98%)'
  },
  {
    id: 'emp-2',
    name: 'Riya Sharma',
    role: 'Senior Frontend Engineer',
    department: 'Engineering',
    email: 'riya.sharma@novatech.io',
    avatarBg: 'bg-emerald-600',
    status: 'Active',
    joinedDate: 'Nov 2025',
    performance: 'New Hire'
  },
  {
    id: 'emp-3',
    name: 'Vikram Malhotra',
    role: 'Principal Cloud Architect',
    department: 'Engineering',
    email: 'vikram.m@novatech.io',
    avatarBg: 'bg-blue-600',
    status: 'Active',
    joinedDate: 'Mar 2022',
    performance: 'Top Performer (95%)'
  },
  {
    id: 'emp-4',
    name: 'Aditya Roy',
    role: 'Lead UI/UX Designer',
    department: 'Design',
    email: 'aditya.roy@novatech.io',
    avatarBg: 'bg-amber-600',
    status: 'Active',
    joinedDate: 'Jun 2023',
    performance: 'High Impact (92%)'
  },
  {
    id: 'emp-5',
    name: 'Ananya Deshmukh',
    role: 'Financial Controller',
    department: 'Finance',
    email: 'ananya.d@novatech.io',
    avatarBg: 'bg-purple-600',
    status: 'Active',
    joinedDate: 'Aug 2022',
    performance: 'Solid Performer (91%)'
  },
  {
    id: 'emp-6',
    name: 'Sameer Sen',
    role: 'DevOps & SRE Specialist',
    department: 'Engineering',
    email: 'sameer.sen@novatech.io',
    avatarBg: 'bg-teal-600',
    status: 'Remote',
    joinedDate: 'Feb 2024',
    performance: 'High Impact (94%)'
  },
  {
    id: 'emp-7',
    name: 'Tanvi Joshi',
    role: 'Product Marketing Manager',
    department: 'Marketing',
    email: 'tanvi.j@novatech.io',
    avatarBg: 'bg-rose-600',
    status: 'Active',
    joinedDate: 'Apr 2023',
    performance: 'Solid Performer (88%)'
  },
  {
    id: 'emp-8',
    name: 'Devendra Nair',
    role: 'Backend Systems Engineer',
    department: 'Engineering',
    email: 'devendra.n@novatech.io',
    avatarBg: 'bg-cyan-600',
    status: 'Active',
    joinedDate: 'Sep 2023',
    performance: 'High Impact (93%)'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'New employee onboarded',
    subtitle: 'Riya Sharma joined the Frontend Core engineering team.',
    timeAgo: '2m ago',
    read: false,
    type: 'employee'
  },
  {
    id: 'notif-2',
    title: 'AI Analytics Dashboard updated',
    subtitle: 'Sprint 14 deliverables marked complete by Aditya Roy.',
    timeAgo: '15m ago',
    read: false,
    type: 'project'
  },
  {
    id: 'notif-3',
    title: 'Quarterly review notice',
    subtitle: 'Leadership sync rescheduled to 4 PM today in Boardroom A.',
    timeAgo: '1h ago',
    read: true,
    type: 'alert'
  }
];

// Initial conversation shown in the screenshot!
export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'bot',
    text: 'Hello! 👋\nHow can I help you today?',
    time: '11:40 AM'
  },
  {
    id: 'msg-2',
    sender: 'user',
    text: 'Tell me about our current projects',
    time: '11:41 AM'
  },
  {
    id: 'msg-3',
    sender: 'bot',
    text: 'We currently have 12 active projects, including:\n\n• AI Analytics Dashboard\n• E-Commerce Redesign\n• Cloud Migration\n\nWould you like more details on any specific project?',
    time: '11:41 AM',
    suggestedActions: [
      'Tell me about AI Analytics Dashboard',
      'What is our revenue?',
      'Show upcoming tasks',
      'Who is the newest employee?'
    ]
  }
];
