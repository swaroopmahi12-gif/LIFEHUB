
import { useState, useEffect, useRef } from 'react'
import './App.css'
import Calendar from "./Calendar";

function App() {
  const [activePage, setActivePage] = useState("daily"); 
  const [aiInput, setAiInput] = useState("");
  const [aiSearch, setAiSearch] = useState("");
  const [isTyping, setIsTyping] = useState(false);

const [aiMessages, setAiMessages] = useState(() => {
  const savedMessages = localStorage.getItem("lifehub-ai-messages");

  return savedMessages
    ? JSON.parse(savedMessages)
    : [
        {
          role: "assistant",
          text: "Hi! Welcome to LIFEHUB AI. How can I help you today?"
        }
      ];
});
const chatMessagesRef = useRef(null);

useEffect(() => {
  if (chatMessagesRef.current) {
    chatMessagesRef.current.scrollTop =
      chatMessagesRef.current.scrollHeight;
  }
}, [aiMessages, isTyping]);
useEffect(() => {
  localStorage.setItem(
    "lifehub-ai-messages",
    JSON.stringify(aiMessages)
  );
}, [aiMessages]);

const handleAISend = () => {
  const question = aiInput.trim();

  if (!question) return;

  let reply = "";

  const text = question.toLowerCase();

if (text.includes("hello") || text.includes("hi")) {
  reply = "Hello! 👋 Welcome to LIFEHUB. How can I help you today?";
}
else if (text.includes("create a task") || text.includes("add a task")) {
  setTasks(prev => [
    ...prev,
    {
      id: Date.now(),
      title: question
  .replace(/create a task to|create a task|add a task to|add a task/gi, "")
  .trim()
  .replace(/^./, char => char.toUpperCase()),
      completed: false
    }
  ]);

  reply = `✅ Task "${question
  .replace(/create a task to|create a task|add a task to|add a task/gi, "")
  .trim()
  .replace(/^./, char => char.toUpperCase())}" added successfully to Daily Life!`;
}
else if (text.includes("study") || text.includes("exam") || text.includes("timetable")) {
  reply = "📚 Here's a simple study plan:\n\n1. Choose 2 important subjects.\n2. Study each for 45 minutes.\n3. Take a 10-minute break.\n4. Revise what you learned.\n5. Practice questions daily.\n\nConsistency is the key! 🎯";
}
else if (
  (text.includes("delete") || text.includes("remove")) &&
  text.includes("daily goal")
) {
  const goalTitle = question
    .replace(/(delete|remove)\s+(a\s+)?daily\s+goal/gi, "")
    .trim();

  if (!goalTitle) {
    reply = "Please provide the daily goal name.";
  } else {
    setDailyGoals(prev =>
      prev.filter(goal =>
        goal.title.toLowerCase() !== goalTitle.toLowerCase()
      )
    );

    reply = `🗑️ Daily Goal "${goalTitle}" deleted!`;
  }
}
else if (text.includes("edit daily goal")) {
  const goalTitle = question
    .replace(/edit daily goal/gi, "")
    .trim();

  const [oldTitle, newTitle] = goalTitle.split(" to ");

  if (oldTitle && newTitle) {
    setDailyGoals(prev =>
      prev.map(goal =>
        goal.title.toLowerCase() === oldTitle.trim().toLowerCase()
          ? { ...goal, title: newTitle.trim() }
          : goal
      )
    );

    reply = `✏️ Daily Goal updated successfully!`;
  } else {
    reply = "Use: Edit daily goal old name to new name.";
  }
}
else if (
  text.includes("daily goal") &&
  !text.includes("complete") &&
  !text.includes("undo") &&
  (text.includes("create") || text.includes("add"))
) {
  const goalTitle = question
    .replace(/create a daily goal to|create a daily goal|add a daily goal to|add a daily goal/gi, "")
    .trim()
    .replace(/^./, char => char.toUpperCase());

  if (goalTitle) {
    setDailyGoals(prev => [
      ...prev,
      {
        id: Date.now(),
        title: goalTitle,
        completed: false
      }
    ]);

    reply = `🎯 Daily Goal "${goalTitle}" added successfully!`;
  } else {
    reply = "Please provide a daily goal name.";
  }
}
else if (text.includes("edit weekly goal")) {
  const goalTitle = question
    .replace(/edit weekly goal/gi, "")
    .trim();

  const [oldTitle, newTitle] = goalTitle.split(" to ");

  if (oldTitle && newTitle) {
    setWeeklyGoals(prev =>
      prev.map(goal =>
        goal.title.toLowerCase() === oldTitle.trim().toLowerCase()
          ? { ...goal, title: newTitle.trim() }
          : goal
      )
    );

    reply = "✏️ Weekly Goal updated successfully!";
  } else {
    reply = "Use: Edit weekly goal old name to new name.";
  }
}
else if (
  (text.includes("create") || text.includes("add")) &&
  text.includes("weekly goal")
) {
  const goalTitle = question
    .replace(/create a weekly goal to|create a weekly goal|add a weekly goal to|add a weekly goal/gi, "")
    .trim()
    .replace(/^./, char => char.toUpperCase());

  if (goalTitle) {
    setWeeklyGoals(prev => [
      ...prev,
      {
        id: Date.now(),
        title: goalTitle,
        completed: false
      }
    ]);

    reply = `🎯 Weekly Goal "${goalTitle}" added successfully!`;
  } else {
    reply = "Please provide the weekly goal name.";
  }
}
else if (text.includes("edit monthly goal")) {
  const goalTitle = question
    .replace(/edit monthly goal/gi, "")
    .trim();

  const [oldTitle, newTitle] = goalTitle.split(" to ");

  if (oldTitle && newTitle) {
    setMonthlyGoals(prev =>
      prev.map(goal =>
        goal.title.toLowerCase() === oldTitle.trim().toLowerCase()
          ? { ...goal, title: newTitle.trim() }
          : goal
      )
    );
    reply = "✏️ Monthly Goal updated successfully!";
  } else {
    reply = "Use: Edit monthly goal old name to new name.";
  }
}
else if (
  text.includes("monthly goal") &&
  !text.includes("complete") &&
  !text.includes("undo") &&
  (text.includes("create") || text.includes("add"))
) {
  const goalTitle = question
    .replace(/create a monthly goal to|create a monthly goal|add a monthly goal to|add a monthly goal/gi, "")
    .trim()
    .replace(/^./, char => char.toUpperCase());

  if (goalTitle) {
    setMonthlyGoals(prev => [
      ...prev,
      {
        id: Date.now(),
        title: goalTitle,
        completed: false
      }
    ]);

    reply = `🎯 Monthly Goal "${goalTitle}" added successfully!`;
  } else {
    reply = "Please provide a monthly goal name.";
  }
}
else if (
  text.includes("undo daily goal") ||
  text.includes("undo weekly goal") ||
  text.includes("undo monthly goal")
) {
  const goalTitle = question
    .replace(/undo (daily|weekly|monthly) goal/gi, "")
    .trim();

  if (text.includes("daily")) {
    setDailyGoals(prev =>
      prev.map(goal =>
        goal.title.toLowerCase() === goalTitle.toLowerCase()
          ? { ...goal, completed: false }
          : goal
      )
    );
    reply = `↩️ Daily Goal "${goalTitle}" marked as pending!`;
  }
  else if (text.includes("weekly")) {
    setWeeklyGoals(prev =>
      prev.map(goal =>
        goal.title.toLowerCase() === goalTitle.toLowerCase()
          ? { ...goal, completed: false }
          : goal
      )
    );
    reply = `↩️ Weekly Goal "${goalTitle}" marked as pending!`;
  }
  else if (text.includes("monthly")) {
    setMonthlyGoals(prev =>
      prev.map(goal =>
        goal.title.toLowerCase() === goalTitle.toLowerCase()
          ? { ...goal, completed: false }
          : goal
      )
    );
    reply = `↩️ Monthly Goal "${goalTitle}" marked as pending!`;
  }
}
else if (
  text.startsWith("complete daily goal") ||
  text.startsWith("complete weekly goal") ||
  text.startsWith("complete monthly goal")
) {
  const goalTitle = question
    .replace(/complete (daily|weekly|monthly) goal/gi, "")
    .trim();

  if (text.includes("daily")) {
    setDailyGoals(prev =>
      prev.map(goal =>
        goal.title.toLowerCase() === goalTitle.toLowerCase()
          ? { ...goal, completed: true }
          : goal
      )
    );
    reply = `✅ Daily Goal "${goalTitle}" completed!`;
  }
  else if (text.includes("weekly")) {
    setWeeklyGoals(prev =>
      prev.map(goal =>
        goal.title.toLowerCase() === goalTitle.toLowerCase()
          ? { ...goal, completed: true }
          : goal
      )
    );
    reply = `✅ Weekly Goal "${goalTitle}" completed!`;
  }
  else if (text.includes("monthly")) {
    setMonthlyGoals(prev =>
      prev.map(goal =>
        goal.title.toLowerCase() === goalTitle.toLowerCase()
          ? { ...goal, completed: true }
          : goal
      )
    );
    reply = `✅ Monthly Goal "${goalTitle}" completed!`;
  }
}
else if (text.includes("create a goal") || text.includes("add a goal")) {
  const goalTitle = question
    .replace(/create a goal to|create a goal|add a goal to|add a goal/gi, "")
    .trim()
    .replace(/^./, char => char.toUpperCase());

  if (goalTitle) {
    setWeeklyGoals(prev => [
      ...prev,
      {
        id: Date.now(),
        title: goalTitle,
        completed: false
      }
    ]);

    reply = `🎯 Goal "${goalTitle}" added successfully to Weekly Goals!`;
  } else {
    reply = "Please provide a goal name.";
  }
}
else if (
  (text.includes("delete") || text.includes("remove")) &&
  text.includes("goal")
) {
  const goalTitle = question
    .replace(/(delete|remove)\s+(a\s+)?(daily|weekly|monthly)\s+goal/gi, "")
    .trim();

  if (!goalTitle) {
    reply = "Please provide the goal name to delete.";
  }
  else if (text.includes("daily")) {
    setDailyGoals(prev =>
      prev.filter(goal =>
        goal.title.toLowerCase() !== goalTitle.toLowerCase()
      )
    );
    reply = `🗑️ Daily Goal "${goalTitle}" deleted!`;
  }
  else if (text.includes("weekly")) {
    setWeeklyGoals(prev =>
      prev.filter(goal =>
        goal.title.toLowerCase() !== goalTitle.toLowerCase()
      )
    );
    reply = `🗑️ Weekly Goal "${goalTitle}" deleted!`;
  }
  else if (text.includes("monthly")) {
    setMonthlyGoals(prev =>
      prev.filter(goal =>
        goal.title.toLowerCase() !== goalTitle.toLowerCase()
      )
    );
    reply = `🗑️ Monthly Goal "${goalTitle}" deleted!`;
  }
  else {
    reply = "Please specify daily, weekly, or monthly goal.";
  }
}  
else if (
  (text.includes("delete") || text.includes("remove")) &&
  text.includes("goal")
) {
  const goalTitle = question
    .replace(/(delete|remove)\s+(a\s+)?(daily|weekly|monthly)\s+goal/gi, "")
    .trim();

  if (!goalTitle) {
    reply = "Please provide the goal name to delete.";
  } else if (text.includes("daily")) {
    setDailyGoals(prev =>
      prev.filter(goal =>
        goal.title.toLowerCase() !== goalTitle.toLowerCase()
      )
    );
    reply = `🗑️ Daily Goal "${goalTitle}" deleted!`;
  } else if (text.includes("weekly")) {
    setWeeklyGoals(prev =>
      prev.filter(goal =>
        goal.title.toLowerCase() !== goalTitle.toLowerCase()
      )
    );
    reply = `🗑️ Weekly Goal "${goalTitle}" deleted!`;
  } else if (text.includes("monthly")) {
    setMonthlyGoals(prev =>
      prev.filter(goal =>
        goal.title.toLowerCase() !== goalTitle.toLowerCase()
      )
    );
    reply = `🗑️ Monthly Goal "${goalTitle}" deleted!`;
  } else {
    reply = "Please specify daily, weekly, or monthly goal.";
  }
}
else if (
  text.includes("show my weekly goals") ||
  text.includes("list my weekly goals")
) {
  reply =
    "📅 YOUR WEEKLY GOALS\n\n" +
    (weeklyGoals.length
      ? weeklyGoals.map(goal =>
          `${goal.completed ? "✅" : "⏳"} ${goal.title}`
        ).join("\n")
      : "No weekly goals found!");
}
else if (
  text.includes("show my daily goals") ||
  text.includes("list my daily goals")
) {
  reply =
    "🎯 YOUR DAILY GOALS\n\n" +
    (dailyGoals.length
      ? dailyGoals.map(goal =>
          `${goal.completed ? "✅" : "⏳"} ${goal.title}`
        ).join("\n")
      : "No daily goals found!");
}
else if (
  text.includes("show my monthly goals") ||
  text.includes("list my monthly goals")
) {
  reply =
    "🗓️ YOUR MONTHLY GOALS\n\n" +
    (monthlyGoals.length
      ? monthlyGoals.map(goal =>
          `${goal.completed ? "✅" : "⏳"} ${goal.title}`
        ).join("\n")
      : "No monthly goals found!");
}
else if (
  text.includes("show my money report") ||
  text.includes("show my finances") ||
  text.includes("money summary")
) {
  const income = moneyEntries
    .filter(entry => entry.type === "income")
    .reduce((total, entry) => total + Number(entry.amount), 0);

  const expenses = moneyEntries
    .filter(entry => entry.type === "expense")
    .reduce((total, entry) => total + Number(entry.amount), 0);

  const balance = income - expenses;

reply =
  "💰 YOUR MONEY REPORT\n\n" +
  `📈 Total Income: ₹${income}\n` +
  `📉 Total Expenses: ₹${expenses}\n` +
  `💵 Current Balance: ₹${balance}\n` +
  `🎯 Monthly Budget: ₹${monthlyBudget}`;
}
else if (
  text.includes("show my dashboard report") ||
  text.includes("dashboard summary")
) {
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = tasks.length - completedTasks;

  const completedGoals =
    dailyGoals.filter(g => g.completed).length +
    weeklyGoals.filter(g => g.completed).length +
    monthlyGoals.filter(g => g.completed).length;

  reply =
    "📊 LIFEHUB DASHBOARD REPORT\n\n" +
    `📋 Total Tasks: ${tasks.length}\n` +
    `✅ Completed Tasks: ${completedTasks}\n` +
    `⏳ Pending Tasks: ${pendingTasks}\n\n` +
    `🎯 Total Goals: ${dailyGoals.length + weeklyGoals.length + monthlyGoals.length}\n` +
    `🏆 Completed Goals: ${completedGoals}\n` +
    `🔥 Total Habits: ${habits.length}\n` +
    `📝 Total Notes: ${notes.length}\n` +
    `💡 Business Ideas: ${businessIdeas.length}\n` +
    `🚀 Business Projects: ${businessProjects.length}`;
}
else if (
  text.includes("smart suggestions") ||
  text.includes("suggest what to do") ||
  text.includes("what should i do")
) {
  const pendingTasks = tasks.filter(task => !task.completed);
  const pendingDaily = dailyGoals.filter(g => !g.completed);
  const pendingWeekly = weeklyGoals.filter(g => !g.completed);
  const pendingMonthly = monthlyGoals.filter(g => !g.completed);

  const suggestions = [];

  if (pendingTasks.length > 0) {
    suggestions.push("📋 Complete one pending task.");
  }

  if (pendingDaily.length > 0) {
    suggestions.push("☀️ Focus on your daily goals.");
  }

  if (pendingWeekly.length > 0) {
    suggestions.push("📅 Make progress on your weekly goals.");
  }

  if (pendingMonthly.length > 0) {
    suggestions.push("🗓️ Take one small step towards your monthly goals.");
  }

  if (habits.length > 0) {
  suggestions.push("🔥 Keep practising your daily habits.");
}

reply =
  "💡 YOUR SMART SUGGESTIONS\n\n" +
  (suggestions.length
    ? suggestions.join("\n")
    : "🎉 Great job! Everything is up to date.");
}
else if (
  text.includes("motivate me") ||
  text.includes("daily motivation") ||
  text.includes("inspire me")
) {
  const motivationalQuotes = [
    "🔥 Small steps every day lead to big achievements. Keep going!",
    "🚀 Your future is created by what you do today.",
    "💪 Don't wait for motivation. Start, and motivation will follow.",
    "🌟 Progress matters more than perfection.",
    "🎯 Stay focused. Your goals are worth the effort.",
    "✨ Every day is a new opportunity to improve yourself."
  ];

  const randomQuote =
    motivationalQuotes[
      Math.floor(Math.random() * motivationalQuotes.length)
    ];

  reply = "🌈 DAILY MOTIVATION\n\n" + randomQuote;
}
else if (
  text.includes("show my business report") ||
  text.includes("business summary")
) {
  reply =
    "🏢 YOUR BUSINESS REPORT\n\n" +
    `💡 Business Ideas: ${businessIdeas.length}\n` +
    `🚀 Business Projects: ${businessProjects.length}\n` +
    `🎯 Business Goals: ${businessGoals.length}\n\n` +
    (businessIdeas.length
      ? "Ideas:\n" + businessIdeas.map(idea =>
          `• ${idea.title || idea.name || idea}`
        ).join("\n")
      : "No business ideas found!");
}
else if (
  text.includes("show my notes") ||
  text.includes("list my notes")
) {
  reply =
    "📝 YOUR NOTES REPORT\n\n" +
    (notes.length
      ? notes.map(note =>
          `• ${note.title || note.content || note}`
        ).join("\n")
      : "No notes found!");
}
else if (
  text.includes("show my habits") ||
  text.includes("list my habits")
) {
  reply =
    "🔥 YOUR HABIT REPORT\n\n" +
    (habits.length
      ? habits.map(habit =>
          `• ${habit.name || habit.title || habit}`
        ).join("\n")
      : "No habits found!");
}
else if (
  text.includes("goal progress") ||
  text.includes("progress report")
) {
  const dailyCompleted = dailyGoals.filter(g => g.completed).length;
  const weeklyCompleted = weeklyGoals.filter(g => g.completed).length;
  const monthlyCompleted = monthlyGoals.filter(g => g.completed).length;

  reply =
    `📊 LIFEHUB GOAL PROGRESS REPORT\n\n` +
    `☀️ Daily Goals: ${dailyCompleted}/${dailyGoals.length} completed\n` +
    `📅 Weekly Goals: ${weeklyCompleted}/${weeklyGoals.length} completed\n` +
    `🗓️ Monthly Goals: ${monthlyCompleted}/${monthlyGoals.length} completed\n\n` +
    `🎯 Total Completed: ${dailyCompleted + weeklyCompleted + monthlyCompleted}\n` +
    `⏳ Total Pending: ${(dailyGoals.length + weeklyGoals.length + monthlyGoals.length) - (dailyCompleted + weeklyCompleted + monthlyCompleted)}`;
}
else if (text.includes("goal")) {
  reply = "🎯 Goal Achievement Plan:\n\n1. Define your main goal.\n2. Divide it into smaller tasks.\n3. Set weekly targets.\n4. Complete one task every day.\n5. Review your progress every Sunday.";
}
else if (text.includes("business")) {
  reply = "💡 Business Starter Guide:\n\n1. Identify a real problem.\n2. Research your target audience.\n3. Find a useful solution.\n4. Estimate basic costs.\n5. Create a simple business plan.";
}
else if (
  text.includes("show my money report") ||
  text.includes("money report") ||
  text.includes("show my expenses")
) {
  const income = moneyEntries
    .filter(entry => entry.type === "income")
    .reduce((total, entry) => total + Number(entry.amount || 0), 0);

  const expenses = moneyEntries
    .filter(entry => entry.type === "expense")
    .reduce((total, entry) => total + Number(entry.amount || 0), 0);

  const balance = income - expenses;
  reply =
  "💰 YOUR MONEY REPORT\n\n" +
  `📈 Total Income: ₹${income}\n` +
  `📉 Total Expenses: ₹${expenses}\n` +
  `💵 Current Balance: ₹${balance}\n` +
  `🎯 Monthly Budget: ₹${monthlyBudget}`;
}
  
else if (text.includes("money") || text.includes("saving")) {
  reply = "💰 Money Management Tips:\n\n1. Track your expenses.\n2. Set a monthly budget.\n3. Separate needs from wants.\n4. Set a realistic savings goal.\n5. Review your spending regularly.";
}
else if (text.includes("career") || text.includes("job")) {
  reply = "🚀 Career Growth Plan:\n\n1. Choose a career direction.\n2. Learn relevant skills.\n3. Build practical projects.\n4. Create a portfolio.\n5. Practice communication and interviews.";
}
else if (text.includes("routine") || text.includes("daily")) {
  reply = "🌟 Daily Routine:\n\n1. Start with your top 3 priorities.\n2. Complete important tasks first.\n3. Make time for learning.\n4. Take regular breaks.\n5. Review your day before sleeping.";
}
else {
  reply = "I'm LIFEHUB AI 🤖. I can help with study plans, exam preparation, goals, business ideas, money management, career guidance and daily routines. Try asking me about any of these!";
}  

setIsTyping(true);

setAiMessages(prev => [
  ...prev,
 {
  role: "user",
  text: question,
  time: new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  })
} 
]);

setAiInput("");

setTimeout(() => {
  setAiMessages(prev => [
    ...prev,
    {
  role: "assistant",
  text: reply,
  time: new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  })
}
  ]);

  setIsTyping(false);
}, 1000);

  setAiInput("");
};
  const [currentTime, setCurrentTime] = useState(new Date());
  const [dailyGoals, setDailyGoals] = useState(() =>
  JSON.parse(localStorage.getItem("lifehub-daily-goals") || "[]")
);

const [newDailyGoal, setNewDailyGoal] = useState("");
const [weeklyGoals, setWeeklyGoals] = useState(() =>
  JSON.parse(localStorage.getItem("lifehub-weekly-goals") || "[]")
);

const [newWeeklyGoal, setNewWeeklyGoal] = useState("");
const [monthlyGoals, setMonthlyGoals] = useState(() =>
  JSON.parse(localStorage.getItem("lifehub-monthly-goals") || "[]")
);

const [newMonthlyGoal, setNewMonthlyGoal] = useState("");
const weeklyGoalProgress = weeklyGoals.length === 0
  ? 0
  : Math.round(
      (weeklyGoals.filter(goal => goal.completed).length / weeklyGoals.length) * 100
    );
    const monthlyGoalProgress = monthlyGoals.length === 0
  ? 0
  : Math.round(
      (monthlyGoals.filter(goal => goal.completed).length / monthlyGoals.length) * 100
    );
const dailyGoalProgress = dailyGoals.length === 0
  ? 0
  : Math.round(
      (dailyGoals.filter(goal => goal.completed).length / dailyGoals.length) * 100
    );
    const completedDailyGoals = dailyGoals.filter(
  goal => goal.completed
).length;

const pendingDailyGoals = dailyGoals.length - completedDailyGoals;
const completedWeeklyGoals = weeklyGoals.filter(
  goal => goal.completed
).length;

const pendingWeeklyGoals = weeklyGoals.length - completedWeeklyGoals;
const completedMonthlyGoals = monthlyGoals.filter(
  goal => goal.completed
).length;

const pendingMonthlyGoals = monthlyGoals.length - completedMonthlyGoals;

useEffect(() => {
  localStorage.setItem(
    "lifehub-daily-goals",
    JSON.stringify(dailyGoals)
  );
}, [dailyGoals]);
useEffect(() => {
  localStorage.setItem(
    "lifehub-weekly-goals",
    JSON.stringify(weeklyGoals)
  );
}, [weeklyGoals]);
useEffect(() => {
  localStorage.setItem(
    "lifehub-monthly-goals",
    JSON.stringify(monthlyGoals)
  );
}, [monthlyGoals]);

useEffect(() => {
  const timer = setInterval(() => {
    setCurrentTime(new Date());
  }, 1000);

  return () => clearInterval(timer);
}, []);
  const [memoryCards, setMemoryCards] = useState([
  '🍎', '🍌', '🍇', '🍊',
  '🍎', '🍌', '🍇', '🍊'
])
const [quizQuestion, setQuizQuestion] = useState(0);
const [quizScore, setQuizScore] = useState(0);
const [quizFinished, setQuizFinished] = useState(false);
const [puzzleQuestion, setPuzzleQuestion] = useState(0);
const [puzzleScore, setPuzzleScore] = useState(0);
const [puzzleFinished, setPuzzleFinished] = useState(false);

const [flippedCards, setFlippedCards] = useState([])
const [matchedCards, setMatchedCards] = useState([])

  const [tasks, setTasks] = useState(() =>
    JSON.parse(localStorage.getItem('lifehub-tasks') || '[]')
  )
  const [notes, setNotes] = useState(() =>
    JSON.parse(localStorage.getItem('lifehub-notes') || '[]')
  )
  const [habits, setHabits] = useState(() =>
    JSON.parse(localStorage.getItem('lifehub-habits') || '[]')
  )

  const [newTask, setNewTask] = useState('')
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [search, setSearch] = useState('')
  const [editId, setEditId] = useState(null)
  const [newHabit, setNewHabit] = useState('')
  const [moneyEntries, setMoneyEntries] = useState(() =>
  JSON.parse(localStorage.getItem('lifehub-money') || '[]')
)

const [moneyTitle, setMoneyTitle] = useState('')
const [moneyAmount, setMoneyAmount] = useState('')
const [moneyType, setMoneyType] = useState('income')
const [monthlyBudget, setMonthlyBudget] = useState(10000)
const [businessIdeas, setBusinessIdeas] = useState(() =>
  JSON.parse(localStorage.getItem('lifehub-business-ideas') || '[]')
)

const [newIdea, setNewIdea] = useState('')
const [businessProjects, setBusinessProjects] = useState(() =>
  JSON.parse(localStorage.getItem('lifehub-business-projects') || '[]')
)

const [projectName, setProjectName] = useState('')
const [projectDescription, setProjectDescription] = useState('')
const [projectStatus, setProjectStatus] = useState('Planning')
const [businessGoals, setBusinessGoals] = useState(() =>
  JSON.parse(localStorage.getItem('lifehub-business-goals') || '[]')
)

const [goalTitle, setGoalTitle] = useState('')
const [goalDate, setGoalDate] = useState('')

  useEffect(() => {
    localStorage.setItem('lifehub-tasks', JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    localStorage.setItem('lifehub-notes', JSON.stringify(notes))
  }, [notes])

  useEffect(() => {
    localStorage.setItem('lifehub-habits', JSON.stringify(habits))
  }, [habits])
  useEffect(() => {
  localStorage.setItem('lifehub-money', JSON.stringify(moneyEntries))
}, [moneyEntries])
useEffect(() => {
  localStorage.setItem(
    'lifehub-business-ideas',
    JSON.stringify(businessIdeas)
  )
}, [businessIdeas])
useEffect(() => {
  localStorage.setItem(
    'lifehub-business-projects',
    JSON.stringify(businessProjects)
  )
}, [businessProjects])
useEffect(() => {
  localStorage.setItem(
    'lifehub-business-goals',
    JSON.stringify(businessGoals)
  )
}, [businessGoals])

  function addTask(e) {
    e.preventDefault()
    if (!newTask.trim()) return
    setTasks([...tasks, {
      id: Date.now(),
      title: newTask.trim(),
      completed: false
    }])
    setNewTask('')
  }

  function toggleTask(id) {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ))
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id))
  }

  function saveNote(e) {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return

    if (editId !== null) {
      setNotes(notes.map(note =>
        note.id === editId ? { ...note, title, content } : note
      ))
    } else {
      setNotes([...notes, { id: Date.now(), title, content }])
    }

    setTitle('')
    setContent('')
    setEditId(null)
  }

  function editNote(note) {
    setTitle(note.title)
    setContent(note.content)
    setEditId(note.id)
  }

  function deleteNote(id) {
    setNotes(notes.filter(note => note.id !== id))
  }

  function addHabit(e) {
    e.preventDefault()
    if (!newHabit.trim()) return

    setHabits([...habits, {
      id: Date.now(),
      name: newHabit.trim(),
      completed: false
    }])
    setNewHabit('')
  }

  function toggleHabit(id) {
    setHabits(habits.map(habit =>
      habit.id === id
        ? { ...habit, completed: !habit.completed }
        : habit
    ))
  }

  function deleteHabit(id) {
    setHabits(habits.filter(habit => habit.id !== id))
  }

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.content.toLowerCase().includes(search.toLowerCase())
  )

  const completedHabits = habits.filter(habit => habit.completed).length
  const progress = habits.length
    ? Math.round((completedHabits / habits.length) * 100)
    : 0
    const quizQuestions = [
  {
    question: "Which language is used to build web page structure?",
    options: ["HTML", "CSS", "Python", "Java"],
    answer: "HTML"
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["Java", "CSS", "C++", "Python"],
    answer: "CSS"
  },
  {
    question: "Which language adds interactivity to web pages?",
    options: ["HTML", "JavaScript", "SQL", "C"],
    answer: "JavaScript"
  }
];
const puzzleQuestions = [
  {
    question: "What comes next? 2, 4, 6, 8, ?",
    options: ["9", "10", "12", "14"],
    answer: "10"
  },
  {
    question: "What comes next? 5, 10, 15, 20, ?",
    options: ["25", "30", "35", "40"],
    answer: "25"
  },
  {
    question: "Which number is missing? 3, 6, ?, 12",
    options: ["7", "8", "9", "10"],
    answer: "9"
  },
  {
    question: "What comes next? 1, 3, 5, 7, ?",
    options: ["8", "9", "10", "11"],
    answer: "9"
  },
  {
    question: "What comes next? 10, 20, 30, 40, ?",
    options: ["45", "50", "55", "60"],
    answer: "50"
  }
];
const handlePuzzleAnswer = (selectedAnswer) => {
  if (selectedAnswer === puzzleQuestions[puzzleQuestion].answer) {
    setPuzzleScore(prev => prev + 1);
  }

  if (puzzleQuestion < puzzleQuestions.length - 1) {
    setPuzzleQuestion(prev => prev + 1);
  } else {
    setPuzzleFinished(true);
  }
};
const handleQuizAnswer = (selectedAnswer) => {
  if (selectedAnswer === quizQuestions[quizQuestion].answer) {
    setQuizScore(prev => prev + 1);
  }

  if (quizQuestion < quizQuestions.length - 1) {
    setQuizQuestion(prev => prev + 1);
  } else {
    setQuizFinished(true);
  }
};
    const handleMemoryClick = (index) => {
  if (
    flippedCards.includes(index) ||
    matchedCards.includes(index) ||
    flippedCards.length === 2
  ) return;

  const nextFlipped = [...flippedCards, index];
  setFlippedCards(nextFlipped);

  if (nextFlipped.length === 2) {
    const [first, second] = nextFlipped;

    if (memoryCards[first] === memoryCards[second]) {
      setMatchedCards(prev => [...prev, first, second]);
      setFlippedCards([]);
    } else {
      setTimeout(() => setFlippedCards([]), 800);
    }
  }
};

const shuffleMemoryGame = () => {
  setMemoryCards(prev => [...prev].sort(() => Math.random() - 0.5));
  setFlippedCards([]);
  setMatchedCards([]);
};
const exportChat = () => {
  const chatText = aiMessages
    .map(message =>
      `${message.role === "user" ? "You" : "LIFEHUB AI"} (${message.time || ""}): ${message.text}`
    )
    .join("\n\n");

  const blob = new Blob([chatText], {
    type: "text/plain"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "LIFEHUB-Chat.txt";
  link.click();

  URL.revokeObjectURL(url);
};

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">LIFE<span>HUB.</span></h2>
        <p className="menu-title">MENU</p>
        <a href="#" onClick={() => setActivePage("dashboard")}>Dashboard</a>
        <a href="#" onClick={() => setActivePage("fun")}>Fun Zone</a>
        <a href="#" onClick={() => setActivePage("daily")}>Daily Life</a>
        <a href="#" onClick={() => setActivePage("ai")}>AI Assistant</a>
        <a href="#" onClick={() => setActivePage("money")}>Money Manager</a>
        <a href="#" onClick={() => setActivePage("business")}>Business Studio</a>
        <a href="#" onClick={() => setActivePage("calendar")}>🗓️ Calendar</a>
        <div className="sidebar-bottom">Your Life. Organized.</div>
      </aside>

       <main className="main">
  {activePage === "dashboard" && (
    <div className="dashboard-page">
      <p className="welcome">WELCOME TO LIFEHUB</p>
      <h2 className="greeting">
  {new Date().getHours() < 12
    ? "☀️ Good Morning!"
    : new Date().getHours() < 17
    ? "🌤️ Good Afternoon!"
    : "🌙 Good Evening!"}
</h2>

      <p className="live-clock">
        {currentTime.toLocaleTimeString("en-IN")}
      </p>

      <p className="today-date">
        {new Date().toLocaleDateString("en-IN", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric"
        })}
      </p>  
      <div className="card motivation-card">
  <h3>✨ Daily Motivation</h3>
  <p>
    {[
      "Small steps every day lead to big achievements.",
      "Believe in your progress, even when it feels slow.",
      "Your future starts with what you do today.",
      "Consistency creates extraordinary results.",
      "Learn something new and grow every day.",
      "Stay focused. Your goals are worth it.",
      "Every day is a fresh opportunity to improve."
    ][Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000) % 7]}
  </p>
  <span>— LIFEHUB</span>
</div>
<div className="card daily-goals">
  <h2>🎯 Today's Goals</h2>
  <button
  onClick={() => setDailyGoals(dailyGoals.filter(goal => !goal.completed))}
>
  Clear Completed Goals
</button>
<p>
  {completedDailyGoals} of {dailyGoals.length} goals completed ({dailyGoalProgress}%)
</p>

<p>
  ⏳ Pending Goals: {pendingDailyGoals}
</p>

  <form onSubmit={(e) => {
    e.preventDefault();
    if (!newDailyGoal.trim()) return;
    setDailyGoals([...dailyGoals, {
      id: Date.now(),
      title: newDailyGoal,
      completed: false
    }]);
    setNewDailyGoal("");
  }}>
    <input
      value={newDailyGoal}
      onChange={(e) => setNewDailyGoal(e.target.value)}
      placeholder="Enter today's goal..."
    />
    <button type="submit">+ Add Goal</button>
  </form>

<div className="goal-progress-track">
  <div
    className="goal-progress-fill"
    style={{ width: `${dailyGoalProgress}%` }}
  ></div>
</div>


  {dailyGoals.map(goal => (
    <div className="task-item" key={goal.id}>
      <label>
        <input
          type="checkbox"
          checked={goal.completed}
          onChange={() => setDailyGoals(dailyGoals.map(g =>
            g.id === goal.id ? {...g, completed: !g.completed} : g
          ))}
        />
        <span className={goal.completed ? "done" : ""}>
          {goal.title}
        </span>
      </label>
      <button onClick={() => {
  const updatedTitle = prompt("Edit your goal:", goal.title);
  if (updatedTitle && updatedTitle.trim()) {
    setDailyGoals(dailyGoals.map(g =>
      g.id === goal.id
        ? { ...g, title: updatedTitle.trim() }
        : g
    ));
  }
}}>
  Edit
</button>

      <button className="delete-btn"
        onClick={() => setDailyGoals(dailyGoals.filter(g => g.id !== goal.id))}>
        Delete
      </button>
    </div>
  ))}
</div>
<div className="card weekly-goals">
  <h2>📅 This Week's Goals</h2>
  <button
  onClick={() => setWeeklyGoals(weeklyGoals.filter(goal => !goal.completed))}
>
  Clear Completed Goals
</button>

  <form onSubmit={(e) => {
    e.preventDefault();
    if (!newWeeklyGoal.trim()) return;

    setWeeklyGoals([...weeklyGoals, {
      id: Date.now(),
      title: newWeeklyGoal,
      completed: false
    }]);

    setNewWeeklyGoal("");
  }}>
    <input
      value={newWeeklyGoal}
      onChange={(e) => setNewWeeklyGoal(e.target.value)}
      placeholder="Enter weekly goal..."
    />
    <button type="submit">+ Add Weekly Goal</button>
  </form>
  <p>
  {weeklyGoals.filter(goal => goal.completed).length} of {weeklyGoals.length} goals completed ({weeklyGoalProgress}%)
</p>

<div className="goal-progress-track">
  <div
    className="goal-progress-fill"
    style={{ width: `${weeklyGoalProgress}%` }}
  ></div>
</div>

  {weeklyGoals.map(goal => (
    <div className="task-item" key={goal.id}>
      <label>
        <input
          type="checkbox"
          checked={goal.completed}
          onChange={() => setWeeklyGoals(weeklyGoals.map(g =>
            g.id === goal.id ? { ...g, completed: !g.completed } : g
          ))}
        />
        <span className={goal.completed ? "done" : ""}>
          {goal.title}
        </span>
      </label>
      <button onClick={() => {
  const updatedTitle = prompt("Edit weekly goal:", goal.title);

  if (updatedTitle && updatedTitle.trim()) {
    setWeeklyGoals(weeklyGoals.map(g =>
      g.id === goal.id
        ? { ...g, title: updatedTitle.trim() }
        : g
    ));
  }
}}>
  Edit
</button>

      <button
        className="delete-btn"
        onClick={() => setWeeklyGoals(weeklyGoals.filter(g => g.id !== goal.id))}
      >
        Delete
      </button>
    </div>
  ))}
</div>
    <h1>Your Life Dashboard</h1>
    <div className="card monthly-goals">
  <h2>🗓️ This Month's Goals</h2>
  <button
  onClick={() => setMonthlyGoals(
    monthlyGoals.filter(goal => !goal.completed)
  )}
>
  Clear Completed Goals
</button>
  
  <form onSubmit={(e) => {
    e.preventDefault();
    if (!newMonthlyGoal.trim()) return;

    setMonthlyGoals([...monthlyGoals, {
      id: Date.now(),
      title: newMonthlyGoal,
      completed: false
    }]);

    setNewMonthlyGoal("");
  }}>
    <input
      value={newMonthlyGoal}
      onChange={(e) => setNewMonthlyGoal(e.target.value)}
      placeholder="Enter monthly goal..."
    />
    <button type="submit">+ Add Monthly Goal</button>
  </form>
  <p>
  {completedMonthlyGoals} of {monthlyGoals.length} goals completed ({monthlyGoalProgress}%)
</p>

<p>
  ⏳ Pending Goals: {pendingMonthlyGoals}
</p>

<div className="goal-progress-track">
  <div
    className="goal-progress-fill"
    style={{ width: `${monthlyGoalProgress}%` }}
  ></div>
</div>
  {monthlyGoals.map(goal => (
  <div className="task-item" key={goal.id}>
    <label>
    <button onClick={() => {
  const updatedTitle = prompt("Edit monthly goal:", goal.title);

  if (updatedTitle && updatedTitle.trim()) {
    setMonthlyGoals(monthlyGoals.map(g =>
      g.id === goal.id
        ? { ...g, title: updatedTitle.trim() }
        : g
    ));
  }
}}>
  Edit
</button>

<button
  className="delete-btn"
  onClick={() => setMonthlyGoals(monthlyGoals.filter(g => g.id !== goal.id))}
>
  Delete
</button>  
      <input
        type="checkbox"
        checked={goal.completed}
        onChange={() => setMonthlyGoals(monthlyGoals.map(g =>
          g.id === goal.id ? { ...g, completed: !g.completed } : g
        ))}
      />
      <span className={goal.completed ? "done" : ""}>
        {goal.title}
      </span>
    </label>
  </div>
))}
</div>
    <p className="subtitle">Your daily progress at a glance.</p>

<div className="dashboard-stats">
  <div className="card">
    <h3>Total Tasks</h3>
    <h2>{tasks.length}</h2>
  </div>

  <div className="card">
    <h3>Completed Tasks</h3>
    <h2>{tasks.filter(task => task.completed).length}</h2>
  </div>

  <div className="card">
    <h3>Total Notes</h3>
    <h2>{notes.length}</h2>
  </div>

  <div className="card">
    <h3>Habit Progress</h3>
    <h2>{progress}%</h2>
  </div>
</div>

<div className="card">
  <h2>🚀 Welcome to LIFEHUB!</h2>
  <p>Your personal space to manage tasks, track habits, organize money and plan your goals.</p>
</div>

<div className="card">
  <h2>⚡ Quick Actions</h2>
  <button onClick={() => setActivePage("daily")}>📝 Daily Life</button>
  <button onClick={() => setActivePage("fun")}>🎮 Fun Zone</button>
  <button onClick={() => setActivePage("money")}>💰 Money Manager</button>
</div>

<div className="card">
  <h2>📋 Recent Tasks</h2>
  {tasks.length === 0 ? (
    <p>No tasks added yet. Start by adding a task!</p>
  ) : (
    tasks.slice(-3).reverse().map(task => (
      <p key={task.id}>
        {task.completed ? "✅" : "🕒"} {task.title}
      </p>
    ))
  )}
</div>

<div className="card">
  <h2>📌 Your Progress</h2>
  <div className="card">
  <h2>🎯 Daily Goals Summary</h2>
  <p>Total Goals: {dailyGoals.length}</p>
  <p>✅ Completed: {completedDailyGoals}</p>
  <p>⏳ Pending: {pendingDailyGoals}</p>
  <p>📊 Progress: {dailyGoalProgress}%</p>
</div>
  <p>📝 Total Tasks: {tasks.length}</p>
  <p>✅ Completed Tasks: {tasks.filter(task => task.completed).length}</p>
  <p>📒 Total Notes: {notes.length}</p>
  <p>🎯 Total Habits: {habits.length}</p>
</div>
</div>
)}

{activePage === "quiz" && (
  <div className="dashboard-page">
    <h1>🧠 Quick Quiz</h1>
    <p className="subtitle">Test your knowledge!</p>

    {quizFinished ? (
      <div className="card">
        <h2>🎉 Quiz Completed!</h2>
        <h3>Your Score: {quizScore} / {quizQuestions.length}</h3>

        <button onClick={() => {
          setQuizQuestion(0);
          setQuizScore(0);
          setQuizFinished(false);
        }}>
          Restart Quiz
        </button>
      </div>
    ) : (
      <div className="card">
        <h3>
          Question {quizQuestion + 1} / {quizQuestions.length}
        </h3>

        <h2>{quizQuestions[quizQuestion].question}</h2>

        {quizQuestions[quizQuestion].options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleQuizAnswer(option)}
          >
            {option}
          </button>
        ))}
      </div>
    )}
  </div>
)}

{activePage === "fun" && (
  <div className="dashboard-page">
    <p className="welcome">LIFEHUB ENTERTAINMENT</p>
    <h1>Fun Zone 🎮</h1>
    <p className="subtitle">
      Take a break and enjoy some fun activities.
    </p>
    <div className="card">
  <div className="card memory-game">
  <h3>🧠 Memory Match Game</h3>
  <p>Match all the same emoji pairs!</p>

  <div className="memory-grid">
    {memoryCards.map((card, index) => (
      <button
        key={index}
        className={`memory-card ${
          flippedCards.includes(index) || matchedCards.includes(index)
            ? "flipped"
            : ""
        } ${matchedCards.includes(index) ? "matched" : ""}`}
        onClick={() => handleMemoryClick(index)}
      >
        {flippedCards.includes(index) || matchedCards.includes(index)
          ? card
          : "❓"}
      </button>
    ))}
  </div>

  <p>Matched Pairs: {matchedCards.length / 2} / 4</p>

  <button onClick={shuffleMemoryGame}>
    🔄 Restart Game
  </button>
</div>

</div>

    <div className="dashboard-stats">
      <div className="card">
        <h3>Brain Games</h3>
        <p>Challenge your thinking.</p>
      </div>
<div className="card">
  <h3>🧠 Quick Quiz</h3>
  <p>Test your knowledge with fun questions.</p>
  <button onClick={() => setActivePage("quiz")}>
    Start Quiz
  </button>
</div>
      

 <div className="card">
  <h3>🧩 Puzzle Challenge</h3>
  <p>Test your brain with 5 puzzles!</p>

  {puzzleFinished ? (
    <>
      <h2>🎉 Puzzle Completed!</h2>
      <h3>Your Score: {puzzleScore} / {puzzleQuestions.length}</h3>

      <button onClick={() => {
        setPuzzleQuestion(0);
        setPuzzleScore(0);
        setPuzzleFinished(false);
      }}>
        🔄 Restart Puzzles
      </button>
    </>
  ) : (
    <>
      <h3>
        Question {puzzleQuestion + 1} / {puzzleQuestions.length}
      </h3>

      <h2>{puzzleQuestions[puzzleQuestion].question}</h2>

      {puzzleQuestions[puzzleQuestion].options.map((option, index) => (
        <button
          key={index}
          onClick={() => handlePuzzleAnswer(option)}
        >
          {option}
        </button>
      ))}
    </>
  )}
</div>   
</div>
    </div>
)}
{activePage === "ai" && (
  <div className="dashboard-page">
    <p className="welcome">LIFEHUB INTELLIGENCE</p>
    <h1>AI Assistant ✨</h1>
    <p className="subtitle">
      Your personal assistant for everyday questions.
    </p>

   <div className="card">
  <h3>Welcome to LIFEHUB AI</h3>
<div className="ai-chat-actions">
  <button
    onClick={exportChat}
    className="export-chat-btn"
  >
    📥 Export Chat
  </button>

  <button
    className="clear-chat-btn"
    onClick={() => setAiMessages([
      {
        role: "assistant",
        text: "Hi! Welcome to LIFEHUB AI. How can I help you today?"
      }
    ])}
  >
    🗑️ Clear Chat
    </button>

  <button
  className="new-chat-btn"
  onClick={() => {
    setAiMessages([
      {
        role: "assistant",
        text: "Hi! Welcome to LIFEHUB AI. How can I help you today?"
      }
    ]);
    setAiInput("");
    setAiSearch("");
  }}
>
  ➕ New Chat
</button>
</div>

  <p>How can I help you today?</p>
      <div className="ai-suggestions">
  <button onClick={() => setAiInput("Help me create a study plan")}>
    📚 Study Help
  </button>
  

  <button onClick={() => setAiInput("Help me plan my goals")}>
    🎯 Goal Planning
  </button>

  <button onClick={() => setAiInput("Suggest some business ideas")}>
    💡 Business Ideas
  </button>

  <button onClick={() => setAiInput("Give me career guidance")}>
    🚀 Career Guidance
  </button>
  <button onClick={() => setAiInput("Help me manage my money")}>
  💰 Money Management
</button>
</div>
<div className="ai-search">
  <input
  type="text"
  value={aiSearch}
  onChange={(e) => setAiSearch(e.target.value)}
  placeholder="🔍 Search chat messages..."
/>
</div>

     <div className="ai-chat-messages" ref={chatMessagesRef}>
  {aiMessages
  .filter(message =>
    message.text.toLowerCase().includes(aiSearch.toLowerCase())
  )
  .map((message, index) => (
    <div className={`ai-message ${message.role}`} key={index}>
      <strong>
        {message.role === "user" ? "You" : "LIFEHUB AI"}
      </strong>
      <p>{message.text}</p>
    {message.time && (
  <small className="message-time">{message.time}</small>
)}  
    </div>
  ))}
  {isTyping && (
  <div className="ai-message assistant">
    <strong>LIFEHUB AI</strong>
    <div className="typing-dots">
  <span></span>
  <span></span>
  <span></span>
</div>
  </div>
)}
</div>

<form
 className="ai-chat-form"
  onSubmit={(e) => {
    e.preventDefault();
    handleAISend();
  }}
>
<input
  className="ai-chat-input"
  type="text"
  value={aiInput}
  onChange={(e) => setAiInput(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAISend();
    }
  }}
  placeholder="Ask me anything..."
/>  

  <button type="submit" className="ai-send-btn">
  ➤ Send
</button>
</form>
    </div>
  </div>
)}
       {activePage === "money" && (
  <div className="dashboard-page">
    <p className="welcome">LIFEHUB FINANCE</p>
    <h1>Money Manager 💰</h1>
    <p className="subtitle">Track your income and expenses.</p>

    <div className="card">
      <h3>Monthly Budget (₹)</h3>
      <input
        type="number"
        value={monthlyBudget}
        onChange={e => setMonthlyBudget(Number(e.target.value))}
      />
    </div>

    <div className="card">
      <h3>Add Transaction</h3>

      <form onSubmit={e => {
        e.preventDefault();
        if (!moneyTitle.trim() || Number(moneyAmount) <= 0) return;

        setMoneyEntries([...moneyEntries, {
          id: Date.now(),
          title: moneyTitle,
          amount: Number(moneyAmount),
          type: moneyType
        }]);

        setMoneyTitle('');
        setMoneyAmount('');
      }}>
        <input
          placeholder="Transaction name"
          value={moneyTitle}
          onChange={e => setMoneyTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount ₹"
          value={moneyAmount}
          onChange={e => setMoneyAmount(e.target.value)}
        />

        <select
          value={moneyType}
          onChange={e => setMoneyType(e.target.value)}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <button type="submit">+ Add Transaction</button>
      </form>
    </div>

    <div className="dashboard-stats">
      <div className="card">
        <h3>Total Income</h3>
        <h2>₹{moneyEntries.filter(x => x.type === 'income').reduce((a, x) => a + x.amount, 0)}</h2>
      </div>

      <div className="card">
        <h3>Total Expenses</h3>
        <h2>₹{moneyEntries.filter(x => x.type === 'expense').reduce((a, x) => a + x.amount, 0)}</h2>
      </div>

      <div className="card">
        <h3>Balance</h3>
        <h2>₹{moneyEntries.reduce((a, x) => a + (x.type === 'income' ? x.amount : -x.amount), 0)}</h2>
      </div>
    </div>

    <div className="card">
      <h3>Transactions</h3>
      {moneyEntries.map(item => (
        <div className="task-item" key={item.id}>
          <span>{item.title} — ₹{item.amount} ({item.type})</span>
          <button
            className="delete-btn"
            onClick={() => setMoneyEntries(moneyEntries.filter(x => x.id !== item.id))}
          >
            Delete
          </button>
        </div>
      ))}
      {moneyEntries.length === 0 && <p>No transactions yet.</p>}
    </div>
  </div>
)} 
         {activePage === "daily" && (
          
              
    <>
        <header>
          <div>
            <p className="welcome">YOUR PERSONAL SPACE</p>
            <h1>Daily Life Manager</h1>
            <p className="subtitle">Organize your day. Get things done.</p>
          </div>
          <div className="profile">S</div>
        </header>

        <section className="hero">
          <p>DAILY PRODUCTIVITY</p>
          <h2>Small steps.<br />Big achievements.</h2>
          <p>Keep your tasks, notes and habits organized.</p>
        </section>

        <h2 className="section-title">My Tasks</h2>
        <section className="card">
          <form onSubmit={addTask}>
            <input value={newTask}
              onChange={e => setNewTask(e.target.value)}
              placeholder="Enter a new task..." />
            <button type="submit">+ Add Task</button>
          </form>
          <p className="subtitle">
            {tasks.filter(t => t.completed).length} completed / {tasks.length} total
          </p>
          <div className="task-list">
            {tasks.map(task => (
              <div className="task-item" key={task.id}>
                <label>
                  <input type="checkbox" checked={task.completed}
                    onChange={() => toggleTask(task.id)} />
                  <span className={task.completed ? 'done' : ''}>{task.title}</span>
                </label>
                <button className="delete-btn" onClick={() => deleteTask(task.id)}>Delete</button>
              </div>
            ))}
          </div>
        </section>

        <h2 className="section-title" style={{ marginTop: 40 }}>My Notes</h2>
        <section className="card notes-card">
          <form onSubmit={saveNote} className="notes-form">
            <input value={title} onChange={e => setTitle(e.target.value)}
              placeholder="Note title..." />
            <textarea value={content} onChange={e => setContent(e.target.value)}
              placeholder="Write your note here..." rows="5" />
            <button type="submit">{editId !== null ? 'Update Note' : '+ Save Note'}</button>
          </form>
          <input className="note-search" value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search your notes..." />
          <div className="notes-grid">
            {filteredNotes.map(note => (
              <div className="note-item" key={note.id}>
                <h3>{note.title}</h3>
                <p>{note.content}</p>
                <div>
                  <button onClick={() => editNote(note)}>Edit</button>
                  <button onClick={() => deleteNote(note.id)}>Delete</button>
                </div>
              </div>
            ))}
            {filteredNotes.length === 0 && <p className="subtitle">No notes found.</p>}
          </div>
        </section>

        <h2 className="section-title" style={{ marginTop: 40 }}>Habit Tracker</h2>
        <section className="card">
          <form onSubmit={addHabit}>
            <input value={newHabit}
              onChange={e => setNewHabit(e.target.value)}
              placeholder="Enter a daily habit..." />
            <button type="submit">+ Add Habit</button>
          </form>

          <div className="habit-progress">
            <div className="habit-progress-info">
              <strong>Today's Progress</strong>
              <strong>{progress}%</strong>
            </div>
            <div className="habit-progress-track">
              <div className="habit-progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <p className="subtitle">{completedHabits} of {habits.length} habits completed</p>
          </div>

          <div className="habit-list">
            {habits.map(habit => (
              <div className="habit-item" key={habit.id}>
                <label>
                  <input type="checkbox" checked={habit.completed}
                    onChange={() => toggleHabit(habit.id)} />
                  <span className={habit.completed ? 'done' : ''}>{habit.name}</span>
                </label>
                <button className="delete-btn" onClick={() => deleteHabit(habit.id)}>
                  Delete
                </button>
              </div>
            ))}
            {habits.length === 0 && (
              <p className="subtitle">No habits yet. Add your first habit!</p>
            )}
          </div>
               </section>
        </>
        )}

        {activePage === "calendar" && <Calendar />}
        {activePage === "business" && (
  <div className="dashboard-page">
    <p className="welcome">LIFEHUB WORKSPACE</p>
    <h1>Business Studio 🚀</h1>
    <p className="subtitle">Plan your ideas and build your future.</p>
    <div className="dashboard-stats">
  <div className="card">
    <h3>Total Ideas</h3>
    <h2>{businessIdeas.length}</h2>
  </div>

  <div className="card">
    <h3>Total Projects</h3>
    <h2>{businessProjects.length}</h2>
  </div>

  <div className="card">
    <h3>Completed Goals</h3>
    <h2>{businessGoals.filter(g => g.completed).length}</h2>
  </div>
</div>
    <div className="card">
  <h3>💡 My Business Ideas</h3>

  <form onSubmit={e => {
    e.preventDefault();

    if (!newIdea.trim()) return;

    setBusinessIdeas([
      ...businessIdeas,
      { id: Date.now(), title: newIdea }
    ]);

    setNewIdea('');
  }}>
    <input
      type="text"
      placeholder="Enter your business idea..."
      value={newIdea}
      onChange={e => setNewIdea(e.target.value)}
    />

    <button type="submit">+ Add Idea</button>
  </form>

  {businessIdeas.map(idea => (
    <div className="task-item" key={idea.id}>
      <span>{idea.title}</span>

      <button
        className="delete-btn"
        onClick={() => setBusinessIdeas(
          businessIdeas.filter(x => x.id !== idea.id)
        )}
      >
        Delete
      </button>
    </div>
  ))}

  {businessIdeas.length === 0 && <p>No ideas added yet.</p>}
</div>
<div className="card">
  <h3>📋 Project Planner</h3>
  <div className="card">
  <h3>🎯 Business Goal Tracker</h3>

  <form onSubmit={e => {
    e.preventDefault();
    if (!goalTitle.trim() || !goalDate) return;

    setBusinessGoals([
      ...businessGoals,
      {
        id: Date.now(),
        title: goalTitle,
        date: goalDate,
        completed: false
      }
    ]);

    setGoalTitle('');
    setGoalDate('');
  }}>
    <input
      placeholder="Enter your goal..."
      value={goalTitle}
      onChange={e => setGoalTitle(e.target.value)}
    />

    <input
      type="date"
      value={goalDate}
      onChange={e => setGoalDate(e.target.value)}
    />

    <button type="submit">+ Add Goal</button>
  </form>

  {businessGoals.map(goal => (
    <div className="task-item" key={goal.id}>
      <div>
        <strong>{goal.title}</strong>
        <p>Target: {goal.date}</p>
        <p>Status: {goal.completed ? 'Completed' : 'In Progress'}</p>
      </div>

      <button onClick={() =>
        setBusinessGoals(businessGoals.map(x =>
          x.id === goal.id ? { ...x, completed: !x.completed } : x
        ))
      }>
        {goal.completed ? 'Undo' : 'Complete'}
      </button>

      <button
        className="delete-btn"
        onClick={() => setBusinessGoals(
          businessGoals.filter(x => x.id !== goal.id)
        )}
      >
        Delete
      </button>
    </div>
  ))}

  {businessGoals.length === 0 && <p>No goals added yet.</p>}
</div>

  <form onSubmit={e => {
    e.preventDefault();

    if (!projectName.trim()) return;

    setBusinessProjects([
      ...businessProjects,
      {
        id: Date.now(),
        name: projectName,
        description: projectDescription,
        status: projectStatus
      }
    ]);

    setProjectName('');
    setProjectDescription('');
    setProjectStatus('Planning');
  }}>
    <input
      placeholder="Project name"
      value={projectName}
      onChange={e => setProjectName(e.target.value)}
    />

    <input
      placeholder="Project description"
      value={projectDescription}
      onChange={e => setProjectDescription(e.target.value)}
    />

    <select
      value={projectStatus}
      onChange={e => setProjectStatus(e.target.value)}
    >
      <option value="Planning">Planning</option>
      <option value="In Progress">In Progress</option>
      <option value="Completed">Completed</option>
    </select>

    <button type="submit">+ Add Project</button>
  </form>

  {businessProjects.map(project => (
    <div className="task-item" key={project.id}>
      <div>
        <strong>{project.name}</strong>
        <p>{project.description}</p>
        <small>Status: {project.status}</small>
      </div>

      <button
        className="delete-btn"
        onClick={() => setBusinessProjects(
          businessProjects.filter(x => x.id !== project.id)
        )}
      >
        Delete
      </button>
    </div>
  ))}

  {businessProjects.length === 0 && <p>No projects yet.</p>}
</div>

    <div className="dashboard-stats">
      <div className="card">
        <h3>Business Ideas</h3>
        <h2>💡</h2>
        <p>Save creative ideas</p>
      </div>

      <div className="card">
        <h3>Project Planning</h3>
        <h2>📋</h2>
        <p>Organize your projects</p>
      </div>

      <div className="card">
        <h3>Goal Tracking</h3>
        <h2>🎯</h2>
        <p>Track your progress</p>
      </div>
    </div>
  </div>
)}
      </main>
    </div>
  )
}

export default App
