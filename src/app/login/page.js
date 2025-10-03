"use client";

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Login() {

    //title page
    useEffect( () => {document.title = "Login | ClockMe";}, [] );

    return (
        <>  
            <h1>ClockMe</h1>
            <LoginButton/>
            <SignUpButton/>
        </>
    )
}

function LoginButton() {
    const router = useRouter();
    function handleLogin() {
        router.push("/dashboard");
    }

    return (
        <>
            <button onClick={handleLogin}>Login</button>
        </>
    )
}

function SignUpButton() {
    const router = useRouter();
    function handleSignUp() {
        router.push("/signup");
    }

    return (
        <>
            <button onClick={handleSignUp}>Sign Up</button>
        </>
    )
}
