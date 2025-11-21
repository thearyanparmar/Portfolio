"use client";

import React from "react";

import Footer from "./Footer";


const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <main className="min-h-screen pt-16 flex flex-col">{children}</main>
            <Footer />
        </>
    );
};

export default Layout;
