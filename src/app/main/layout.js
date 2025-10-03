import React from 'react';
import Sidebar from '@components/sidebar.js';

//  Define function layout
export default function MainLayout ({children}) {
    return (
        <div className='h-screen grid grid-cols-1 lg:grid-cols-[280px_1fr]'>
            <aside className='lg:block h-screen'>
                <Sidebar /> 
            </aside>
            <main className='min-w-0'>
                {children}
            </main>
        </div>
    )
}

//  Side note
// div luar : dipakai untuk atur layout halaman--bikin 2 kolom (kalai ngga ada, susah atur posisi aside dan main agar sejajar)
// <aside> : tag html yang semantically easier to read (coder & browser), sekalian pembungkus Sidebar
// <Sidebar /> : isi menu navigasi, dipisah agar reusable
// <main> : konten utana halaman
// {children}: apapun page yang dibuka, akan tampil di area main