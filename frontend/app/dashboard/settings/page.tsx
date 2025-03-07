"use client"
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import React, { useState, ChangeEvent } from 'react';
import { CloudUpload } from 'lucide-react';
import { EntitiesTable, MapTable} from './settingstables';
import AlertsTable from './settingstables';
import { Switch } from '@/components/ui/switch';


export default function Settings() {
  const [name, setName] = useState<string>('');

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handleSaveChanges = async () => {
    
  };

  const handleDeleteEnvironment = async () => {
    if (window.confirm('Are you sure you want to delete this environment?')) {
      try {
        const response = await fetch('/api/', {
          method: 'DELETE',
        });

        if (response.ok) {
          console.log('Environment deleted successfully');
          
        } else {
          console.error('Failed to delete environment');
          
        }
      } catch (error) {
        console.error('Error deleting environment:', error);
       
      }
    }
  };
  
  return (
    <body className="bg-black">
      <div className="w-[50%] mx-auto border p-8 my-5 text-white">
        <div>
          <h1 className="text-3xl mb-3"> Settings </h1>
        </div>
        <div>
          <Label htmlFor="nameInput" className="underline text-md">Name:</Label>
            <Input
              type="text"
              id="nameInput"
              value={name}
              onChange={handleInputChange}
              className="p-2 border-t-0 border-r-0 border-l-0 rounded w-[60%] rounded-none mb-4"
            />
        </div>
        
        <div className="mb-8">
          <h2 className="mb-3 underline"> Map </h2>
          <button className="flex rounded border p-2 my-3">
            <CloudUpload className="mr-2"/>
            <span> Upload Image </span>
          </button>
          <MapTable />
        </div>

        <div className="mb-8">
          <h2 className="mb-3 underline"> Entities </h2>
          <EntitiesTable />
        </div>

        <div className="mb-8">
          <h2 className="mb-3 underline"> Emergency Alerts </h2>
          <AlertsTable />
        </div>

        <div className="mb-8">
          <h2 className="mb-3 underline"> Pico Information </h2>
          <span className="mr-4">Link Pico to User ?</span> <Switch className="relative data-[state=unchecked]:bg-red-500 data-[state=checked]:bg-green-500 top-0.5 border-white"/>

        </div>

        <div className="mb-8">
          <h2 className="mb-3 underline"> Security </h2>
          <span className="mr-4">Enable Security ?</span> <Switch className="relative data-[state=unchecked]:bg-red-500 data-[state=checked]:bg-green-500 top-0.5 border-white"/>

        </div>

        <div className="mb-8">
          <h2 className="underline"> QR Code </h2>
          <Label htmlFor="qrInput" className="text-xs">URL:</Label>
            <Input
              type="text"
              id="qrInput"
              value={name}
              onChange={handleInputChange}
              className="border-t-0 border-r-0 border-l-0 rounded w-[60%] rounded-none"
            />
        </div>
        <div className="mt-10 flex">
         <button
            className="flex px-7 rounded border-red-600 border border-2 p-2"
            onClick={handleDeleteEnvironment}
          >
            <span>Delete</span>
          </button>
          <button
            className="flex px-7 ml-auto rounded border-white-600 border border-2 p-2"
            onClick={handleSaveChanges}
          >
            <span>Save Changes</span>
          </button>

        </div>
      </div>
    </body>
  );
}
