import Logo from "../Logo";
import { cn } from "../../utils/cn";
import NavMobile from "./NavMobile";
import Nav from "./Nav";

export default function Header() {
  return (
    <header
      className={cn(
        "relative grid h-[12vh] sm:h-[15vh] lg:h-[17vh]",
        "grid-cols-1 sm:grid-cols-[4fr_6fr] lg:grid-cols-[6fr_5fr]"
      )}
    >
      <div className="bg-white h-full" />
      <div className="hidden sm:block bg-red-500 h-full w-full" />

      <div
        className={cn(
          "absolute flex sm:grid items-center justify-between sm:justify-start inset-0 px-container w-full h-full",
          "grid-cols-1 sm:grid-cols-[5fr_8fr] lg:grid-cols-[8fr_6fr]"
        )}
      >
        <Logo />

        <div className="block sm:hidden">
          <NavMobile />
        </div>

        <div className="hidden sm:block">
          <Nav />
        </div>
      </div>
    </header>
  );
}
