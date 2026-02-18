"use client"

import { Section } from "@/components/layout/Section"

export function Footer() {
    return (
        <footer className="w-full border-t border-border-color bg-bg-primary/50 backdrop-blur-sm">
            <Section className="py-8 md:py-12">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-secondary w-full">
                    {/* Left: Copyright */}
                    <div>
                        © 2026 Tedd Onyesero
                    </div>

                    {/* Right: Open to Work */}
                    <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-green-500/5">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        <span className="text-xs font-medium text-green-500">Open to Work</span>
                    </div>
                </div>
            </Section>
        </footer>
    )
}
