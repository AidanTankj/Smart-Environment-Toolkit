import { ArrowLeftCircleIcon } from "lucide-react";
import React, { JSX } from "react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const menuItems = [
  { label: "Home", isActive: false },
  { label: "Flight info", isActive: true },
  { label: "Map", isActive: false },
  { label: "Report accident", isActive: false },
];

export const FlightInfoPage = (): JSX.Element => {
  return (
    <div className="bg-white flex flex-row justify-center w-full">
      <div className="bg-white w-[1440px] h-[816px] relative">
        {/* Sidebar */}
        <div className="absolute w-[382px] h-[784px] top-4 left-4">
          <div className="relative w-[368px] h-[784px] bg-[#050023] rounded-[28px]">
            <Button
              variant="default"
              size="icon"
              className="absolute w-[60px] h-[60px] top-2.5 left-2.5 bg-white rounded-[29px] hover:bg-white/90"
            >
              <ArrowLeftCircleIcon className="w-6 h-6 text-black" />
            </Button>

            <div className="absolute top-[110px] left-[138px] font-semibold text-white text-4xl">
              Menu
            </div>

            <nav className="absolute top-[200px] left-0 w-full">
              {menuItems.map((item) => (
                <div
                  key={item.label}
                  className={`px-8 py-3 text-[26px] font-semibold ${
                    item.isActive
                      ? "bg-[#130049] text-white"
                      : "text-[#ffffff80]"
                  } ${item.isActive ? "rounded-[18px] mx-3.5" : ""}`}
                >
                  {item.label}
                </div>
              ))}
            </nav>

            <div className="absolute bottom-8 left-8 w-[300px] flex justify-between items-center">
              <span className="text-[26px] font-light text-[#ffffff80]">
                Settings
              </span>
              <span className="text-lg font-light text-[#ffffff80]">
                Privacy Policy
              </span>
            </div>
          </div>
        </div>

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
            <div className="flex justify-between mb-16">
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

            <div className="flex justify-around mt-8">
              <div className="space-y-2">
                <div className="flex justify-between gap-20">
                  <span className="text-[21px] text-[#050024]">Scheduled:</span>
                  <span className="text-[21px] text-[#050024]">7:00am</span>
                </div>
                <div className="flex justify-between gap-20">
                  <span className="text-[21px] text-[#050024]">Actual:</span>
                  <span className="text-[21px] text-[#050024]">7:21am</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between gap-20">
                  <span className="text-[21px] text-[#050024]">Scheduled:</span>
                  <span className="text-[21px] text-[#050024]">10:08am</span>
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

            <div className="text-2xl font-semibold text-[#050024] text-center mt-8">
              Gate: 76A
            </div>

            <div className="absolute bottom-7 space-y-2">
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
          <CardContent className="p-7 space-y-8">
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
