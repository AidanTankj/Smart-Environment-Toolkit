import React, { useState, useEffect } from "react";
import { IoMdClose } from "react-icons/io"; // Import close icon

const SettingsModal = ({ isOpen, onClose }) => {
    const [colorBlindMode, setColorBlindMode] = useState(false);

    // Load setting from local storage
    useEffect(() => {
        const savedSetting = localStorage.getItem("colorBlindMode");
        if (savedSetting !== null) {
            setColorBlindMode(JSON.parse(savedSetting));
        }
    }, []);

    // Save setting to local storage
    useEffect(() => {
        localStorage.setItem("colorBlindMode", JSON.stringify(colorBlindMode));
    }, [colorBlindMode]);

    if (!isOpen) return null; // Hide modal when not open

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96 relative z-50">

                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Settings</h2>
                    <button onClick={onClose} className="text-gray-600 hover:text-gray-800">
                        <IoMdClose size={24} />
                    </button>
                </div>

                <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-700">Color Blind Mode</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            className="sr-only peer"
                            checked={colorBlindMode}
                            onChange={() => setColorBlindMode(!colorBlindMode)}
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 
                            dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-5 
                            peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 
                            after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 
                            after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                </div>

                <button onClick={onClose} className="w-full bg-blue-500 text-white py-2 rounded-md mt-2 hover:bg-blue-600">
                    Close
                </button>
            </div>
        </div>
    );
};

export default SettingsModal;
