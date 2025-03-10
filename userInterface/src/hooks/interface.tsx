import { useState, useEffect } from "react";
import { Environment } from "../types/environment"; // Import the Environment type

export function useActiveEnvironment() {
    const [environment, setEnvironment] = useState<Environment | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchEnvironment() {
            try {
                setLoading(true);
                const response = await fetch(`/api/env`);
                const data = await response.json();
                setEnvironment(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchEnvironment();
    }, []);

    return { environment, loading, error };
}

