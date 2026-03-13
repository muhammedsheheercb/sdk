"use client";
import Image from "next/image";
import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import SpecialPopup from "./SpecialPopup";
import Link from "next/link";
import { Button } from "@/components/ui/button";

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
    image: "/images/home/gallery/1.webp",
    date: "Crafted cocktails, timeless ambience",
    food: "T&C only one offer at the time can be used.",
    name: "Signature Cocktail Bar",
  },
  {
    image: "/images/home/gallery/5.webp",
    date: "South West Facing",
    food: "T&C only one offer at the time can be used.",
    name: "Dining",
  },
  {
    image: "/images/home/gallery/3.webp",
    time: "Check our what's on page",
    food: "T&C only one offer at the time can be used.",
    name: "Live DJ Electric violinist & percussions",
  },
  {
    image: "/images/home/gallery/4.webp",
    time: "from Victoria Train Station",
    food: "T&C only one offer at the time can be used.",
    name: "We Are 3min Walk",
  },
];

const Gallery: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [featuredIndex, setFeaturedIndex] = useState(0);

  // Auto-rotate every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setFeaturedIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [images.length]);

  // Get featured image and bottom images
  const getFeaturedImage = () => images[featuredIndex];
  const getBottomImages = () => {
    return images.filter((_, index) => index !== featuredIndex);
  };

  const handleBottomImageClick = (clickedImage: ImageItem) => {
    const clickedIndex = images.findIndex(
      (img) => img.image === clickedImage.image,
    );
    setFeaturedIndex(clickedIndex);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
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

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  const featuredImage = getFeaturedImage();
  const bottomImages = getBottomImages();

  // Return early if no images
  if (!featuredImage || images.length === 0) {
    return null;
  }

  return (
    <section
      className="relative w-full bg-[#095241] py-16 md:py-24 lg:py-32"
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
            className="mb-4 font-nunitoSans text-lg font-light tracking-widest text-white opacity-70 md:text-xl"
            variants={titleVariants}
          >
            EXPERIENCE
          </motion.p>
          <motion.h2
            className="font-nunitoSans text-3xl font-normal uppercase leading-tight text-white md:text-5xl lg:text-6xl xl:text-7xl"
            variants={titleVariants}
          >
            Vibe and {""}
            <span className="relative">
              Dine
              <motion.div
                className="absolute -bottom-2 left-0 h-1 w-full bg-white/30"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
              />
            </span>
          </motion.h2>
          <motion.div
            className="mx-auto mt-6 h-1 w-24 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
            variants={titleVariants}
          />
          <motion.p
            className="mx-auto mt-6 max-w-2xl font-nunitoSans text-base font-[400] leading-relaxed text-white/70 md:text-lg"
            variants={titleVariants}
          >
            Discover the ambiance and atmosphere that makes SDK Manchester a
            unique destination for fine dining and unforgettable experiences.
          </motion.p>
        </motion.div>

        {/* Gallery Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Small Screens: Multi-image layout */}
          <div className="block md:hidden">
            {/* Featured Image on Top */}
            <motion.div
              key={`featured-mobile-${featuredIndex}`}
              className="group relative mb-4 h-[280px] overflow-hidden rounded-xl shadow-xl"
              variants={imageVariants}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{
                duration: 1.5,
                ease: "easeInOut",
                opacity: { duration: 1.5 },
                scale: { duration: 1.5 },
                y: { duration: 1.5 },
              }}
              whileHover={{ y: -3, scale: 1.01 }}
            >
              <SpecialPopup item={featuredImage}>
                <div className="relative h-full w-full cursor-pointer">
                  <Image
                    src={featuredImage.image}
                    alt={featuredImage.name || "Gallery image"}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Overlay */}
                  {/* <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" /> */}

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                    >
                      <span className="mb-1 inline-block rounded-full bg-white/20 px-2 py-1 font-nunitoSans text-xs font-medium uppercase tracking-wider text-white backdrop-blur-sm">
                        Featured
                      </span>
                      <h3 className="font-nunitoSans text-lg font-medium text-white">
                        {featuredImage.name || "Gallery Experience"}
                      </h3>
                      <p className="mt-1 font-nunitoSans text-xs font-[400] text-white/80">
                        {featuredImage.date ??
                          featuredImage.time ??
                          featuredImage.dj ??
                          "Discover more"}
                      </p>
                    </motion.div>
                  </div>
                </div>
              </SpecialPopup>
            </motion.div>

            {/* Bottom Three Images for Mobile */}
            <div className="grid h-[160px] grid-cols-3 gap-2">
              {bottomImages.map((item, index) => (
                <motion.div
                  key={`bottom-mobile-${item.image}`}
                  className="group relative cursor-pointer overflow-hidden rounded-lg shadow-lg"
                  variants={imageVariants}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -3, scale: 1.02 }}
                  onClick={() => handleBottomImageClick(item)}
                >
                  <SpecialPopup item={item}>
                    <div className="relative h-full w-full">
                      <Image
                        src={item.image}
                        alt={item.name || "Gallery image"}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90" />

                      {/* Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-2">
                        <motion.div
                          className="transform transition-transform duration-300 group-hover:translate-y-0"
                          initial={{ y: 10 }}
                        >
                          <h4 className="font-nunitoSans text-xs font-medium text-white">
                            {item.name || "Gallery Experience"}
                          </h4>
                          <p className="font-nunitoSans text-xs font-[400] text-white/80">
                            Click to feature
                          </p>
                        </motion.div>
                      </div>

                      {/* Click indicator */}
                      <div className="absolute right-1 top-1 rounded-full bg-white/20 p-1 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                        <svg
                          className="h-2 w-2 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 11l5-5m0 0l5 5m-5-5v12"
                          />
                        </svg>
                      </div>

                      {/* Border Effect */}
                      <div className="absolute inset-0 rounded-lg border-2 border-white/0 transition-colors duration-300 group-hover:border-white/30" />
                    </div>
                  </SpecialPopup>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Medium and Large Screens: Single auto-rotating image */}
          <div className="hidden md:block">
            <motion.div
              key={`featured-desktop-${featuredIndex}`}
              className="group relative mx-auto h-[500px] overflow-hidden rounded-2xl shadow-2xl lg:h-[600px] xl:h-[700px]"
              variants={imageVariants}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{
                duration: 1.5,
                ease: "easeInOut",
                opacity: { duration: 1.5 },
                scale: { duration: 1.5 },
                y: { duration: 1.5 },
              }}
              whileHover={{ y: -5, scale: 1.01 }}
            >
              <SpecialPopup item={featuredImage}>
                <div className="relative h-full w-full cursor-pointer">
                  <Image
                    src={featuredImage.image}
                    alt={featuredImage.name || "Gallery image"}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                  />

                  {/* Gradient Overlay */}
                  {/* <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" /> */}

                  {/* Side gradient for better text readability */}
                  {/* <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" /> */}

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                    >
                      <span className="mb-3 inline-block rounded-full bg-white/20 px-4 py-2 font-nunitoSans text-sm font-medium uppercase tracking-wider text-white backdrop-blur-sm lg:mb-4 lg:px-6 lg:py-3 lg:text-base">
                        Experience
                      </span>
                      <h3 className="font-nunitoSans text-3xl font-medium text-white lg:text-4xl xl:text-5xl">
                        {featuredImage.name || "Gallery Experience"}
                      </h3>
                      <p className="mt-3 max-w-2xl font-nunitoSans text-lg font-[400] text-white/90 lg:mt-4 lg:text-xl">
                        {featuredImage.date ??
                          featuredImage.time ??
                          featuredImage.dj ??
                          "Discover the unique atmosphere and experiences that define our venue"}
                      </p>
                    </motion.div>
                  </div>

                  {/* Auto-rotate indicator */}
                  <div className="absolute right-6 top-6 flex items-center space-x-2 rounded-full bg-black/40 px-4 py-2 backdrop-blur-sm lg:right-8 lg:top-8">
                    <div className="h-2 w-2 animate-pulse rounded-full bg-white"></div>
                    <span className="font-nunitoSans text-sm font-medium text-white">
                      {featuredIndex + 1} / {images.length}
                    </span>
                  </div>

                  {/* Progress dots */}
                  <div className="absolute bottom-8 right-8 flex space-x-2 lg:bottom-12 lg:right-12">
                    {images.map((_, index) => (
                      <div
                        key={index}
                        className={`h-2 w-2 rounded-full transition-all duration-300 ${
                          index === featuredIndex
                            ? "scale-125 bg-white"
                            : "bg-white/40 hover:bg-white/60"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Hover Effect Border */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-white/0 transition-colors duration-500 group-hover:border-white/20" />
                </div>
              </SpecialPopup>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Section */}
        {/* <motion.div
          className="mt-16 text-center lg:mt-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <motion.div className="space-y-4">
            <h3 className="font-nunitoSans text-2xl font-medium text-white md:text-3xl">
              Private Hire
            </h3>
            <p className="mx-auto max-w-3xl font-nunitoSans text-base font-[400] text-white/70 md:text-lg">
              Planning something special? Whether it&apos;s a birthday, private
              dinner, or corporate event, our space is available for hire. We
              offer tailored food and drink packages, your own section of the
              venue (or the whole place), and the same vibrant energy we bring
              every night. Tell us what you need - we&apos;ll make it easy.
            </p>
            <Link href="/private-hire">
              <Button className="mt-6 bg-white px-6 py-6 font-nunitoSans text-sm font-medium text-[#095241] transition-all duration-300 hover:bg-white/90 hover:shadow-xl md:px-8 md:py-3 md:text-base">
                Private Hire
              </Button>
            </Link>
          </motion.div>
        </motion.div> */}

        {/* Decorative Elements */}
        <div className="absolute left-10 top-20 h-32 w-32 rounded-full bg-white/5 blur-3xl" />
        <div className="bg-white/3 absolute bottom-20 right-10 h-24 w-24 rounded-full blur-2xl" />
      </div>
    </section>
  );
};

export default Gallery;
