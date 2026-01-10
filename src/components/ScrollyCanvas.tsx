"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useSpring, useTransform } from "framer-motion";
import Overlay from "./Overlay";

export default function ScrollyCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);

    // Scroll Progress (0 to 1) attached to container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Smooth scroll progress for smoother animation
    // Smooth scroll progress for smoother animation
    // Adjusted for "fluid" feel: Higher damping, lower stiffness, slight mass increase.
    const smoothProgress = useSpring(scrollYProgress, {
        mass: 0.2,
        stiffness: 80,
        damping: 20,
        restDelta: 0.001
    });

    const frameIndex = useTransform(smoothProgress, [0, 1], [0, 119]);

    // Load Images Effect
    useEffect(() => {
        const loadImages = async () => {
            const imgArray: HTMLImageElement[] = [];
            const frameCount = 120;

            const promises = [];

            for (let i = 0; i < frameCount; i++) {
                const promise = new Promise<void>((resolve, reject) => {
                    const img = new Image();
                    const fileName = `${i.toString().padStart(3, "0")}.webp`;
                    img.src = `/sequence/${fileName}`;
                    img.onload = () => {
                        imgArray[i] = img; // Keep order
                        resolve();
                    };
                    img.onerror = reject;
                });
                promises.push(promise);
            }

            await Promise.all(promises);
            setImages(imgArray);
            setLoaded(true);
        };

        loadImages();
    }, []);

    // Canvas Render Loop
    useEffect(() => {
        if (!loaded || !canvasRef.current || images.length === 0) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const render = () => {
            const index = Math.min(
                Math.max(Math.round(frameIndex.get()), 0),
                images.length - 1
            );

            const img = images[index];
            if (!img) return;

            // Object Fit Cover Logic
            const canvasRatio = canvas.width / canvas.height;
            const imgRatio = img.width / img.height;

            let drawWidth, drawHeight, offsetX, offsetY;

            if (canvasRatio > imgRatio) {
                drawWidth = canvas.width;
                drawHeight = canvas.width / imgRatio;
                offsetX = 0;
                offsetY = (canvas.height - drawHeight) / 2;
            } else {
                drawWidth = canvas.height * imgRatio;
                drawHeight = canvas.height;
                offsetX = (canvas.width - drawWidth) / 2;
                offsetY = 0;
            }

            // Clear only if needed, but cover usually overwrites everything.
            // ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

            requestAnimationFrame(render);
        };

        const unsubscribe = frameIndex.on("change", () => {
            // We can drive render from here or utilize rAF loop if we want continuous updates or just on scroll.
            // rAF loop is smoother if using spring.
        });

        // Start render loop
        const loop = () => {
            render();
            requestAnimationFrame(loop);
        };
        const frameId = requestAnimationFrame(loop);

        return () => {
            cancelAnimationFrame(frameId);
            unsubscribe();
        };
    }, [loaded, frameIndex, images]);

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                // Force re-render if needed or rely on loop
            }
        };
        window.addEventListener("resize", handleResize);
        handleResize(); // Init
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div ref={containerRef} className="relative h-[500vh] bg-black">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 h-full w-full"
                />
                {!loaded && (
                    <div className="absolute inset-0 flex items-center justify-center text-white bg-black z-50">
                        <div className="text-xl tracking-widest uppercase">Loading Experience...</div>
                    </div>
                )}

                {/* Overlay Component driven by same scroll progress */}
                <Overlay scrollYProgress={smoothProgress} />
            </div>

            {/* Optional Debug: Show Frame Index */}
            {/* <motion.div className="fixed top-4 right-4 bg-red-500 text-white p-2 z-50 rounded">
                {frameIndex}
            </motion.div> */}
        </div>
    );
}
