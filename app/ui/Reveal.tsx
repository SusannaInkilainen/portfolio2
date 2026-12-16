"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
    children: ReactNode;
    delay?: number;
    className?: string;
};

// Näyttää sisällön pehmeällä fade-in-animaatiolla, kun se tulee näkyviin.
export default function Reveal({ children, delay = 0, className }: Props) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay, ease: "easeOut" }}
        >
            {children}
        </motion.div>
    );
}
