"use client";
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Plus, MoreVertical } from "lucide-react";
import '@/components/ui/css/fontface.css'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Create from "./environments/create";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import UploadCSV from "./environments/UploadCSV";

interface EnvironmentOption {
  id: number;
  name: string;
  directory: string;
}

const EnvironmentsPage: React.FC = () => {
  const [environments, setEnvironments] = useState<EnvironmentOption[]>([]);
  const [deleteEnvId, setDeleteEnvId] = useState<number | null>(null);
  const [popoverStates, setPopoverStates] = useState<boolean[]>([]);
  const [open, setOpen] = useState(false);
  const neonColors = ['#E89C3C'];

  const getRandomColor = () => {
    const randomIndex = Math.floor(Math.random() * neonColors.length);
    return neonColors[randomIndex];
  };

  const handleClose = () => {
    setOpen(false);
  };

  const fetchEnvironments = async () => {
    try {
      const response = await fetch(`api/environment/get-all`, {
        method: "GET",
      });

      if (response.ok) {
        const data = await response.json();
        console.log("all envss", data);
        setEnvironments(data);
      } else {
        console.error("Failed to fetch environments");
      }
    } catch (error) {
      console.error("Error fetching environments:", error);
    }
  };

  useEffect(() => {
    const sampleData: EnvironmentOption[] = [
      { id: 1, name: "Airport", directory: "./airport" },
      { id: 2, name: "Supermarket", directory: "#" },
      { id: 3, name: "School", directory: "#" },
    ];
    //setEnvironments(sampleData);
    fetchEnvironments();
    setPopoverStates(sampleData.map(() => false));
  }, []);

  const handleDelete = async (id: number) => {
    const index = environments.findIndex((env) => env.id === id);
    if (index !== -1) {
      setPopoverStates((prevStates) => {
        const newStates = [...prevStates];
        newStates[index] = false;
        return newStates;
      });
    }

    try {
      const response = await fetch(`api/environment/delete?id=${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setEnvironments((prevEnvironments) =>
          prevEnvironments.filter((env) => env.id !== id),
        );
      } else {
        console.error("Failed to delete environment");
      }
    } catch (error) {
      console.error("Error deleting environment:", error);
    }
    setDeleteEnvId(null);
  };

  const handleRenameName = (
    id: number,
    field: keyof EnvironmentOption,
    newName: string | boolean,
  ) => {
    setEnvironments((prevData) =>
      prevData.map((env) =>
        env.id === id ? { ...env, [field]: newName } : env,
      ),
    );
  };

  const togglePopover = (index: number) => {
    setPopoverStates((prevStates) => {
      const newStates = [...prevStates];
      newStates[index] = !newStates[index];
      return newStates;
    });
  };

  return (
    <div className="bg-[url(/cheetowebp.webp)] bg-cover min-h-screen pt-7 pb-16">
      s
      <div className="border-50 bg-white border-black rounded-3xl my-7 w-[70%] mx-auto overflow-hidden ">
        <div className="bg-white p-12">
          <h1 className="font-meta bg-black pb-5">
            Your Environments
      </h1>
      </div>
      <div className="flex-grow p-24 pt-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-14 gap-20">
          {environments.map((env, index) => (
            <Link href={`${env.id}`} key={env.id}>
              <div
                key={env.id}
                className="group relative p-20 max-h-10 bg-white border border-gray-800 rounded cursor-pointer transition-all duration-300 hover:border-gray-700 hover:shadow-md flex items-center justify-center overflow-hidden hover:translate-y-[-5px] hover:bg-[var(--hover-color)]"
                style={{
                 "--hover-color": getRandomColor(),
                } as React.CSSProperties}
              >
                <span
                  className="text-2xl font-medium text-gray-700 transition-colors duration-200 group-hover:text-gray-100"
                  style={{ userSelect: "none" }}
                >
                  {env.name}
                </span>

                <Popover
                  open={popoverStates[index]}
                  onOpenChange={(newOpen) =>
                    setPopoverStates((prevStates) => {
                      const newStates = [...prevStates];
                      newStates[index] = newOpen;
                      return newStates;
                    })
                  }
                >
                  <PopoverTrigger asChild>
                    <MoreVertical
                      className="absolute top-4 right-4 text-gray-400 cursor-pointer hover:text-gray-200 transition-colors duration-200"
                      size={20}
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        togglePopover(index);
                      }}
                    />
                  </PopoverTrigger>
                  <PopoverContent
                    className="w-25"
                    onClick={(e) => {
                      e.stopPropagation(); // Stop propagation here
                    }}
                  >

<Dialog>
                      <DialogTrigger asChild>
                        <Button className="bg-white w-full justify-start text-red-500">
                          UploadCSV
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="">
                        <DialogHeader>
                          <DialogTitle>Upload CSV</DialogTitle>
                          <DialogDescription>
                            Upload database entitites.
                          </DialogDescription>
                        </DialogHeader>
                        <UploadCSV />
                      </DialogContent>
                    </Dialog>
                        
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button className="bg-white w-full justify-start text-red-500">
                          Rename
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="">
                        <DialogHeader>
                          <DialogTitle>Rename environment</DialogTitle>
                          <DialogDescription>
                            Please enter the new environment name.
                          </DialogDescription>
                        </DialogHeader>
                        <Input
                          type="text"
                          value={env.name}
                          onChange={(e) =>
                            handleRenameName(env.id, "name", e.target.value)
                          }
                        />
                      </DialogContent>
                    </Dialog>

                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button className="bg-white w-full justify-start text-red-500">
                          Delete
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently
                            delete your environment.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel
                            onClick={() => togglePopover(index)}
                          >
                            Cancel
                          </AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(env.id)}
                            className="bg-red-600 hover:bg-red-800"
                          >
                            Continue
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                    
                  </PopoverContent>
                </Popover>
              </div>
            </Link>
          ))}

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>Create New +</Button>
            </DialogTrigger>
            <DialogContent className="w-full max-w-[50%] overflow-y-scroll max-h-[90vh]">
              <DialogHeader>
                <DialogTitle className="text-3xl">
                  Environment creation page
                </DialogTitle>
                <DialogDescription>
                  Please enter the details of the environment you would like to
                  create in the form below.
                </DialogDescription>
              </DialogHeader>
              <Create closeDialog={handleClose} />
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
    </div>
  );
};

export default EnvironmentsPage;
