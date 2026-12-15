"use client";
import { SessionProvider } from 'next-auth/react';
import type { Session } from 'next-auth';

// Pass session={null} to start signed out without asking the server
// (used while the sign-in pages are hidden, see src/proxy.ts).
export default function AuthProvider({ children, session }: { children: React.ReactNode; session?: Session | null }) {
    return <SessionProvider session={session}>{children}</SessionProvider>;
}
