import { ArrowLeftCircleIcon } from "lucide-react";
import React, { JSX } from "react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import SideBar from "@/components/sideBar";

const menuItems = [
  { label: "Home", isActive: false },
  { label: "Flight info", isActive: true },
  { label: "Map", isActive: false },
  { label: "Report accident", isActive: false },
];

const isLoggedIn = true;
const activePage = 2;

export default function FlightInfoPage(){
  return (
    <div className="bg-white flex flex-row justify-center w-full">
      <div className="bg-white w-[1440px] h-[816px] relative">
        {/* Sidebar */}
        <SideBar isLoggedIn={isLoggedIn} activePage={2}/>

        {/* Header */}
        <div className="absolute top-[35px] left-[432px] flex items-center justify-between w-[992px]">
          <h1 className="text-[38px]">
            <span className="font-bold text-[#fdbb30]">Newcastle </span>
            <span className="font-medium text-[#fdbb30]">Airport</span>
          </h1>

          <div className="flex items-center gap-4">
            <span className="font-medium text-[26px] text-[#050024]">
              Olivia Mercer
            </span>
            <Avatar className="w-[68px] h-[68px]">
              <AvatarImage
                src="https://c.animaapp.com/vV1ygYKR/img/rectangle-12@2x.png"
                alt="Profile"
              />
            </Avatar>
          </div>
        </div>

        <div className="absolute top-[155px] left-[432px] text-[21px] text-[#00000080]">
          Flight details:
        </div>

        {/* Flight Route Card */}
        <Card className="absolute w-[1020px] h-[318px] top-[190px] left-[404px] rounded-[28px] [background:linear-gradient(180deg,rgba(197,202,233,0.4)_31.47%,rgba(253,187,48,0.4)_87.49%)]">
          <CardContent className="p-7 relative">
            <div className="flex justify-between mb-5">
              <span className="text-[21px] text-[#050024]">RyanAir</span>
              <span className="text-[21px] text-[#050024]">Flight: QF 444</span>
            </div>

            <div className="flex justify-around items-center">
              <div className="text-center">
                <h2 className="text-[52px] font-semibold text-[#050024]">
                  EWK
                </h2>
                <p className="text-2xl text-[#050024]">New York</p>
              </div>

              <Separator
                orientation="vertical"
                className="h-full bg-[#050024]"
              />

              <div className="text-center">
                <h2 className="text-[52px] font-semibold text-[#050024]">
                  MAN
                </h2>
                <p className="text-2xl text-[#050024]">Manchester</p>
              </div>
            </div>

            <div className="flex justify-between mt-8">
              <div className="space-y-2">
                <div className="flex justify-between gap-20">
                  <span className="text-[21px] mr-10 text-[#050024]">Scheduled:</span>
                  <span className="text-[21px] ml-10  text-[#050024]"> </span>
                  <span className="text-[21px] ml-9  text-[#050024]">7:00am</span>
                </div>
                <div className="flex justify-between gap-20">
                  <span className="text-[21px] text-[#050024]">Actual:</span>
                  <span className="text-[21px] text-[#050024]">7:21am</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between gap-20">
                  <span className="text-[21px] mr-10 text-[#050024]">Scheduled:</span>
                  <span className="text-[21px] ml-10  text-[#050024]"> </span>
                  <span className="text-[21px] ml-9 text-[#050024]">10:08am</span>
                </div>
                <div className="flex justify-between gap-20">
                  <span className="text-[21px] text-[#050024]">Estimated:</span>
                  <span className="text-[21px] text-[#050024]">10:00am</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Gate Info Card */}
        <Card className="absolute w-[500px] h-[272px] top-[528px] left-[404px] bg-[#eeeff8] rounded-[28px]">
          <CardContent className="p-7 relative">
            <div className="space-y-2">
              <div className="text-[21px] text-[#050024]">Terminal:</div>
              <div className="text-[21px] font-semibold text-[#050024]">7</div>
            </div>

            <div className="text-2xl font-semibold text-[#050024] text-center m-8">
              Gate: 76A
            </div>

            <div className="relative bottom-7 space-y-2">
              <div className="flex justify-between">
                <span className="text-[21px] font-medium text-[#050024]">
                  Gate Opens:
                </span>
                <span className="text-[21px] font-semibold text-[#050024]">
                  6:00am
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[21px] font-medium text-[#050024]">
                  Closes:
                </span>
                <span className="text-[21px] font-semibold text-[#050024]">
                  6:50am
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Flight Details Card */}
        <Card className="absolute w-[500px] h-[272px] top-[528px] left-[924px] bg-[#feebc180] rounded-[28px]">
          <CardContent className="p-7 space-y-4">
            <div>
              <div className="text-[21px] font-medium text-[#050024]">
                Flight distance:
              </div>
              <div className="text-[21px] font-semibold text-[#050024]">
                3,967 km
              </div>
            </div>

            <div>
              <div className="text-[21px] font-medium text-[#050024]">
                Average flight time:
              </div>
              <div className="text-[21px] font-semibold text-[#050024]">
                05:38
              </div>
            </div>

            <div>
              <div className="text-[21px] font-medium text-[#050024]">
                Baggage
              </div>
              <div className="text-[21px] font-semibold text-[#050024]">
                1x Small Bag 1x Luggage
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
