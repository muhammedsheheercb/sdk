"use client";
import { Button } from "@/components/ui/button";
import { CalendarDays, Music, Store, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";

const calendarData = [
  {
    image: "/images/home/events/1.webp",
    date: "Friday",
    name: "Fries Before Guys",
    title: "Ladies Night",
    description: "Bottomless Truffle Fries & Drinks",
    duration: "60 mins",
    price: "£25PP",
    upgrade: "£5PP for a steak plate upgrade",
  },
  {
    image: "/images/home/events/2.webp",
    date: "Saturday",
    name: "The Journey",
    title: "Saturday Entertainment",
    description: "Not just dinner. Not just drinks. A journey into the night.",
    tagline: "Sultry trumpet melodies through the night",
    music: "Live Entertainment",
  },
  // {
  //   image: "/images/home/events/3.webp",
  //   date: "Thursday, 31st October",
  //   name: "Frights Before Guys",
  //   title: "Halloween Special",
  //   description: "Ladies Night - Halloween Entertainment",
  //   theme: "Fancy Dress",
  //   price: "£25PP",
  //   duration: "Bottomless Truffle Fries & Drinks - 60 mins",
  // },
];

const Calendar: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      ref={ref}
      className="relative w-full bg-white py-16 md:py-24 lg:py-32"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#095241]/20 via-transparent to-[#095241]/10" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-12 md:space-y-16"
        >
          {/* Header */}
          <motion.div className="text-center" variants={itemVariants}>
            <motion.p className="mb-4 font-nunitoSans text-base font-light uppercase tracking-widest text-[#095241]/70 md:text-xl">
              Weekly Calendar
            </motion.p>

            <motion.h2
              className="mb-4 font-nunitoSans text-3xl font-normal uppercase leading-tight text-[#095241] md:mb-6 md:text-5xl lg:text-6xl xl:text-7xl"
              variants={itemVariants}
            >
              This Week&apos;s{" "}
              <span className="relative">
                Events
                <motion.div
                  className="absolute -bottom-2 left-0 h-1 w-full bg-[#095241]/30"
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                />
              </span>
            </motion.h2>

            <motion.p
              className="mx-auto max-w-4xl font-nunitoSans text-sm font-normal leading-relaxed text-[#095241]/80 md:text-lg lg:text-xl"
              variants={itemVariants}
            >
              Experience unforgettable nights at SDK Bar • Restaurant with live
              entertainment, themed events, and exclusive experiences that
              transform our venue into Manchester&apos;s premier nightlife
              destination
            </motion.p>
          </motion.div>

          {/* Calendar Grid */}
          <motion.div
            variants={containerVariants}
            className="flex flex-wrap justify-center gap-6 lg:gap-8"
          >
            {calendarData.map((item, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group w-full max-w-sm flex-shrink-0 space-y-4 md:space-y-5"
              >
                {/* Image Container */}
                <motion.div className="relative overflow-hidden rounded-lg shadow-lg md:rounded-xl">
                  <div className="relative aspect-[3/4] w-full">
                    <Image
                      src={item.image}
                      fill
                      alt={item.name || "Event image"}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#095241]/70 via-[#095241]/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />

                    {/* Border Effect */}
                    <div className="absolute inset-0 rounded-lg border-2 border-[#095241]/0 transition-colors duration-300 group-hover:border-[#095241]/40 md:rounded-xl" />
                  </div>
                </motion.div>

                {/* Card Content */}
                <motion.div
                  className="space-y-3 px-1 text-center"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                >
                  {/* Date */}
                  <div className="flex items-center justify-center gap-2">
                    <CalendarDays className="h-4 w-4 text-[#095241]/60" />
                    <p className="font-nunitoSans text-xs font-light uppercase tracking-widest text-[#095241]/70 md:text-sm">
                      {item.date}
                    </p>
                  </div>

                  {/* Title */}
                  <h3 className="font-nunitoSans text-xl font-semibold uppercase text-[#095241] md:text-2xl lg:text-3xl">
                    {item.name}
                  </h3>

                  {/* Subtitle */}
                  <p className="font-nunitoSans text-base font-medium text-[#095241]/90 md:text-lg">
                    {item.title}
                  </p>

                  {/* Description */}
                  <p className="font-nunitoSans text-sm font-normal text-[#095241]/80 md:text-base">
                    {item.description}
                  </p>

                  {/* Additional Details */}
                  {item.tagline && (
                    <p className="font-nunitoSans text-xs italic text-[#095241]/60 md:text-sm">
                      {item.tagline}
                    </p>
                  )}

                  {/* {item.theme && (
                    <div className="flex items-center justify-center gap-2">
                      <Store className="h-4 w-4 text-[#095241]/60" />
                      <p className="font-nunitoSans text-sm font-medium text-[#095241]/80 md:text-base">
                        {item.theme}
                      </p>
                    </div>
                  )} */}

                  {item.music && (
                    <div className="flex items-center justify-center gap-2">
                      <Music className="h-4 w-4 text-[#095241]/60" />
                      <p className="font-nunitoSans text-sm font-medium text-[#095241]/80 md:text-base">
                        {item.music}
                      </p>
                    </div>
                  )}

                  {/* Price and Duration */}
                  {item.price && (
                    <div className="space-y-1 pt-2">
                      {item.duration && (
                        <div className="flex items-center justify-center gap-2">
                          <Clock className="h-4 w-4 text-[#095241]/60" />
                          <p className="font-nunitoSans text-xs text-[#095241]/70 md:text-sm">
                            {item.duration}
                          </p>
                        </div>
                      )}
                      <p className="font-nunitoSans text-lg font-semibold text-[#095241] md:text-xl">
                        {item.price}
                      </p>
                      {item.upgrade && (
                        <p className="font-nunitoSans text-xs text-[#095241]/60 md:text-sm">
                          {item.upgrade}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Button */}
                  <div className="pt-4">
                    <Link href="/contact">
                      <Button className="w-full border-2 border-[#095241] bg-white px-6 py-6 font-nunitoSans text-sm font-semibold uppercase tracking-wide text-[#095241] transition-all duration-300 hover:bg-[#095241] hover:text-white">
                        Contact Us
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Calendar;
