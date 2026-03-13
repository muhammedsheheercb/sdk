"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const EventsSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [currentIndex, setCurrentIndex] = useState(0);

  interface Event {
    src: string;
    alt: string;
    title: string;
    subtitle: string;
    description: string;
    offer?: string;
    upgrade?: string;
    tagline?: string;
    theme?: string;
  }

  const events: Event[] = [
    {
      src: "/images/home/events/1.webp",
      alt: "Fries Before Guys - Ladies Night",
      title: "Every Friday",
      subtitle: "Fries Before Guys",
      description: "Ladies Night",
      offer: "Bottomless Truffle Fries & Drinks - 60 mins - £25PP",
      upgrade: "£5PP for a steak plate upgrade",
    },

  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % events.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + events.length) % events.length);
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

  const imageVariants = {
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

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  const EventCard = ({
    event,
    index,
  }: {
    event: Event;
    index: number;
  }) => (
    <motion.div
      className="group space-y-4 md:space-y-5"
      variants={imageVariants}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      {/* <motion.div className="relative overflow-hidden rounded-lg shadow-2xl md:rounded-xl">
        <div className="relative aspect-[3/4] w-full">
          <Image
            src={event.src}
            fill
            alt={event.alt}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-80" />
          <div className="absolute inset-0 rounded-lg border-2 border-white/0 transition-colors duration-300 group-hover:border-white/30 md:rounded-xl" />
        </div>
      </motion.div> */}
      <motion.div className="relative overflow-hidden rounded-lg shadow-2xl md:rounded-xl">
        <div className="relative w-full">
          <Image
            src={event.src}
            width={800}
            height={1067}
            alt={event.alt}
            className="h-auto w-full transition-transform duration-500 group-hover:scale-105 md:h-[800px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-80" />
          <div className="absolute inset-0 rounded-lg border-2 border-white/0 transition-colors duration-300 group-hover:border-white/30 md:rounded-xl" />
        </div>
      </motion.div>

      <motion.div
        className="space-y-2 px-1 text-center md:space-y-3"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
      >
        <p className="font-nunitoSans text-xs font-light uppercase tracking-widest text-white/80 md:text-sm">
          {event.title}
        </p>
        <h3 className="font-nunitoSans text-xl font-semibold uppercase text-white md:text-2xl lg:text-3xl">
          {event.subtitle}
        </h3>
        <p className="font-nunitoSans text-sm font-normal text-white/90 md:text-base">
          {event.description}
        </p>
        {event.tagline && (
          <p className="font-nunitoSans text-xs italic text-white/70 md:text-sm">
            {event.tagline}
          </p>
        )}
        {/* {event.theme && (
          <p className="font-nunitoSans text-sm font-medium text-white md:text-base">
            {event.theme}
          </p>
        )} */}
        {event.offer && (
          <div className="space-y-1 pt-2">
            <p className="font-nunitoSans text-sm font-medium text-white/95 md:text-base">
              {event.offer}
            </p>
            {event.upgrade && (
              <p className="font-nunitoSans text-xs text-white/75 md:text-sm">
                {event.upgrade}
              </p>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  );

  return (
    <section
      className="relative w-full bg-[#095241] py-16 md:py-24 lg:py-32"
      ref={ref}
    >
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="space-y-8 md:space-y-12 lg:space-y-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div className="text-center" variants={itemVariants}>
            <motion.p className="mb-4 font-nunitoSans text-base font-light uppercase tracking-widest text-white md:text-xl">
              What&apos;s On
            </motion.p>

            <motion.h2
              className="mb-4 font-nunitoSans text-3xl font-normal uppercase leading-tight text-white md:mb-6 md:text-5xl lg:text-6xl xl:text-7xl"
              variants={itemVariants}
            >
              Upcoming{" "}
              <span className="relative">
                Events
                <motion.div
                  className="absolute -bottom-2 left-0 h-1 w-full bg-white/30"
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                />
              </span>
            </motion.h2>

            <motion.div className="mx-auto max-w-4xl" variants={itemVariants}>
              <p className="font-nunitoSans text-sm font-[400] leading-relaxed text-white/90 md:text-lg lg:text-xl">
                Experience unforgettable nights at SDK Bar • Restaurant with
                live entertainment, themed events, and exclusive experiences
                that transform our venue into Manchester&apos;s premier
                nightlife destination
              </p>
            </motion.div>
          </motion.div>

          {/* Mobile Carousel */}
          <motion.div className="block md:hidden" variants={containerVariants}>
            <div className="relative">
              <AnimatePresence initial={false} custom={currentIndex}>
                {events[currentIndex] && (
                  <motion.div
                    key={currentIndex}
                    custom={currentIndex}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      x: { type: "spring", stiffness: 300, damping: 30 },
                      opacity: { duration: 0.2 },
                    }}
                    className="px-8"
                  >
                    <EventCard
                      event={events[currentIndex]}
                      index={currentIndex}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/3 -translate-y-1/2 rounded-full bg-white/10 p-2 backdrop-blur-sm transition-all hover:bg-white/20"
                aria-label="Previous event"
              >
                <ChevronLeft className="h-6 w-6 text-white" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/3 -translate-y-1/2 rounded-full bg-white/10 p-2 backdrop-blur-sm transition-all hover:bg-white/20"
                aria-label="Next event"
              >
                <ChevronRight className="h-6 w-6 text-white" />
              </button>

              {/* Dots Indicator */}
              <div className="mt-6 flex justify-center gap-2">
                {events.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all ${index === currentIndex
                      ? "w-8 bg-white"
                      : "w-2 bg-white/40 hover:bg-white/60"
                      }`}
                    aria-label={`Go to event ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Desktop Grid - Changed to 2 columns */}
          <motion.div className="hidden md:block" variants={containerVariants}>
            <div className="flex justify-center">
              {events.map((event, index) => (
                <div key={`event-${index}`} className="w-full max-w-xl">
                  <EventCard event={event} index={index} />
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default EventsSection;
