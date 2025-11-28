"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaCertificate } from "react-icons/fa";

const certificationsData = [
    {
        name: "HTML, CSS, and Javascript for Web Developers",
        issuer: "Coursera",
        link: "https://www.coursera.org/verify/QREHB4XJVDBW",
    },
    {
        name: "Data Structures",
        issuer: "Coursera",
        link: "#", // Add link if available
    },
    {
        name: "SQL for Data Science",
        issuer: "Coursera",
        link: "#",
    },
    {
        name: "IBM Exploratory Data Analysis for Machine Learning",
        issuer: "Coursera",
        link: "#",
    },
    {
        name: "C for Everyone: Programming Fundamentals",
        issuer: "Coursera",
        link: "#",
    },
    {
        name: "Prompt Engineering for ChatGPT",
        issuer: "Coursera",
        link: "#",
    },
];

const Certifications = () => {
    return (
        <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50/50 dark:bg-black/20">
            <div className="max-w-4xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white"
                >
                    Certifications
                </motion.h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {certificationsData.map((cert, index) => (
                        <motion.a
                            key={cert.name}
                            href={cert.link}
                            target="_blank"
                            rel="noreferrer"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="flex items-center gap-4 p-6 bg-white/20 dark:bg-black/30 backdrop-blur-lg border border-white/10 dark:border-black/20 rounded-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] hover:shadow-[0_8px_40px_0_rgba(31,38,135,0.5)] transition-all hover:bg-white/30 dark:hover:bg-black/40"
                        >
                            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400">
                                <FaCertificate size={24} />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">
                                    {cert.name}
                                </h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {cert.issuer}
                                </p>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
