import { useState } from "react";
import { cn } from "../../utils/cn";
import { useSelector } from "react-redux";
import type { RootState } from "../../store";

export default function Projects() {
    const projects = useSelector(
        (state: RootState) => state.content.projects
    );
    const [currentIndex, setCurrentIndex] = useState(0);

    function handleChange(type: "previous" | "next") {
        if (type === "previous") {
            setCurrentIndex(
                currentIndex - 1 < 0
                    ? projects.length - 1
                    : currentIndex - 1
            );
        } else {
            setCurrentIndex(
                currentIndex + 1 >= projects.length
                    ? 0
                    : currentIndex + 1
            );
        }
    }
    return (
        <div
            id="projects"
            className="h-[80vh] sm:h-[60vh] lg:h-[80vh] flex flex-col-reverse sm:flex-row relative"
        >
            {/* Spacer for title */}
            <div className="hidden sm:block w-[45%] h-full" />

            {/* Title and arrows */}
            <div className="relative sm:absolute z-10 top-0 left-0 w-full sm:w-[52%] h-[70%] flex flex-col gap-9 items-start justify-center px-container bg-neutral-900 text-white">
                <h2 className="text-2">
                    {projects[currentIndex].title}
                </h2>
                <div className="flex items-center gap-5 w-full">
                    <img
                        src="/images/desktop/icon-arrow-previous.svg"
                        alt="Arrow Left"
                        className="cursor-pointer hover:scale-[110%] transition-all duration-300"
                        onClick={() =>
                            handleChange("previous")
                        }
                    />
                    <img
                        src="/images/desktop/icon-arrow-next.svg"
                        alt="Arrow Right"
                        className="cursor-pointer hover:scale-[110%] transition-all duration-300"
                        onClick={() => handleChange("next")}
                    />
                </div>
            </div>

            {/* Content */}
            <div
                className={cn(
                    "w-full sm:w-[55%] h-full relative",
                    projects[currentIndex].image
                )}
            >
                <div className="overlay-to-top" />
                <div className="absolute bottom-7 sm:bottom-15 right-7 sm:right-10 lg:right-25 text-white">
                    <p className="text-6-bold text-right">
                        {
                            projects[currentIndex].project
                                .title
                        }
                    </p>
                    <p className="text-6-regular text-right">
                        {
                            projects[currentIndex].project
                                .about
                        }
                    </p>
                </div>
            </div>

            {/* Wave */}
            <img
                src="/images/desktop/bg-pattern-wave-white.svg"
                alt="About"
                className="hidden sm:block absolute z-20 top-1/5 translate-y-1/5 left-[48%] sm:w-16 lg:w-28"
            />
        </div>
    );
}
