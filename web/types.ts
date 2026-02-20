export interface Lottery {
    id: string | null;
    name: string | null;
    prize: string | null;
    status: string | null;
    type: string | null;
}

export interface LotteryRegistration {
    lotteryId: string | null;
    registrantName: string | null;
    registrationSuccessful: boolean;
}