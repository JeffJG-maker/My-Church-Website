import { useEffect, useState } from "react";
import {
    motion,
    AnimatePresence,
    useReducedMotion,
} from "framer-motion";

import { heroSlides } from "../../data/homeData";

function HomeHero() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [showJoinModal, setShowJoinModal] = useState(false);
    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        if (!heroSlides?.length || shouldReduceMotion) return undefined;

        const slider = window.setInterval(() => {
            setCurrentSlide((current) =>
                current === heroSlides.length - 1 ? 0 : current + 1
            );
        }, 6000);

        return () => window.clearInterval(slider);
    }, [shouldReduceMotion]);

    useEffect(() => {
        if (!showJoinModal) return undefined;

        const previousOverflow = document.body.style.overflow;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") setShowJoinModal(false);
        };

        window.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [showJoinModal]);

    const handleWatchMessage = () => {
        window.location.href = "/sermons";
    };

    return (
        <section
            aria-labelledby="home-hero-title"
            className="relative z-10 mb-0 w-full bg-[#fffdfb] pb-0"
        >
            <div className="relative h-[540px] min-h-[500px] w-full overflow-hidden bg-[#171411] sm:h-[550px] lg:h-[610px]">
                <div className="absolute inset-0" aria-hidden="true">
                    {heroSlides?.length > 0 ? (
                        <AnimatePresence initial={false}>
                            <motion.img
                                key={heroSlides[currentSlide]?.image}
                                src={heroSlides[currentSlide]?.image}
                                alt=""
                                initial={
                                    shouldReduceMotion
                                        ? false
                                        : { opacity: 0, scale: 1.025 }
                                }
                                animate={{ opacity: 1, scale: 1 }}
                                exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                                transition={{
                                    duration: shouldReduceMotion ? 0 : 1.1,
                                    ease: "easeInOut",
                                }}
                                className="absolute inset-0 h-full w-full object-cover object-center"
                            />
                        </AnimatePresence>
                    ) : (
                        <div className="absolute inset-0 bg-[#171411]" />
                    )}
                </div>

                <div
                    className="pointer-events-none absolute inset-0 bg-black/45"
                    aria-hidden="true"
                />
                <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-black/25 to-black/55"
                    aria-hidden="true"
                />

                <div className="relative z-10 mx-auto flex h-full w-full max-w-[1200px] items-center justify-center px-5 pb-8 pt-5 text-center sm:px-8">
                    <div className="mx-auto flex max-w-[760px] flex-col items-center">
                        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.13em] text-[#d9ad62] sm:text-sm sm:tracking-[0.15em]">
                            Welcome to Living Faith Church Iguosa
                        </p>

                        <h1
                            id="home-hero-title"
                            className="max-w-[720px] font-serif text-[38px] font-bold leading-[1.08] tracking-[-0.035em] text-white sm:text-[48px] md:text-[56px] lg:text-[54px]"
                        >
                            A Place to Encounter
                            <span className="block">the Word of God</span>
                        </h1>

                        <p className="mt-6 max-w-[560px] text-[14px] leading-[1.65] text-white/90 sm:text-[15px]">
                            Join us for worship, prayer, and the teaching of God’s Word as we
                            build lives and raise champions.
                        </p>

                        <motion.button
                            type="button"
                            onClick={() => setShowJoinModal(true)}
                            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                            className="mt-7 inline-flex items-center justify-center gap-2 rounded-[4px] bg-white px-6 py-3 text-[11px] font-bold uppercase tracking-wide text-[#171717] shadow-lg transition-colors duration-300 hover:bg-[#D91620] hover:text-white focus:outline-none focus:ring-2 focus:ring-white/80 sm:px-7 sm:text-xs"
                        >
                            Plan Your Visit
                            <i className="fas fa-arrow-right text-[11px]" aria-hidden="true" />
                        </motion.button>
                    </div>
                </div>
            </div>

            <div className="relative z-20 mx-auto -mt-[54px] w-[calc(100%-32px)] max-w-[792px] sm:-mt-[54px] sm:w-[calc(100%-48px)]">
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="relative grid min-h-[126px] grid-cols-1 items-center gap-5 rounded-[9px] bg-white px-6 py-6 shadow-[0_12px_30px_rgba(0,0,0,0.13)] sm:grid-cols-[1.25fr_0.9fr_0.9fr_auto] sm:gap-5 sm:px-8"
                >
                    <div className="absolute -top-7 left-7 flex h-[58px] w-[58px] rotate-[-9deg] items-center justify-center rounded-full border border-[#f1c58d] bg-[#e9a04f] text-[11px] font-bold uppercase tracking-wide text-white shadow-md">
                        New
                    </div>

                    <div className="pt-3 sm:pt-0">
                        <h2 className="font-serif text-[19px] font-bold leading-[1.08] text-[#171717]">
                            Sunday Message: The
                            <span className="block">Power of Faith</span>
                        </h2>
                        <p className="mt-1.5 line-clamp-2 max-w-[260px] text-[12px] leading-[1.35] text-[#333]">
                            Join us for worship, prayer, and the teaching of God’s Word as we build...
                        </p>
                    </div>

                    <div className="flex items-start gap-2.5 text-[12px] leading-[1.35] text-[#242424]">
                        <i className="far fa-calendar mt-0.5 text-[17px] text-[#82785f]" aria-hidden="true" />
                        <span>
                            Dec 06, 2026 |
                            <span className="block">8:00 AM &amp; 10:00 AM</span>
                        </span>
                    </div>

                    <div className="flex items-start gap-2.5 text-[12px] leading-[1.35] text-[#242424]">
                        <i className="fas fa-map-marker-alt mt-0.5 text-[17px] text-[#82785f]" aria-hidden="true" />
                        <span>
                            Living Faith Church,
                            <span className="block">Iguosa</span>
                        </span>
                    </div>

                    <button
                        type="button"
                        onClick={handleWatchMessage}
                        className="inline-flex w-fit items-center justify-center gap-2 rounded-full border border-[#b9b09e] px-4 py-2 text-[10px] font-bold uppercase tracking-wide text-[#6e624d] transition-colors hover:border-[#D91620] hover:bg-[#D91620] hover:text-white"
                    >
                        Watch Message
                        <i className="fas fa-arrow-right text-[10px]" aria-hidden="true" />
                    </button>
                </motion.div>
            </div>

            {/* Plan Your Visit Modal */}
            <AnimatePresence>
                {showJoinModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
                        onClick={() => setShowJoinModal(false)}
                    >
                        <motion.div
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="join-modal-title"
                            initial={
                                shouldReduceMotion
                                    ? false
                                    : {
                                        opacity: 0,
                                        y: 15,
                                    }
                            }
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            exit={{
                                opacity: 0,
                                y: 10,
                            }}
                            className="my-auto w-full max-w-md rounded-2xl bg-white p-6 text-[#171717] shadow-2xl dark:bg-[#181A1D] dark:text-white"
                            onClick={(event) => event.stopPropagation()}
                        >
                            {/* Modal Header */}
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#D91620]">
                                        You're Welcome
                                    </span>

                                    <h2
                                        id="join-modal-title"
                                        className="mt-2 text-xl font-semibold"
                                    >
                                        Join Us This Sunday
                                    </h2>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setShowJoinModal(false)}
                                    aria-label="Close modal"
                                    className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-[#D91620] dark:hover:bg-white/10"
                                >
                                    <i
                                        className="fas fa-times"
                                        aria-hidden="true"
                                    />
                                </button>
                            </div>

                            {/* Service Details */}
                            <div className="mt-6 space-y-5 text-sm">

                                <div className="flex items-start gap-3">
                                    <i
                                        className="far fa-calendar-check mt-1 text-[#D91620]"
                                        aria-hidden="true"
                                    />

                                    <div>
                                        <p className="font-semibold">
                                            Sunday Service
                                        </p>

                                        <p className="mt-1 text-gray-600 dark:text-gray-300">
                                            8:00AM - 12:00PM
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <i
                                        className="fas fa-location-dot mt-1 text-[#D91620]"
                                        aria-hidden="true"
                                    />

                                    <div>
                                        <p className="font-semibold">
                                            Location
                                        </p>

                                        <p className="mt-1 leading-6 text-gray-600 dark:text-gray-300">
                                            Living Faith Church Iguosa,
                                            Edo State, Nigeria.
                                        </p>
                                    </div>
                                </div>

                            </div>

                            {/* Modal Button */}
                            <button
                                type="button"
                                onClick={() => setShowJoinModal(false)}
                                className="mt-7 w-full rounded-full bg-[#D91620] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B80F18]"
                            >
                                See You Sunday
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}

export default HomeHero;
