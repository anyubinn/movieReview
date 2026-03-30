import {JWTPayload} from "jose";

export interface SessionPayload extends JWTPayload {
    userId: number;
    role?: 'USER' | 'ADMIN';
    username?: string;
}