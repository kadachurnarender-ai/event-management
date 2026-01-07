export interface Event {
    id?: number;
    title: string;
    description: string;
    date: string;
    time: string;
    location: string;
    maxSeats: number;
}

export interface Registration {
    id?: number;
    eventId: number;
    userName: string;
    userEmail: string;
    userPhone: string;
}

export interface User {
    id: number;
    username: string;
    token?: string;
}

// Types definitions
