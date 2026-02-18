"use client"

import { useEffect, useRef } from "react"

export function AsciiBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext("2d")
        if (!ctx) return

        let animationFrameId: number
        const characters = "01" // Binary for a tech feel, or could uses other chars

        // Set canvas size
        const resizeObserver = new ResizeObserver((entries) => {
            for (const entry of entries) {
                canvas.width = entry.contentRect.width
                canvas.height = entry.contentRect.height
                initDrops()
            }
        })
        resizeObserver.observe(document.body)

        let drops: number[] = []
        const fontSize = 14

        const initDrops = () => {
            const columns = Math.ceil(canvas.width / fontSize)
            drops = new Array(columns).fill(1)
        }

        const draw = () => {
            // Semi-transparent black to create fade effect
            // Use CSS variable for background color to match theme, but canvas needs explicit color string
            // We'll read the computed style or just use a very low opacity clear

            // Clear with slight opacity for trails
            ctx.fillStyle = "rgba(0, 0, 0, 0.05)" // Very subtle fade for trails
            // In light mode this might need adjustment, but "luxury tech" usually implies dark or neutral
            // Let's stick to a very subtle approach that works on both or adapts

            const isDark = document.documentElement.classList.contains("dark")
            ctx.fillStyle = isDark ? "rgba(11, 11, 11, 0.05)" : "rgba(245, 245, 245, 0.05)"
            ctx.fillRect(0, 0, canvas.width, canvas.height)

            ctx.font = `${fontSize}px monospace`
            ctx.textAlign = "center"

            for (let i = 0; i < drops.length; i++) {
                // Random character
                const text = characters.charAt(Math.floor(Math.random() * characters.length))

                // Color
                // Luxurious subtle color
                ctx.fillStyle = isDark ? "rgba(255, 255, 255, 0.03)" : "rgba(0, 0, 0, 0.03)"

                ctx.fillText(text, i * fontSize, drops[i] * fontSize)

                // Reset drop to top randomly
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0
                }

                // Increment y coordinate
                drops[i]++
            }
        }

        const loop = () => {
            draw()
            // Throttle for cinematic feel (30fps)
            setTimeout(() => {
                animationFrameId = requestAnimationFrame(loop)
            }, 1000 / 24)
        }

        initDrops()
        loop()

        return () => {
            cancelAnimationFrame(animationFrameId)
            resizeObserver.disconnect()
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-0 pointer-events-none opacity-50 mix-blend-overlay"
            aria-hidden="true"
        />
    )
}
