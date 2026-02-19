"use client"

import { motion, useSpring, useTransform, useMotionValue, useScroll } from "framer-motion"
import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"
// import Image from "next/image" // Assuming we had a real image, but we'll use a placeholder div

export function IdentityTag() {
    const [isFlipped, setIsFlipped] = useState(false)
    const { scrollY } = useScroll()

    // Exit animation based on scroll
    const opacity = useTransform(scrollY, [0, 200], [1, 0])
    const yScroll = useTransform(scrollY, [0, 200], [0, -100])
    const pointerEvents = useTransform(scrollY, (v) => v > 150 ? "none" : "auto")

    // Spring physics for drop animation
    const yDrop = useSpring(-500, { stiffness: 100, damping: 15 })
    const y = useMotionValue(0) // Combine drop and scroll manually if needed, or just apply transform style

    // Holographic effect mouse tracking
    const x = useMotionValue(0)
    const yRotate = useTransform(x, [-150, 150], [-15, 15])

    useEffect(() => {
        // Drop in after a delay
        const timeout = setTimeout(() => {
            yDrop.set(0)
        }, 1200) // Delay to let other animations start first
        return () => clearTimeout(timeout)
    }, [yDrop])

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        x.set(e.clientX - centerX)
    }

    const handleMouseLeave = () => {
        x.set(0)
    }

    return (
        <div className="perspective-1000 fixed top-24 right-8 md:right-12 z-40 hidden lg:block">
            <motion.div
                style={{
                    y: yDrop, // Apply drop spring
                    opacity,  // Apply scroll opacity
                    translateY: yScroll, // Apply scroll upward movement
                    rotateY: isFlipped ? 180 : 0,
                    pointerEvents
                }}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                className="relative w-[300px] h-[180px] cursor-pointer preserve-3d group"
                onClick={() => setIsFlipped(!isFlipped)}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            >
                {/* Lanyard String visual */}
                <div className="absolute -top-[100px] left-1/2 -translate-x-1/2 w-1 h-[100px] bg-border-color origin-bottom animate-sway" />

                {/* Front Face */}
                <div className="absolute inset-0 backface-hidden bg-card-bg/90 backdrop-blur-xl border border-border-color rounded-xl overflow-hidden shadow-2xl">
                    {/* Holographic Sheen */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent skew-x-12 group-hover:animate-shine pointer-events-none" />

                    <div className="p-5 flex gap-4 items-center h-full">
                        {/* Photo */}
                        <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-accent/30 shadow-inner bg-black/20">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="/me.png"
                                alt="ID Photo"
                                className="w-full h-full object-cover opacity-90 mix-blend-luminosity hover:mix-blend-normal transition-all"
                            />
                        </div>

                        <div className="space-y-1">
                            <h3 className="font-bold text-lg text-text-primary">Tedd Onyesero</h3>
                            <p className="text-xs font-mono text-accent uppercase tracking-wider">System Architect</p>
                            <div className="h-0.5 w-12 bg-accent mt-2" />
                            <p className="text-[10px] text-text-secondary mt-1">ID: 884-21-SYS</p>
                        </div>
                    </div>

                    <div className="absolute bottom-2 right-4 text-[9px] text-text-secondary/50 font-mono">
                        ACCESS GRANTED
                    </div>
                </div>

                {/* Back Face */}
                <div className="absolute inset-0 backface-hidden bg-bg-primary border border-border-color rounded-xl overflow-hidden shadow-2xl rotate-y-180 p-5 flex flex-col justify-between">
                    <div>
                        <h4 className="text-xs font-mono text-text-secondary uppercase">Clearance Level</h4>
                        <p className="text-sm font-bold text-text-primary">L5 - ADMINISTRATOR</p>
                    </div>

                    <div className="flex justify-between items-end">
                        <div>
                            <h4 className="text-xs font-mono text-text-secondary uppercase">Location</h4>
                            <p className="text-sm font-bold text-text-primary">Nairobi, KE</p>
                        </div>

                        {/* QR Code Placeholder */}
                        <div className="w-12 h-12 bg-text-primary/10 rounded flex items-center justify-center">
                            <div className="w-8 h-8 bg-text-primary/80" style={{ maskImage: 'url("data:image/svg+xml,...")' }} /> {/* Simulated QR */}
                            <div className="grid grid-cols-4 gap-0.5 p-1 w-full h-full">
                                {Array.from({ length: 16 }).map((_, i) => (
                                    <div key={i} className={cn("bg-text-primary", Math.random() > 0.5 ? "opacity-100" : "opacity-20")} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
