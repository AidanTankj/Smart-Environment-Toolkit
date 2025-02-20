"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const ZONES = ["Zone 1", "Zone 2", "Zone 3", "Zone 4", "Zone 5", "Zone 6"];

export default function ZoneStatistics() {
  const [visitors, setVisitors] = useState<number[]>([]);
  const [luggage, setLuggage] = useState<number[]>([]);
  const [staff, setStaff] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  // Function to fetch data from each API
  const fetchData = async () => {
    try {
      const [visitorsRes, luggageRes, staffRes] = await Promise.all([
        fetch("/api/visitors").then((res) => res.json()),
        fetch("/api/luggage").then((res) => res.json()),
        fetch("/api/staff").then((res) => res.json()),
      ]);

      // Assuming API returns an array of numbers (1 for each zone)
      setVisitors(visitorsRes.data || []);
      setLuggage(luggageRes.data || []);
      setStaff(staffRes.data || []);

      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(); // Fetch on mount

    const interval = setInterval(() => {
      fetchData(); // Refresh every 3 seconds
    }, 3000);

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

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
              <TableHead>Visitors</TableHead>
              <TableHead>Luggage</TableHead>
              <TableHead>Staff</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center">
                  Loading...
                </TableCell>
              </TableRow>
            ) : (
              ZONES.map((zone, index) => (
                <TableRow key={index}>
                  <TableCell>{zone}</TableCell>
                  <TableCell>{visitors[index] ?? "N/A"}</TableCell>
                  <TableCell>{luggage[index] ?? "N/A"}</TableCell>
                  <TableCell>{staff[index] ?? "N/A"}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
