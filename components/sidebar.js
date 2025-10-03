"use client";

import { useState, useEffect } from "react";
import Link from "next/link"
import Image from "next/image";
import { PanelLeftClose,
         PanelRightClose,
         LayoutGrid,
         Clock,
         FolderKanban,
         Calendar
        } from "lucide-react";


export default function Sidebar() {
    // Pakai useState
    const [isOpen, setIsOpen] = useState(true);
    
    // buat fungsi A pakai const arrow function
    const a = () =>  {
    // fungsi A dipanggil utk pakai variable setIsOpen 
        setIsOpen(!isOpen);
    };
    
    return (
        <>
            <div className= {` ${isOpen ? "w-64" : "w-20"} transition-all duration-300 h-full bg-gray-900 text-white p-4 border-r`}>
                {/* Head Sidebar */}
                <div className="flex items-center justify-between mb-6">
                    {/* Item rata kiri */}
                    <div className="flex items-center gap-2 mb-6">
                        {/* Logo */}
                        <div className="relative w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12">
                            <Image
                            src="/png-default.svg" 
                            alt="Clockme Logo"
                            width={50}
                            height={50}
                            className="object-contain filter invert"
                            />
                        </div>
                        {/* Title */}
                        {isOpen && <h1 className="text-base sm:text-xl lg:text:2xl font-bold mt-3">ClockMe</h1>}
                    </div>

                    {/* Item rata kanan */}
                    <div onClick={a}>
                        {/* Toggle buka tutup sidebar */}
                        { isOpen ? <PanelLeftClose className="mb-2" size={30} /> : <PanelRightClose className="mb-2" size={30} /> }
                    </div>
                </div>
                
                
                {/* Sidebar Menu */}
                <ul className="space-y-2 list-none">
                    <li>
                        <Link href="/dashboard" className="flex items-center gap-2 block px-4 py-2 hover:bg-gray-800 rounded-md no-underline">
                            <LayoutGrid size={18} />
                            { isOpen && <span>Dashboard</span>}
                        </Link>
                    </li>

                    <li>
                        <Link href="/time-tracker" className="flex items-center gap-2 block px-4 py-2 hover:bg-gray-800 rounded-md no-underline">
                            <Clock size={18} />
                            { isOpen && <span>Time Tracker</span>}
                        </Link>
                    </li>

                    <li>
                        <Link href="/projects" className="flex items-center gap-2 block px-4 py-2 hover:bg-gray-800 rounded-md no-underline">
                            <FolderKanban size={18} />
                            { isOpen && <span>Projects</span>}
                        </Link>
                    </li>

                    <li>
                        <Link href="/calendar" className="flex items-center gap-2 block px-4 py-2 hover:bg-gray-800 rounded-md no-underline">    
                            <Calendar size={18} />
                            { isOpen && <span>Calendar</span>}
                        </Link>
                    </li>
                </ul>
            </div>
        </>
    )
}