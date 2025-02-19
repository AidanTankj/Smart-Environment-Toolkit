"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const ZONES = ["Zone 1", "Zone 2", "Zone 3", "Zone 4", "Zone 5", "Zone 6"];

export default function ZoneStatistics() {
  const [fetchedData, setFetchedData] = useState<any | null>(null); // Temporary storage before updating the main state
  const [values, setValues] = useState<any[]>([]); // Store combined data for rendering
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    async function fetchData() {
      try {
        const baseUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

        // Fetch data from all endpoints
        const [response1, response2, response3, response4] = await Promise.all([
          fetch(`${baseUrl}/api/get-info/all-passengers-locations`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }),
          fetch(`${baseUrl}/api/get-info/all-staff-locations`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }),
          fetch(`${baseUrl}/api/get-info/all-luggages-locations`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }),
          fetch(`${baseUrl}/api/get-info/latest-temps-by-zone`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }),
        ]);

        const parseJSON = async (response: Response) => {
          try {
            return await response.json();
          } catch (error) {
            console.error("Invalid JSON response:", error);
            return {}; // Return empty object to avoid undefined errors
          }
        };

        const [passengers, staff, luggage, temperature] = await Promise.all([
          parseJSON(response1),
          parseJSON(response2),
          parseJSON(response3),
          parseJSON(response4),
        ]);

        console.log("single temp", temperature);

        // Store fetched data separately before updating state
        setFetchedData({
          passengers: Array.isArray(passengers?.allPassengersLocations)
            ? passengers.allPassengersLocations
            : [],
          staff: Array.isArray(staff?.allStaffsLocations)
            ? staff.allStaffsLocations
            : [],
          luggage: Array.isArray(luggage?.allLuggagesLocations)
            ? luggage.allLuggagesLocations
            : [],
          temperature: Array.isArray(temperature?.values) // ✅ Fix: Access `values`
            ? temperature.values
            : [],
        });
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An unknown error occurred",
        );
      } finally {
        setLoading(false);
      }
    }

    fetchData(); // Fetch the data when the component mounts
    const interval = setInterval(fetchData, 5000); // Refresh every 5s
    return () => clearInterval(interval);
  }, []); // Runs only on mount

  useEffect(() => {
    if (fetchedData) {
      console.log("🚀 Updating State with MAP TABLLEEE:", fetchedData);

      const quadrantData = Array.from({ length: 6 }, (_, index) => {
        const zoneString = (1 + index).toString(); // Ensure it's compared as a string

        return {
          passenger:
            fetchedData.passengers.filter((p) => p.zoneN === zoneString)
              .length || 0,
          staff:
            fetchedData.staff.filter((s) => s.zoneN === zoneString).length || 0,
          luggage:
            fetchedData.luggage.filter((l) => l.zoneN === zoneString).length ||
            0,
          temperature:
            fetchedData.temperature.find((t) => t.zoneN === zoneString)?.temp ||
            0, // Find the temperature for the zone
        };
      });

      console.log("✅ Final Quadrant Data:", quadrantData);
      setValues(quadrantData);
    }
  }, [fetchedData]);

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Zone Statistics</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Zone</TableHead>
              <TableHead>Passengers</TableHead>
              <TableHead>Staff</TableHead>
              <TableHead>Luggage</TableHead>
              <TableHead>Temperature (°C)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center">
                  Loading...
                </TableCell>
              </TableRow>
            ) : (
              values.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item.passenger}</TableCell>
                  <TableCell>{item.staff}</TableCell>
                  <TableCell>{item.luggage}</TableCell>
                  <TableCell>{item.temperature}°C</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
