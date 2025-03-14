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

import { AddIssue } from "@/components/ui/adaptiveElements/dialog";

export default function Issues() {
  const { config } = useConfig();
  const fetchIssues = async () => {
    try {
      const res = await fetch(`/api/issues/get-all-issues?id=${config?.id}`);
      console.log(res);
      if (!res.ok) {
        throw new Error("Failed to fetch issues");
      }
      const data = await res.json();
      console.log("all issues", data);
      // Order data.issues by issueDate in descending order
      data.issues.sort((a, b) => new Date(b.issueDate) - new Date(a.issueDate));

      setIssues(data.issues);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch the list of all the issues raised in the Airport
  useEffect(() => {
    const interval = setInterval(fetchIssues, 3000);
    return () => clearInterval(interval);
  }, []);

  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  return (
    <main className="overflow-hidden flex flex-col items-center w-full">
      <section className="w-3/4 flex flex-col gap-4">
        <AddIssue onIssueAdded={fetchIssues} />
        <Card>
          <CardHeader className="pb-2">
            <div className="flex">
              <CardTitle>
                <p className="flex text-3xl font-bold pl-1 max-lg:text-2xl max-lg:py-1">
                  Issues
                </p>
              </CardTitle>
              <AddIssue onIssueAdded={fetchIssues} />
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <Table>
                <TableCaption>
                  A list of all the issues raised in the Airport
                </TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px]">Issue ID</TableHead>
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
                        <TableCell className="font-medium">
                          {issue.issueId}
                        </TableCell>
                        <TableCell>{issue.issueType}</TableCell>
                        <TableCell>{issue.issueDesc}</TableCell>
                        <TableCell>{issue.zoneN}</TableCell>
                        <TableCell>
                          {new Date(issue.issueDate).toLocaleString()}
                        </TableCell>
                        <TableCell className="m-0">
                          {issue.alert === true ? (
                            <Button className="max-lg:hidden px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-opacity-80">
                              Active
                            </Button>
                          ) : (
                            <EmergencyAlertDialog
                              issueId={issue.issueId}
                              issueType={issue.issueType}
                              issueZoneN={issue.zoneN}
                              onSubmitAlert={fetchIssues}
                            />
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
    </main>
  );
}
