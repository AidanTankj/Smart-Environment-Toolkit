import { ProfileForm4 } from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HeaderFadeDashboard } from "@/components/ui/header-fade";
import { CustomAlertDialog } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import Home from "./home/home2";
import Maps from "./maps/maps";
import Staff from "./staff/staff";
import Checkin from "./checkin/checkin";
import Issues from "./issues/issues";
import Graphs from "./graphs/graphs";
import Security from "./security/security"
import React from "react";
import DashboardClient from "../components/dashboardClient";
import Announcements from "./announcements/announcements";

export default function Page() {
  return (
    <DashboardClient
      pages={{
        home: <Home />,
        maps: <Maps />,
        staff: <Staff />,
        checkin: <Checkin />,
        issues: <Issues />,
        graphs: <Graphs />,
        security: <Security />,
        announcements: <Announcements />
      }}
    />
  );
}
