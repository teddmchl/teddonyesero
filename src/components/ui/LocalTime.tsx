"use client"

import { useEffect, useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
// We'll simplisticly list a few major timezones for the dropdown
const timeZones = [
    { label: "Nairobi", zone: "Africa/Nairobi" },
    { label: "London", zone: "Europe/London" },
    { label: "New York", zone: "America/New_York" },
    { label: "Tokyo", zone: "Asia/Tokyo" },
    { label: "San Francisco", zone: "America/Los_Angeles" },
]

export function LocalTime() {
    const [time, setTime] = useState<string>("")
    const [activeZone, setActiveZone] = useState(timeZones[0])
    const [isOpen, setIsOpen] = useState(false)

    const initialized = useRef(false)

    // Auto-detect user timezone
    useEffect(() => {
        if (initialized.current) return
        initialized.current = true

        const userZone = Intl.DateTimeFormat().resolvedOptions().timeZone
        const startZone = timeZones.find(tz => tz.zone === userZone) || timeZones[0]

        setActiveZone(startZone)
    }, [])

    useEffect(() => {
        const updateTime = () => {
            const now = new Date()
            setTime(now.toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false,
                timeZone: activeZone.zone
            }))
        }

        updateTime()
        const interval = setInterval(updateTime, 1000)
        return () => clearInterval(interval)
    }, [activeZone])

    if (!time) return <div className="h-4 w-20 bg-border-color/20 rounded animate-pulse" />

    return (
        <div className="relative z-50">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 font-mono text-xs text-text-secondary hover:text-text-primary transition-colors focus:outline-none"
            >
                <div className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </div>
                <span>{activeZone.label}</span>
                <span>{time}</span>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />

                        {/* Dropdown */}
                        <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="absolute top-full right-0 mt-2 w-48 py-1 bg-card-bg/90 backdrop-blur-xl border border-border-color rounded-xl shadow-xl overflow-hidden z-50 flex flex-col"
                        >
                            {timeZones.map((tz) => (
                                <button
                                    key={tz.zone}
                                    onClick={() => {
                                        setActiveZone(tz)
                                        setIsOpen(false)
                                    }}
                                    className={cn(
                                        "px-3 py-2 text-xs text-left font-mono hover:bg-accent/10 hover:text-accent transition-colors",
                                        activeZone.zone === tz.zone ? "text-accent bg-accent/5" : "text-text-secondary"
                                    )}
                                >
                                    {tz.label}
                                </button>
                            ))}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    )
}
