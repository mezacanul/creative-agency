import { useTranslations } from "next-intl";
import { cn } from "@/utils/cn";
import { content } from "@/data/content";
import Image from "next/image";

export default function About() {
  const t = useTranslations("about");
  const { images } = content;
  return (
    <div
      id="about"
      className={cn(
        "h-[85vh] lg:h-screen relative flex flex-col sm:grid",
        "grid-cols-1 sm:grid-cols-[10fr_9fr] lg:grid-cols-[6fr_5fr]"
      )}
    >
      {/* Image  */}
      <div className="relative">
        <Image
          src={`/images/${images.about}`}
          alt="Strategic Design"
          className="w-full h-[30vh] sm:h-[85vh] lg:h-screen object-cover"
          width={1000}
          height={1000}
          loading="eager"
        />
        <div className="overlay-to-top" />
      </div>

      {/* Content */}
      <div className="flex flex-col items-start justify-center gap-9 h-full sm:h-[84%] lg:h-[80%] px-container bg-neutral-900 text-white">
        <h2 className="text-2">
          <span className="text-red-500">
            {t("title.first")}
          </span>
          {t("title.second")}
        </h2>
        <p className="text-6-regular">{t("description")}</p>
        <button className="text-red-500 font-bold pb-2 border-b-2 border-red-500 cursor-pointer hover:scale-[105%] transition-all duration-300">
          {t("button")}
        </button>
      </div>

      {/* Wave */}
      <Image
        src={`/images/${images.waveRed}`}
        alt="About"
        className="absolute top-[34%] lg:top-[25%] left-[5%] sm:left-[49%] lg:left-[51%] w-14 sm:w-16 lg:w-28"
        width={1000}
        height={1000}
        loading="eager"
      />

      {/* Red Overlay */}
      <div className="bg-red-500 sm:block hidden sm:h-[16%] lg:h-[20%] absolute bottom-0 right-0 w-[55%]" />
    </div>
  );
}
