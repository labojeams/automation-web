import {
  LayoutDashboard, FlaskConical, FileSearch, BarChart3,
  ClipboardList, BookOpen, BookPlus, Cpu, Globe
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar,
} from "@/components/ui/sidebar";

const items = [
  { title: "平台概览", url: "/dashboard", icon: LayoutDashboard },
  { title: "测试集与执行", url: "/dashboard/test-sets", icon: FlaskConical },
  { title: "需求解析", url: "/dashboard/requirements", icon: FileSearch },
  { title: "测试分析", url: "/dashboard/analysis", icon: BarChart3 },
  { title: "测试用例", url: "/dashboard/test-cases", icon: ClipboardList },
  { title: "知识浏览", url: "/dashboard/knowledge-browse", icon: BookOpen },
  { title: "知识录入", url: "/dashboard/knowledge-entry", icon: BookPlus },
  { title: "自动化总览", url: "/dashboard/automation", icon: Cpu },
  { title: "HTTP工作室", url: "/dashboard/http-studio", icon: Globe },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/dashboard"}
                      className="hover:bg-sidebar-accent/50"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                    >
                      <item.icon className="mr-2 h-4 w-4 shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
