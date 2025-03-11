"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

// Create Context
const ColorBlindModeContext = createContext({
    colorBlindMode: false,
    toggleColorBlindMode: () => {}
});

// Provider Component
export const ColorBlindModeProvider = ({ children }) => {
    const [colorBlindMode, setColorBlindMode] = useState(false);

    // Load setting from localStorage on mount
    useEffect(() => {
        const savedSetting = localStorage.getItem("colorBlindMode");
        if (savedSetting !== null) {
            setColorBlindMode(JSON.parse(savedSetting));
        }
    }, []);

    // ✅ Update `document.body` and trigger a re-render
    useEffect(() => {
        console.log("Color Blind Mode changed:", colorBlindMode);
        localStorage.setItem("colorBlindMode", JSON.stringify(colorBlindMode));

        if (colorBlindMode) {
            document.body.classList.add("color-blind-mode");
        } else {
            document.body.classList.remove("color-blind-mode");
        }
    }, [colorBlindMode]); // ✅ Reacts to state changes immediately

    // ✅ Function to toggle mode dynamically
    const toggleColorBlindMode = () => {
        setColorBlindMode((prev) => !prev);
    };

    return (
        <ColorBlindModeContext.Provider value={{ colorBlindMode, toggleColorBlindMode }}>
            {children}
        </ColorBlindModeContext.Provider>
    );
};

// Custom Hook
export const useColorBlindMode = () => useContext(ColorBlindModeContext);
