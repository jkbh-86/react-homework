import type { Lottery } from '../../types';

const baseUrl = "http://localhost:3000";

export const addLottery = async (lottery: Lottery) => {

    const url = `${baseUrl}/lotteries`;

    let data: Lottery | null = null,
        error: any = null;

    const postData = async () => {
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

            data = await response.json();
        } catch (e) {
            error = e instanceof Error ? e.cause : "An error occurred";
        }
    };

    if (!lottery || !lottery.name || !lottery.prize || !lottery.type) {
        console.log("Validation failed, one or more input values are empty", lottery);
        let validations = [];
        for (const [key, value] of Object.entries(lottery)) {
            if (!value) {
                validations.push(`${key} cannot be empty`);
            }
        }
        return {error: new Error("Lottery validation failed", {cause: validations})};
    }

    await postData();

    return { data, error };
};

export const getLotteries = async (): Promise<{ data: Lottery[] | null; error: any }> => {

    const url = `${baseUrl}/lotteries`;

    let data: Lottery[] | null = null,
        error: any = null;

    const getData = async () => {
        try {
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });                

            if (!response.ok) {
                let error = new Error(`HTTP error: ${response.status}`);
                if (response.status !== 500) {
                    let body = await response.json();
                    error.cause = body.error;
                }
                throw error;
            }

            return data = await response.json();
        } catch (e) {
            error = e instanceof Error ? e.cause : "An error occurred";
        }
    };

    await getData();

    return { data, error };
};

export const enterLottery = async (lotteryId: string, registrantName: string): Promise<{ data: { status: string } | null; error: any }> => {

    const url = `${baseUrl}/register`;

    let data: { status: string } | null = null,
        error: any = null;

    const postData = async () => {
        const body = {
            lotteryId: lotteryId,
            name: registrantName,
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

            data = await response.json();
        } catch (e) {
            error = e instanceof Error ? e.cause : "An error occurred";
        }
    };

    if (!lotteryId || !registrantName) {
        console.log("Validation failed, one or more input values are empty", lotteryId, registrantName);        
        return {
            data: null,
            error: new Error("Registration validation failed")
        };
    }

    await postData();

    return { data, error };
};
