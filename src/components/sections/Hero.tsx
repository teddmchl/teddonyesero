"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { MagneticButton } from "@/components/ui/MagneticButton"
import { Section } from "@/components/layout/Section"
import { TextReveal } from "@/components/ui/TextReveal"
import { ChevronRight } from "lucide-react"

export function Hero() {
    const { scrollY } = useScroll()
    const y = useTransform(scrollY, [0, 500], [0, 100])

    return (
        <Section className="min-h-screen flex items-center justify-center pt-32 pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center w-full">
                <div className="flex flex-col gap-6 relative z-10">
                    <div>
                        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-text-primary mb-4 leading-[1.1]">
                            <TextReveal delay={0.1}>Tedd Onyesero</TextReveal>
                        </h1>
                        <div className="text-xl md:text-2xl font-medium text-text-secondary overflow-hidden">
                            <TextReveal delay={0.3}>Software Engineer · Systems Builder</TextReveal>
                        </div>
                    </div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="text-base md:text-lg text-text-secondary max-w-[480px] leading-relaxed"
                    >
                        Designing and building software, platforms, and infrastructure shaping Africa’s technological future.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="flex items-center gap-4 mt-4"
                    >
                        <MagneticButton strength={0.3}>
                            <Button size="lg" className="rounded-full px-8 gap-2 group text-base h-12">
                                View Journey
                                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Button>
                        </MagneticButton>

                        <MagneticButton strength={0.3}>
                            <Button variant="outline" size="lg" className="rounded-full px-8 bg-transparent text-base h-12">
                                Contact
                            </Button>
                        </MagneticButton>
                    </motion.div>
                </div>

                <motion.div
                    style={{ y }}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="relative aspect-square md:aspect-[4/5] lg:aspect-square max-w-[500px] w-full mx-auto"
                >
                    <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent rounded-2xl" />
                    <div className="w-full h-full bg-card-bg rounded-2xl overflow-hidden backdrop-blur-sm border border-border-color shadow-2xl relative">
                        <div className="absolute inset-0 bg-grid-black/[0.02] dark:bg-grid-white/[0.02]" />
                        <div className="relative w-full h-full group">
                            <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay z-10" />
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="/me.png"
                                alt="Tedd Onyesero"
                                className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </Section>
    )
}
