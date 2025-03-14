"use client";
import { EmergencyAlertDialog } from "@/components/ui/alert-dialog";
import { useConfig } from "@/lib/config";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Issues() {
  const { config } = useConfig();
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  
  // Form states
  const [issueDate, setIncidentDate] = useState("");
  const [issueType, setIssueType] = useState<number | null>(null);
  const [issueDesc, setIssueDesc] = useState("");
  const [emergencyTypes, setEmergencyTypes] = useState<EmergencyType[]>([]);

  interface EmergencyType {
    id: number;
    label: string;
  }

  // Fetch emergency labels for the active environment
  useEffect(() => {
    const fetchEmergencyTypes = async () => {
      try {
        const response = await fetch("/api/emergency");
        if (!response.ok) throw new Error("Failed to fetch emergency types");

        const data: EmergencyType[] = await response.json();
        console.log("Fetched emergency types:", data);
        setEmergencyTypes(data);
      } catch (err) {
        console.error("Error fetching emergency types:", err);
      }
    };

    fetchEmergencyTypes();
  }, []);

  const fetchIssues = async () => {
    try {
      const res = await fetch("/api/issues/get-all-issues");
      if (!res.ok) throw new Error("Failed to fetch issues");
      const data = await res.json();
      setIssues(data.issues);
    } catch (error) {
      console.error("Error fetching issues:", error);
    } finally {
      setLoading(false);
    }
  };

  // Set current date when clicking "Now"
  const handleSetCurrentDate = () => {
    const now = new Date().toISOString().slice(0, 16); // Format: YYYY-MM-DDTHH:mm
    setIncidentDate(now);
  };

  useEffect(() => {
    fetchIssues();
    const interval = setInterval(fetchIssues, 3000);
    return () => clearInterval(interval);
  }, []);

  // Handle issue submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!issueDate || !issueType || !issueDesc) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch("/api/issues/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          issueDate,
          issueType,
          issueDesc,
          zoneN: 1,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Issue submitted successfully!");
        setDialogOpen(false);
        fetchIssues();
      } else {
        alert(`Error: ${data.error}`);
      }
    } catch (error) {
      alert(`Error: ${error}`);
    }
  };

  return (
    <main className="overflow-hidden flex flex-col items-center w-full">
      <section className="w-3/4 flex flex-col gap-4 mt-10">
        <Card>
          <CardHeader className="pb-4">
            <div className="flex justify-between">
              <CardTitle>
                <p className="text-3xl font-bold text-black">Issues</p>
              </CardTitle>
              <Button onClick={() => setDialogOpen(true)}>Add Issue</Button>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <Table>
                <TableCaption>A list of all the issues raised in the Airport</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Issue ID</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Zone Number</TableHead>
                    <TableHead>Time & Date</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {issues.length > 0 ? (
                    issues.map((issue) => (
                      <TableRow key={issue.issueId}>
                        <TableCell className="font-medium">{issue.issueId}</TableCell>
                        <TableCell>{issue.issueType}</TableCell>
                        <TableCell>{issue.issueDesc}</TableCell>
                        <TableCell>{issue.zoneN}</TableCell>
                        <TableCell>{new Date(issue.issueDate).toLocaleString()}</TableCell>
                        <TableCell>
                          {issue.alert ? (
                            <Button className="bg-gray-500 text-white">Active</Button>
                          ) : (
                            <EmergencyAlertDialog issueId={issue.issueId} issueType={issue.issueType} issueZoneN={issue.zoneN} onSubmitAlert={fetchIssues} />
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center">
                        No issues reported.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </section>

      {/* Add Issue Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Issue</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            <div>
              <Label>Issue Type</Label>
              <Select onValueChange={(value) => setIssueType(parseInt(value, 10))}>
                <SelectTrigger className="w-72 h-[60px] bg-[#f3f3f3] rounded-[14px]">
                  <SelectValue placeholder="Choose from dropdown" />
                </SelectTrigger>
                <SelectContent>
                  {emergencyTypes.map(({ id, label }) => (
                    <SelectItem key={id} value={id.toString()}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Date and Time</Label>
              <Input type="datetime-local" value={issueDate} onChange={(e) => setIncidentDate(e.target.value)} />
              <Button onClick={handleSetCurrentDate}>Now</Button>
            </div>
            <div>
              <Label>Description</Label>
              <Input value={issueDesc} onChange={(e) => setIssueDesc(e.target.value)} placeholder="Enter issue description" />
            </div>
          </div>
          <Button onClick={handleSubmit}>Submit</Button>
        </DialogContent>
      </Dialog>
    </main>
  );
}
