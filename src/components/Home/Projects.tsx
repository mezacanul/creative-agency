"use client";
import { useState } from "react";
import Image from "next/image";
import { cn } from "@/utils/cn";
import { useTranslations } from "next-intl";
import { content } from "@/data/content";

export default function Projects() {
  const t = useTranslations("projects");
  const { projects, images } = content;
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
          {t(`${projects[currentIndex].id}.title`)}
        </h2>
        <div className="flex items-center gap-5 w-full">
          <Image
            src={`/images/${images.arrowPrevious}`}
            alt="Arrow Left"
            className="cursor-pointer w-[3rem] h-[3rem] hover:scale-[110%] transition-all duration-300"
            onClick={() => handleChange("previous")}
            width={1000}
            height={1000}
            loading="eager"
          />
          <Image
            src={`/images/${images.arrowNext}`}
            alt="Arrow Right"
            className="cursor-pointer w-[3rem] h-[3rem] hover:scale-[110%] transition-all duration-300"
            onClick={() => handleChange("next")}
            width={1000}
            height={1000}
            loading="eager"
          />
        </div>
      </div>

      {/* Content */}
      <div
        className={cn(
          "w-full sm:w-[55%] h-full relative bg-cover bg-center"
        )}
        style={{
          backgroundImage: `url(/images/${projects[currentIndex].bg})`,
        }}
      >
        <div className="overlay-to-top" />
        <div className="absolute bottom-7 sm:bottom-15 right-7 sm:right-10 lg:right-25 text-white">
          <p className="text-6-bold text-right">
            {t(
              `${projects[currentIndex].id}.project.title`
            )}
          </p>
          <p className="text-6-regular text-right">
            {t(
              `${projects[currentIndex].id}.project.about`
            )}
          </p>
        </div>
      </div>

      {/* Wave */}
      <Image
        src={`/images/${images.waveWhite}`}
        alt="About"
        className="hidden sm:block absolute z-20 top-1/5 translate-y-1/5 left-[48%] sm:w-16 lg:w-28"
        width={1000}
        height={1000}
        loading="eager"
      />
    </div>
  );
}
