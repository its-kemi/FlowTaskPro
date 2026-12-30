import {
  Inbox, Sun, CalendarDays, FolderKanban, CheckCircle2,
  Timer, Settings, CircleHelp, Sparkles, Zap
} from "lucide-react";

const menuItems = [
  { label: "Inbox", icon: Inbox },
  { label: "My Day", icon: Sun },
  { label: "Upcoming", icon: CalendarDays },
  { label: "Projects", icon: FolderKanban },
  { label: "Completed", icon: CheckCircle2 },
  { label: "Focus Timer", icon: Timer },
];

export default function Sidebar({ activeItem = "Inbox", onNavigate }) {
  return (
    <aside className="flex h-full w-full flex-col glass-sidebar border-r border-[var(--border)] p-5">
      <div className="mb-9 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)] text-white shadow-lg shadow-emerald-900/15">
          <CheckCircle2 size={23} />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight">FlowTask <span className="text-[var(--accent)]">Pro</span></h1>
          <p className="text-xs text-[var(--text-secondary)]">Organize your life</p>
        </div>
      </div>

      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
        Workspace
      </p>

      <nav className="flex flex-col gap-1">
        {menuItems.map(({ label, icon: Icon }) => (
          <button
            key={label}
            onClick={() => onNavigate?.(label)}
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
              activeItem === label
                ? "bg-[var(--accent-soft)] font-semibold text-[var(--accent)]"
                : "text-[var(--text-secondary)] hover:bg-[var(--surface-elevated)] hover:text-[var(--accent)]"
            }`}
          >
            <Icon size={19} />
            {label}
          </button>
        ))}
      </nav>

      <div className="mb-3 mt-9 px-3 text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
        Preferences
      </div>

      <button onClick={() => onNavigate?.("Settings")} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-[var(--text-secondary)] hover:bg-[var(--surface-elevated)]">
        <Settings size={19} /> Settings
      </button>
      <button onClick={() => onNavigate?.("Help & Support")} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-[var(--text-secondary)] hover:bg-[var(--surface-elevated)]">
        <CircleHelp size={19} /> Help & Support
      </button>

      <div className="mt-auto rounded-2xl border border-[var(--border)] bg-white/75 p-4 shadow-[var(--card-shadow)] backdrop-blur-xl">
        <div className="mb-3 flex items-center gap-2 text-[var(--accent)]">
          <Sparkles size={18} />
          <span className="text-sm font-semibold">FlowTask Pro</span>
        </div>
        <p className="mb-4 text-xs leading-5 text-[var(--text-secondary)]">
          Unlock your productivity with more powerful tools.
        </p>
        <button onClick={() => onNavigate?.("Upgrade to Pro")} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-3 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-900/10 transition hover:bg-[var(--accent)]">
          <Zap size={16} /> Upgrade to Pro
        </button>
      </div>
    </aside>
  );
}




