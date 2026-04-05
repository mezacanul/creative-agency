import { useSelector } from "react-redux";
import type { RootState } from "../../store";

export default function Services() {
    const services = useSelector(
        (state: RootState) => state.content.services
    );
    const { title, items } = services;
    return (
        <div
            id="services"
            className="relative h-auto sm:h-[80vh] lg:h-[90vh] flex"
        >
            {/* Separated content for desktop and tablet */}
            <h2 className="hidden sm:block text-2 absolute w-[50%] top-1/3 -translate-y-1/3 px-container">
                {title}
            </h2>
            <div className="hidden sm:block w-[45%] h-full" />

            <div className="w-full sm:w-[55%] h-full bg-red-500 px-container flex flex-col gap-[6rem] pt-[6rem] pb-[6rem] sm:pb-0">
                <h2 className="block sm:hidden text-white text-3">
                    {
                        "Our approach for creating a winning brand"
                    }
                </h2>
                {items.map((service) => (
                    <div
                        key={service.number}
                        className="flex flex-col gap-4 text-white relative"
                    >
                        <h1 className="absolute -top-6 left-0 sm:-top-8 sm:-left-5 lg:-top-13 lg:-left-13 text-1 opacity-40">
                            {service.number}
                        </h1>
                        <h3 className="text-5 font-bold">
                            {service.title}
                        </h3>
                        <p className="text-6-regular">
                            {service.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
