"use client";

import {
  LayoutDashboard,
  ShieldCheck,
  History,
  BookOpen,
  Sparkles,
  MessageSquareQuote,
  FileCheck2,
  CalendarCheck2,
  ArrowLeft,
  LogOut,
  Lock,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@/src/components/ui/app-1-utils/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar";
import type { AdminUserData } from "@/src/components/AdminAuthModal";

export type AdminTab =
  | "overview"
  | "admins"
  | "audit-logs"
  | "curriculum"
  | "custom-content"
  | "notes"
  | "tests"
  | "planner";

interface App1SidebarProps {
  activeTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  adminUser?: AdminUserData | null;
  onReturnToStudent?: () => void;
  onSignOutAdmin?: () => void;
}

const NAV_ITEMS: { id: AdminTab; label: string; icon: React.ElementType; badge?: string }[] = [
  { id: "overview", label: "Executive Overview", icon: LayoutDashboard },
  { id: "admins", label: "Authorized Admins", icon: ShieldCheck, badge: "Firebase" },
  { id: "audit-logs", label: "Student Audit Trail", icon: History },
  { id: "curriculum", label: "Curriculum Matrix", icon: BookOpen },
  { id: "custom-content", label: "Custom & AI Lessons", icon: Sparkles },
  { id: "notes", label: "Educator Notes", icon: MessageSquareQuote },
  { id: "tests", label: "Test Analytics", icon: FileCheck2 },
  { id: "planner", label: "Schedule & Planner", icon: CalendarCheck2 },
];

export function App1Sidebar({
  activeTab,
  onSelectTab,
  adminUser,
  onReturnToStudent,
  onSignOutAdmin,
}: App1SidebarProps) {
  const email = adminUser?.email || "joelndri146@gmail.com";
  const initials = email.slice(0, 2).toUpperCase();

  return (
    <Sidebar className="bg-black text-zinc-100 border-r border-zinc-800/90">
      <SidebarHeader className="border-b border-zinc-800/90 bg-zinc-950/60 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-700/80 text-emerald-400 flex items-center justify-center font-bold shadow-inner">
            <Lock className="w-4 h-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-xs tracking-wider uppercase text-zinc-400">
              Admin Portal
            </p>
            <p className="font-semibold text-sm text-white truncate">
              Marie’s Study Tracker
            </p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="p-3 space-y-4">
        <div>
          <p className="px-2 pb-2 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
            Monitoring & Controls
          </p>
          <SidebarMenu className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <SidebarMenuItem key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all text-left ${
                      isActive
                        ? "bg-zinc-900 text-white font-semibold border-l-2 border-emerald-500 shadow-sm"
                        : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/60"
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-emerald-400" : "text-zinc-400"}`} />
                    <span className="truncate flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded font-mono bg-zinc-800 text-emerald-400 border border-zinc-700/80">
                        {item.badge}
                      </span>
                    )}
                  </button>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </div>

        <div className="pt-2 border-t border-zinc-900">
          <p className="px-2 pb-2 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
            Navigation
          </p>
          <SidebarMenu className="space-y-1">
            {onReturnToStudent && (
              <SidebarMenuItem>
                <button
                  type="button"
                  onClick={onReturnToStudent}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-zinc-400 hover:text-white hover:bg-zinc-900/60 transition-all text-left"
                >
                  <ArrowLeft className="w-4 h-4 text-zinc-400 shrink-0" />
                  <span className="truncate">Exit to Study App</span>
                </button>
              </SidebarMenuItem>
            )}
          </SidebarMenu>
        </div>
      </SidebarContent>

      <SidebarFooter className="border-t border-zinc-800/90 bg-zinc-950/80 p-3 space-y-2">
        <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl bg-zinc-900/80 border border-zinc-800/80">
          <Avatar className="size-8 rounded-lg border border-zinc-700">
            {adminUser?.photoURL && <AvatarImage src={adminUser.photoURL} alt={email} />}
            <AvatarFallback className="bg-zinc-800 text-emerald-400 font-mono text-xs">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-white truncate">
              {adminUser?.displayName || email.split("@")[0]}
            </p>
            <p className="text-[10px] font-mono text-zinc-400 truncate">
              {email}
            </p>
          </div>
          <span className="text-[9px] px-1.5 py-0.5 rounded font-mono uppercase font-bold bg-emerald-950/80 text-emerald-400 border border-emerald-800/60 shrink-0">
            {adminUser?.isSuperadmin ? "Super" : "Admin"}
          </span>
        </div>

        {onSignOutAdmin && (
          <button
            type="button"
            onClick={onSignOutAdmin}
            className="w-full flex items-center justify-center gap-2 py-1.5 text-[11px] font-medium text-zinc-400 hover:text-rose-400 hover:bg-zinc-900 rounded-lg transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out Admin</span>
          </button>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
