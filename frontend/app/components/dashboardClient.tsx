"use client";

import { useEffect, useState } from "react";
import { HeaderFadeDashboard } from "@/components/ui/header-fade";
import Sidebar from "@/components/ui/sidebar1";
import React, { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import planeImage from '@/public/plane.png'; // Import your plane image
import type { StaticImageData } from 'next/image';

interface DashboardClientProps {
    pages: { [key: string]: ReactNode };
}

interface Particle {
    id: number;
    x: number;
    y: number;
    size: number;
    delay: number;
}

const DashboardClient: React.FC<DashboardClientProps> = ({ pages }) => {
    const [selectedSection, setSelectedSection] = useState("home");
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [showPlane, setShowPlane] = useState(false);
    const [particles, setParticles] = useState<Particle[]>([]);

    const pageVariants = {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 0.5 } },
        exit: { opacity: 0, transition: { duration: 0.5 } }
    };

    const planeVariants = {
        initial: { x: "-10vw", y: "-50vh", opacity: 0.5 },
        animate: {
            x: "150vw",
            y: "120vh",
            opacity: 1,
            transition: { duration: 1.5, ease: "easeInOut" }
        },
        exit: { opacity: 0 }
    };

    const particleVariants = {
        initial: {  x: "-10vw", y: "-30vh", opacity: 0.5, scale: 2 },
        animate: {
          x: "100vw",
          y: "200vh",
          opacity: 1,
          transition: { duration: 2, ease: "easeInOut" }
      },
        exit: { opacity: 0, scale: 0.2, transition: { duration: 0.1 } }
    };

    useEffect(() => {
        setShowPlane(true);
        const timer = setTimeout(() => {
            setShowPlane(false);
        }, 1200);
        return () => clearTimeout(timer);
    }, [selectedSection]);

    useEffect(() => {
        if (showPlane) {
            const newParticles: Particle[] = [];
            for (let i = 0; i < 50; i++) {
                newParticles.push({
                    id: i,
                    x: Math.random() * 100,
                    y: Math.random() * 100,
                    size: Math.random() * 8 + 4,
                    delay: Math.random() * 0.5
                });
            }
            setParticles(newParticles);
        } else {
            setParticles([]);
        }
    }, [showPlane]);

    return (
        <div className="flex min-h-screen bg-cover bg-no-repeat w-full bg-[url('/bg2.jpg')] bg-[size:35%] relative overflow-hidden">
            <Sidebar
                selectedSection={selectedSection}
                setSelectedSection={setSelectedSection}
                isOpen={isSidebarOpen}
                toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
            />

            <div className={`flex flex-col flex-1 transition-all w-full duration-300 max-lg:pl-0 pl-[calc(7.2rem)]`}>
                <HeaderFadeDashboard
                    isSidebarOpen={isSidebarOpen}
                    selectedSection={selectedSection}
                    setSelectedSection={setSelectedSection}
                >

                </HeaderFadeDashboard>

                <main className="flex-1 w-full relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={selectedSection}
                            variants={pageVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            className="absolute inset-0"
                        >
                            <div className="box-border grid justify-items-center min-h-screen max-lg:px-4 p-8 pt-20">
                                {pages[selectedSection] || pages["home"]}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>

            {showPlane && (
                <motion.div className="absolute z-10 w-full h-full pointer-events-none">
                    {particles.map((particle: Particle) => ( // Type the particle
                        <motion.div
                            key={particle.id}
                            style={{
                                position: 'absolute', 
                                left: `${particle.x}vw`,
                                top: `${particle.y}vh`,
                                width: `${particle.size}px`,
                                height: `${particle.size}px`,
                                backgroundColor: 'white',
                                borderRadius: '50%',
                            }}
                            variants={particleVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            transition={{ delay: particle.delay }}
                        />
                    ))}
                                        <motion.div
                        className="absolute z-20"
                        variants={planeVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        style={{ originX: 'left' }}
                    >
                        <Image
                            src={planeImage as StaticImageData}
                            alt="Plane"
                            width={900}
                            height={740}
                        />
                    </motion.div>
                </motion.div>
            )}
        </div>
    );
};

export default DashboardClient;