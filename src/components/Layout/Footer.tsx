import ButtonSolid from "@/components/common/ButtonSolid";
import { cn } from "@/utils/cn";
import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");
  return (
    <footer
      className={cn(
        "flex sm:flex-row flex-col items-start sm:items-center justify-around sm:justify-between",
        "h-auto sm:h-[25vh] lg:h-[35vh] relative px-container",
        "py-20 sm:py-0 gap-10 sm:gap-0"
      )}
    >
      <h2 className="text-2 w-full sm:w-[70%] lg:w-[60%]">
        {t("title")}
      </h2>
      <div className="text-white">
        <ButtonSolid color="red">{t("button")}</ButtonSolid>
      </div>

      {/* Wave */}
      <img
        src="/images/desktop/bg-pattern-wave-red.svg"
        className="hidden lg:block absolute top-[40%] -left-15 h-15 w-auto"
      />
    </footer>
  );
}
