import React from "react";
import { FiGithub, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";

const Footer = () => {
    return (
        <footer className="bg-white/10 dark:bg-black/10 backdrop-blur-md border-t border-white/20 dark:border-white/10 h-12 flex items-center overflow-hidden fixed bottom-0 w-full z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-row justify-between items-center gap-2">
                <div className="text-center md:text-left">
                    <p className="text-gray-600 dark:text-gray-400 text-xs">
                        © {new Date().getFullYear()} Aryan Parmar. All rights reserved.
                    </p>
                </div>

                <div className="flex space-x-6">
                    <a href="https://github.com/AryanEv" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-blue-500 transition-colors">
                        <FiGithub size={20} />
                    </a>
                    <a href="https://linkedin.com/in/aryan-parmar-ab6365283" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-blue-500 transition-colors">
                        <FiLinkedin size={20} />
                    </a>
                    <a href="mailto:thearyanparmar@gmail.com" className="text-gray-500 hover:text-blue-500 transition-colors">
                        <FiMail size={20} />
                    </a>
                    <a href="tel:+919426615104" className="text-gray-500 hover:text-blue-500 transition-colors">
                        <FiPhone size={20} />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
