import Image from "next/image";
import { ProfileForm, ProfileForm2, ProfileForm3 } from "@/components/ui/form";
import logo from "@/components/Aiport Logo2.svg";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { EmergencyAlertDialog } from "@/components/ui/alert-dialog";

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

export default function Issues() {
  return (
    <main className="overflow-hidden flex flex-col items-center w-full">
      <section className="w-2/3">
        <Card>
          <CardHeader>
            <CardTitle>Issues</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableCaption>
                A list of all the issues raised in the Airport
              </TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">Issue Id</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Zone Number</TableHead>
                  <TableHead>Time & Date</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">INV001</TableCell>
                  <TableCell>Paid</TableCell>
                  <TableCell>Credit Card</TableCell>
                  <TableCell>Credit Card</TableCell>
                  <TableCell>Credit Card</TableCell>
                  <TableCell><EmergencyAlertDialog /></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
