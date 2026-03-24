import { Outlet, useNavigate } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { LogOut, User, Settings, Sun } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";

const MainLayout = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleSignOut = () => {
    setOpen(false);
    navigate("/");
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <div className="flex flex-1 flex-col">
          <header className="flex h-12 items-center justify-between border-b bg-card px-4">
            <div className="flex items-center">
              <SidebarTrigger />
              <span className="ml-3 text-sm font-medium text-muted-foreground">AI Test Platform V1</span>
            </div>
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <button className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground hover:opacity-90 transition-opacity">
                  <User className="h-4 w-4" />
                </button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-56 p-0">
                <div className="flex items-center gap-3 px-4 py-3">
                  <Avatar className="h-9 w-9">
                    <AvatarFallback className="bg-primary text-primary-foreground text-sm">U</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-foreground">用户</span>
                    <span className="text-xs text-muted-foreground">user@example.com</span>
                  </div>
                </div>
                <Separator />
                <div className="py-1">
                  <button className="flex w-full items-center gap-2.5 px-4 py-2 text-sm text-foreground hover:bg-accent transition-colors">
                    <User className="h-4 w-4 text-muted-foreground" /> Profile
                  </button>
                  <button className="flex w-full items-center gap-2.5 px-4 py-2 text-sm text-foreground hover:bg-accent transition-colors">
                    <Settings className="h-4 w-4 text-muted-foreground" /> Settings
                  </button>
                  <button className="flex w-full items-center gap-2.5 px-4 py-2 text-sm text-foreground hover:bg-accent transition-colors">
                    <Sun className="h-4 w-4 text-muted-foreground" /> Appearance
                  </button>
                </div>
                <Separator />
                <div className="py-1">
                  <button
                    onClick={handleSignOut}
                    className="flex w-full items-center gap-2.5 px-4 py-2 text-sm text-foreground hover:bg-accent transition-colors"
                  >
                    <LogOut className="h-4 w-4 text-muted-foreground" /> Sign out
                  </button>
                </div>
              </PopoverContent>
            </Popover>
          </header>
          <main className="flex-1 overflow-y-auto bg-background p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default MainLayout;
