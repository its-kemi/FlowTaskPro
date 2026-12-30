import { Check, Trash2, CalendarDays, Circle } from "lucide-react";

export default function TaskItem({ task, onToggle, onDelete }) {
  const priorityColors = {
    High: "text-red-400 bg-red-400/10",
    Medium: "text-yellow-400 bg-yellow-400/10",
    Low: "text-emerald-400 bg-emerald-400/10",
  };

  return (
    <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
      <button
        onClick={() => onToggle(task.id)}
        aria-label="Toggle task completion"
        className={`shrink-0 rounded-full ${task.completed ? "bg-[var(--primary)] text-black" : "text-[var(--text-secondary)]"}`}
      >
        {task.completed ? <Check size={20} /> : <Circle size={20} />}
      </button>

      <div className="min-w-0 flex-1">
        <p className={`truncate text-sm font-medium ${task.completed ? "text-[var(--text-secondary)] line-through" : ""}`}>
          {task.title}
        </p>

        {task.description && (
          <p className="mt-1 truncate text-xs text-[var(--text-secondary)]">
            {task.description}
          </p>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2 py-1 text-xs ${priorityColors[task.priority] || priorityColors.Medium}`}>
            {task.priority}
          </span>

          {task.dueDate && (
            <span className="flex items-center gap-1 text-xs text-[var(--text-secondary)]">
              <CalendarDays size={13} />
              {task.dueDate}
            </span>
          )}
        </div>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
        className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-red-400/10 hover:text-red-400"
      >
        <Trash2 size={17} />
      </button>
    </div>
  );
}
