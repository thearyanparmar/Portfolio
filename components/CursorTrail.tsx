"use client";

import React, { useEffect, useRef } from "react";

const CursorTrail: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!containerRef.current) return;

            const dot = document.createElement("div");
            dot.className =
                "pointer-events-none fixed w-2 h-2 bg-blue-400 rounded-full opacity-80 z-50";
            dot.style.left = `${e.clientX}px`;
            dot.style.top = `${e.clientY}px`;
            dot.style.transform = "translate(-50%, -50%)";

            // Add animation class if defined in CSS, or use inline transition
            dot.style.transition = "opacity 0.5s ease-out, transform 0.5s ease-out";

            containerRef.current.appendChild(dot);

            // Animate out
            requestAnimationFrame(() => {
                dot.style.opacity = "0";
                dot.style.transform = "translate(-50%, -50%) scale(0.5)";
            });

            setTimeout(() => {
                if (dot.parentElement) {
                    dot.remove();
                }
            }, 500);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    return <div ref={containerRef} className="pointer-events-none fixed inset-0 z-50" />;
};

export default CursorTrail;
