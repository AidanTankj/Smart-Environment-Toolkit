"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function QRLoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loginWithQR() {
      const params = new URLSearchParams(window.location.search);
      const device_id = params.get("device_id");

      if (!device_id) {
        setError("Invalid QR Code.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`/api/qr-login?device_id=${device_id}`);
        const data = await response.json();

        if (!response.ok) {
          setError(data.error);
          setLoading(false);
          return;
        }

        // Store login session in localStorage
        localStorage.setItem("user", JSON.stringify(data.user));

        // Redirect to home page
        if(data.user.role ==="passenger"){
          router.push("/");
        }
        else{
          router.push("/map");
        }
      } catch (err) {
        console.error("Luggage Update API Error:", err);
        setError("Failed to login.");
      } finally {
        setLoading(false);
      }
    }

    loginWithQR();
  }, [router]);

  if (loading) return <p>Logging in...</p>;
  if (error) return <p>Error: {error}</p>;

  return <p>Redirecting...</p>;
}   
