"use client";

import React from "react";
import { motion } from "framer-motion";

const About = () => {
    return (
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white"
                >
                    About Me
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="bg-white/20 dark:bg-black/30 backdrop-blur-lg border border-white/10 dark:border-black/20 rounded-2xl p-8 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]"
                >
                    <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                        I am a passionate Full Stack Developer currently completing my B.E. in Information Technology with an 8.0 CGPA.
                        I work as a Junior Developer at Supernova Engineers, where I build robust web applications and optimize systems for efficiency.
                    </p>
                    <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                        My expertise lies in the MERN stack (MongoDB, Express, React, Node.js) and Next.js. I have a strong interest in AI and Machine Learning,
                        particularly in leveraging LLMs for practical applications. I enjoy solving complex problems and creating intuitive, user-friendly interfaces.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
