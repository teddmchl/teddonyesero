"use client"

import { motion, useInView, MotionProps } from "framer-motion"
import { useRef } from "react"
import { cn } from "@/lib/utils"

interface TextRevealProps {
    children: string
    className?: string
    delay?: number
    duration?: number
    threshold?: number
}

export function TextReveal({
    children,
    className,
    delay = 0,
    duration = 0.8,
    threshold = 0.2,
}: TextRevealProps) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, amount: threshold })

    const words = children.split(" ")

    return (
        <div ref={ref} className={cn("overflow-hidden select-none leading-tight", className)}>
            <span className="sr-only">{children}</span>
            <motion.div
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                transition={{ staggerChildren: 0.1, delayChildren: delay }}
                className="flex flex-wrap"
            >
                {words.map((word, i) => (
                    <span key={i} className="inline-block overflow-hidden mr-[0.2em] pb-[0.1em] -mb-[0.1em]">
                        <motion.span
                            variants={{
                                hidden: { y: "100%" },
                                visible: {
                                    y: 0,
                                    transition: {
                                        duration,
                                        ease: [0.22, 1, 0.36, 1]
                                    }
                                },
                            }}
                            className="inline-block"
                        >
                            {word}
                        </motion.span>
                    </span>
                ))}
            </motion.div>
        </div>
    )
}
