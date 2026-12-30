import { Search, Bell, ChevronDown, Menu, Sparkles } from "lucide-react";

export default function Header({ onMenuClick, onAIClick }) {
  return (
    <header className="flex min-h-[76px] items-center justify-between gap-3 border-b border-[var(--border)] bg-white/65 backdrop-blur-2xl px-4 md:px-8">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--surface)] lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={21} />
        </button>

        <div className="flex w-full max-w-md items-center gap-3 rounded-xl border border-[var(--border)] glass-card px-4 py-2.5">
          <Search size={18} className="shrink-0 text-[var(--text-secondary)]" />
          <input
            type="search"
            placeholder="Search tasks, projects..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)]"
          />
          <kbd className="hidden rounded border border-[var(--border)] px-2 py-1 text-xs text-[var(--text-secondary)] sm:block">
            Ctrl K
          </kbd>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <button
          onClick={onAIClick}
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5 text-[var(--accent)] hover:border-[var(--primary)] xl:hidden"
          aria-label="Open AI assistant"
          title="Open AI assistant"
        >
          <Sparkles size={19} />
        </button>

        <button
          className="relative rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5 text-[var(--text-secondary)] hover:text-[var(--accent)]"
          aria-label="Notifications"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[var(--accent)]" />
        </button>

        <button className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-[var(--surface)]">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent-soft)] text-sm font-bold text-[var(--accent)]">
            K
          </div>
          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold">My Profile</p>
            <p className="text-xs text-[var(--text-secondary)]">Free Plan</p>
          </div>
          <ChevronDown size={15} className="hidden text-[var(--text-secondary)] sm:block" />
        </button>
      </div>
    </header>
  );
}

