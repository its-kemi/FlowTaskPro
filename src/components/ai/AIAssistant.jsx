import {
  Sparkles, WandSparkles, CalendarDays, ListTree,
  Lightbulb, TrendingUp, Send, Bot
} from "lucide-react";

const tools = [
  { title: "AI Task Generator", description: "Create tasks from your goals", icon: WandSparkles },
  { title: "AI Daily Planner", description: "Plan your perfect day", icon: CalendarDays },
  { title: "Task Breakdown", description: "Split big goals into steps", icon: ListTree },
  { title: "Productivity Tips", description: "Improve your daily workflow", icon: Lightbulb },
  { title: "Progress Summary", description: "Review your achievements", icon: TrendingUp },
];

export default function AIAssistant() {
  return (
    <aside className="flex h-full min-h-[700px] flex-col glass-sidebar border-l border-[var(--border)] p-5">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
          <Sparkles size={23} />
        </div>
        <div>
          <h2 className="font-bold">FlowTask AI</h2>
          <p className="text-xs text-[var(--text-secondary)]">Your productivity partner</p>
        </div>
        <span className="ml-auto rounded-full bg-[var(--accent-soft)] px-2 py-1 text-xs text-[var(--accent)]">
          Beta
        </span>
      </div>

      <div className="mb-6 glass-card rounded-2xl p-4">
        <div className="mb-3 flex items-center gap-2 text-[var(--accent)]">
          <Bot size={20} />
          <span className="text-sm font-semibold">Hello! I'm FlowTask AI</span>
        </div>
        <p className="text-sm leading-6 text-[var(--text-secondary)]">
          I'm here to help you organize your tasks, plan your day,
          and reach your goals with less stress.
        </p>
      </div>

      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold">AI Productivity Tools</h3>
        <Sparkles size={16} className="text-[var(--accent)]" />
      </div>

      <div className="flex flex-col gap-2">
        {tools.map(({ title, description, icon: Icon }) => (
          <button
            key={title}
            className="flex items-center gap-3 glass-card rounded-xl p-3 text-left transition hover:border-[var(--primary)] hover:bg-[var(--surface-elevated)]"
          >
            <div className="rounded-lg bg-[var(--accent-soft)] p-2 text-[var(--accent)]">
              <Icon size={18} />
            </div>
            <div>
              <p className="text-sm font-medium">{title}</p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">{description}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-6">
        <h3 className="mb-3 text-sm font-semibold">Suggested Prompts</h3>
        <div className="flex flex-wrap gap-2">
          {["Plan my day", "Improve focus", "Break down a goal"].map((prompt) => (
            <button
              key={prompt}
              className="rounded-full border border-[var(--border)] px-3 py-2 text-xs text-[var(--text-secondary)] transition hover:border-[var(--primary)] hover:text-[var(--accent)]"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto pt-6">
        <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
          <input
            type="text"
            placeholder="Ask FlowTask AI..."
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--text-secondary)]"
          />
          <button
            aria-label="Send message"
            className="rounded-lg emerald-button p-2 hover:bg-[var(--accent)]"
          >
            <Send size={17} />
          </button>
        </div>
        <p className="mt-2 text-center text-xs text-[var(--text-secondary)]">
          AI responses will be connected securely later.
        </p>
      </div>
    </aside>
  );
}

