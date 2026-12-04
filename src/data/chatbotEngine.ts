import { 
  USER_PROFILE, 
  INITIAL_METRICS, 
  INITIAL_PROJECTS, 
  INITIAL_EMPLOYEES, 
  INITIAL_TASKS 
} from './novatechData';

export function generateAssistantReply(userQuery: string): { text: string; suggestions?: string[] } {
  const query = userQuery.toLowerCase().trim();

  // Greeting
  if (/^(hi|hello|hey|good morning|greetings)/i.test(query)) {
    return {
      text: `Hello ${USER_PROFILE.greetingName}! 👋 It's great to connect. All systems at NovaTech are performing smoothly. What would you like to review or manage today?`,
      suggestions: ['Tell me about our current projects', 'What is our revenue?', 'Upcoming tasks']
    };
  }

  // Current projects
  if (query.includes('project') || query.includes('current projects') || query.includes('active projects')) {
    if (query.includes('ai analytics') || query.includes('dashboard')) {
      const proj = INITIAL_PROJECTS.find(p => p.id === 'proj-1')!;
      return {
        text: `📊 **${proj.name}**\n• Status: **${proj.status}** (${proj.progress}% completed)\n• Lead: ${proj.lead}\n• Team: ${proj.membersCount} members\n• Deadline: ${proj.deadline}\n• Budget: ${proj.budget} (Spent: ${proj.spent})\n\nLatest sprint milestone was verified 15m ago!`,
        suggestions: ['Tell me about Cloud Migration', 'Tell me about E-Commerce Redesign', 'Who is on the team?']
      };
    }
    if (query.includes('e-commerce') || query.includes('redesign')) {
      const proj = INITIAL_PROJECTS.find(p => p.id === 'proj-2')!;
      return {
        text: `🛒 **${proj.name}**\n• Status: **${proj.status}** (${proj.progress}% completed)\n• Lead: ${proj.lead}\n• Target Launch: ${proj.deadline}\n• Client feedback on sprint milestone was approved today!`,
        suggestions: ['Show all projects', 'What is our revenue?']
      };
    }
    if (query.includes('cloud') || query.includes('migration')) {
      const proj = INITIAL_PROJECTS.find(p => p.id === 'proj-3')!;
      return {
        text: `☁️ **${proj.name}**\n• Status: **${proj.status}** (Needs attention)\n• Progress: ${proj.progress}%\n• Lead: ${proj.lead}\n• Deadline: ${proj.deadline}\n• Note: A security patch v2.4.1 was applied yesterday, sprint planning is scheduled for tomorrow.`,
        suggestions: ['Show upcoming tasks', 'Plan next sprint']
      };
    }

    // Default projects response (matches screenshot format!)
    return {
      text: `We currently have 12 active projects, including:\n\n• AI Analytics Dashboard\n• E-Commerce Redesign\n• Cloud Migration\n\nWould you like more details on any specific project?`,
      suggestions: [
        'Tell me about AI Analytics Dashboard',
        'Tell me about Cloud Migration',
        'Show all 12 projects'
      ]
    };
  }

  // Revenue / Sales / Finance
  if (query.includes('revenue') || query.includes('sales') || query.includes('money') || query.includes('earnings') || query.includes('lakh')) {
    const rev = INITIAL_METRICS.find(m => m.id === 'revenue')!;
    return {
      text: `💰 **NovaTech Revenue Status**\n• Total Revenue: **${rev.value}**\n• Growth: **${rev.change}** this period\n• Top Growth Driver: AI Analytics Dashboard & Enterprise BI subscriptions\n• Target for Q4: ₹30.0L (currently pacing at ₹32.5L)`,
      suggestions: ['Show sales overview chart', 'Who are top clients?', 'View project budget']
    };
  }

  // Employees / Team / Staff / Riya Sharma
  if (query.includes('employee') || query.includes('team') || query.includes('staff') || query.includes('riya') || query.includes('krritika') || query.includes('people')) {
    if (query.includes('riya') || query.includes('new') || query.includes('latest')) {
      const riya = INITIAL_EMPLOYEES.find(e => e.id === 'emp-2')!;
      return {
        text: `👩‍💻 **New Employee: ${riya.name}**\n• Role: ${riya.role}\n• Department: ${riya.department}\n• Joined: ${riya.joinedDate}\n• Email: ${riya.email}\n• Current focus: Assisting with client report deliverables for E-Commerce Redesign.`,
        suggestions: ['What is the team size?', 'View employee directory']
      };
    }
    return {
      text: `👥 NovaTech currently employs **124 full-time members** (+5% this quarter) across Engineering (58), Product & Design (24), Finance & Ops (18), and Sales/Marketing (24).\n\nRecently onboarded: **Riya Sharma** (Senior Frontend Engineer).`,
      suggestions: ['Who is Riya Sharma?', 'Show upcoming tasks']
    };
  }

  // Tasks / Upcoming
  if (query.includes('task') || query.includes('todo') || query.includes('upcoming') || query.includes('schedule') || query.includes('meeting')) {
    const incompleteTasks = INITIAL_TASKS.filter(t => !t.completed);
    const list = incompleteTasks.map(t => `• ${t.title} (${t.dueText})`).join('\n');
    return {
      text: `📋 **Upcoming Tasks for Today & Tomorrow:**\n\n${list}\n\nCompleted task rate is sitting at **86%** (+4% this week). You also have a team meeting scheduled today at 4:00 PM.`,
      suggestions: ['Review project proposal', 'Update client report', 'Plan next sprint']
    };
  }

  // Meeting
  if (query.includes('meeting') || query.includes('calendar') || query.includes('4 pm')) {
    return {
      text: `📅 **Upcoming Team Meeting:**\n• Time: **Today at 4:00 PM**\n• Location: Executive Boardroom A & Zoom Link #491-229\n• Topic: Sprint 15 Roadmap & Cloud Migration Status\n• Attendees: Krritika Yadav, Vikram Malhotra, Aditya Roy, and core leads.`,
      suggestions: ['Show upcoming tasks', 'Tell me about Cloud Migration']
    };
  }

  // Performance / Stats
  if (query.includes('performance') || query.includes('stat') || query.includes('metric')) {
    return {
      text: `📈 **NovaTech Performance Summary:**\n• Active Projects: **78% On Track**, **14% At Risk**, **8% Delayed**\n• Employee satisfaction: 94%\n• Sprint velocity: +18% over last month\n• Completed tasks: 86%`,
      suggestions: ['Tell me about our current projects', 'What is our revenue?']
    };
  }

  // Default fallback
  return {
    text: `I'm NovaTech Assistant! You can ask me about our 12 active projects, 124 employees, revenue metrics (₹24.5L), upcoming tasks, or company schedules. How can I assist you?`,
    suggestions: [
      'Tell me about our current projects',
      'What is our revenue?',
      'Upcoming tasks',
      'Who is the newest employee?'
    ]
  };
}
