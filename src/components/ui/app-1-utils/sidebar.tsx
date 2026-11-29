"use client";

import * as React from "react";
import { Menu } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { Button } from "@/src/components/ui/button";

const SidebarContext = React.createContext<{
  open: boolean;
  setOpen: (open: boolean) => void;
  toggleSidebar: () => void;
}>({
  open: true,
  setOpen: () => {},
  toggleSidebar: () => {},
});

export function SidebarProvider({ children, defaultOpen = true }: { children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = React.useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : defaultOpen,
  );
  const toggleSidebar = React.useCallback(() => setOpen((o) => !o), []);

  return (
    <SidebarContext.Provider value={{ open, setOpen, toggleSidebar }}>
      <div className="flex min-h-screen w-full bg-background text-foreground overflow-x-hidden">
        {children}
      </div>
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  return React.useContext(SidebarContext);
}

export function Sidebar({ children, className }: { children: React.ReactNode; className?: string }) {
  const { open, setOpen } = useSidebar();
  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          onClick={() => setOpen(false)}
          className="md:hidden fixed inset-0 z-40 bg-black/70 backdrop-blur-xs"
        />
      )}
      <aside
        className={cn(
          "flex flex-col border-r bg-card transition-all duration-300 shrink-0",
          open
            ? "fixed inset-y-0 left-0 z-50 w-64 shadow-2xl md:relative md:inset-auto md:z-20 md:shadow-none"
            : "hidden md:flex md:w-16 md:overflow-hidden",
          className,
        )}
      >
        {children}
      </aside>
    </>
  );
}

export function SidebarHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("flex items-center h-16 px-4 border-b", className)}>{children}</div>;
}

export function SidebarContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("flex-1 overflow-y-auto p-4 space-y-4", className)}>{children}</div>;
}

export function SidebarFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("p-4 border-t", className)}>{children}</div>;
}

export function SidebarInset({ children, className }: { children: React.ReactNode; className?: string }) {
  return <main className={cn("flex flex-col flex-1 min-w-0 bg-background", className)}>{children}</main>;
}

export function SidebarTrigger({ className, ...props }: React.ComponentProps<typeof Button>) {
  const { toggleSidebar } = useSidebar();
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleSidebar}
      className={cn("h-9 w-9", className)}
      {...props}
    >
      <Menu className="h-5 w-5" />
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  );
}

export function SidebarMenu({ children, className }: { children: React.ReactNode; className?: string }) {
  return <ul className={cn("space-y-1", className)}>{children}</ul>;
}

export function SidebarMenuItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return <li className={cn("", className)}>{children}</li>;
}

export function SidebarMenuButton({
  children,
  className,
  active,
  ...props
}: React.ComponentProps<typeof Button> & { active?: boolean }) {
  return (
    <Button
      variant={active ? "secondary" : "ghost"}
      className={cn("w-full justify-start gap-3 px-3 py-2 text-sm font-medium", active && "bg-secondary font-semibold", className)}
      {...props}
    >
      {children}
    </Button>
  );
}
