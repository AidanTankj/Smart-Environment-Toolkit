'use client';

import { useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// AudioPlayer.tsx (No changes needed here)
import React, { useState, useRef } from 'react';
import { AudioViewer, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface AudioPlayerProps {
    src: string;
    name: string;
}

interface AudioFile {

    id: string;
    name: string;
    url: string;
    timestamp: string;
    picoid?: string;
    trigger: string;
}

const FileViewer = () => {
    const [audioFiles, setAudioFiles] = useState<AudioFile[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [open, setOpen] = useState(false);
    const [selectedAudio, setSelectedAudio] = useState<AudioFile | null>(null);

    // Mock Data (for testing)
    const mockAudioFiles: AudioFile[] = [
        {
            id: "1",
            name: "Audio 1",
            picoid: "1",
            url: "https://bbwpilnshzkzfndzjazh.supabase.co/storage/v1/object/public/voice//Noise00.wav", // Replace with a real audio URL for testing
            timestamp: "2025-03-14T11:22:34Z",
            trigger: "Knife"
        },
/*         {
            id: "2",
            name: "Audio 2",
            picoid: "2",
            url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
            timestamp: "2025-03-14T11:30:00Z",
            trigger: "Bomb",
        },
        {
            id: "3",
            name: "Audio 3",
            picoid: "3",
            url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
            timestamp: "2025-03-14T09:15:00Z",
            trigger: "Just take it",
        }, */
        // ... more mock files
    ];

    const fetchAudioFiles = async () => {
        setIsLoading(true);
        setError(null);

        // Simulate API call with mock data (for testing)
        setTimeout(() => {
            setAudioFiles(mockAudioFiles);
            setIsLoading(false);
        }, 500); // Simulate a 500ms delay

        // When you're ready to use the actual API:
        // try {
        //     const response = await fetch('/api/audio');
        //     if (!response.ok) {
        //         throw new Error(`HTTP error! status: ${response.status}`);
        //     }
        //     const data = await response.json();
        //     setAudioFiles(data);
        // } catch (err: any) {
        //     setError(err.message);
        // } finally {
        //     setIsLoading(false);
        // }
    };

    useEffect(() => {
        fetchAudioFiles(); // Initial fetch
        // const intervalId = setInterval(fetchAudioFiles, 5000); // Auto-update (commented out for testing)
        // return () => clearInterval(intervalId);
    }, []);

    const sortedAudioFiles = [...audioFiles].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    if (isLoading) {
        return <div>Loading audio files...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <main className="flex overflow-x-auto flex-col items-center w-full py-10">
            <section className="w-3/4 max-lg:w-full">
            <Card className="">
                <CardHeader className="max-lg:p-5">
                    <CardTitle><span className="text-xl">Security Concerns</span></CardTitle>
                </CardHeader>
                <CardContent className="max-lg:p-2">
                    <Table className="">
                        <TableHeader className="">
                            <TableRow>
                                <TableHead className="w-[100px]">Name</TableHead>
                                <TableHead>Pico ID</TableHead>
                                <TableHead>Trigger Word</TableHead>
                                <TableHead>Timestamp</TableHead>
                                <TableHead>Actions</TableHead>
                                

                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {sortedAudioFiles.map((file) => (
                                <TableRow key={file.id}>
                                    <TableCell>{file.name}</TableCell>
                                    <TableCell>{file.picoid}</TableCell>
                                    <TableCell>{file.trigger}</TableCell>
                                    <TableCell>{new Date(file.timestamp).toLocaleString()}</TableCell>
                                    <TableCell>
                                        <AudioViewer audioFile={file} />
                                    </TableCell>
                                    
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    
                </CardContent>
            </Card>
            </section>
        </main>
    );
};

export default FileViewer;



export const AudioPlayer: React.FC<AudioPlayerProps> = ({ src }) => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <div>
            <audio ref={audioRef} src={src} />
            <button onClick={togglePlay}>{isPlaying ? 'Pause' : 'Play'}</button>
        </div>
    );
};