import { cn } from "@/lib/utils";

interface LogoProps {
    className?: string;
    showTagline?: boolean;
}

export function Logo({ className, showTagline = true }: LogoProps) {
    return (
        <div className={cn("flex items-center gap-2", className)}>
            <svg
                viewBox="0 0 64 64"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-10 text-current"
                aria-label="ExpinSoft Logo"
            >
                {/* Top Parallelogram */}
                <path d="M12 16 L32 16 L24 32 L4 32 Z" />

                {/* Bottom Parallelogram */}
                <path d="M26 34 L46 34 L38 50 L18 50 Z" />

                {/* Small Square */}
                <rect x="4" y="38" width="12" height="12" />
            </svg>
            <div className="flex flex-col justify-center">
                <span className="font-bold text-xl leading-none tracking-tight whitespace-nowrap">
                    ExpinSoft
                </span>
                {showTagline && (
                    <span className="text-[0.65rem] font-medium tracking-wider uppercase opacity-80 whitespace-nowrap">
                        Software Solutions
                    </span>
                )}
            </div>
        </div>
    );
}
