import React from "react";
import { FileText, Cpu, Activity } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
  activeTab: "upload" | "dashboard";
  onTabChange: (tab: "upload" | "dashboard") => void;
}

export function Layout({ children, activeTab, onTabChange }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
          <div className="flex items-center gap-2 text-brand-500">
            <Cpu size={22} strokeWidth={1.8} />
            <span className="font-semibold text-lg tracking-tight text-white">
              DocFlow <span className="text-brand-500">AI</span>
            </span>
          </div>
          <nav className="ml-8 flex gap-1">
            <TabBtn
              active={activeTab === "upload"}
              onClick={() => onTabChange("upload")}
              icon={<FileText size={15} />}
              label="Upload"
            />
            <TabBtn
              active={activeTab === "dashboard"}
              onClick={() => onTabChange("dashboard")}
              icon={<Activity size={15} />}
              label="Dashboard"
            />
          </nav>
        </div>
      </header>
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
        {children}
      </main>
      <footer className="border-t border-slate-800 text-center py-3 text-xs text-slate-600">
        DocFlow AI · AI-powered document processing
      </footer>
    </div>
  );
}

function TabBtn({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
        active
          ? "bg-brand-600 text-white"
          : "text-slate-400 hover:text-white hover:bg-slate-800"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
