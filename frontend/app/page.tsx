"use client";
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Plus, MoreVertical } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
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
} from '@/components/ui/alert-dialog';
import Link from 'next/link';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import Create from './environments/create';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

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
  const [renameEnvId, setRenameEnvId] = useState<number | null>(null);
  const [renameEnvName, setRenameEnvName] = useState<string>("");
  const [isRenameDialogOpen, setIsRenameDialogOpen] = useState(false);


  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const fetchEnvironments = async () => {
    try {
      const response = await fetch(`api/environment/get-all`, {
        method: 'GET',
      });

      if (response.ok) {
        const data = await response.json();
        console.log("all envss", data);
        setEnvironments(data);
      } else {
        console.error('Failed to fetch environments');
      }
    } catch (error) {
      console.error('Error fetching environments:', error);
    }
  }

  useEffect(() => {
    const sampleData: EnvironmentOption[] = [
      { id: 1, name: 'Airport', directory: './airport'},
      { id: 2, name: 'Supermarket', directory: '#' },
      { id: 3, name: 'School', directory: '#' },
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
        method: 'DELETE',
      });

      if (response.ok) {
        setEnvironments((prevEnvironments) =>
          prevEnvironments.filter((env) => env.id !== id)
        );
      } else {
        console.error('Failed to delete environment');
      }
    } catch (error) {
      console.error('Error deleting environment:', error);
    }
    setDeleteEnvId(null);
  };

  const handleRenameName = (
    id: number,
    field: keyof EnvironmentOption,
    newName: string | boolean
  ) => {
    setEnvironments((prevData) =>
      prevData.map((env) =>
        env.id === id ? { ...env, [field]: newName } : env
      )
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

      <div className="flex flex-col min-h-screen border text-white w-[80%] mx-auto my-5">
        <div className="bg-black border-b p-12">
          <h1 className="text-7xl font-semibold text-gray-100 tracking-tight transition-colors duration-300 hover:text-white">
            Your Environments
          </h1>
        </div>
        <div className="flex-grow bg-white p-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-14 gap-20">
            {environments.map((env, index) => (
              <Link href={`${env.id}`} key={env.id}>
                <div
                  key={env.id}
                  className="group relative p-20 max-h-10 bg-black border border-gray-800 rounded hover:bg-opacity-50 cursor-pointer transition-all duration-300 hover:border-gray-700 hover:shadow-md flex items-center justify-center overflow-hidden hover:translate-y-[-5px]" // Added hover effect
                >
                  <span
                    className="text-2xl font-medium text-gray-300 transition-colors duration-200 group-hover:text-gray-100"
                    style={{ userSelect: 'none' }}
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
                      <div 
                        onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        togglePopover(index);
                        }}
                      >
                        <MoreVertical
                          className="absolute top-4 right-4 text-gray-400 cursor-pointer hover:text-gray-200 transition-colors duration-200"
                          size={20}
                        />
                      </div>
                    </PopoverTrigger>
                    <PopoverContent className="w-25"
                      onClick={(e) => {
                        e.stopPropagation(); // Stop propagation here
                      }}
                    >
                      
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
                            onChange={(e) => handleRenameName(env.id, 'name', e.target.value)}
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
                            <AlertDialogCancel onClick={() => togglePopover(index)}>Cancel</AlertDialogCancel>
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
                <div onClick={handleOpen} className="group relative p-20 max-h-10 bg-black border border-gray-800 rounded cursor-pointer transition-all duration-300 hover:border-gray-700 hover:shadow-md flex items-center justify-center hover:bg-opacity-50 overflow-hidden hover:translate-y-[-5px]">
                  <Button
                    className="group-hover:text-gray-100 p-4 text-2xl text-gray-300 bg-black transition-colors duration-200"
                    style={{ userSelect: 'none' }}
                  >
                    <Plus className="mr-2" />
                    Create New
                  </Button>
                </div>
              </DialogTrigger>
              <DialogContent className="w-full max-w-[50%] overflow-y-scroll max-h-[90vh]">
                <DialogHeader>
                  <DialogTitle className="text-3xl">Environment creation page</DialogTitle>
                  <DialogDescription>
                    Please enter the details of the environment you would like to create in the form below.
                  </DialogDescription>
                </DialogHeader>
                <Create closeDialog={handleClose}  />

              </DialogContent>
            </Dialog>




            
          </div>
        </div>
      </div>

  );
};

export default EnvironmentsPage;
