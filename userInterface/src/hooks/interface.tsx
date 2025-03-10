import { useState, useEffect } from "react";

export function useActiveEnvironment() {
    const [environment, setEnvironment] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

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

