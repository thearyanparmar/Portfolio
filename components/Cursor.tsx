'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface CursorProps {
    particleCount?: number;
    baseColor?: string;
    hoverColor?: string;
    mixBlendMode?: 'normal' | 'multiply' | 'screen' | 'overlay' | 'darken' | 'lighten' | 'color-dodge' | 'color-burn' | 'hard-light' | 'soft-light' | 'difference' | 'exclusion' | 'hue' | 'saturation' | 'color' | 'luminosity';
}

const Cursor: React.FC<CursorProps> = ({
    particleCount = 12,
    baseColor = 'bg-black dark:bg-white',
    hoverColor = 'bg-blue-500',
    mixBlendMode = 'difference',
}) => {
    const cursorRef = useRef<HTMLDivElement>(null);
    const particlesRef = useRef<HTMLDivElement[]>([]);
    const requestRef = useRef<number | null>(null);
    const previousTimeRef = useRef<number | null>(null);

    // Cursor state (refs for performance)
    const mouse = useRef({ x: -100, y: -100 });
    const cursor = useRef({ x: -100, y: -100 });
    const particles = useRef(Array.from({ length: particleCount }, () => ({ x: -100, y: -100 })));

    const [isHovering, setIsHovering] = useState(false);
    const [isClicking, setIsClicking] = useState(false);
    const [hoverLabel, setHoverLabel] = useState<string | null>(null);
    const [isVisible, setIsVisible] = useState(false);

    const prefersReducedMotion = usePrefersReducedMotion();

    useEffect(() => {
        if (typeof window === 'undefined' || prefersReducedMotion) return;

        const onMouseMove = (e: MouseEvent) => {
            mouse.current = { x: e.clientX, y: e.clientY };
            if (!isVisible) setIsVisible(true);
        };

        const onMouseDown = () => setIsClicking(true);
        const onMouseUp = () => setIsClicking(false);

        const onMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const isLink = target.closest('a, button, [data-cursor="hover"]');

            if (isLink) {
                setIsHovering(true);
                const label = target.getAttribute('data-cursor-label') || target.closest('[data-cursor-label]')?.getAttribute('data-cursor-label');
                setHoverLabel(label || null);
            }
        };

        const onMouseOut = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.closest('a, button, [data-cursor="hover"]')) {
                setIsHovering(false);
                setHoverLabel(null);
            }
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mouseup', onMouseUp);
        document.addEventListener('mouseover', onMouseOver);
        document.addEventListener('mouseout', onMouseOut);

        // Hide default cursor
        document.body.style.cursor = 'none';

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('mouseup', onMouseUp);
            document.removeEventListener('mouseover', onMouseOver);
            document.removeEventListener('mouseout', onMouseOut);
            document.body.style.cursor = '';
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [prefersReducedMotion, isVisible]);

    const animate = (time: number) => {
        if (previousTimeRef.current !== undefined) {
            // Smooth cursor movement (lerp)
            const lerp = (start: number, end: number, factor: number) => start + (end - start) * factor;

            // Main cursor follows mouse closely
            cursor.current.x = lerp(cursor.current.x, mouse.current.x, 0.2);
            cursor.current.y = lerp(cursor.current.y, mouse.current.y, 0.2);

            if (cursorRef.current) {
                cursorRef.current.style.transform = `translate3d(${cursor.current.x}px, ${cursor.current.y}px, 0) scale(${isHovering ? 2.5 : isClicking ? 0.8 : 1})`;
            }

            // Particles follow each other to create trail
            particles.current.forEach((particle, index) => {
                const target = index === 0 ? cursor.current : particles.current[index - 1];
                particle.x = lerp(particle.x, target.x, 0.15);
                particle.y = lerp(particle.y, target.y, 0.15);

                const el = particlesRef.current[index];
                if (el) {
                    el.style.transform = `translate3d(${particle.x}px, ${particle.y}px, 0) scale(${1 - index / particleCount})`;
                }
            });
        }
        previousTimeRef.current = time;
        requestRef.current = requestAnimationFrame(animate);
    };

    useEffect(() => {
        if (!prefersReducedMotion && typeof window !== 'undefined') {
            requestRef.current = requestAnimationFrame(animate);
        }
        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [prefersReducedMotion, isHovering, isClicking]);

    if (prefersReducedMotion) return null;

    return (
        <div className="pointer-events-none fixed inset-0 z-[150] overflow-hidden">
            {/* Trail Particles */}
            {Array.from({ length: particleCount }).map((_, i) => (
                <div
                    key={i}
                    ref={(el) => { if (el) particlesRef.current[i] = el; }}
                    className={`absolute left-0 top-0 h-3 w-3 rounded-full opacity-50 ${baseColor}`}
                    style={{
                        willChange: 'transform',
                        mixBlendMode: mixBlendMode as any
                    }}
                />
            ))}

            {/* Main Cursor */}
            <div
                ref={cursorRef}
                className={`absolute left-0 top-0 flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-colors duration-200 ${isHovering ? hoverColor : baseColor}`}
                style={{
                    willChange: 'transform',
                    mixBlendMode: mixBlendMode as any
                }}
            >
                {/* Ripple Effect on Click */}
                {isClicking && (
                    <div className="absolute h-full w-full animate-ping rounded-full bg-white opacity-75" />
                )}

                {/* Hover Label */}
                {isHovering && hoverLabel && (
                    <span className="absolute top-full mt-2 whitespace-nowrap rounded bg-black/80 px-2 py-1 text-[10px] text-white opacity-0 transition-opacity duration-300 animate-in fade-in">
                        {hoverLabel}
                    </span>
                )}
            </div>
        </div>
    );
};

export default Cursor;
