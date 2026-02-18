"use client"

import { motion } from "framer-motion"
import { Section } from "@/components/layout/Section"
import { SpotlightCard } from "@/components/ui/SpotlightCard"
import { ArrowUpRight } from "lucide-react"

const explorations = [
    {
        title: "NightlifeOS",
        phase: "Architecture Phase",
        description: "Redefining how venues manage operations and guest experiences.",
    },
    {
        title: "RemoteOS",
        phase: "System Design Phase",
        description: "A new paradigm for distributed team collaboration and presence.",
    },
    {
        title: "Vehicle Intelligence Platform",
        phase: "Research Phase",
        description: "Explaining the intersection of edge computing and automotive sensors.",
    },
]

export function Explorations() {
    return (
        <Section>
            <div className="flex flex-col gap-12 w-full">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-2xl font-semibold tracking-tight"
                >
                    Selected Explorations
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {explorations.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                        >
                            <SpotlightCard className="h-full p-6 flex flex-col justify-between group cursor-default border-border-color/50">
                                <div className="space-y-4">
                                    <div className="flex justify-between items-start">
                                        <span className="text-xs font-mono uppercase tracking-wider text-text-secondary/80 border border-border-color px-2 py-1 rounded-full">
                                            {item.phase}
                                        </span>
                                        <ArrowUpRight className="h-5 w-5 text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-medium mb-2 group-hover:text-accent transition-colors">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-text-secondary leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </Section>
    )
}
