"use client"
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import React, { useState, ChangeEvent } from 'react';
import { CloudUpload } from 'lucide-react';
import { EntitiesTable} from './settingstables';
import AlertsTable from './settingstables';


export default function Settings() {
  const [name, setName] = useState<string>('');

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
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
        
        <div className="mb-4">
          <h2 className="mb-3 underline"> Map </h2>
          <button className="flex rounded border p-2">
            <CloudUpload className="mr-2"/>
            <span> Upload Image </span>
          </button>
        </div>

        <div className="mb-4">
          <h2 className="mb-3 underline"> Entities </h2>
          <EntitiesTable />
        </div>

        <div className="mb-4">
          <h2 className="mb-3 underline"> Emergency Alerts </h2>
          <AlertsTable />
        </div>

        <div className="mb-4">
          <h2 className="mb-3 underline"> Pico Information </h2>
        </div>

        <div className="mb-4">
          <h2 className="mb-3 underline"> Enable Security </h2>
        </div>

        <div className="mb-4">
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
        <div className="mt-10">
          <button className="flex px-7 rounded border-red-600 border border-2 p-2">
            <span> Delete </span>
          </button>
        </div>
      </div>
    </body>
  );
}
