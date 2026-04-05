import { content } from "@/data/content";
import ButtonSolid from "../common/ButtonSolid";
import { useTranslations } from "next-intl";
import LangSwitcher from "./LangSwitcher";

export default function Nav() {
  const { items } = content.nav;
  const t = useTranslations("nav");
  return (
    <nav className="flex items-center justify-between text-white text-7-regular ps-5">
      {items.map((item, index) => (
        <a
          href={`#${items[index]}`}
          className="cursor-pointer hover:font-extrabold transition-all duration-300"
          key={item}
        >
          {t(`items.${item}`)}
        </a>
      ))}
      <LangSwitcher />
      <ButtonSolid>{t("button")}</ButtonSolid>
    </nav>
  );
}
