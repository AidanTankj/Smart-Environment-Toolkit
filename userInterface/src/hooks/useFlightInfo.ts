import { useState, useEffect } from "react";
// eslint-disable-next-line react-hooks/exhaustive-deps

export function useFlightInfo(passportNumber: string | null) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [flight, setFlight] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!passportNumber) return;

    async function fetchFlightInfo() {
      setLoading(true);
      try {
        const response = await fetch(`/api/flight-info?passport_number=${passportNumber}`);
        const data = await response.json();

        if (response.ok) {
          setFlight(data);
        } else {
          setError(data.error || "Failed to fetch flight info");
        }
      } catch (err) {
        console.error("Luggage Update API Error:", err);
        setError("Network error. Please try again.");
      }
      setLoading(false);
    }
    fetchFlightInfo();
  }, [passportNumber]);

  return { flight, loading, error };
}
