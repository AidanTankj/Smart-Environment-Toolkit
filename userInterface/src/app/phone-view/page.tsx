import { ArrowRight, Clock, Menu, Plane as PlaneIcon } from "lucide-react";
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function IphonePro() {
  return (
    <div className="bg-white flex flex-row justify-center w-full">
      <div className="bg-white overflow-hidden w-[393px] h-[2575px] relative">
        {/* Top Status Bar */}
        <div className="fixed w-[311px] h-4 top-[25px] left-[53px] flex justify-between items-center">
          <Clock className="h-4 w-4" />
          <div className="flex items-center space-x-2">
            <div className="signal-bars" />
            <div className="wifi-icon" />
            <div className="battery-indicator" />
          </div>
        </div>

        {/* Header Section */}
        <div className="flex justify-between items-center mt-[90px] mx-4">
          <img src="" alt="User Avatar" className="w-14 h-14 rounded-full" />
          <Button
            variant="default"
            size="icon"
            className="w-14 h-14 bg-[#14004a] rounded-full"
          >
            <Menu className="h-6 w-6 text-white" />
          </Button>
        </div>

        <div className="mt-[175px] mx-4">
          <h1 className="[font-family:'Gilroy-Medium',Helvetica] text-4xl text-[#050024]">
            Enjoy your flight, Olivia!
          </h1>
          <p className="mt-[284px] text-[17px] text-[#050024]">
            That is the time to pack your stuff, your flight is in
            <span className="font-medium">7 days</span>!
          </p>
        </div>

        {/* Ticket Card */}
        <Card className="mx-4 mt-[350px] h-[368px] rounded-[28px] [background:linear-gradient(180deg,rgba(253,187,48,0.3)_0%,rgba(197,202,233,0.3)_50%,rgba(253,187,48,0.3)_83.53%)]">
          <CardContent className="relative pt-16">
            <div className="flex justify-between items-center px-[63px]">
              <div className="text-center">
                <div className="text-[32px] font-semibold">EWK</div>
                <div className="text-[17px]">New York</div>
                <div className="mt-[55px] text-[17px]">7:00am</div>
              </div>

              <div className="bg-white rounded-full p-2">
                <PlaneIcon className="h-4 w-4" />
              </div>

              <div className="text-center">
                <div className="text-[32px] font-semibold">MAN</div>
                <div className="text-[17px]">Manchester</div>
                <div className="mt-[55px] text-[17px]">10:08am</div>
              </div>
            </div>
          </CardContent>
        </Card>


        {/* Search Section */}
        <div className="mt-[1484px] mx-4 space-y-4">
          <Input
            placeholder="What are you searching for?"
            className="h-14 bg-[#efefef] rounded-[97px]"
          />
          <div className="flex flex-wrap gap-2">
            {["Information desk", "Taxi", "Toilet", "Cafe"].map((item) => (<Button
            >
              key={item}
              variant="secondary"
              className="h-11 bg-[#£7£7£7] rounded-[125px]"
              {item}
            </Button>
            ))}
          </div>
        </div>

        {/* Report Section */}
        <div className="mt-[1693px] mx-4 bg-[#eeeff8] p-4"> #
          <h2 className="text-[28px] font-medium mb-6">
            Report an Issue Anonymously & Securely
          </h2>
          <p className="text-[17px] text-[#05002480] mb-8">
            If you have observed any issue that requires immediate attention, please use this Hotline Report to alert us.
          </p>
          <div className="space-y-4">
            <div className="relative">
              <Input
                placeholder="Date and time of Incident"
                className="h-14 pr-[102px]"
              />
              <Button className="absolute right-0 top-0 h-14 w-[102px] bg-[#14004a] rounded-r-[1000px]">
                Now
              </Button>
            </div>

            {/* Search Section */}
            <div className="mt-[148px] mx-4 space-y-4">
              <Input
                placeholder="What are you searching for?"
                className="h-14 bg-[#efefef] rounded-[97px]"
              />

              <div className="flex flex-wrap gap-2">
                {["Information desk", "Taxi", "Toilet", "Cafe"].map((item) => (
                  <Button
                    key={item}
                    variant="secondary"
                    className="h-11 bg-[#f7f7f7] rounded-[125px]"
                  >
                    {item}
                  </Button>
                ))}
              </div>
            </div>

            {/* Incident Report Section */}
            <Select>
              <SelectTrigger className="h-14">
                <SelectValue placeholder="Choose the type of Incident" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Incident Type 1</SelectItem>
                <SelectItem value="2">Incident Type 2</SelectItem>
              </SelectContent>
            </Select>

            <Textarea
              placeholder="Describe the situation in details"
              className="h-[215px] resize-none"
            />

            <Button className="h-[52px] bg-[#14004a] rounded-[17px]">
              Report
              <ArrowRight className="ml-2 h-6 w-6" />
            </Button>

            <p className="mt-12 text-[17px] text-[#05002480]">
              Your reports help maintain a secure and efficient airport environment.
            </p>

            <div className="mt-16">
              <div className="text-2xl">
                <span className="font-bold text-[#fdbb30]">Newcastle </span>
                <span className="font-medium text-[#fdbb30]">Airport</span>
                <span className="text-sm align-top ml-1 text-[#fdbb30]">®</span>
              </div>
              <div className="text-[17px] text-[#05002480]">Privacy Policy</div>
            </div>
          </div>
        </div>
        );
}
