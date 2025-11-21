"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    SiJavascript,
    SiPython,
    SiReact,
    SiNextdotjs,
    SiNodedotjs,
    SiExpress,
    SiTailwindcss,
    SiRedux,
    SiMongodb,
    SiGit,
    SiPostman,
    SiN8N,
    SiJsonwebtokens,
} from "react-icons/si";
import { FaBrain, FaCode, FaDatabase, FaTools, FaCube, FaCubes, FaServer, FaKey, FaMagic, FaSearch } from "react-icons/fa";

const skillsData = [
    {
        category: "Languages",
        icon: <FaCode className="text-blue-500" />,
        skills: [
            { name: "JavaScript (ES6+)", icon: <SiJavascript className="text-yellow-400" /> },
            { name: "Python", icon: <SiPython className="text-blue-400" /> },
        ],
    },
    {
        category: "Web Dev",
        icon: <SiReact className="text-cyan-400" />,
        skills: [
            { name: "React.js", icon: <SiReact className="text-cyan-400" /> },
            { name: "Next.js", icon: <SiNextdotjs className="text-white dark:text-white text-black" /> },
            { name: "Node.js", icon: <SiNodedotjs className="text-green-500" /> },
            { name: "Express.js", icon: <SiExpress className="text-gray-500 dark:text-gray-300" /> },
            { name: "TailwindCSS", icon: <SiTailwindcss className="text-cyan-300" /> },
            { name: "Redux", icon: <SiRedux className="text-purple-500" /> },
        ],
    },
    {
        category: "Database",
        icon: <FaDatabase className="text-green-400" />,
        skills: [
            { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
            { name: "VectorDB", icon: <FaCube className="text-purple-500" /> },

        ],
    },
    {
        category: "Tools & Concepts",
        icon: <FaTools className="text-gray-400" />,
        skills: [
            { name: "Git", icon: <SiGit className="text-orange-500" /> },
            { name: "Postman", icon: <SiPostman className="text-orange-400" /> },
            { name: "OOP", icon: <FaCubes className="text-blue-500" /> },
            { name: "REST APIs", icon: <FaServer className="text-green-500" /> },
            { name: "JWT Auth", icon: <SiJsonwebtokens className="text-indigo-500" /> },
        ],
    },
    {
        category: "Artificial Intelligence",
        icon: <FaBrain className="text-pink-500" />,
        skills: [
            { name: "Prompt Engineering", icon: <FaMagic className="text-purple-400" /> },
            { name: "N8N", icon: <SiN8N className="text-orange-500" /> },
            { name: "RAG System", icon: <FaSearch className="text-cyan-500" /> }
        ],
    },
];

const Skills = () => {
    return (
        <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50/50 dark:bg-black/20">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white"
                >
                    Skills
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skillsData.map((category, index) => (
                        <motion.div
                            key={category.category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white/20 dark:bg-black/30 backdrop-blur-lg border border-white/10 dark:border-black/20 rounded-2xl p-6 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] hover:shadow-[0_8px_40px_0_rgba(31,38,135,0.5)] transition-all"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="text-2xl">{category.icon}</div>
                                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                                    {category.category}
                                </h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill) => (
                                    <span
                                        key={skill.name}
                                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 text-sm text-gray-700 dark:text-gray-300"
                                    >
                                        {skill.icon && <span className="text-lg">{skill.icon}</span>}
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
