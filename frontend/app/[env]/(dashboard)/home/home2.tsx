"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomeOverview() {
  return (
    <div className="w-4/5 grid grid-cols-2 gap-6 p-8 my-auto pt-5 max-lg:grid-cols-1 max-lg:w-[100%] max-lg:mt-4 max-lg:p-4">
      

      <Card className="col-span-1">
        <CardHeader>
          <CardTitle>Announcements</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Add your announcements content here */}
          <p>This is where announcements will be displayed.</p>
        </CardContent>
      </Card>

      <div className="col-span-1 flex flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Passengers</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Add passengers data here */}
            <p>Passengers data will be displayed here.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Avg Temp</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Add average temperature data here */}
            <p>Average temperature data will be displayed here.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}