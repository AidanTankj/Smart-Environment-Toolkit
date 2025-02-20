
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"; import {
  Dialog,
  DialogContent,
  DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  NavigationMenu, NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import React from "react";
const menuItems = [

  { label: "Home", active: true },
  { label: "Flight info", active: false },
  { label: "Map", active: false },
  { label: "Report accident", active: false },
];

const footerItems = [
  { label: "Settings", className: "text-[26px]" },
  { label: "Privacy Policy", className: "text-lg ml-12" },
];
export default function PrivacyPolicyPop() {
  return (

    <Dialog defaultOpen>
      <DialogContent className="w-[960px] h-[1728px] bg-white rounded-[28px] p-8">
        <DialogHeader>
          <DialogTitle className="[font-family: 'Gilroy-Bold', Helvetica] text-[#14004a] text-4x1 text-center">
            Privacy Policy
          </DialogTitle>
        </DialogHeader>
        <div className="mt-8 [font-family: 'Gilroy-Regular', Helvetica] text-[#050024] text-[21px] space-y-4">
          <p>
            We may collect information about you in a variety of ways. <br />
            The information we may collect on the Site includes:
          </p>
          {/* Privacy policy content */}
          <p>
            Personal Data:
            <br />
            Personally identifiable information, such as your name, email address, phone number, and demographic information, when you voluntarily provide it to us when registering or using our services.
          </p>
          <p>
            Location Data:
            <br />
            We may collect information about your device's location if you permit it through your device settings. We use this data to provide location-based services such as navigation assistance within the airport, real-time flight updates, and localised promotions.
          </p>
          <p>
            Usage Data: 
            <br />
            We may collect information automatically when you visit the Site, including your IP address, browser type, operating system, access times, and pages viewed. We may also collect information about the actions you take when using the Site, such as clicks, scrolling, and search queries.
          </p>
          <p>
            Cookies and Tracking Technologies: 
            <br />
            We may use cookies, web beacons, tracking pixels, and other tracking technologies to collect data to improve your experience on our Site.
          </p>
          <p>
            We use the information we collect for purposes including:
            <br />
            <ul>
              <li>To provide, operate, and maintain the Site</li>
              <li>To improve, personalise, and expand our services</li>
            </ul>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}