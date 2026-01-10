"use client";

import { MotionValue, useTransform, motion } from "framer-motion";

interface OverlayProps {
    scrollYProgress: MotionValue<number>;
}

export default function Overlay({ scrollYProgress }: OverlayProps) {
    // Section 1: VISIONS Intro (0% - 15%)
    const opacityVisions = useTransform(scrollYProgress, [0, 0.08, 0.15], [0, 1, 0]);
    const yVisions = useTransform(scrollYProgress, [0, 0.15], [50, -50]);

    // Section 2: Quote (20% - 40%)
    const opacityQuote = useTransform(scrollYProgress, [0.2, 0.3, 0.4], [0, 1, 0]);
    const yQuote = useTransform(scrollYProgress, [0.2, 0.4], [50, -50]);

    // Section 3: Name Reveal (45% - 70%)
    const opacityName = useTransform(scrollYProgress, [0.45, 0.55, 0.7], [0, 1, 0]);
    const yName = useTransform(scrollYProgress, [0.45, 0.7], [50, -100]);

    return (
        <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
            {/* VISIONS Text */}
            <motion.div
                style={{ opacity: opacityVisions, y: yVisions }}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-full max-w-4xl px-4"
            >
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500">
                    VISIONS
                </h1>
                <p className="mt-4 text-xl md:text-2xl text-neutral-400 font-light">
                    Digital Experiences Redefined
                </p>
            </motion.div>

            {/* Quote Text */}
            <motion.div
                style={{ opacity: opacityQuote, y: yQuote }}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-full max-w-2xl px-4"
            >
                <p className="text-3xl md:text-5xl font-serif text-white leading-tight">
                    "We craft stories that <span className="text-blue-500 italic">move</span> you."
                </p>
            </motion.div>

            {/* Name Text */}
            <motion.div
                style={{ opacity: opacityName, y: yName }}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-full px-4"
            >
                <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-white drop-shadow-lg bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-400">
                    Sankeerth C V
                </h1>
            </motion.div>
        </div>
    );
}
