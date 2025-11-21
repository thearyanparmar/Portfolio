"use client";

import React from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const projectsData = [
    {
        title: "Charger UI System",
        description:
            "Built responsive React UI for EV charger screens (Loading, Idle, Handshake, Charging, Alerts, Settings), supporting 500+ daily users. Developed an associated CMS dashboard in Next.js/Node for live charger tracking (95% uptime, load balancing).",
        tech: ["React.js", "Next.js", "Node.js"],
        links: {
            // demo: "#", // No link provided in resume
        },
    },
    {
        title: "People Management System",
        description:
            "Built a role-based penalty tracking system for HR (rules like 6 Green/year, 3 Yellow→1 Red) which cut manual tracking by 80%. Developed REST APIs and MongoDB schema, and deployed the frontend on Netlify and backend on Vercel.",
        tech: ["Express", "MongoDB", "React"],
        links: {
            demo: "https://supernova-peoplemanagement-system.netlify.app/",
        },
    },
    {
        title: "E-commerce UI",
        description:
            "Implemented dynamic category navigation and real-time cart management (React + Material-UI, 3-grid layout) during internship at Tririd.",
        tech: ["React", "Material-UI"],
        links: {},
    },
    {
        title: "ATS Resume Expert",
        description:
            "Built a Google Gemini-powered applicant tracking tool (Python & React) to evaluate 300+ resumes, boosting shortlist accuracy by ~20%. Converted PDFs to images for AI analysis.",
        tech: ["React", "Python", "Google Gemini"],
        links: {},
    },
];

const Projects = () => {
    return (
        <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white"
                >
                    Projects
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projectsData.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white/20 dark:bg-black/30 backdrop-blur-lg border border-white/10 dark:border-black/20 rounded-2xl p-6 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] hover:shadow-[0_8px_40px_0_rgba(31,38,135,0.5)] transition-all hover:-translate-y-1"
                        >
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                                {project.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                                {project.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tech.map((t) => (
                                    <span
                                        key={t}
                                        className="px-3 py-1 text-xs font-medium rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                            <div className="flex gap-4">
                                {project.links.demo && (
                                    <a
                                        href={project.links.demo}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
                                    >
                                        <FiExternalLink size={18} /> Live Demo
                                    </a>
                                )}
                                {/* Add GitHub link if available */}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
