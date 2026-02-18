"use client"

import * as React from "react"
import { Command } from "cmdk"
import { Search, Monitor, Moon, Sun, Laptop } from "lucide-react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"

export function CommandMenu() {
    const [open, setOpen] = React.useState(false)
    const { setTheme } = useTheme()

    React.useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                setOpen((open) => !open)
            }
        }

        document.addEventListener("keydown", down)
        return () => document.removeEventListener("keydown", down)
    }, [])

    return (
        <Command.Dialog
            open={open}
            onOpenChange={setOpen}
            label="Global Command Menu"
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-[640px] w-full bg-card-bg/80 backdrop-blur-xl border border-border-color rounded-xl shadow-2xl z-50 overflow-hidden"
        >
            <div className="flex items-center border-b border-border-color px-3">
                <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
                <Command.Input
                    placeholder="Type a command or search..."
                    className="flex h-12 w-full rouned-md bg-transparent py-3 text-sm outline-none placeholder:text-text-secondary disabled:cursor-not-allowed disabled:opacity-50"
                />
            </div>
            <Command.List className="max-h-[300px] overflow-y-auto overflow-x-hidden p-2">
                <Command.Empty className="py-6 text-center text-sm text-text-secondary">
                    No results found.
                </Command.Empty>

                <Command.Group heading="Theme" className="text-text-secondary text-xs font-medium px-2 py-1.5 mb-2">
                    <Command.Item
                        onSelect={() => { setTheme("light"); setOpen(false) }}
                        className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none aria-selected:bg-accent aria-selected:text-white data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                    >
                        <Sun className="mr-2 h-4 w-4" />
                        <span>Light Mode</span>
                    </Command.Item>
                    <Command.Item
                        onSelect={() => { setTheme("dark"); setOpen(false) }}
                        className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none aria-selected:bg-accent aria-selected:text-white data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                    >
                        <Moon className="mr-2 h-4 w-4" />
                        <span>Dark Mode</span>
                    </Command.Item>
                    <Command.Item
                        onSelect={() => { setTheme("system"); setOpen(false) }}
                        className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none aria-selected:bg-accent aria-selected:text-white data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                    >
                        <Laptop className="mr-2 h-4 w-4" />
                        <span>System</span>
                    </Command.Item>
                </Command.Group>

                <Command.Group heading="Navigation" className="text-text-secondary text-xs font-medium px-2 py-1.5 mb-2">
                    <Command.Item
                        onSelect={() => {
                            const element = document.getElementById('work');
                            element?.scrollIntoView({ behavior: 'smooth' });
                            setOpen(false);
                        }}
                        className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none aria-selected:bg-accent aria-selected:text-white data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                    >
                        <Monitor className="mr-2 h-4 w-4" />
                        <span>Work</span>
                    </Command.Item>
                </Command.Group>
            </Command.List>
        </Command.Dialog>
    )
}
