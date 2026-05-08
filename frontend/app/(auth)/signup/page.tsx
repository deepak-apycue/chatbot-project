"use client";

import React, { useState } from "react";
import { InputField } from "@/components/custom-ui/InputField";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/useAuthStore";
import { toast } from "react-toastify";

interface SignUpFormData {
    username: string,
    email: string,
    password: string,
    confirmPassword: string
}

export default function Signup() {
    const router = useRouter();

    const [formData, setFormData] = useState<SignUpFormData>({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [error, setError] = useState<SignUpFormData>({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const singup = useAuthStore((state) => state.signup)


    const validateUsername = (username: string) => {
        if (username.length < 3) {
            return "Username must be at least 3 characters long.";
        }
        if (!/^[a-zA-Z0-9_]+$/.test(username)) {
            return "Username can only contain letters, numbers, and underscores.";
        }
        return "";
    }

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return "Please enter a valid email address.";
        }
        if (email.length < 15 || email.length > 50) {
            return "Email must be between 10 and 50 characters long.";
        }
        return "";
    }

    const validatePassword = (password: string) => {
        if (password.length < 6) {
            return "Password must be at least 6 characters long.";
        }
        return "";
    };

    const validateConfirmPassword = (confirmPassword: string) => {
        if (confirmPassword !== formData.password) {
            return "Passwords do not match.";
        }
        return "";
    };

    const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setFormData(prev => ({ ...prev, username: value }));
        setError(prev => ({ ...prev, username: validateUsername(value) }));
    }

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setFormData(prev => ({ ...prev, email: value }))
        setError(prev => ({ ...prev, email: validateEmail(value) }))
    }

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setFormData(prev => ({ ...prev, password: value }));
        setError(prev => ({ ...prev, password: validatePassword(value) }));
    }

    const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setFormData(prev => ({ ...prev, confirmPassword: value }));
        setError(prev => ({ ...prev, confirmPassword: validateConfirmPassword(value) }));
    }

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const usernameError = validateUsername(formData.username);
        const emailError = validateEmail(formData.email);
        const passwordError = validatePassword(formData.password);
        const confirmPasswordError = validateConfirmPassword(formData.confirmPassword);

        console.log(usernameError, emailError, passwordError, confirmPasswordError)

        if (usernameError || emailError || passwordError || confirmPasswordError) {
            setError({ username: usernameError, email: emailError, password: passwordError, confirmPassword: confirmPasswordError });
            return;
        }

        const { confirmPassword: _, ...finalData } = formData

        //using signup from store
        const result = await singup(finalData)
        console.log(result)
        if (result.success) {
            toast.success(result.message)
            router.push('signin')
        } else {
            toast.error(result.message)
        }

    }


    return (
        <main className="min-h-[calc(100dvh-68px)] text-white w-full m-auto p-4 grid place-items-center">

            <div className="border border-white/50 max-w-md w-full p-4 sm:p-8 rounded-xl bg-white/10 backdrop-blur-xl">
                <h1 className="text-[clamp(1.25rem,5vw,1.8rem)] font-bold text-center">Welcome to the Signup Page!</h1>
                <p className="mt-2 text-sm sm:text-base text-center">This is where users can create a new account.</p>

                <form className="mt-4 sm:mt-6 space-y-2" onSubmit={handleSubmit}>
                    <InputField label={"Username"} placeholder={"Enter your username"} typeofInput={"text"} value={formData.username} handleChange={handleUsernameChange} message={error.username && error.username} />

                    <InputField label={"Email"} placeholder={"Enter your email address"} typeofInput={"email"} value={formData.email} handleChange={handleEmailChange} message={error.email && error.email} />

                    <InputField label={"Password"} placeholder={"Enter your password"} typeofInput={"password"} value={formData.password} handleChange={handlePasswordChange} message={error.password && error.password} />

                    <InputField label={"Confirm Password"} placeholder={"Re-enter your password"} typeofInput={"password"} value={formData.confirmPassword} handleChange={handleConfirmPasswordChange} message={error.confirmPassword && error.confirmPassword} />

                    <button type="submit" className="mt-4 w-full py-2 px-4 bg-gray-400/20 text-white rounded-md hover:bg-blue-700 transition-colors">Sign Up</button>
                </form>

                <p className="mt-4 text-sm text-center">Already have an account? <Link href="/signin" className="text-blue-500 hover:underline">Sign In </Link> here
                </p>

            </div>
        </main>
    );
}