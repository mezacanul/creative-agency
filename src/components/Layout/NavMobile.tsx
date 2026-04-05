"use client";
import { cn } from "../../utils/cn";
import { AiOutlineClose } from "react-icons/ai";
import { FiMenu } from "react-icons/fi";
import { useState } from "react";
import { content } from "@/data/content";
import { useTranslations } from "next-intl";
import ButtonSolid from "../common/ButtonSolid";
import LangSwitcher from "./LangSwitcher";

export default function NavMobile() {
  const [isOpen, setIsOpen] = useState(false);
  const { items } = content.nav;
  const t = useTranslations("nav");

  return (
    <div className="relative">
      <style>
        {`
          html {
              overflow-y: ${isOpen ? "hidden" : "visible"};
          }
        `}
      </style>
      <span
        className="text-[2rem]"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <AiOutlineClose /> : <FiMenu />}
      </span>
      {isOpen && (
        <div
          className={cn(
            "fixed z-50 top-[12vh] h-[92vh] left-0 bg-black/50",
            "transition-all duration-300",
            isOpen ? "opacity-100" : "opacity-0"
          )}
        >
          <nav
            className={cn(
              "w-[100vw]",
              "flex flex-col items-center justify-around",
              "bg-neutral-900 py-5 gap-5"
            )}
          >
            {items.map((item, index) => (
              <a
                className="text-white text-7-regular"
                key={item}
                href={`#${items[index]}`}
                onClick={() => setIsOpen(false)}
              >
                {t(`items.${item}`)}
              </a>
            ))}
            <LangSwitcher />
            <ButtonSolid color="red">
              {t("button")}
            </ButtonSolid>
          </nav>
        </div>
      )}
    </div>
  );
}
