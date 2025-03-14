"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { CloudUpload, Plus, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { Input } from "../input";
import { Button } from "../button";
import { useState } from "react";
import { AddStaffForm, AddIssueForm } from "./form";
import { uploadFile } from "@/app/environments/fileupload";
import { AudioPlayer } from "../audio-player";
import { Label } from "../label";
import { AnnouncementsDropdown } from "./announcements";
import { Textarea } from "../textarea";


const Dialog = DialogPrimitive.Root;

const DialogTrigger = DialogPrimitive.Trigger;

const DialogPortal = DialogPrimitive.Portal;

const DialogClose = DialogPrimitive.Close;

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className,
    )}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border border-neutral-200 bg-white p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg dark:border-neutral-800 dark:bg-neutral-950",
        className,
      )}
      {...props}
    >
      {children}
      <DialogPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-white transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-neutral-100 data-[state=open]:text-neutral-500 dark:ring-offset-neutral-950 dark:focus:ring-neutral-300 dark:data-[state=open]:bg-neutral-800 dark:data-[state=open]:text-neutral-400">
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPortal>
));
DialogContent.displayName = DialogPrimitive.Content.displayName;

const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      className,
    )}
    {...props}
  />
);
DialogHeader.displayName = "DialogHeader";

const DialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      className,
    )}
    {...props}
  />
);
DialogFooter.displayName = "DialogFooter";

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "text-lg font-semibold leading-none tracking-tight",
      className,
    )}
    {...props}
  />
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-sm text-neutral-500 dark:text-neutral-400", className)}
    {...props}
  />
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;

export function AddStaff() {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [username, setUsername] = useState("");
  const [open, setOpen] = useState(false); // Manage Dialog state

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevents page reload
    const staffData = { name, surname, username };

    try {
      const response = await fetch("/api/staff/create-staff", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(staffData),
        credentials: "include",
      });

      console.log("Response:", response.json());

      alert("Staff added successfully!");
      setName("");
      setSurname("");
      setUsername(""); // Reset form
    } catch (error) {
      console.error("Error adding staff:", error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          onClick={() => setOpen(true)}
          variant="outline"
          className="ml-auto max-lg:px-2 max-lg:mr-[3px]"
        >
          Add Staff
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add staff</DialogTitle>
          <DialogDescription>
            To add a staff member please enter their respective credentials.
          </DialogDescription>
        </DialogHeader>

        <AddStaffForm setOpen={setOpen} />
      </DialogContent>
    </Dialog>
  );
}

export function AddIssue({ onIssueAdded }: { onIssueAdded: () => void }) {
  const [open, setOpen] = useState(false); // Manage Dialog state

  const handleClose = () => {
    setOpen(false);
    onIssueAdded();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          onClick={() => setOpen(true)}
          variant="outline"
          className="ml-auto bg-gray-600 text-white hover:bg-gray-700 hover:text-white border-none"
         >
          Add Issue
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add issue</DialogTitle>
          <DialogDescription>
            To add an issue please enter the respective details.
          </DialogDescription>
        </DialogHeader>

        <AddIssueForm setOpen={handleClose} />
      </DialogContent>
    </Dialog>
  );
}


export function UploadFile() {
  const [open, setOpen] = useState(false); // Manage Dialog state

  const handleClose = () => {
    setOpen(false);
  };
 
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="flex rounded border p-2 my-3">
          <CloudUpload className="mr-2"/>
          <span> Upload Image </span>
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Upload a file</DialogTitle>
          <DialogDescription>
         
          </DialogDescription>
        </DialogHeader>
        <form action={uploadFile} className="flex flex-col gap-4">
      <label>
        <span>Upload a file</span>
        <Input type="file" name="file"/>
      </label>
      <Button type="submit">Submit</Button>
    </form>
      </DialogContent>
    </Dialog>
  );
}



interface AudioFile {
  id: string;
  name: string;
  url: string;
  timestamp: string;
  picoid?: string;
}

interface AudioViewerProps {
  audioFile: AudioFile;

}

export const AudioViewer: React.FC<AudioViewerProps> = ({ audioFile }) => {
  const [open, setOpen] = useState(false); // Manage Dialog state
  const [selectedAudio, setSelectedAudio] = useState<AudioFile | null>(null);

  const handlePreview = (audio: AudioFile) => {
    setSelectedAudio(audio);
    setOpen(true);
  };

  const closeDialog = () => {
    setOpen(false);
    setSelectedAudio(null);
  };

  return (
    <main>
      <Button onClick={() => handlePreview(audioFile)} variant="outline" className="ml-auto">
          Preview Audio
      </Button>

      <Dialog open={open} onOpenChange={setOpen}> 
        <DialogContent className="">
            <DialogHeader>
                <DialogTitle>{selectedAudio?.name} Preview</DialogTitle>
            </DialogHeader>
            {selectedAudio && <AudioPlayer src={selectedAudio.url} name={selectedAudio.name} />}
            <DialogFooter>
                <Button onClick={closeDialog}>Close</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
};




export function Announcements() {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [username, setUsername] = useState("");
  const [open, setOpen] = useState(false); // Manage Dialog state
  const [selectedEntity, setSelectedEntity] = useState("");
  const [content, setContent] = useState("");
  const [title, setTitle] = useState("");  

  const handleEntitySelection = (entity: string) => {
    setSelectedEntity(entity);
  };

  const handleCreateAnnouncement = async () => {
    if (!title || !content) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      const response = await fetch("/api/announcements/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });

      if (!response.ok) {
        throw new Error("Failed to create announcement");
      }

      setTitle("");
      setContent("");
      closeDialog();
    } catch (error) {
      console.error("Error creating announcement:", error);
    }
  };

  const closeDialog = () => {
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          onClick={() => setOpen(true)}
          variant="outline"
          className="ml-auto px-10"
        >
          <Plus />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Make an announcement</DialogTitle>
            <DialogDescription className="">
              Send an announcement to the specified users
            </DialogDescription>
          </DialogHeader>
            <Label htmlFor="nameInput" className="text-md w-full">
              Announcement:
            </Label>
          <Input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 border rounded-lg"
          />
          <Textarea
            placeholder="Announcement content..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-2 border rounded-lg mb-4"
          />
          <div className="flex">
            <span className="mt-1 mr-10">For Who: </span>
            <AnnouncementsDropdown onEntitySelect={handleEntitySelection} />
          </div>
          <Button className="w-full mt-5" onClick={handleCreateAnnouncement}>Announce</Button>
      </DialogContent>
    </Dialog>
  );
}


export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
};
