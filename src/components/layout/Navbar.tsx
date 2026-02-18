"use client"

import * as React from "react"
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/ui/ThemeToggle"
import { MagneticButton } from "@/components/ui/MagneticButton"
import { LocalTime } from "@/components/ui/LocalTime"

const navLinks = [
    { name: "Work", href: "#work" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
]

export function Navbar() {
    const { scrollY } = useScroll()
    const [isScrolled, setIsScrolled] = React.useState(false)

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50)
    })

    return (
        <motion.header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 h-[72px] transition-all duration-300",
                isScrolled
                    ? "bg-bg-primary/80 backdrop-blur-md border-b border-border-color"
                    : "bg-transparent border-transparent"
            )}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
            <div className="max-w-[1200px] mx-auto h-full px-5 md:px-8 grid grid-cols-3 items-center">
                {/* Left: Navigation */}
                <nav className="hidden md:flex gap-6 justify-start">
                    {navLinks.map((link, i) => (
                        <motion.div
                            key={link.name}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 * i + 0.3 }}
                        >
                            <MagneticButton strength={0.2}>
                                <a
                                    href={link.href}
                                    className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors relative group"
                                >
                                    {link.name}
                                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-text-primary transition-all duration-300 group-hover:w-full" />
                                </a>
                            </MagneticButton>
                        </motion.div>
                    ))}
                </nav>

                {/* Center: Brand */}
                <div className="flex justify-center">
                    <motion.a
                        href="#"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="text-lg font-bold tracking-tight text-text-primary hover:opacity-80 transition-opacity"
                    >
                        Tedd Onyesero
                    </motion.a>
                </div>

                {/* Right: Time + Theme Toggle */}
                <div className="flex items-center justify-end gap-6">
                    <div className="hidden md:block">
                        <LocalTime />
                    </div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                    >
                        <ThemeToggle />
                    </motion.div>
                </div>
            </div>
        </motion.header>
    )
}
