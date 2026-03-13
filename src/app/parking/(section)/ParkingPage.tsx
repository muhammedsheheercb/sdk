"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React, { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import ParkingSection from "@/app/(section)/ParkingSection";

const ParkingPage: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const detailsRef = useRef<HTMLElement>(null);
  const parkingSectionRef = useRef<HTMLElement>(null);
  const isHeroInView = useInView(heroRef, { once: true, amount: 0.2 });
  const isDetailsInView = useInView(detailsRef, { once: true, amount: 0.2 });
  const isParkingSectionInView = useInView(parkingSectionRef, {
    once: true,
    amount: 0.2,
  });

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
      {/* Hero Section - Green Background */}
      <section
        className="relative w-full bg-[#095241] py-16 md:py-24 lg:py-32"
        ref={heroRef}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isHeroInView ? "visible" : "hidden"}
          >
            {/* Hero Header */}
            <motion.div className="mb-12 text-center" variants={itemVariants}>
              <motion.p
                className="mb-4 font-nunitoSans text-lg font-light tracking-widest text-white/70 md:text-xl"
                variants={itemVariants}
              >
                CONVENIENT PARKING
              </motion.p>
              <motion.h1
                className="font-nunitoSans text-4xl font-normal uppercase leading-tight text-white md:text-6xl lg:text-7xl xl:text-8xl"
                variants={itemVariants}
              >
                Park with{" "}
                <span className="relative">
                  Ease
                  <motion.div
                    className="absolute -bottom-2 left-0 h-1 w-full bg-white/30"
                    initial={{ scaleX: 0 }}
                    animate={isHeroInView ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                  />
                </span>
              </motion.h1>
              <motion.div
                className="mx-auto mt-6 h-1 w-24 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
                variants={itemVariants}
              />
            </motion.div>

            {/* Add ParkingSection Component */}
            <ParkingSection />
          </motion.div>
        </div>
      </section>

      {/* Parking Details Section - White Background */}
      <section
        className="relative w-full bg-white py-16 md:py-24 lg:py-32"
        id="parking"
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
                PARKING DETAILS
              </motion.p>
              <motion.h2
                className="font-nunitoSans text-3xl font-normal uppercase leading-tight text-[#095241] md:text-5xl lg:text-6xl xl:text-7xl"
                variants={itemVariants}
              >
                Parking{" "}
                <span className="relative">
                  Options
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

            {/* Booking Code Highlight */}
            <motion.div className="text-center" variants={itemVariants}>
              <div className="mx-auto max-w-2xl rounded-2xl border border-[#095241]/10 bg-[#095241]/5 p-6 backdrop-blur-sm md:p-8">
                <h2 className="mb-4 font-nunitoSans text-2xl font-medium text-[#095241] md:text-3xl">
                  Pre-Book Code
                </h2>
                <div className="rounded-lg bg-[#095241]/10 px-6 py-4">
                  <span className="font-nunitoSans text-3xl font-bold text-[#095241] md:text-4xl">
                    SDKParking
                  </span>
                </div>
                <p className="mt-4 font-nunitoSans text-sm text-[#095241]/70 md:text-base">
                  Use this code when booking via the Q-Park website to receive
                  your discounted rate
                </p>
              </div>
            </motion.div>

            {/* Parking Options */}
            <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
              {/* Weekend Parking */}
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
                      Weekend Parking
                    </h3>
                    <p className="font-nunitoSans text-sm text-[#095241]/70 md:text-base">
                      Saturday & Sunday
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-lg bg-[#095241]/10 p-4">
                    <h4 className="mb-2 font-nunitoSans text-lg font-medium text-[#095241]">
                      25% Discount - Up to 5pm
                    </h4>
                    <ul className="space-y-2 font-nunitoSans text-sm text-[#095241]/70">
                      <li>
                        • Pre-book using code{" "}
                        <span className="font-bold text-[#095241]">
                          SDKParking
                        </span>
                      </li>
                      <li>• Applies to both standard rate and 24-hour rate</li>
                      <li>• Even short bookings qualify for full discount</li>
                      <li>• Valid for bookings up to 5:00pm</li>
                    </ul>
                  </div>
                </div>
              </motion.div>

              {/* Weekday Parking */}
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
                      Evening Rate
                    </h3>
                    <p className="font-nunitoSans text-sm text-[#095241]/70 md:text-base">
                      Thursday & Friday
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-lg bg-[#095241]/10 p-4">
                    <h4 className="mb-2 font-nunitoSans text-lg font-medium text-[#095241]">
                      Complimentary Parking from 5pm
                    </h4>
                    <ul className="space-y-2 font-nunitoSans text-sm text-[#095241]/70">
                      <li>• Valid for parking between 5:00pm – 11:59pm</li>
                      <li>• Guests must spend £100.00 minimum</li>
                      <li>• Show proof of Q-Park ticket and 5pm+ entry time</li>
                      <li>• £11.00 discount applied to your bill</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* How It Works */}
            <motion.div
              className="rounded-2xl border border-[#095241]/10 bg-[#095241]/5 p-6 backdrop-blur-sm md:p-8"
              variants={itemVariants}
            >
              <h2 className="mb-8 text-center font-nunitoSans text-2xl font-semibold text-[#095241] md:text-3xl">
                How It Works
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
                    Book Online
                  </h3>
                  <p className="font-nunitoSans text-sm text-[#095241]/70">
                    Visit Q-Park website and use code{" "}
                    <span className="font-bold text-[#095241]">SDKParking</span>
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
                    Park & Dine
                  </h3>
                  <p className="font-nunitoSans text-sm text-[#095241]/70">
                    Park at Deansgate North Q-Park and enjoy your dining
                    experience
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
                    Claim Discount
                  </h3>
                  <p className="font-nunitoSans text-sm text-[#095241]/70">
                    Show your parking ticket for evening discounts (Thu-Fri
                    5pm+)
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* Call to Action */}
            <motion.div className="text-center" variants={itemVariants}>
              <div className="mx-auto max-w-2xl rounded-2xl border border-[#095241]/10 bg-[#095241]/5 p-6 backdrop-blur-sm md:p-8">
                <h2 className="mb-4 font-nunitoSans text-2xl font-medium text-[#095241] md:text-3xl">
                  Ready to Book?
                </h2>
                <p className="mb-6 font-nunitoSans text-base text-[#095241]/70 md:text-lg">
                  Secure your parking spot today and enjoy convenient dining
                </p>

                <div className="flex flex-col space-y-4 sm:flex-row sm:justify-center sm:space-x-4 sm:space-y-0">
                  {/* <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Link
                      href="https://www.q-park.co.uk/en-gb/cities/manchester/deansgate-north/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="w-full bg-[#095241] px-8 py-4 font-nunitoSans text-base font-medium text-white transition-all duration-300 hover:bg-[#095241]/90 hover:shadow-xl sm:w-auto md:text-lg">
                        Book Parking Now
                      </Button>
                    </Link>
                  </motion.div> */}

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Link href="/contact">
                      <Button className="w-full border-2 border-[#095241] bg-transparent px-8 py-4 font-nunitoSans text-base font-medium text-[#095241] transition-all duration-300 hover:bg-[#095241] hover:text-white hover:shadow-xl sm:w-auto md:text-lg">
                        Contact us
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

export default ParkingPage;
