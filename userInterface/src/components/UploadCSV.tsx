import React, { useState } from "react";

const UploadCSV = () => {
    const [file, setFile] = useState<File | null>(null);
    const [message, setMessage] = useState<string | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleUpload = async () => {
        if (!file) {
            setMessage("Please select a CSV file.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await fetch("/api/upload-csv", {
                method: "POST",
                body: formData,
            });

            const result = await response.json();
            setMessage(result.message || result.error);
        } catch (error) {
            setMessage("Upload failed.");
        }
    };

    return (
        <div style={{ 
            display: "flex", 
            flexDirection: "column", 
            alignItems: "center", 
            padding: "20px 10px", 
            border: "2px solid #14004a", 
            borderRadius: "10px", 
            width: "400px", 
            margin: "100px", 
            backgroundColor: "#f9f9f9" 
        }}>
            <h2 style={{ fontSize: "20px", marginBottom: "10px", color: "#333" }}>Upload CSV File</h2>
            <input type="file" accept=".csv" style={{ marginBottom: "10px" }} onChange={handleFileChange} />
            <button 
                style={{ 
                    marginTop: "10px", 
                    padding: "10px 20px", 
                    backgroundColor: "#14004a", 
                    color: "white", 
                    border: "none", 
                    borderRadius: "5px", 
                    cursor: "pointer" 
                }} 
                onClick={handleUpload}
            >
                Upload
            </button>
            {message && <p style={{ marginTop: "10px", color: "green" }}>{message}</p>}
        </div>
        
    );
};

export default UploadCSV;
