'use client';

import { useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';

interface JwtPayload {
    id: number;
    username: string;
}

export function useCurrentUser() {
    const [user, setUser] = useState<JwtPayload | null>(null);

    const token = localStorage.getItem('token');

    if (!token) {
        setUser(null);
        return;
    }

    try {
        const decoded = jwtDecode<JwtPayload>(token);
        setUser(decoded);
    } catch (error) {
        console.error('Invalid token:', error);
        setUser(null);
    }

    return user;
}
