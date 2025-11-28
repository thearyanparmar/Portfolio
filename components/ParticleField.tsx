"use client";

import { useEffect, useRef, useState } from "react";

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    color: string;
}

const COLORS = ["#4285F4", "#8AB4F8", "#FFFFFF"];
const PARTICLE_COUNT = 150;
const HOVER_RADIUS = 150;
const FRICTION = 0.95;
const DRIFT_SPEED = 0.3;
const REPULSION_STRENGTH = 2.5;

export default function ParticleField() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<Particle[]>([]);
    const mouseRef = useRef({ x: -1000, y: -1000 });
    const animationFrameRef = useRef<number | undefined>(undefined);
    const [isMobile, setIsMobile] = useState(false);

    // Check if device is mobile
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        checkMobile();
        window.addEventListener("resize", checkMobile);

        return () => {
            window.removeEventListener("resize", checkMobile);
        };
    }, []);

    useEffect(() => {
        // Don't render particles on mobile
        if (isMobile) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Set canvas size
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        // Initialize particles
        const initParticles = () => {
            particlesRef.current = [];
            const safeZoneRadius = Math.min(window.innerWidth, window.innerHeight) * 0.3; // 30% of min dimension
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;

            for (let i = 0; i < PARTICLE_COUNT; i++) {
                let x, y;
                let attempts = 0;
                do {
                    x = Math.random() * window.innerWidth;
                    y = Math.random() * window.innerHeight;
                    const dx = x - centerX;
                    const dy = y - centerY;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance > safeZoneRadius) break;
                    attempts++;
                } while (attempts < 10);

                particlesRef.current.push({
                    x,
                    y,
                    vx: (Math.random() - 0.5) * DRIFT_SPEED,
                    vy: (Math.random() - 0.5) * DRIFT_SPEED,
                    size: Math.random() * 4 + 4, // 4px to 8px
                    color: COLORS[Math.floor(Math.random() * COLORS.length)],
                });
            }
        };

        // Mouse move handler
        const handleMouseMove = (e: MouseEvent) => {
            mouseRef.current.x = e.clientX;
            mouseRef.current.y = e.clientY;
        };

        // Mouse leave handler
        const handleMouseLeave = () => {
            mouseRef.current.x = -1000;
            mouseRef.current.y = -1000;
        };

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particlesRef.current.forEach((particle) => {
                // Calculate distance to mouse
                const dx = particle.x - mouseRef.current.x;
                const dy = particle.y - mouseRef.current.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                // Apply repulsion force if within hover radius
                if (distance < HOVER_RADIUS && distance > 0) {
                    const force = (HOVER_RADIUS - distance) / HOVER_RADIUS;
                    const angle = Math.atan2(dy, dx);
                    particle.vx += Math.cos(angle) * force * REPULSION_STRENGTH;
                    particle.vy += Math.sin(angle) * force * REPULSION_STRENGTH;
                }

                // Add gentle drift when mouse is far away
                if (distance > HOVER_RADIUS) {
                    particle.vx += (Math.random() - 0.5) * 0.05;
                    particle.vy += (Math.random() - 0.5) * 0.05;
                }

                // Apply friction
                particle.vx *= FRICTION;
                particle.vy *= FRICTION;

                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;

                // Boundary handling - bounce off edges
                if (particle.x < 0 || particle.x > canvas.width) {
                    particle.vx *= -1;
                    particle.x = Math.max(0, Math.min(canvas.width, particle.x));
                }
                if (particle.y < 0 || particle.y > canvas.height) {
                    particle.vy *= -1;
                    particle.y = Math.max(0, Math.min(canvas.height, particle.y));
                }

                // Draw particle
                ctx.fillStyle = particle.color;
                ctx.fillRect(
                    particle.x - particle.size / 2,
                    particle.y - particle.size / 2,
                    particle.size,
                    particle.size
                );
            });

            animationFrameRef.current = requestAnimationFrame(animate);
        };

        // Initialize
        resizeCanvas();
        initParticles();
        animate();

        // Event listeners
        window.addEventListener("resize", () => {
            resizeCanvas();
            initParticles();
        });
        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseleave", handleMouseLeave);

        // Cleanup
        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
            window.removeEventListener("resize", resizeCanvas);
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, [isMobile]);

    // Don't render canvas on mobile
    if (isMobile) return null;

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 pointer-events-none z-0"
            style={{ background: "transparent" }}
        />
    );
}
