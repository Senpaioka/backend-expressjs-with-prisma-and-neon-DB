export type RegisterPayload = {
    name: string;
    email: string;
    password: string;
    role?: string;
};

export type LoginPayload = {
    email: string;
    password: string;
};