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

export default function Overview() {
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
    const fetchDataStaff = async () => {
      try {
        const response = await fetch("/api/get-info/all-staff-locations", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
        });
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000); //   5s referesh
    return () => clearInterval(interval);
  }, []);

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
