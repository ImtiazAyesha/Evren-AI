"use client";

import { motion, MotionProps } from "framer-motion";
import { ReactNode } from "react";

interface MotionWrapperProps extends MotionProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    duration?: number;
    y?: number;
}

export default function MotionWrapper({
    children,
    className = "",
    delay = 0,
    duration = 0.65,
    y = 28,
    ...rest
}: MotionWrapperProps) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
                duration,
                delay,
                ease: [0.22, 1, 0.36, 1],
            }}
            {...rest}
        >
            {children}
        </motion.div>
    );
}
