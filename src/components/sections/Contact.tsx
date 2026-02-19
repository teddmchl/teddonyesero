"use client"

import { motion } from "framer-motion"
import { Section } from "@/components/layout/Section"
import { Button } from "@/components/ui/Button"
import { MagneticButton } from "@/components/ui/MagneticButton"

export function Contact() {
    return (
        <Section id="contact" className="py-24">
            <div className="flex flex-col items-center text-center gap-8">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl font-semibold tracking-tight"
                >
                    Contact
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    <MagneticButton strength={0.3}>
                        <a href="mailto:teddonyesero7@gmail.com" className="block">
                            <h3 className="text-4xl md:text-6xl font-bold tracking-tighter hover:text-accent transition-colors">
                                teddonyesero7@gmail.com
                            </h3>
                        </a>
                    </MagneticButton>
                </motion.div>
            </div>
        </Section>
    )
}
