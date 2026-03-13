"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React, { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";

const SundayRoastPage: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const detailsRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const isHeroInView = useInView(heroRef, { once: true, amount: 0.2 });
  const isDetailsInView = useInView(detailsRef, { once: true, amount: 0.2 });
  const isMenuInView = useInView(menuRef, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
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
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="min-h-screen w-full">
      {/* Hero Section - Image with Overlay Text */}
      <section
        className="relative h-[600px] w-full md:h-[700px] lg:h-[800px]"
        ref={heroRef}
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/images/sunday/1.webp"
            alt="Sunday Roast - The Epitome of Sunday Comfort"
            fill
            className="object-cover"
            priority
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 flex h-full items-center justify-center">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center"
              variants={containerVariants}
              initial="hidden"
              animate={isHeroInView ? "visible" : "hidden"}
            >
              <motion.h1
                className="mb-4 font-nunitoSans text-5xl font-normal text-white md:text-6xl lg:text-7xl xl:text-8xl"
                variants={itemVariants}
              >
                Sunday Roast
              </motion.h1>
              <motion.p
                className="mb-8 font-nunitoSans text-xl font-light text-white/90 md:text-2xl lg:text-3xl"
                variants={itemVariants}
              >
                The Epitome of Sunday Comfort
              </motion.p>
              <motion.div variants={itemVariants}>
                <Link href="/table-booking">
                  <Button className="w-full bg-[#095241] px-8 py-7 font-nunitoSans text-base font-medium text-white transition-all duration-300 hover:bg-[#095241]/90 hover:shadow-xl sm:w-auto md:text-lg">
                    Book A Table
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Section - Green Background */}

      {/* Details Section - White Background */}
      <section
        className="relative w-full bg-white py-8 md:py-20"
        id="roast-details"
        ref={detailsRef}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="space-y-12 md:space-y-16"
            variants={containerVariants}
            initial="hidden"
            animate={isDetailsInView ? "visible" : "hidden"}
          >
            {/* Header Section */}
            <motion.div
              className="mb-12 text-center md:mb-16 lg:mb-20"
              variants={itemVariants}
            >
              <motion.p
                className="mb-4 font-nunitoSans text-lg font-light tracking-widest text-[#095241] opacity-70 md:text-xl"
                variants={itemVariants}
              >
                EXCEPTIONAL ROASTS
              </motion.p>
              <motion.h2
                className="font-nunitoSans text-3xl font-normal uppercase leading-tight text-[#095241] md:text-5xl lg:text-6xl xl:text-7xl"
                variants={itemVariants}
              >
                Sunday{" "}
                <span className="relative">
                  Feast
                  <motion.div
                    className="absolute -bottom-2 left-0 h-1 w-full bg-[#095241]/30"
                    initial={{ scaleX: 0 }}
                    animate={isDetailsInView ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{ delay: 1, duration: 0.8 }}
                  />
                </span>
              </motion.h2>
              <motion.div
                className="mx-auto mt-6 h-1 w-24 bg-gradient-to-r from-transparent via-[#095241] to-transparent opacity-30"
                variants={itemVariants}
              />
            </motion.div>

            {/* Description Card */}
            <motion.div className="text-center" variants={itemVariants}>
              <div className="mx-auto max-w-3xl rounded-2xl border border-[#095241]/10 bg-[#095241]/5 p-6 backdrop-blur-sm md:p-8">
                <p className="mb-4 font-nunitoSans text-lg text-[#095241] md:text-xl">
                  Gather your favourite people for a Sunday feast at 34 Mayfair
                  and enjoy our exceptional roasts, available{" "}
                  <span className="font-semibold">every Sunday from 11pm</span>.
                </p>
                <p className="font-nunitoSans text-base text-[#095241]/70 md:text-lg">
                  Our roasts are complete with all the trimmings, from crispy
                  Yorkshire pudding and duck fat potatoes to cauliflower & leek
                  gratin, glazed carrots and rich gravy.
                </p>
              </div>
            </motion.div>

            {/* Roast Options */}
            <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
              {/* Black Angus Sirloin */}
              <motion.div
                className="rounded-2xl border border-[#095241]/10 bg-[#095241]/5 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-[#095241]/10 md:p-8"
                variants={cardVariants}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="mb-6 flex items-center">
                  <div className="mr-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#095241]/10">
                    <div className="h-8 w-8 rounded-full bg-[#095241]/30" />
                  </div>
                  <div>
                    <h3 className="font-nunitoSans text-xl font-semibold text-[#095241] md:text-2xl">
                      Black Angus Sirloin
                    </h3>
                    <p className="font-nunitoSans text-sm text-[#095241]/70 md:text-base">
                      Premium Cut
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-lg bg-[#095241]/10 p-4">
                    <p className="mb-3 font-nunitoSans text-base text-[#095241] md:text-lg">
                      Perfectly cooked and carved to share, served with all the
                      traditional trimmings.
                    </p>
                    <ul className="space-y-2 font-nunitoSans text-sm text-[#095241]/70">
                      <li>• Crispy Yorkshire pudding</li>
                      <li>• Duck fat potatoes</li>
                      <li>• Cauliflower & leek gratin</li>
                      <li>• Glazed carrots</li>
                      <li>• Rich gravy</li>
                    </ul>
                  </div>
                </div>
              </motion.div>

              {/* Free-Range Chicken */}
              <motion.div
                className="rounded-2xl border border-[#095241]/10 bg-[#095241]/5 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-[#095241]/10 md:p-8"
                variants={cardVariants}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="mb-6 flex items-center">
                  <div className="mr-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#095241]/10">
                    <div className="h-8 w-8 rounded-full bg-[#095241]/30" />
                  </div>
                  <div>
                    <h3 className="font-nunitoSans text-xl font-semibold text-[#095241] md:text-2xl">
                      Rotisserie Free-Range Chicken
                    </h3>
                    <p className="font-nunitoSans text-sm text-[#095241]/70 md:text-base">
                      Classic Choice
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-lg bg-[#095241]/10 p-4">
                    <p className="mb-3 font-nunitoSans text-base text-[#095241] md:text-lg">
                      Succulent rotisserie chicken with golden, crispy skin and
                      all the traditional accompaniments.
                    </p>
                    <ul className="space-y-2 font-nunitoSans text-sm text-[#095241]/70">
                      <li>• Crispy Yorkshire pudding</li>
                      <li>• Duck fat potatoes</li>
                      <li>• Cauliflower & leek gratin</li>
                      <li>• Glazed carrots</li>
                      <li>• Rich gravy</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Featured Roast */}
            <motion.div className="text-center" variants={itemVariants}>
              <div className="mx-auto max-w-2xl rounded-2xl border border-[#095241]/10 bg-[#095241]/5 p-6 backdrop-blur-sm md:p-8">
                <h2 className="mb-4 font-nunitoSans text-2xl font-medium text-[#095241] md:text-3xl">
                  Sunday Menu Highlight
                </h2>
                <div className="rounded-lg bg-[#095241]/10 px-6 py-4">
                  <span className="font-nunitoSans text-2xl font-bold text-[#095241] md:text-3xl">
                    Roasted Black Angus Chateaubriand
                  </span>
                </div>
                <p className="mt-4 font-nunitoSans text-sm text-[#095241]/70 md:text-base">
                  Served with grilled Welsh rarebit and bone marrow
                </p>
              </div>
            </motion.div>

            {/* How to Enjoy */}
            <motion.div
              className="rounded-2xl border border-[#095241]/10 bg-[#095241]/5 p-6 backdrop-blur-sm md:p-8"
              variants={itemVariants}
            >
              <h2 className="mb-8 text-center font-nunitoSans text-2xl font-semibold text-[#095241] md:text-3xl">
                Your Sunday Experience
              </h2>

              <div className="grid gap-6 md:grid-cols-3">
                <motion.div
                  className="text-center"
                  variants={itemVariants}
                  whileHover={{ y: -3 }}
                >
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#095241]/10">
                    <span className="font-nunitoSans text-2xl font-bold text-[#095241]">
                      1
                    </span>
                  </div>
                  <h3 className="mb-2 font-nunitoSans text-lg font-medium text-[#095241]">
                    Book Your Table
                  </h3>
                  <p className="font-nunitoSans text-sm text-[#095241]/70">
                    Reserve your spot for Sunday from 11pm onwards
                  </p>
                </motion.div>

                <motion.div
                  className="text-center"
                  variants={itemVariants}
                  whileHover={{ y: -3 }}
                >
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#095241]/10">
                    <span className="font-nunitoSans text-2xl font-bold text-[#095241]">
                      2
                    </span>
                  </div>
                  <h3 className="mb-2 font-nunitoSans text-lg font-medium text-[#095241]">
                    Choose Your Roast
                  </h3>
                  <p className="font-nunitoSans text-sm text-[#095241]/70">
                    Select from Black Angus Sirloin or Rotisserie Free-Range
                    Chicken
                  </p>
                </motion.div>

                <motion.div
                  className="text-center"
                  variants={itemVariants}
                  whileHover={{ y: -3 }}
                >
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#095241]/10">
                    <span className="font-nunitoSans text-2xl font-bold text-[#095241]">
                      3
                    </span>
                  </div>
                  <h3 className="mb-2 font-nunitoSans text-lg font-medium text-[#095241]">
                    Pair & Enjoy
                  </h3>
                  <p className="font-nunitoSans text-sm text-[#095241]/70">
                    Pair with sommelier-selected wine or classic cocktail
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* Important Note */}
            <motion.div
              className="rounded-2xl border border-[#095241]/10 bg-[#095241]/5 p-6 text-center backdrop-blur-sm md:p-8"
              variants={itemVariants}
            >
              <p className="font-nunitoSans text-lg italic text-[#095241]">
                Sunday Roast is served weekly, with limited availability after
                3pm.
              </p>
            </motion.div>

            {/* Call to Action */}
            <motion.div className="text-center" variants={itemVariants}>
              <div className="mx-auto max-w-2xl rounded-2xl border border-[#095241]/10 bg-[#095241]/5 p-6 backdrop-blur-sm md:p-8">
                <h2 className="mb-4 font-nunitoSans text-2xl font-medium text-[#095241] md:text-3xl">
                  Ready to Book?
                </h2>
                <p className="mb-6 font-nunitoSans text-base text-[#095241]/70 md:text-lg">
                  Secure your table for this Sunday and experience true 34
                  Mayfair style
                </p>

                <div className="flex flex-col space-y-4 sm:flex-row sm:justify-center sm:space-x-4 sm:space-y-0">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Link href="/table-booking">
                      <Button className="w-full bg-[#095241] px-8 py-4 font-nunitoSans text-base font-medium text-white transition-all duration-300 hover:bg-[#095241]/90 hover:shadow-xl sm:w-auto md:text-lg">
                        Book Table Now
                      </Button>
                    </Link>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Link target="_blank" href="/pdf/sunday-roast.pdf">
                      <Button className="w-full border-2 border-[#095241] bg-transparent px-8 py-4 font-nunitoSans text-base font-medium text-[#095241] transition-all duration-300 hover:bg-[#095241] hover:text-white hover:shadow-xl sm:w-auto md:text-lg">
                        View Full Menu
                      </Button>
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default SundayRoastPage;
