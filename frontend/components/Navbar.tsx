'use client'

import Link from "next/link";
import { Button } from "./ui/button";
import { useAuthStore } from "@/stores/useAuthStore";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function Navbar() {
    const router = useRouter()

    const username = useAuthStore(state => state.username)
    const logout = useAuthStore(state => state.logout)

    const isLoggedIn = !!username

    const handleLogout = () => {
        const result = logout()

        if(result.success){
            toast.success("User Logout successfully")
            router.push('/')
        }
    }

    return (
        <nav className="bg-main-background px-6 py-4">
            <div className="container mx-auto flex items-center justify-between">
                <Link href="/" className="text-white text-xl font-bold">
                    NexaAI
                </Link>

                {isLoggedIn ? (
                    <div className="flex items-center text-white">
                        <span className="mr-4">Welcome, {username?.toUpperCase()}</span>
                        <Button
                            variant="outline"
                            size="lg"
                            className="text-white border- bg-transparent hover:bg-gray-600"
                            onClick={handleLogout}
                        >
                            Logout
                        </Button>
                    </div>
                ) : (
                    <div className="flex items-center">
                        <Button asChild={true} variant="outline" size="lg" className="text-white border- bg-transparent hover:bg-gray-600">
                            <Link href="/signin">Sign In</Link>
                        </Button>
                        <Button asChild={true} variant="outline" size="lg" className="ml-4 text-white border- bg-transparent hover:bg-gray-600">
                            <Link href="/signup">Create Account</Link>
                        </Button>
                    </div>
                )}
            </div>
        </nav>
    )
}