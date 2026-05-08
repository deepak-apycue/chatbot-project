'use client'

import { InputField } from "@/components/custom-ui/InputField";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useAuthStore } from "@/stores/useAuthStore";

interface SignInFormData {
    email: string,
    password: string
}


export default function Signin() {
    const router = useRouter();

    const [formData, setFormData] = useState<SignInFormData>({
        email: "",
        password: ""
    })
    const [error, setError] = useState<SignInFormData>({
        email: "",
        password: ""
    })

    const sigin = useAuthStore((state) => state.signin)

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return "Please enter a valid email address.";
        }
        return "";
    };

    const validatePassword = (password: string) => {
        if (password.length < 6) {
            return "Password must be at least 6 characters long.";
        }
        return "";
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setFormData(prev => ({ ...prev, email: value }));
        setError(prev => ({ ...prev, email: validateEmail(value) }));
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setFormData(prev => ({ ...prev, password: value }));
        setError(prev => ({ ...prev, password: validatePassword(value) }));
    };

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const emailError = validateEmail(formData.email);
        const passwordError = validatePassword(formData.password);

        console.log("Form Data: ", formData);
        console.log("Errors: ", { email: emailError, password: passwordError });

        if (emailError || passwordError) {
            setError({ email: emailError, password: passwordError });
            return;
        }

        if (formData.email === "admin@example.com" && formData.password === "admin123") {
            localStorage.setItem("user", JSON.stringify({ username: "Admin" }));
            window.dispatchEvent(new Event('userLogin'));
            router.push("/dashboard");
            return;
        } else {
            setError({ email: "Invalid email or password.", password: "Invalid email or password." });
        }

        const result = await sigin(formData)
        console.log(result) 
        if (result.success) {
            toast.success("Signin successful")
            router.push('/dashboard')
        } else {
            toast.error("Signin failed")
        }

        setFormData({ email: "", password: "" });
        setError({ email: "", password: "" });

    }

    return (
        <main className="min-h-[calc(100dvh-68px)] w-full m-auto p-4 grid place-items-center text-white">

            <div className="border border-white/50 max-w-md w-full p-4 sm:p-8 rounded-xl bg-white/10 backdrop-blur-xl">
                <h1 className="text-[clamp(1.25rem,5vw,1.8rem)] font-bold text-center">Welcome to the Signin Page!</h1>
                <p className="mt-2 text-sm sm:text-base text-center">This is where users can sign in to their existing account.</p>

                <form className="mt-4 sm:mt-6 space-y-2" onSubmit={handleSubmit}>

                    <InputField label={"Email"} placeholder={"Enter your email address"} typeofInput={"email"} value={formData.email} handleChange={handleEmailChange} message={error.email && error.email} />

                    <InputField label={"Password"} placeholder={"Enter your password"} typeofInput={"password"} value={formData.password} handleChange={handlePasswordChange} message={error.password && error.password} />

                    <button type="submit" className="mt-4 w-full py-2 px-4 bg-gray-400/20 text-white rounded-md hover:bg-blue-700 transition-colors">Sign In</button>
                </form>

                <p className="mt-4 text-sm text-center">Does not have an account? <Link href="/signup" className="text-blue-500 hover:underline">Sign up </Link> here
                </p>

            </div>
        </main>
    );
}