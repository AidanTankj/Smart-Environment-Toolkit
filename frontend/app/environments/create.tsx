"use client";
import React, { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { UploadFile } from "@/components/ui/dialog";
import { EntitiesTable, MapTable } from "./settingstables";
import Image from "next/image";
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
  logoImage: z.string().optional(),
  backgroundImage: z.string().optional(),
  mapImage: z.string().optional(),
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
  entitiesData: z.array(
    z.object({
      types: z.string().min(1, { message: "Types must be provided." }),
    }),
  ),
  alertsData: z
    .array(
      z.object({
        id: z.number(),
        alertName: z.string().min(1, "Alert Name is required"),
        message: z.string().min(1, "Message is required"),
        ledColor: z
          .string()
          .min(1, "LED Color is required")
          .default("Red") // ✅ Provide default value if empty
          .transform((val) => (val.trim() === "" ? "Red" : val)), // ✅ Ensure non-empty value
        sound: z.boolean(),
        receiver: z.string().min(1, "Receiver is required"),
      }),
    )
    .refine(
      (data) =>
        data.length > 0 &&
        data.every((row) =>
          Object.entries(row).every(
            ([key, value]) =>
              key === "sound" ||
              (typeof value === "string"
                ? value.trim() !== ""
                : value !== undefined),
          ),
        ),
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
      highlightColor: "#000000",
      picoLinked: false,
      securityEnabled: false,
      qrUrl: "",
      logoImage: "",
      backgroundImage: "",
      mapImage: "",
      mapData: [],
      entitiesData: [],
      alertsData: [],
    },
  });

  const [mapData, setMapData] = useState<MapTableRowData[]>([]);
  const [entitiesData, setEntitiesData] = useState<EntitiesTableRowData[]>([]);
  const [alertsData, setAlertsData] = useState<TableRowData[]>([]);

  const [uploading, setUploading] = useState(false);
  const submitButtonRef = useRef<HTMLButtonElement>(null);

  // Image Upload Function
  const handleImageUpload = async (
    file: File,
    type: "logo" | "background" | "map",
  ) => {
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", type);

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    setUploading(false);

    if (response.ok) {
      form.setValue(`${type}Image`, data.url);
      toast(`${type} Image uploaded successfully!`);
    } else {
      toast("Error uploading image", { description: data.error });
    }
  };

  const handleButtonClick = async () => {
    await form.trigger(); // Manually trigger validation

    //log all values from form
    console.log(form.getValues());
    console.log("Alerts Data: ", form.getValues("alertsData"));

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
    setUploading(true);
    console.log("Submitting form data:", data);
    try {
      const response = await fetch("api/environment/new", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          zoneNames: data.mapData.map((row) => Object.values(row).join(",")),
          mapImageUrl: data.mapImage || "https://example.com/map.jpg",
          logoImageUrl: data.logoImage || "https://example.com/logo.jpg",
          backgroundImage: data.backgroundImage || "https://example.com/bg.jpg",
          labelPico: data.picoLinked,
          entityTypes: data.entitiesData.map((row) =>
            Object.values(row).join(","),
          ),
          emergencyTypes: data.alertsData.map((row) => ({
            label: row.alertName,
            message: row.message,
            colour:
              row.ledColor && row.ledColor.trim() !== "" ? row.ledColor : "Red", // ✅ Default to "Red" if empty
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
        toast.success("Environment created successfully!"); // ✅ Show success toast
        closeDialog(); // ✅ Close the dialog/modal
        form.reset(); // ✅ Reset the form
      } else {
        console.error("Failed to create environment");
      }
    } catch (error) {
      console.error("Error creating environment:", error);
    } finally {
      setUploading(false);
    }
  };

  const [selectedColor, setSelectedColor] = useState("#000000");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleJSONUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const jsonData: FormValues = JSON.parse(e.target?.result as string);
        console.log("Loaded JSON Data:", jsonData);

        // ✅ Set form values
        Object.keys(jsonData).forEach((key) => {
          form.setValue(
            key as keyof FormValues,
            jsonData[key as keyof FormValues],
          );
        });

        // ✅ Sync Tables by updating both State and Form Values
        setMapData(jsonData.mapData ?? []);
        setEntitiesData(jsonData.entitiesData ?? []);
        setAlertsData(jsonData.alertsData ?? []);

        form.setValue("mapData", jsonData.mapData ?? []);
        form.setValue("entitiesData", jsonData.entitiesData ?? []);
        form.setValue("alertsData", jsonData.alertsData ?? []);

        toast.success("Form populated from JSON file!");
      } catch (error) {
        console.error("Invalid JSON file:", error);
        toast.error("Invalid JSON file. Please check the format.");
      }
    };

    reader.readAsText(file);
  };

  const handleColorSelection = (color: string) => {
    setSelectedColor(color);
    form.setValue("highlightColor", color);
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
        onSubmit={form.handleSubmit(onSubmit)}
        className="mx-auto border p-6 text-black"
      >
        {/* Load JSON File Button */}
        <div className="mb-4 flex items-center gap-4">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-gray-500 text-white rounded"
          >
            Load JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleJSONUpload}
            className="hidden"
          />
        </div>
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
          <UploadCSV />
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
                  <MapTable data={mapData} onDataChange={handleMapDataChange} />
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
                  <EntitiesTable
                    data={entitiesData}
                    onDataChange={handleEntitiesDataChange}
                  />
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
                  <AlertsTable
                    data={alertsData}
                    onDataChange={handleAlertsDataChange}
                  />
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
              <h2 className="underline" style={{ color: selectedColor }}>
                Environment Color
              </h2>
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

        {/* Upload Image Fields */}
        {["logo", "background", "map"].map((type) => (
          <FormField
            key={type}
            control={form.control}
            name={`${type}Image` as keyof FormValues}
            render={({ field }) => (
              <FormItem>
                <Label>
                  {type.charAt(0).toUpperCase() + type.slice(1)} Image
                </Label>

                {/* Ensure FormControl wraps only the Input */}
                <FormControl>
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      e.target.files &&
                      handleImageUpload(
                        e.target.files[0],
                        type as "logo" | "background" | "map",
                      )
                    }
                  />
                </FormControl>

                {/* Render the Image separately to avoid breaking FormControl */}
                {field.value && (
                  <div className="mt-2">
                    <Image
                      src={field.value}
                      alt={`${type} preview`}
                      width={80}
                      height={80}
                      className="w-20 h-20 rounded"
                      unoptimized
                    />
                  </div>
                )}

                <FormMessage />
              </FormItem>
            )}
          />
        ))}

        <div className="mt-10 flex">
          <button
            ref={submitButtonRef}
            type="submit"
            onClick={handleButtonClick}
            className="mt-4 px-5 py-2 bg-blue-500 text-white rounded"
            disabled={uploading}
          >
            {uploading ? "Uploading..." : "Create Environment"}
          </button>
        </div>
      </form>
    </Form>
  );
}
