'use client'

import React from 'react'
import { ToastContainer } from 'react-toastify'

interface ToastProviderProps {
    children: React.ReactNode
}

const ToastProvider = ({ children }: ToastProviderProps) => {
    return (
        <>
            {children}
            <ToastContainer
                position="top-right"
                autoClose={3000}
                newestOnTop={true}
                theme="light"
            />
        </>
    )
}

export default ToastProvider