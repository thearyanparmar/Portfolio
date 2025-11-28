"use client";

import React from "react";
import { ReactTyped } from "react-typed";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import ParticleField from "./ParticleField";

const Hero = () => {
    return (
        <section id="hero" className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
            <ParticleField />

            {/* Dark gradient overlay for text contrast */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/20 z-0" />

            <div className="relative z-10 w-full max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-[10px] items-center justify-items-center">

                    {/* Left Column - Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="order-2 lg:order-1 text-center lg:text-left lg:justify-self-end lg:pr-4 lg:ml-[100px]"
                    >
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4"
                        >
                            Hey, I&apos;m{" "}
                            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                                Aryan Parmar
                            </span>
                        </motion.h1>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.25 }}
                            className="text-xl sm:text-2xl lg:text-3xl text-gray-600 dark:text-gray-300 mb-8 h-12"
                        >
                            <ReactTyped
                                strings={[
                                    "Full Stack Developer",
                                    "Next.js Expert",
                                    "AI/LLM Enthusiast",
                                    "AI Automation Expert",
                                ]}
                                typeSpeed={50}
                                backSpeed={30}
                                loop
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                        >
                            <a
                                href="/Aryan_Parmar.pdf"
                                download
                                className="group px-8 py-3 bg-blue-500/90 hover:bg-blue-600 backdrop-blur-md text-white rounded-full font-medium transition-all shadow-lg hover:shadow-blue-500/50 hover:scale-105 border border-blue-400/30"
                            >
                                Download Resume
                            </a>
                            <Link
                                href="#contact"
                                className="group px-8 py-3 bg-white/10 dark:bg-gray-800/50 backdrop-blur-md text-gray-900 dark:text-white border border-white/20 dark:border-gray-700/50 hover:border-blue-500/50 dark:hover:border-blue-400/50 rounded-full font-medium transition-all shadow-lg hover:scale-105 hover:bg-white/20 dark:hover:bg-gray-800/70"
                            >
                                Contact Me
                            </Link>
                        </motion.div>
                    </motion.div>

                    {/* Right Column - Avatar */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        className="order-1 lg:order-2 flex justify-center lg:justify-start lg:pl-4"
                    >
                        <motion.div
                            whileHover={{ scale: 1.05, rotateZ: 2 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="relative group"
                        >
                            {/* Glass container with border and glow */}
                            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
                                {/* Outer glow */}
                                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/30 to-purple-600/30 blur-2xl group-hover:blur-3xl transition-all duration-500" />

                                {/* Glass border */}
                                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-blue-500/10 p-[3px] backdrop-blur-sm">
                                    <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-900/80 to-black/60 backdrop-blur-md overflow-hidden border-2 border-white/10">
                                        <Image
                                            src="/images/avatar-1200.png"
                                            alt="Aryan Parmar - professional portrait"
                                            fill
                                            className="object-cover"
                                            priority
                                            sizes="(max-width: 640px) 256px, (max-width: 1024px) 320px, 384px"
                                        />
                                    </div>
                                </div>

                                {/* Floating accent elements */}
                                <motion.div
                                    animate={{
                                        y: [0, -10, 0],
                                        opacity: [0.5, 0.8, 0.5]
                                    }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                    className="absolute -top-4 -right-4 w-20 h-20 bg-blue-500/20 rounded-full blur-xl"
                                />
                                <motion.div
                                    animate={{
                                        y: [0, 10, 0],
                                        opacity: [0.3, 0.6, 0.3]
                                    }}
                                    transition={{
                                        duration: 4,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                        delay: 1
                                    }}
                                    className="absolute -bottom-6 -left-6 w-24 h-24 bg-purple-500/20 rounded-full blur-xl"
                                />
                            </div>
                        </motion.div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
