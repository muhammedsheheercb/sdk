

"use client";
import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import SpecialPopup from "./SpecialPopup";

interface ImageItem {
  image: string;
  date?: string;
  time?: string;
  food: string;
  dj?: string;
  name: string;
}

const images: ImageItem[] = [
  {
    image: "/images/home/highlights/image1.png",
    date: "Sundays 50% off sushi",
    food: "T&C only one offer at the time can be used.",
    name: "Sundays 50% off sushi",
  },
  {
    image: "/images/home/highlights/image2.png",
    date: "Monday to Thursday 50% off Shisha",
    food: "T&C only one offer at the time can be used.",
    name: "Monday to Thursday 50% off Shisha",
  },
  {
    image: "/images/home/highlights/image3.png",
    time: "Happy hour Monday-Tuesday 6-7pm",
    food: "T&C only one offer at the time can be used.",
    name: "Happy hour Monday-Tuesday 6-7pm",
  },
  {
    image: "/images/home/highlights/image1.png",
    food: "T&C only one offer at the time can be used.",
    dj: "Friday live DJ 8-2am",
    name: "Friday live DJ 8-2am",
  },
];

const Latest = () => {
  const ref = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [currentIndex, setCurrentIndex] = useState(0);

  // Safety check for images array
  const firstImage = images[0];
  const remainingImages = images.slice(1);

  const scrollToNext = () => {
    if (carouselRef.current && currentIndex < images.length - 1) {
      const nextIndex = currentIndex + 1;
      const cardWidth = carouselRef.current.clientWidth;
      carouselRef.current.scrollTo({
        left: nextIndex * cardWidth,
        behavior: "smooth",
      });
      setCurrentIndex(nextIndex);
    }
  };

  const scrollToPrev = () => {
    if (carouselRef.current && currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      const cardWidth = carouselRef.current.clientWidth;
      carouselRef.current.scrollTo({
        left: prevIndex * cardWidth,
        behavior: "smooth",
      });
      setCurrentIndex(prevIndex);
    }
  };

  const scrollToIndex = (index: number) => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.clientWidth;
      carouselRef.current.scrollTo({
        left: index * cardWidth,
        behavior: "smooth",
      });
      setCurrentIndex(index);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const carouselVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  // Return early if no images
  if (!firstImage) {
    return null;
  }

  return (
    <section
      id="latest"
      className="relative w-full bg-white py-16 md:py-20 lg:py-24"
      ref={ref}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          className="mb-12 text-center md:mb-16 lg:mb-20"
          variants={titleVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.p
            className="font-nunitoSans mb-4 text-lg font-light tracking-widest text-[#095241] opacity-70 md:text-xl"
            variants={titleVariants}
          >
            LATEST
          </motion.p>
          <motion.h2
            className="font-nunitoSans text-4xl font-normal leading-tight text-[#095241] md:text-5xl lg:text-6xl xl:text-7xl"
            variants={titleVariants}
          >
            What&apos;s on
            <br />
            this week
          </motion.h2>
          <motion.div
            className="mx-auto mt-6 h-1 w-24 bg-gradient-to-r from-transparent via-[#095241] to-transparent opacity-30"
            variants={titleVariants}
          />
        </motion.div>

        {/* Mobile Carousel (visible only on small screens) */}
        <motion.div
          className="relative block md:hidden"
          variants={carouselVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <div className="relative overflow-hidden rounded-2xl">
            <div
              ref={carouselRef}
              className="scrollbar-hide flex snap-x snap-mandatory overflow-x-auto"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {images.map((item, index) => (
                <div key={index} className="w-full flex-shrink-0 snap-center">
                  <motion.div
                    className="group relative overflow-hidden"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <SpecialPopup item={item}>
                      <div className="relative h-80 w-full cursor-pointer">
                        <Image
                          src={item.image}
                          alt={item.name || "Special Offer"}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          priority={index === 0}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#095241]/80 via-[#095241]/20 to-transparent" />
                        <div className="absolute inset-0 bg-black/10 transition-colors duration-300 group-hover:bg-black/0" />

                        {/* Content Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                          <motion.div
                            className="transform transition-transform duration-300 group-hover:translate-y-0"
                            initial={{ y: 10 }}
                          >
                            <span className="font-nunitoSans mb-2 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium uppercase tracking-wider text-white backdrop-blur-sm">
                              {index === 0 ? "Featured" : "Special Offer"}
                            </span>
                            <h3 className="font-nunitoSans mb-2 text-xl font-semibold text-white">
                              {item.name || "Special Offer"}
                            </h3>
                            <p className="font-nunitoSans text-sm text-white/90 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                              {item.date ??
                                item.time ??
                                item.dj ??
                                "Limited Time"}
                            </p>
                          </motion.div>
                        </div>

                        {/* Slide Number Indicator */}
                        <div className="absolute right-4 top-4 rounded-full bg-black/30 px-2 py-1 backdrop-blur-sm">
                          <span className="font-nunitoSans text-xs font-medium text-white">
                            {index + 1} / {images.length}
                          </span>
                        </div>
                      </div>
                    </SpecialPopup>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={scrollToPrev}
            disabled={currentIndex === 0}
            className={`absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/20 p-2 backdrop-blur-sm transition-all duration-300 hover:bg-white/30 disabled:cursor-not-allowed disabled:opacity-50`}
          >
            <svg
              className="h-5 w-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <button
            onClick={scrollToNext}
            disabled={currentIndex === images.length - 1}
            className={`absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/20 p-2 backdrop-blur-sm transition-all duration-300 hover:bg-white/30 disabled:cursor-not-allowed disabled:opacity-50`}
          >
            <svg
              className="h-5 w-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Dot Indicators */}
          <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 space-x-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToIndex(index)}
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "scale-125 bg-white"
                    : "bg-white/50 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Desktop/Tablet Grid Layout (visible on md screens and above) */}
        <motion.div
          className="hidden gap-6 md:grid md:gap-8 lg:gap-10"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Featured Large Item - First Item */}
          <motion.div
            className="group relative overflow-hidden rounded-2xl shadow-xl md:h-96 lg:h-[28rem]"
            variants={itemVariants}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <SpecialPopup item={firstImage}>
              <div className="relative h-full w-full cursor-pointer">
                <Image
                  src={firstImage.image}
                  alt={firstImage.name || "Special Offer"}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#095241]/80 via-[#095241]/20 to-transparent" />
                <div className="absolute inset-0 bg-black/10 transition-colors duration-300 group-hover:bg-black/0" />

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <motion.div
                    className="transform transition-transform duration-300 group-hover:translate-y-0"
                    initial={{ y: 10 }}
                  >
                    <span className="font-nunitoSans mb-2 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium uppercase tracking-wider text-white backdrop-blur-sm">
                      Featured
                    </span>
                    <h3 className="font-nunitoSans mb-2 text-2xl font-semibold text-white md:text-3xl lg:text-4xl">
                      {firstImage.name || "Special Offer"}
                    </h3>
                    <p className="font-nunitoSans text-sm text-white/90 opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:text-base">
                      {firstImage.date ?? "Limited Time"}
                    </p>
                  </motion.div>
                </div>
              </div>
            </SpecialPopup>
          </motion.div>

          {/* Grid for Remaining Items */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
            {remainingImages.map((item, index) => (
              <motion.div
                key={index + 1}
                className="group relative overflow-hidden rounded-xl shadow-lg"
                variants={itemVariants}
                whileHover={{ y: -3, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <SpecialPopup item={item}>
                  <div className="relative h-64 w-full cursor-pointer md:h-72 lg:h-80">
                    <Image
                      src={item.image}
                      alt={item.name || "Special Offer"}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#095241]/70 via-transparent to-transparent" />
                    <div className="absolute inset-0 bg-black/10 transition-colors duration-300 group-hover:bg-black/0" />

                    {/* Content Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                      <motion.div
                        className="transform transition-transform duration-300 group-hover:translate-y-0"
                        initial={{ y: 5 }}
                      >
                        <h4 className="font-nunitoSans mb-1 text-lg font-semibold text-white md:text-xl">
                          {item.name || "Special Offer"}
                        </h4>
                        <p className="font-nunitoSans text-sm text-white/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          {item.date ?? item.time ?? item.dj ?? "Check details"}
                        </p>
                      </motion.div>
                    </div>

                    {/* Hover Effect Border */}
                    <div className="absolute inset-0 rounded-xl border-2 border-white/0 transition-colors duration-300 group-hover:border-white/20" />
                  </div>
                </SpecialPopup>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Section with Call to Action */}
        <motion.div
          className="mt-16 text-center lg:mt-20"
          variants={titleVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.p
            className="font-nunitoSans mx-auto max-w-2xl text-base text-[#095241]/70 md:text-lg"
            variants={titleVariants}
          >
            Don&apos;t miss out on our weekly specials. Click on any offer above
            to learn more and book your table.
          </motion.p>
        </motion.div>
      </div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default Latest;
