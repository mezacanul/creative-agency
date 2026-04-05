import ButtonSolid from "../common/ButtonSolid";
import { useSelector } from "react-redux";
import type { RootState } from "../../store";

export default function Hero() {
    const hero = useSelector(
        (state: RootState) => state.content.hero
    );
    return (
        <div className="h-[88vh] sm:h-[85vh] lg:h-[83vh] relative">
            <img
                src="/images/desktop/image-hero.jpg"
                className="sm:block relative sm:absolute object-[70%] top-0 right-0 h-[28vh] sm:h-full w-full sm:w-[80%] lg:w-[60%] object-cover"
            />
            <div className="hidden sm:block absolute top-0 right-0 h-full w-full sm:w-[80%] lg:w-[60%] bg-linear-to-r from-white via-white/90 via-25% to-transparent" />

            <div className="relative z-10 h-[60vh] sm:h-full px-container w-full">
                <div className="flex flex-col h-full items-start justify-center gap-6 sm:gap-8 lg:gap-12 w-full sm:w-[80%] lg:w-[50%]">
                    <h1 className="text-1">{hero.title}</h1>
                    <p className="text-7-regular w-full sm:w-[85%] lg:w-[80%]">
                        {hero.description}
                    </p>
                    <div className="w-[10rem] flex text-white">
                        <ButtonSolid color="red">
                            {hero.button}
                        </ButtonSolid>
                    </div>
                </div>
            </div>
        </div>
    );
}
