"use client";

import React from "react";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiGithub, FiLinkedin } from "react-icons/fi";

const Contact = () => {
    return (
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl font-bold mb-12 text-gray-900 dark:text-white"
                >
                    Get In Touch
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                    <a
                        href="mailto:thearyanparmar@gmail.com"
                        className="flex flex-col items-center justify-center p-8 bg-white/20 dark:bg-black/30 backdrop-blur-lg border border-white/10 dark:border-black/20 rounded-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] hover:shadow-[0_8px_40px_0_rgba(31,38,135,0.5)] transition-all group"
                    >
                        <div className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                            <FiMail size={32} />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Email</h3>
                        <p className="text-gray-600 dark:text-gray-300">thearyanparmar@gmail.com</p>
                    </a>

                    <a
                        href="tel:+919426615104"
                        className="flex flex-col items-center justify-center p-8 bg-white/20 dark:bg-black/30 backdrop-blur-lg border border-white/10 dark:border-black/20 rounded-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] hover:shadow-[0_8px_40px_0_rgba(31,38,135,0.5)] transition-all group"
                    >
                        <div className="p-4 bg-green-100 dark:bg-green-900/30 rounded-full text-green-600 dark:text-green-400 mb-4 group-hover:scale-110 transition-transform">
                            <FiPhone size={32} />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Phone</h3>
                        <p className="text-gray-600 dark:text-gray-300">+91 9426615104</p>
                    </a>

                    <a
                        href="https://github.com/AryanEv"
                        target="_blank"
                        rel="noreferrer"
                        className="flex flex-col items-center justify-center p-8 bg-white/20 dark:bg-black/30 backdrop-blur-lg border border-white/10 dark:border-black/20 rounded-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] hover:shadow-[0_8px_40px_0_rgba(31,38,135,0.5)] transition-all group"
                    >
                        <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-900 dark:text-white mb-4 group-hover:scale-110 transition-transform">
                            <FiGithub size={32} />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">GitHub</h3>
                        <p className="text-gray-600 dark:text-gray-300">AryanEv</p>
                    </a>

                    <a
                        href="https://linkedin.com/in/aryan-parmar-ab6365283"
                        target="_blank"
                        rel="noreferrer"
                        className="flex flex-col items-center justify-center p-8 bg-white/20 dark:bg-black/30 backdrop-blur-lg border border-white/10 dark:border-black/20 rounded-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] hover:shadow-[0_8px_40px_0_rgba(31,38,135,0.5)] transition-all group"
                    >
                        <div className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                            <FiLinkedin size={32} />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">LinkedIn</h3>
                        <p className="text-gray-600 dark:text-gray-300">Aryan Parmar</p>
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
