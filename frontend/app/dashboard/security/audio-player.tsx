"use client"
import React, { useState, useRef, useEffect } from 'react';

interface AudioPlayerProps {
    src: string;
    name: string; // Add name for download link
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ src, name }) => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.addEventListener('loadedmetadata', () => {
                setDuration(audioRef.current?.duration || 0);
            });

            audioRef.current.addEventListener('timeupdate', () => {
                setCurrentTime(audioRef.current?.currentTime || 0);
            });

            return () => {
                audioRef.current?.removeEventListener('loadedmetadata', () => {});
                audioRef.current?.removeEventListener('timeupdate', () => {});
            };
        }
    }, []);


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

    const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (audioRef.current) {
            audioRef.current.currentTime = parseFloat(e.target.value);
            setCurrentTime(parseFloat(e.target.value))
        }
    };

    const downloadAudio = () => {
        const link = document.createElement('a');
        link.href = src;
        link.download = name || 'audio.mp3'; // Use name or default filename
        link.click();
    };

    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    };

    return (
        <div className="flex items-center space-x-2"> {/* Use flexbox for layout */}
            <button onClick={togglePlay} className="ml-auto font-medium py-2 px-4 bg-black text-white !text-sm rounded-md">
                {isPlaying ? 'Pause' : 'Play'}
            </button>

            <input
                type="range"
                min="0"
                max={duration}
                value={currentTime}
                step="0.1"
                onChange={handleSeek}
                className="w-48" // Adjust width as needed
            />
            <span>{formatTime(currentTime)} / {formatTime(duration)}</span>

            <button onClick={downloadAudio} className="ml-auto font-medium py-2 px-4 bg-black text-white text-sm rounded-md">
                Download
            </button>
            <audio ref={audioRef} src={src} preload="metadata" /> {/* Keep audio element for functionality */}

        </div>
    );
};

export default AudioPlayer;