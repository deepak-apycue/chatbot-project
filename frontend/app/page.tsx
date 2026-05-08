'use client'

import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/stores/useAuthStore";
import Link from "next/link";

export default function Home() {

  const username = useAuthStore(state => state.username)

  const isLoggedIn = !!username

  return (
    <main className="flex flex-col items-center justify-between min-w-full m-auto p-4 relative text-white">
      <div className="absolute size-100 bg-indigo-500/10 rounded-full blur-3xl shadow-[0_0_120px_rgba(79,70,229,0.25)] -z-1"></div>

      <div className="flex items-center justify-center gap-2 border py-1 px-4 rounded-full">
        <div className="size-1.5 rounded-full bg-foreground"></div>
        <p>Now in public beta</p>
      </div>
      <div className="flex flex-col items-center max-w-2xl text-center">
        <h1 className="text-[clamp(2rem,5vw,4.5rem)] font-bold leading-none">Chat smarter with AI that gets you</h1>
        <p className="mt-6 text-[clamp(1rem,3vw,1.25rem)]">A conversational AI assistant that adapts to your workflow, remembers context, and delivers answers that actually matter.</p>
      </div>
      {
        isLoggedIn ? (
          <div className="flex items-center mt-10">
            <Button asChild={true} variant="neon" size="lg" className="text-white border- bg-transparent hover:bg-gray-600">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          </div>
        ) : (
          <div className="flex items-center mt-10">
            <Button asChild={true} variant="outline" size="lg" className="text-white border- bg-transparent hover:bg-gray-600">
              <Link href="/signin">Sign In</Link>
            </Button>
            <Button asChild={true} variant="outline" size="lg" className="ml-4 text-white border- bg-transparent hover:bg-gray-600">
              <Link href="/signup">Create Account</Link>
            </Button>
          </div>
        )
      }
    </main>
  );
} 
