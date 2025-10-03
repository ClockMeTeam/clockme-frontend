"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from 'react';

export default function Dashboard() {

    useEffect( () => {document.title = "Home | ClockMe";}, [] );

    return(
        <>
            <h1>Good Morning, nama</h1>
            <LogoutButton/>
        </>
    )
}

function LogoutButton() {
    const router = useRouter();
    function handleLogout() {
        router.push("/login");
    }

    return (
        <>
            <button onClick={handleLogout}>Logout</button>
        </>
    )
}