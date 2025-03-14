"use client";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

export default function CheckIn() {
  const [picoId, setPicoId] = useState("");
  const [roles, setRoles] = useState<string[]>([]);
  const [selectedRole, setSelectedRole] = useState("");
  const [activeEnvId, setActiveEnvId] = useState<number | null>(null);

  // Fetch Active Environment ID
  useEffect(() => {
    const fetchActiveEnv = async () => {
      try {
        const res = await fetch("/api/env-settings/active");
        if (!res.ok) throw new Error("Failed to fetch active environment");

        const data = await res.json();
        setActiveEnvId(data.id);
      } catch (error) {
        console.error("Error fetching active environment:", error);
      }
    };

    fetchActiveEnv();
  }, []);

  // Fetch Roles based on Active Environment
  useEffect(() => {
    if (!activeEnvId) return;

    const fetchRoles = async () => {
      try {
        const res = await fetch(`/api/env-settings/entityTypes?envId=${activeEnvId}`);
        if (!res.ok) throw new Error("Failed to fetch roles");

        const data = await res.json();
        setRoles(data.roles);
      } catch (error) {
        console.error("Error fetching roles:", error);
      }
    };

    fetchRoles();
  }, [activeEnvId]);

  // Handle Role Update in EnvData
  const handleSubmit = async () => {
    if (!picoId || !selectedRole || !activeEnvId) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      const response = await fetch("/api/env-data/update-role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ picoId, role: selectedRole, envId: activeEnvId }),
      });

      if (!response.ok) throw new Error("Failed to update role");

      toast.success("Role updated successfully!");
      setPicoId("");
      setSelectedRole("");
    } catch (error) {
      console.error("Error updating role:", error);
      toast.error("Error updating role");
    }
  };

  return (
    <main className="w-full flex flex-col items-center py-7">
      <h2 className="mb-10 text-6xl font-bold text-white max-lg:text-3xl">Check-in</h2>

      <div className="w-[90%] sm:w-70 max-w-md bg-white bg-opacity-95 p-10 rounded-lg">
        <h2 className="text-2xl font-bold">Check-in Details</h2>

        {/* Pico ID Field */}
        <div className="mt-4">
          <label className="text-lg font-medium text-gray-700">Pico ID</label>
          <Input
            type="text"
            value={picoId}
            onChange={(e) => setPicoId(e.target.value)}
            placeholder="Enter Pico ID"
            className="w-full mt-1"
          />
        </div>

        {/* Roles Dropdown */}
        <div className="mt-4">
          <label className="text-lg font-medium text-gray-700">Select Role</label>
          {/* <Select onValueChange={setSelectedRole} value={selectedRole}>
            <SelectTrigger className="w-full mt-1">
              <SelectValue placeholder="Choose a role" />
            </SelectTrigger>
            <SelectContent>
              {roles.length > 0 ? (
                roles.map((role, index) => (
                  <SelectItem key={index} value={role}>
                    {role}
                  </SelectItem>
                ))
              ) : (
                <SelectItem disabled value={""}>No roles available</SelectItem>
              )}
            </SelectContent>
          </Select> */}

          <Select
            onValueChange={setSelectedRole}
            value={selectedRole || (roles.length > 0 ? roles[0] : "")} // ✅ Ensure default selection
          >
            <SelectTrigger className="w-72 h-[60px] bg-[#f3f3f3] rounded-[14px]">
              <SelectValue placeholder="Select a role" />
            </SelectTrigger>
            <SelectContent>
            {roles && roles.length > 0 ? (
              roles
                .filter((role) => typeof role === "string" && role.trim() !== "")
                .map((role, index) => {
                  const parts = role.split(",");
                  const secondValue = parts[1] ? parts[1].trim() : null; // Extract and trim

                  if (secondValue) { // Ensure secondValue exists
                    return (
                      <SelectItem key={index} value={secondValue}>
                        {secondValue}
                      </SelectItem>
                    );
                  } else {
                    return null; // Skip if no second value
                  }
                })
                .filter(Boolean) // Remove nulls from the map.
            ) : (
                <SelectItem disabled value="no-roles">No roles available</SelectItem>
              )}
            </SelectContent>
          </Select>



        </div>

        {/* Submit Button */}
        <Button className="w-full mt-6 bg-black text-white" onClick={handleSubmit}>
          Submit
        </Button>
      </div>
    </main>
  );
}
