"use client";
import React, { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { UploadFile } from "@/components/ui/dialog";
import { EntitiesTable, MapTable } from "./settingstables";
import AlertsTable from "./settingstables";
import { Switch } from "@/components/ui/switch";
import UploadCSV from "./UploadCSV";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";
import ColorPicker from "@/components/ui/color-wheel";

const formSchema = z.object({
  name: z
    .string()
    .min(1, {
      message: "Name must be a valid string",
    })
    .max(30, {
      message: "Name must be between 1 and 30 characters",
    }),
  highlightColor: z.string(),
  picoLinked: z.boolean().default(false),
  securityEnabled: z.boolean().default(false),
  qrUrl: z.string().url({ message: "Invalid URL format" }).optional(),
  mapData: z
    .array(
      z.object({
        id: z.number(),
        zone1: z.string().optional(),
        zone2: z.string().optional(),
        zone3: z.string().optional(),
        zone4: z.string().optional(),
        zone5: z.string().optional(),
        zone6: z.string().optional(),
      }),
    )
    .refine(
      (data) => {
        if (!data || data.length === 0) {
          return false;
        }
        return data.every((row) => {
          return Object.values(row).every(
            (value) => value !== undefined && value !== null && value !== "",
          );
        });
      },
      { message: "All map data rows must be filled." },
    ),
  entitiesData: z
    .array(
      z.object({
        id: z.number(),
        types: z.string().optional(),
        permission: z.number().optional(),
        // Add other entity properties as needed
      }),
    )
    .refine(
      (data) => {
        if (!data || data.length === 0) {
          return false;
        }
        return data.every((row) => {
          return Object.values(row).every(
            (value) => value !== undefined && value !== null && value !== "",
          );
        });
      },
      { message: "All entities data rows must be filled." },
    ),

  alertsData: z
    .array(
      z.object({
        id: z.number(),
        alertName: z.string().optional(),
        message: z.string().optional(),
        ledColor: z.string().optional(),
        sound: z.boolean().optional(),
        receiver: z.string().optional(),
        // Add other alert properties as needed
      }),
    )
    .refine(
      (data) => {
        if (!data || data.length === 0) {
          return false;
        }
        return data.every((row) => {
          return Object.values(row).every(
            (value) => value !== undefined && value !== null && value !== "",
          );
        });
      },
      { message: "All alerts data rows must be filled." },
    ),
});

type FormValues = z.infer<typeof formSchema>;

interface MapTableRowData {
  id: number;
  zone1: string;
  zone2: string;
  zone3: string;
  zone4: string;
  zone5: string;
  zone6: string;
}

interface TableRowData {
  id: number;
  alertName: string;
  message: string;
  ledColor: string;
  sound: boolean;
  receiver: string;
}

interface EntitiesTableRowData {
  id: number;
  types: string;
  permission: number;
}

interface CreateProps {
  closeDialog: () => void;
}

export default function Create({ closeDialog }: CreateProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      picoLinked: false,
      securityEnabled: false,
      qrUrl: "",
      mapData: [],
      entitiesData: [],
      alertsData: [],
    },
  });

  const submitButtonRef = useRef<HTMLButtonElement>(null);

  const handleButtonClick = async () => {
    await form.trigger(); // Manually trigger validation

    if (Object.keys(form.formState.errors).length > 0) {
      // Check for errors
      toast("Please fill in all blanks", {
        description: "Please correct the errors in the form.",
      });
    } else {
      // If no errors, proceed with onSubmit or any other logic
      form.handleSubmit(async (data: FormValues) => {
        onSubmit(data);
      })(); // Manually call onSubmit with current values
    }
  };

  const onSubmit = async (data: FormValues) => {
    try {
      const response = await fetch("api/environment/new", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          zoneNames: data.mapData.map((row) => Object.values(row).join(",")),
          mapImageUrl: "https://example.com/map.jpg",
          labelPico: data.picoLinked,
          entityTypes: data.entitiesData.map((row) =>
            Object.values(row).join(","),
          ),
          emergencyTypes: data.alertsData.map((row) => ({
            label: row.alertName,
            message: row.message,
            colour: row.ledColor || "255 0 0",
            lightOn: row.sound ?? false,
            soundOn: row.sound ?? false,
            receiver: row.receiver,
          })),
          qrCodeUrl: data.qrUrl,
          isVoiceRecognitionActive: data.securityEnabled,
          isActive: true,
        }),
      });
      console.log(data);

      if (response.ok) {
        console.log("Environment created successfully");
      } else {
        console.error("Failed to create environment");
      }
    } catch (error) {
      console.error("Error creating environment:", error);
    }
  };

  const [selectedColor, setSelectedColor] = useState('#000000');

  const handleColorSelection = (color: string) => {
    setSelectedColor(color);
  };


  const handleMapDataChange = (data: MapTableRowData[]) => {
    form.setValue("mapData", data);
  };

  const handleEntitiesDataChange = (data: EntitiesTableRowData[]) => {
    form.setValue("entitiesData", data);
  };

  const handleAlertsDataChange = (data: TableRowData[]) => {
    form.setValue("alertsData", data);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="mx-auto border p-6 text-black"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <div>
              <Label htmlFor="nameInput" className="text-md">
                Environment Name:
              </Label>
              <FormItem>
                <FormControl>
                  <Input
                    type="text"
                    id="nameInput"
                    placeholder="Enter environment name"
                    {...field}
                    className="p-2 border-black border-t-0 border-r-0 border-l-0 rounded w-[60%] rounded-none mb-4"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            </div>
          )}
        />

        <div className="mb-8">
          <h2 className="mb-3 underline">Map</h2>
          <UploadCSV/>
        </div>

        <div className="mb-8">
          <h2 className="mb-3 underline">Upload your database</h2>
          <UploadFile />
          <FormField
            control={form.control}
            name="mapData"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <MapTable onDataChange={handleMapDataChange} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="mb-8">
          <h2 className="underline">Entities</h2>
          <FormField
            control={form.control}
            name="entitiesData"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <EntitiesTable onDataChange={handleEntitiesDataChange} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="mb-8">
          <h2 className="underline">Emergency Alerts</h2>
          <FormField
            control={form.control}
            name="alertsData"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <AlertsTable onDataChange={handleAlertsDataChange} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="highlightColor"
          render={({ field }) => (
            <div className="mb-8">
              <h2 className="underline">Pico Information</h2>
              <span className="mr-4" style={{color:selectedColor}}>Environment color</span>
              <FormControl>
                <ColorPicker onColorChange={handleColorSelection} />
              </FormControl>
            </div>
          )}
        />

        <FormField
          control={form.control}
          name="picoLinked"
          render={({ field }) => (
            <div className="mb-8">
              <h2 className="underline">Pico Information</h2>
              <span className="mr-4">Link Pico to User?</span>
              <FormControl>
                <Switch
                  className="relative data-[state=unchecked]:bg-red-500 data-[state=checked]:bg-green-500 top-0.5 border-white"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
            </div>
          )}
        />

        <FormField
          control={form.control}
          name="securityEnabled"
          render={({ field }) => (
            <div className="mb-8">
              <h2 className="mb-3 underline">Security</h2>
              <span className="mr-4">Enable Security?</span>
              <FormControl>
                <Switch
                  className="relative data-[state=unchecked]:bg-red-500 data-[state=checked]:bg-green-500 top-0.5 border-white"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
            </div>
          )}
        />

        <FormField
          control={form.control}
          name="qrUrl"
          render={({ field }) => (
            <div className="mb-8">
              <h2 className="underline">QR Code</h2>
              <Label htmlFor="qrInput" className="text-xs">
                URL:
              </Label>
              <FormItem>
                <FormControl>
                  <Input
                    type="text"
                    id="qrInput"
                    placeholder="Enter QR URL"
                    {...field}
                    className="border-t-0 border-r-0 border-l-0 rounded w-[60%] rounded-none"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            </div>
          )}
        />

        <div className="mt-10 flex">
          <button
            ref={submitButtonRef}
            type="button"
            onClick={handleButtonClick}
            className="flex px-7 ml-auto rounded border-white-600 cursor-pointer transition-all border duration-300 hover:border-gray-700 hover:shadow-md border-2 p-2"
          >
            <span>Create Environment</span>
          </button>
        </div>
      </form>
    </Form>
  );
}
