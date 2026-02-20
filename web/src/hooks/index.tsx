import { useState, useEffect } from "react";

interface Lottery {
    name: string,
    prize: string,
    type: string,
}

export const usePost = <T,>(url: string, lottery: Lottery) => {
    const [data, setData] = useState<T | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const postData = async () => {
            setIsLoading(true);
            setError(null);
            
            const body = {
                name: lottery.name,
                prize: lottery.prize,
                type: lottery.type,
            };

            try {
                const response = await fetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(body)
                });                

                if (!response.ok) {
                    let error = new Error(`HTTP error: ${response.status}`);
                    if (response.status !== 500) {
                        let body = await response.json();
                        error.cause = body.error;
                    }
                    throw error;
                }

                const json = await response.json();
                
                setData(json);
            } catch (e) {
                setError(e instanceof Error ? e.cause : "An error occurred");
            } finally {
                setIsLoading(false);
            }
        };

        if (!url || !lottery || !lottery.name || !lottery.prize || !lottery.type) {
            console.log("Validation failed, one or more input values are empty",
                `URL: "${url}"`,
                `Lottery: "${lottery}"`);
            setIsLoading(false);
            return;
        }

        postData();
    }, [url, lottery]);

    return { data, isLoading, error };
};