import { useState } from "react";
import MainLayout from "./components/layout/MainLayout";
import AddTaskForm from "./components/tasks/AddTaskForm";
import TaskList from "./components/tasks/TaskList";
import Inbox from "./pages/Inbox";
import MyDay from "./pages/MyDay";
import Upcoming from "./pages/Upcoming";
import useTasks from "./hooks/useTasks";
import {
  CheckCircle2, Clock3, Target, TrendingUp, Plus,
  Flame, BarChart3, X
} from "lucide-react";

function App() {
  const [activeItem, setActiveItem] = useState("Inbox");
  const [showForm, setShowForm] = useState(false);

  const { tasks, addTask, deleteTask, toggleTask } = useTasks();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const productivity = totalTasks
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  const stats = [
    { title: "Total Tasks", value: totalTasks, note: "All your tasks", icon: CheckCircle2 },
    { title: "Completed", value: completedTasks, note: `${productivity}% completion`, icon: Target },
    { title: "In Progress", value: pendingTasks, note: "Keep going", icon: Clock3 },
    { title: "Productivity", value: `${productivity}%`, note: "Based on completed tasks", icon: TrendingUp },
  ];

  const visibleTasks = activeItem === "Completed"
    ? tasks.filter((task) => task.completed)
    : activeItem === "My Day"
      ? tasks.filter((task) => !task.dueDate || task.dueDate === new Date().toISOString().slice(0, 10))
      : activeItem === "Upcoming"
        ? tasks.filter((task) => task.dueDate && task.dueDate > new Date().toISOString().slice(0, 10))
        : tasks;

  return (
    <MainLayout activeItem={activeItem} onNavigate={setActiveItem}>
      <section className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-sm text-[var(--text-secondary)]">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long", year: "numeric", month: "long", day: "numeric"
            })}
          </p>
          <h1 className="text-2xl font-bold md:text-3xl">
            Welcome back, <span className="text-[var(--accent)]">Keemia</span>!
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Let's make today productive.
          </p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 rounded-xl emerald-button px-4 py-3 text-sm font-semibold transition hover:bg-[var(--accent)]"
        >
          <Plus size={18} /> Add New Task
        </button>
      </section>

      {showForm && (
        <div className="mb-8">
          <AddTaskForm
            onAdd={addTask}
            onClose={() => setShowForm(false)}
          />
        </div>
      )}

      <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {stats.map(({ title, value, note, icon: Icon }) => (
          <article key={title} className="glass-card rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm text-[var(--text-secondary)]">{title}</p>
              <div className="rounded-xl bg-[var(--accent-soft)] p-2 text-[var(--accent)]">
                <Icon size={20} />
              </div>
            </div>
            <h2 className="text-3xl font-bold">{value}</h2>
            <p className="mt-2 text-xs text-[var(--text-secondary)]">{note}</p>
          </article>
        ))}
      </section>

      <section className="mb-5 glass-card rounded-2xl p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold">My Tasks</h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Manage and organize your daily tasks
            </p>
          </div>
          <span className="rounded-lg bg-[var(--accent-soft)] px-3 py-1.5 text-xs text-[var(--accent)]">
            {activeItem}
          </span>
        </div>

        {activeItem === "Inbox" ? (
          <Inbox tasks={visibleTasks} onToggle={toggleTask} onDelete={deleteTask} />
        ) : activeItem === "My Day" ? (
          <MyDay tasks={visibleTasks} onToggle={toggleTask} onDelete={deleteTask} />
        ) : activeItem === "Upcoming" ? (
          <Upcoming tasks={visibleTasks} onToggle={toggleTask} onDelete={deleteTask} />
        ) : (
          <TaskList tasks={visibleTasks} onToggle={toggleTask} onDelete={deleteTask} />
        )}
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        <div className="glass-card rounded-2xl p-6">
          <div className="mb-5 flex items-center gap-2">
            <BarChart3 size={20} className="text-[var(--accent)]" />
            <h2 className="font-semibold">Productivity Overview</h2>
          </div>
          <div className="flex h-36 items-center justify-center rounded-xl border border-dashed border-[var(--border)] text-sm text-[var(--text-secondary)]">
            {completedTasks} of {totalTasks} tasks completed
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6">
          <div className="mb-5 flex items-center gap-2">
            <Flame size={20} className="text-[var(--accent)]" />
            <h2 className="font-semibold">Your Streak</h2>
          </div>
          <h3 className="text-4xl font-bold">0 Days</h3>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Your daily activity streak will be calculated in a future update.
          </p>
        </div>
      </section>
    </MainLayout>
  );
}

export default App;




