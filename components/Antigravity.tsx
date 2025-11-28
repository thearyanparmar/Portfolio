"use client";

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    alpha: number;
    rotation: number;
    rotationSpeed: number;
    type: 'square' | 'dot';
    life: number;
    maxLife: number;
    color: string;
}

interface AntigravityProps {
    particleCount?: number;
    intensity?: number;
}

const Antigravity: React.FC<AntigravityProps> = ({
    particleCount = 100,
    intensity = 1,
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [active, setActive] = useState(true);
    const requestRef = useRef<number | null>(null);
    const particlesRef = useRef<Particle[]>([]);
    const prefersReducedMotion = usePrefersReducedMotion();
    const rootRef = useRef<HTMLElement | null>(null);

    // Initialize root ref safely
    useEffect(() => {
        rootRef.current = document.getElementById('ag-root');
    }, []);

    // Toggle handlers


    // Keyboard toggle
    // Set active class on mount
    useEffect(() => {
        if (rootRef.current) {
            rootRef.current.classList.add('ag-active');
        }
    }, []);

    // Particle System
    const spawnParticle = useCallback((x: number, y: number, burst = false) => {
        const isDot = Math.random() < 0.2;
        const size = isDot ? Math.random() * 3 + 1 : Math.random() * 6 + 2;

        // Upward bias with some spread
        const vx = (Math.random() - 0.5) * (burst ? 4 : 1);
        const vy = burst ? -(Math.random() * 5 + 2) : -(Math.random() * 2 + 0.5);

        // Pale bluish/white tones
        const hue = 200 + Math.random() * 40; // 200-240 (blue-ish)
        const sat = Math.random() * 20; // Low saturation
        const light = 80 + Math.random() * 20; // High lightness
        const color = `hsla(${hue}, ${sat}%, ${light}%,`;

        particlesRef.current.push({
            x,
            y,
            vx,
            vy,
            size,
            alpha: 1,
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 2,
            type: isDot ? 'dot' : 'square',
            life: 0,
            maxLife: 100 + Math.random() * 100,
            color,
        });
    }, []);

    // Interaction Handler
    useEffect(() => {
        if (!active || prefersReducedMotion) return;

        const handleClick = (e: MouseEvent | TouchEvent) => {
            const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
            const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;

            // Burst spawn
            for (let i = 0; i < 8 * intensity; i++) {
                spawnParticle(clientX, clientY, true);
            }

            // Pulse effect
            if (rootRef.current) {
                rootRef.current.style.transform = 'translateY(-40px) rotateX(4deg)';
                setTimeout(() => {
                    if (rootRef.current && active) { // Check active to avoid overriding disable
                        rootRef.current.style.transform = '';
                    }
                }, 200);
            }
        };

        window.addEventListener('mousedown', handleClick);
        window.addEventListener('touchstart', handleClick);
        return () => {
            window.removeEventListener('mousedown', handleClick);
            window.removeEventListener('touchstart', handleClick);
        };
    }, [active, prefersReducedMotion, intensity, spawnParticle]);

    // Animation Loop
    const animate = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Ambient Emission - spawn from top and bottom edges to avoid hero content
        if (Math.random() < 0.1 * intensity) {
            // Randomly choose top or bottom edge
            const fromTop = Math.random() < 0.5;
            const startX = Math.random() * canvas.width; // Random X across width
            const startY = fromTop ? 0 : canvas.height; // Top or bottom edge
            spawnParticle(startX, startY);
        }

        // Update and Draw Particles
        particlesRef.current = particlesRef.current.filter((p) => {
            p.life++;
            p.x += p.vx;
            p.y += p.vy;
            p.vy -= 0.02; // Anti-gravity acceleration
            p.rotation += p.rotationSpeed;
            p.alpha = 1 - p.life / p.maxLife;

            if (p.life >= p.maxLife) return false;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.fillStyle = `${p.color} ${p.alpha})`;

            if (p.type === 'square') {
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            } else {
                ctx.beginPath();
                ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.restore();
            return true;
        });

        requestRef.current = requestAnimationFrame(animate);
    }, [intensity, spawnParticle]);

    // Handle Resize & Loop Start/Stop
    useEffect(() => {
        if (!active || prefersReducedMotion) {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
            const canvas = canvasRef.current;
            if (canvas) {
                const ctx = canvas.getContext('2d');
                ctx?.clearRect(0, 0, canvas.width, canvas.height);
            }
            particlesRef.current = [];
            return;
        }

        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth * window.devicePixelRatio;
                canvasRef.current.height = window.innerHeight * window.devicePixelRatio;
                const ctx = canvasRef.current.getContext('2d');
                if (ctx) ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
                canvasRef.current.style.width = `${window.innerWidth}px`;
                canvasRef.current.style.height = `${window.innerHeight}px`;
            }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        requestRef.current = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('resize', handleResize);
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [active, prefersReducedMotion, animate]);

    if (prefersReducedMotion) return null;

    return (
        <>
            <canvas
                ref={canvasRef}
                className="fixed inset-0 pointer-events-none z-50"
                aria-hidden="true"
            />

        </>
    );
};

export default Antigravity;
