import { cn } from "../../utils/cn";

export default function ButtonSolid({
    children,
    color = "neutral",
}: {
    color?: "neutral" | "red";
    children: React.ReactNode;
}) {
    const colors = {
        neutral: "bg-neutral-900",
        red: "bg-red-500",
    };
    return (
        <button
            className={cn(
                "py-4 px-6 lg:px-8 text-7-bold cursor-pointer",
                colors[color],
                "transition-all duration-300",
                "hover:scale-[105%]"
            )}
        >
            {children}
        </button>
    );
}
