"use client";

import { useEffect } from 'react';


export default function SignUpForm() {

    useEffect( () => {document.title = "Sign Up | ClockMe";}, [] );

    return(
        <>
            <h1>Enter your email to sign in</h1>
            <ul>
                <li>name@youremail.com</li>
                <li>password</li>
                <li>name</li>
                <li>phone number</li>

            </ul>
            
        </>
    )
}