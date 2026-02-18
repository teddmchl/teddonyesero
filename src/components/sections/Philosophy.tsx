"use client"

import { motion } from "framer-motion"
import { Section } from "@/components/layout/Section"

export function Philosophy() {
    return (
        <Section className="py-24 md:py-48" id="about">
            <div className="max-w-3xl mx-auto text-center space-y-12">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-3xl md:text-5xl font-medium tracking-tight text-text-primary leading-tight"
                >
                    "I believe software is the highest form of leverage."
                </motion.p>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-xl md:text-2xl text-text-secondary font-normal"
                >
                    I am focused on building systems that create long-term impact.
                </motion.p>
            </div>
        </Section>
    )
}
