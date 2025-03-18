import { useColorBlindMode } from "../ColorBlindModeContext";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useState, useEffect } from "react";

const SettingsModal = () => {
    const { colorBlindMode, toggleColorBlindMode } = useColorBlindMode();
    const [tempColorBlindMode, setTempColorBlindMode] = useState(colorBlindMode);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Sync temp state with global state when modal opens
    useEffect(() => {
        setTempColorBlindMode(colorBlindMode);
    }, [colorBlindMode]);

    // ✅ Update global state and close the modal when "Save changes" is clicked
    const handleSave = () => {
        if (tempColorBlindMode !== colorBlindMode) {
            toggleColorBlindMode(); 
        }
        setIsModalOpen(false); // ✅ Close modal after saving
    };

    return (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
                <Button className="text-2xl bg-transparent font-light text-[#ffffff] cursor-pointer" onClick={() => setIsModalOpen(true)}>Settings</Button>
            </DialogTrigger>

            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Settings</DialogTitle>
                </DialogHeader>

                <div className="flex row items-center gap-4">
                    <Switch
                        checked={tempColorBlindMode}
                        id="colourblind-mode"
                        onCheckedChange={() => setTempColorBlindMode(!tempColorBlindMode)} // ✅ No direct global change
                    />
                    <Label htmlFor="colourblind-mode">Turn on color blind mode</Label>
                </div>

                <DialogFooter>
                    <Button onClick={handleSave}>Save changes</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default SettingsModal;
