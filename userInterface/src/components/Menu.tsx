
"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar } from "@/components/ui/avatar";
import { AppSidebar } from "@/components/app-sidebar";
import { Home, Map, Info, AlertCircle } from "lucide-react";

const Dashboard = () => {
  const [selected, setSelected] = useState("Home");

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white p-5 flex flex-col">
        <h2 className="text-xl font-bold text-yellow-400">Newcastle Airport</h2>
        <Separator className="my-3 border-gray-700" />
        <nav className="flex flex-col space-y-3">
          <Button
            variant={selected === "Home" ? "default" : "ghost"}
            className="justify-start"
            onClick={() => setSelected("Home")}
          >
            <Home className="mr-2 h-5 w-5" />
            Home
          </Button>
          <Button
            variant={selected === "Flight" ? "default" : "ghost"}
            className="justify-start"
            onClick={() => setSelected("Flight")}
          >
            <Info className="mr-2 h-5 w-5" />
            Flight info
          </Button>
          <Button
            variant={selected === "Map" ? "default" : "ghost"}
            className="justify-start"
            onClick={() => setSelected("Map")}
          >
            <Map className="mr-2 h-5 w-5" />
            Map
          </Button>
          <Button
            variant={selected === "Report" ? "default" : "ghost"}
            className="justify-start"
            onClick={() => setSelected("Report")}
          >
            <AlertCircle className="mr-2 h-5 w-5" />
            Report accident
          </Button>
        </nav>
        <div className="mt-auto">
          <Separator className="my-3 border-gray-700" />
          <Button variant="ghost" className="justify-start w-full">
            Settings
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 bg-gray-100">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-700">Dashboard</h2>
          <Avatar className="h-10 w-10">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="User"
            />
          </Avatar>
        </div>

        <div className="grid grid-cols-2 gap-6 mt-6">
          {/* Flight Info */}
          <Card className="bg-white shadow-md rounded-lg p-4">
            <CardHeader>
              <CardTitle>RyanAir</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center">
                <div className="text-center">
                  <h3 className="text-3xl font-bold">EWK</h3>
                  <p className="text-sm text-gray-500">New York</p>
                </div>
                <span className="text-2xl">✈️</span>
                <div className="text-center">
                  <h3 className="text-3xl font-bold">MAN</h3>
                  <p className="text-sm text-gray-500">Manchester</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm text-center mt-3">
                7:00am — 10:08am
              </p>
              <p className="text-gray-600 text-sm text-center">
                1x Small Bag | 1x Luggage
              </p>
              <p className="text-gray-600 text-sm text-center mt-2 font-semibold">
                Gate: _ (available 4 hours before flight)
              </p>
              <p className="text-gray-600 text-sm text-center">
                Terminal: 7
              </p>
            </CardContent>
          </Card>

          {/* Map Section */}
          <Card className="bg-white shadow-md rounded-lg p-4">
            <CardHeader>
              <CardTitle>Find Nearest</CardTitle>
            </CardHeader>
            <CardContent>
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/OpenStreetMap_logo.svg/800px-OpenStreetMap_logo.svg.png"
                alt="Map"
                className="rounded-md w-full"
              />
              <div className="flex justify-around mt-3 text-sm text-blue-600">
                <a href="#">Cafe</a> | <a href="#">Toilet</a> |{" "}
                <a href="#">Taxi</a> | <a href="#">Info Desk</a> |{" "}
                <a href="#">Gate</a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
