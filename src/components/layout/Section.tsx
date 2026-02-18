import { cn } from "@/lib/utils"

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode
    fullWidth?: boolean
}

export function Section({ children, className, fullWidth = false, ...props }: SectionProps) {
    return (
        <section
            className={cn(
                "relative w-full py-16 md:py-24 lg:py-32 flex flex-col items-center",
                className
            )}
            {...props}
        >
            <div className={cn(
                "w-full px-5 md:px-8",
                !fullWidth && "max-w-[1200px] mx-auto"
            )}>
                {children}
            </div>
        </section>
    )
}
