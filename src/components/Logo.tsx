import { content } from "@/data/content";
import Image from "next/image";

export default function Logo() {
  const { images } = content;
  return (
    <Image
      src={`/images/${images.logo}`}
      alt="Logo"
      className="w-auto h-7 sm:h-9 lg:h-11"
      width={500}
      height={500}
      loading="eager"
    />
  );
}
