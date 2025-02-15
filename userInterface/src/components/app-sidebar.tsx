import { Calendar, Home, Inbox, Search, Settings } from "lucide-react"
import { Button } from "@/components/ui/button";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const menuItems = [
    { name: "Settings", icon: Settings },
  ];

  
// Menu items.
const items = [
  {
    title: "Home",
    url: "#",
    icon: Home,
  },
  {
    title: "Flight info",
    url: "#",
    icon: Inbox,
  },
  {
    title: "Map",
    url: "#",
    icon: Calendar,
  },
  {
    title: "Report accident",
    url: "#",
    icon: Search,
  },
]

export function AppSidebar() {
    return (
        <Sidebar className="h-screen w-64 rounded-2xl p-4 m-4 bg-gray-900 text-white shadow-lg">
            <SidebarHeader>
                <div className="flex justify-start mb-6">
                    <Button variant="outline" size="icon" className="rounded-full p-3">
                        <Home className="w-6 h-6 " />
                    </Button>
                </div>
                <h2 className="text-lg font-semibold text-center">Menu</h2>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {items.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild>
                                        <a href={item.url}>
                                            <item.icon />
                                            <span>{item.title}</span>
                                        </a>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>
                <div className="mt-auto">
                    {menuItems.map((item, index) => (
                        <li key={index} className="flex items-center gap-3 text-gray-400 hover:text-white cursor-pointer">
                            <item.icon className="w-5 h-5 text-white" />
                            <span>{item.name}</span>
                        </li>
                    ))}
                    <p className="text-xs text-gray-400 mt-4 text-center">
                        Privacy Policy
                    </p>
                </div>
            </SidebarFooter>
        </Sidebar>
    )
}
