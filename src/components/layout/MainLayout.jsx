import { useState } from "react";
import { X } from "lucide-react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import AIAssistant from "../ai/AIAssistant";

export default function MainLayout({ children, activeItem = "Inbox", onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--text-primary)]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)_340px]">

        <div className="hidden lg:block">
          <Sidebar activeItem={activeItem} onNavigate={onNavigate} />
        </div>

        {menuOpen && (
          <div className="fixed inset-0 z-50 bg-emerald-950/20 backdrop-blur-sm lg:hidden">
            <div className="h-full w-[270px] max-w-[85vw]">
              <Sidebar
                activeItem={activeItem}
                onNavigate={(item) => {
                  onNavigate?.(item);
                  setMenuOpen(false);
                }}
              />
            </div>
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute right-5 top-5 rounded-lg bg-[var(--surface)] p-2"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>
        )}

        <div className="min-w-0">
          <Header
            onMenuClick={() => setMenuOpen(true)}
            onAIClick={() => setAiOpen(true)}
          />
          <main className="min-w-0 p-5 md:p-8">
            {children}
          </main>
        </div>

        <div className="hidden xl:block">
          <AIAssistant />
        </div>
      </div>

      {aiOpen && (
        <div className="fixed inset-0 z-50 bg-emerald-950/20 backdrop-blur-sm xl:hidden">
          <div className="absolute right-0 top-0 h-full w-[360px] max-w-[90vw] overflow-y-auto">
            <AIAssistant />
          </div>
          <button
            onClick={() => setAiOpen(false)}
            className="absolute left-3 top-3 rounded-lg bg-[var(--surface)] p-2"
            aria-label="Close AI assistant"
          >
            <X size={20} />
          </button>
        </div>
      )}
    </div>
  );
}

