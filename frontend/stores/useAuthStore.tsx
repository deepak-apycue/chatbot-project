'use client'

import { client } from "@/lib/apolloClient";
import { SIGNUP_MUTATION, SIGNIN_MUTATION } from "@/lib/graphql/mutations";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface SignUpResponse {
    message: string,
}

interface SignInResponse {
    username: string,
    token: string
}

interface SignUpData {
    username: string,
    email: string,
    password: string,
}

interface AuthState {
    username: string | null,
    token: string | null,
    isLoading: boolean | null,
    error: string | null | undefined,
    signup: (userData: SignUpData) => Promise<{ success: boolean, message: string }>,
    signin: (userData: Omit<SignUpData, "username">) => Promise<{ success: boolean, message: string }>,
    logout: () => { success: boolean }
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            //State
            username: '',
            token: null,
            isLoading: null,
            error: null,

            //Sign Up
            signup: async (userData: SignUpData) => {
                try {
                    set({ isLoading: true, error: null })

                    const { data } = await client.mutate<{
                        signup: SignUpResponse
                    }>({
                        mutation: SIGNUP_MUTATION,
                        variables: {
                            data: userData
                        }
                    })

                    if (!data?.signup) {
                        throw new Error("Signup failed")
                    }

                    const signupData = data.signup
                    set({ isLoading: false })

                    console.log(signupData)

                    return { success: true, message: signupData.message }

                } catch (err: any) {
                    const errorMessage = err?.graphQLErrors?.[0]?.message || err?.message || "Signup Failed"

                    set({
                        error: errorMessage,
                        isLoading: false
                    })
                    return { success: false, message: errorMessage }
                }
            },

            //sign in
            signin: async (userData: Omit<SignUpData, "username">) => {
                try {
                    set({ isLoading: true, error: null })

                    const { data } = await client.mutate<{
                        signin: SignInResponse
                    }>({
                        mutation: SIGNIN_MUTATION,
                        variables: {
                            data: userData
                        }
                    })

                    if (!data?.signin) {
                        throw new Error("SignIn failed")
                    }

                    const signinData = data.signin

                    set({
                        username: signinData.username,
                        isLoading: false,
                        token: signinData.token
                    })

                    return { success: true, message: signinData.username }

                } catch (err: any) {
                    const errorMessage = err?.graphQLErrors?.[0]?.message || err?.message || "SignIn Failed"

                    set({
                        error: errorMessage,
                        isLoading: false
                    })
                    return { success: false, message: errorMessage }
                }
            },

            logout: (): { success: boolean } => {
                set({
                    username: null,
                    token: null,
                })

                return { success: true }
            }
        }),
        {
            name: 'username',
            storage: createJSONStorage(() => localStorage),

            partialize: (state) => ({
                username: state.username,
                token: state.token
            })
        }
    )
)