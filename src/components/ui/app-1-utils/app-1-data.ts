import { loadProgressState } from "../../../utils/storage";

const progress = loadProgressState();

export const app1User = {
  name: "Marie (Grade 7 Student)",
  email: "marie.student@studyplan.app",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  initials: "MS",
};

export const app1ChartConfig = {
  opened: {
    label: "Lessons & Quizzes Opened",
    color: "hsl(330, 80%, 65%)",
  },
  completed: {
    label: "Completed Study Items",
    color: "hsl(340, 75%, 55%)",
  },
};

export const app1Chart = [
  { week: "Wk 1", opened: 8, completed: 6 },
  { week: "Wk 2", opened: 12, completed: 10 },
  { week: "Wk 3", opened: 15, completed: 14 },
  { week: "Wk 4", opened: 14, completed: 13 },
  { week: "Wk 5", opened: 18, completed: 17 },
  { week: "Wk 6", opened: 22, completed: 20 },
  { week: "Wk 7", opened: 25, completed: 24 },
  { week: "Wk 8", opened: progress.completedLessonIds.length + 18, completed: progress.completedLessonIds.length + 16 },
];

export const app1Projects = [
  {
    id: "proj-1",
    name: "Mathematics — Ratios & Algebra",
    description: "Proportional reasoning, integers, linear expressions, and equations",
    status: "In progress" as const,
    progress: 43,
    dueDate: "Dec 15",
    team: [
      { name: "Marie", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80", initials: "MS" },
    ],
  },
  {
    id: "proj-2",
    name: "Integrated Science Systems",
    description: "Force & motion, chemical reactions, plate tectonics, and space science",
    status: "Planning" as const,
    progress: 20,
    dueDate: "Dec 22",
    team: [
      { name: "Marie", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80", initials: "MS" },
    ],
  },
  {
    id: "proj-3",
    name: "French Level 1 Vocabulary",
    description: "Greetings, pronunciation guides, and everyday dialogues",
    status: "In review" as const,
    progress: 75,
    dueDate: "Dec 10",
    team: [
      { name: "Marie", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80", initials: "MS" },
    ],
  },
  {
    id: "proj-4",
    name: "Python Programming & Logic",
    description: "Variables, conditionals, loops, functions, and data structures",
    status: "In progress" as const,
    progress: 57,
    dueDate: "Dec 18",
    team: [
      { name: "Marie", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80", initials: "MS" },
    ],
  },
];

export const app1Activity = progress.recentActivity.length > 0
  ? progress.recentActivity.slice(0, 5).map((act: any, idx: number) => ({
      id: act.id || `act-${idx}`,
      person: {
        name: "Marie",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        initials: "MS",
      },
      action: `completed ${act.title} (${act.subjectId}, ${act.minutesSpent} min).`,
      time: act.timestamp ? new Date(act.timestamp).toLocaleDateString() : "Today",
    }))
  : [
      {
        id: "act-1",
        person: {
          name: "Marie",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
          initials: "MS",
        },
        action: "completed Mathematics lesson on Integers and Expressions.",
        time: "2 hours ago",
      },
      {
        id: "act-2",
        person: {
          name: "Marie",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
          initials: "MS",
        },
        action: "mastered 4 French vocabulary flashcards.",
        time: "Yesterday",
      },
    ];
