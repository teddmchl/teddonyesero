"use client"

import { motion } from "framer-motion"
import { Section } from "@/components/layout/Section"
import { SpotlightCard } from "@/components/ui/SpotlightCard"
import { ArrowUpRight } from "lucide-react"

const projects = [
    {
        title: "Nightlife Platform Infrastructure",
        status: "In Progress",
        description: "Scalable backend systems for real-time event management.",
    },
    {
        title: "Device Control Systems",
        status: "In Progress",
        description: "IoT architecture for seamless hardware integration.",
    },
    {
        title: "Vehicle Intelligence Research",
        status: "In Progress",
        description: "AI models for autonomous vehicle telemetry analysis.",
    },
]

export function CurrentFocus() {
    return (
        <Section id="work">
            <div className="flex flex-col gap-12 w-full">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-2xl font-semibold tracking-tight"
                >
                    Current Focus
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <SpotlightCard className="h-full p-6 flex flex-col justify-between group cursor-default">
                                <div className="space-y-4">
                                    <div className="flex justify-between items-start">
                                        <span className="text-xs font-mono uppercase tracking-wider text-accent border border-accent/20 px-2 py-1 rounded-full bg-accent/5">
                                            {project.status}
                                        </span>
                                        <ArrowUpRight className="h-5 w-5 text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-medium mb-2 group-hover:text-accent transition-colors">
                                            {project.title}
                                        </h3>
                                        <p className="text-sm text-text-secondary leading-relaxed">
                                            {project.description}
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
