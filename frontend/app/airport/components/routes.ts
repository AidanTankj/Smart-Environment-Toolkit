import { Home, Ticket, Map, Users, AlertTriangle, Shield, ChartLine, Megaphone } from "lucide-react";

export const routes = [
  {
    title: "Home",
    page: "home",
    icon: Home
  },
  {
    title: "Check-in",
    page: "checkin",
    icon: Ticket
  },
  {
    title: "Map",
    page: "maps",
    icon: Map
  },
  {
    title: "Staff",
    page: "staff",
    icon: Users
  },
  {
    title: "Issues",
    page: "issues",
    icon: AlertTriangle
  },
  {
    title: "Announcements",
    page: "announcements",
    icon: Megaphone
  },
  {
    title: "Graphs",
    page: "graphs",
    icon: ChartLine
  },
  {
    title: "Security",
    page: "security",
    icon: Shield
  },
];
