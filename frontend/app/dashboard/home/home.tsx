"use client";
import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

interface FetchedData {
  visitors: number;
  passengers: number;
  luggage: number;
  staff: number;
  temperatures: {
    zone: string;
    temp: number;
    humidity: number;
    pressure: number;
  }[];
}

export default function Overview() {
  // State to hold fetched API data before updating main state
  const [fetchedData, setFetchedData] = useState<FetchedData | null>(null);
  const [data, setData] = useState({
    visitors: 0,
    passengers: 0,
    luggage: 0,
    staff: 0,
    temperatures: Array(6).fill({
      zone: "",
      temp: 0,
      humidity: 0,
      pressure: 0,
    }),
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch staff data
        const staffRes = await fetch("/api/get-info/all-staff-locations", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
        });
        console.log("Staff response:", staffRes);
        const staffData = await staffRes.json();
        console.log("Staff responsej jj:", staffData);
        console.log("staff length:", staffData.allStaffsLocations.length);

        // Fetch passenger data
        const passengerRes = await fetch(
          "/api/get-info/all-passengers-locations",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
          },
        );

        const passengerData = await passengerRes.json();

        // Fetch luggage data
        const luggageRes = await fetch("/api/get-info/all-luggages-locations", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
        });

        const luggageData = await luggageRes.json();

        // // Fetch visitor data
        // const visitorRes = await fetch("/api/get-info/all-visitors-locations", {
        //   method: "GET",
        //   headers: {
        //     "Content-Type": "application/json",
        //   },
        //   credentials: "include",
        // });
        //
        // const visitorData = await visitorRes.json();

        // Fetch temperature data
        const tempRes = await fetch("/api/get-info/latest-temps-by-zone", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
        });
        const tempData = await tempRes.json();

        console.log("Staff data:", staffData);
        console.log("Passenger data:", passengerData);
        console.log("Luggage data:", luggageData);
        // console.log("Visitor data:", visitorData);

        // Merge data properly instead of overwriting
        // Store the fetched data separately
        setFetchedData({
          visitors: 10,
          passengers: passengerData.allPassengersLocations.length,
          luggage: luggageData.allLuggagesLocations.length,
          staff: staffData.allStaffsLocations.length,
          temperatures: tempData.temperatures || [],
        });
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000); //   5s referesh
    return () => clearInterval(interval);
  }, []); // Only run on mount

  useEffect(() => {
    if (fetchedData) {
      console.log("🚀 Updating State with:", fetchedData);

      setData((prevData) => {
        console.log("🔄 Previous State:", prevData);
        const newState = {
          ...prevData,
          ...fetchedData, // Apply updates
        };
        console.log("✅ New State:", newState);
        return newState;
      });
    }
  }, [fetchedData]);

  const barChartData = {
    labels: ["Passengers", "Luggage"],
    datasets: [
      {
        label: "Throughput",
        data: [data.passengers, data.luggage],
        backgroundColor: ["#3b82f6", "#f97316"],
      },
    ],
  };

  return (
    <div className="w-4/5 grid grid-cols-4 gap-6 p-8 my-auto pt-5">
      <Card>
        <CardHeader>
          <CardTitle>Visitors</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">{data.visitors}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Passengers</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">{data.passengers}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Luggage</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">{data.luggage}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Staff</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">{data.staff}</p>
        </CardContent>
      </Card>

      <Card className="col-span-2">
        <CardHeader>
          <CardTitle>Zone Data</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Zone</TableHead>
                <TableHead>Temperature (°C)</TableHead>
                <TableHead>Humidity (%)</TableHead>
                <TableHead>Pressure (hPa)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.temperatures.map((zone, index) => (
                <TableRow key={index}>
                  <TableCell>{zone.zone}</TableCell>
                  <TableCell>{zone.temp}°C</TableCell>
                  <TableCell>{zone.humidity}%</TableCell>
                  <TableCell>{zone.pressure} hPa</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="col-span-2">
        <CardHeader>
          <CardTitle>Luggage to Passengers Throughput</CardTitle>
        </CardHeader>
        <CardContent>
          <Bar data={barChartData} />
        </CardContent>
      </Card>
    </div>
  );
}
