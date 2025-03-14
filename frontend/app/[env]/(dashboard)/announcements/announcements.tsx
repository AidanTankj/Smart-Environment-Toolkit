"use client";
import { EmergencyAlertDialog } from "@/components/ui/alert-dialog";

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

import { AddIssue } from "@/components/ui/dialog";

interface Announcement {
  id: number;
  title: string;
  content: string;
  date: string; // Ensure this is formatted correctly
}


export default function Announcements() {
  const fetchAnnouncements = async () => {
    try {

      const baseUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

      const res = await fetch(`${baseUrl}/api/announcements/get-all`,{
        method: "GET",

      });
      console.log(res);
      if (!res.ok) {
        throw new Error("Failed to fetch announcements");
      }
      const data = await res.json();
      // Order data.announcements by issueDate in descending order
      //data.issues.sort((a, b) => new Date(b.issueDate) - new Date(a.issueDate));

      setAnnouncements(data.announcements);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Delete Announcement
  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this announcement?")) return;

    try {
      const response = await fetch("/api/announcements/delete", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      if (!response.ok) {
        throw new Error("Failed to delete announcement");
      }

      // ✅ Remove from UI immediately
      setAnnouncements((prev) => prev.filter((announcement) => announcement.id !== id));
    } catch (error) {
      console.error("Error deleting announcement:", error);
    }
  };

  // Fetch the list of all the issues raised in the Airport
  useEffect(() => {
    const interval = setInterval(fetchAnnouncements, 3000);
    return () => clearInterval(interval);
  }, []);

  //const [issues, setIssues] = useState([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  return (
    <main className="overflow-hidden flex flex-col items-center w-full">
      <section className="w-3/4 flex flex-col gap-4">
        <AddIssue onIssueAdded={fetchAnnouncements} />
        <Card>
          <CardHeader className="pb-2">
            <div className="flex">
              <CardTitle>
                <p className="flex text-3xl font-bold pl-1 max-lg:text-2xl max-lg:py-1">
                Announcements
                </p>
              </CardTitle>
              <AddIssue onIssueAdded={fetchAnnouncements} />
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <Table>
                <TableCaption>
                  A list of all the announcements in the envinronment
                </TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px]">Announcement ID</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Content</TableHead>
                    <TableHead>Time & Date</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {announcements?.length > 0 ? (
                    announcements.map((announcement) => (
                      <TableRow key={announcement.id}>
                        <TableCell className="font-medium">
                          {announcement.id}
                        </TableCell>
                        <TableCell>{announcement.title}</TableCell>
                        <TableCell>{announcement.content}</TableCell>
                        <TableCell>
                          {new Date(announcement.date).toLocaleString()}
                        </TableCell>
                        {/* ✅ Delete Button */}
                      <TableCell>
                        <Button
                          className="bg-red-600 text-white px-3 py-1 rounded-md"
                          onClick={() => handleDelete(announcement.id)}
                        >
                          Delete
                        </Button>
                      </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center">
                        No announcement published.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
