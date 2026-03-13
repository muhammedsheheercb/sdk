"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React, { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";

const ParkingSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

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

  return (
    <motion.div
      className="mt-8 md:mt-12 lg:mt-16"
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {/* Parking Section Header */}
      <motion.div className="mb-6 text-center md:mb-8" variants={itemVariants}>
        <motion.h3
          className="mb-4 font-nunitoSans text-2xl font-normal uppercase leading-tight text-white md:text-3xl lg:text-4xl"
          variants={itemVariants}
        >
          Parking at the {""}
          <span className="relative">
            Venue
            <motion.div
              className="absolute -bottom-1 left-0 h-0.5 w-full bg-white/30"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            />
          </span>
        </motion.h3>
      </motion.div>

      {/* Parking Image and Details */}
      <motion.div
        className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:gap-12"
        variants={containerVariants}
      >
        {/* Parking Image */}
        <motion.div
          className="group relative overflow-hidden rounded-lg shadow-lg md:rounded-xl"
          variants={imageVariants}
          whileHover={{ y: -3, scale: 1.02 }}
        >
          <div className="relative aspect-[4/3] w-full">
            <Image
              src="/images/home/gallery/1a.JPG"
              fill
              alt="Parking at the venue"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
              <motion.div
                className="transform transition-transform duration-300 group-hover:translate-y-0"
                initial={{ y: 10 }}
              >
                <h4 className="font-nunitoSans text-lg font-medium uppercase text-white md:text-xl lg:text-2xl">
                  Q-Park Parking
                </h4>
                <p className="mt-1 font-nunitoSans text-sm text-white/80 md:text-base">
                  Convenient & Secure
                </p>
              </motion.div>
            </div>

            {/* Border Effect */}
            <div className="absolute inset-0 rounded-lg border-2 border-white/0 transition-colors duration-300 group-hover:border-white/30 md:rounded-xl" />
          </div>
        </motion.div>

        {/* Parking Details */}
        <motion.div
          className="flex flex-col justify-center space-y-6"
          variants={itemVariants}
        >
          {/* Parking Schedule */}
          <div className="space-y-4">
            <motion.div
              className="rounded-lg bg-white/5 p-4 backdrop-blur-sm transition-colors duration-300 hover:bg-white/10 md:p-6"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h5 className="font-nunitoSans text-base font-medium text-white md:text-lg">
                    Thursday - Friday
                  </h5>
                  <p className="font-nunitoSans text-sm text-white/70 md:text-base">
                    Weekday Special
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-nunitoSans text-lg font-semibold text-white md:text-xl">
                    Complimentary
                  </p>
                  <p className="font-nunitoSans text-xs text-white/60 md:text-sm">
                    Parking*
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="rounded-lg bg-white/5 p-4 backdrop-blur-sm transition-colors duration-300 hover:bg-white/10 md:p-6"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h5 className="font-nunitoSans text-base font-medium text-white md:text-lg">
                    Saturday & Sunday
                  </h5>
                  <p className="font-nunitoSans text-sm text-white/70 md:text-base">
                    Weekend Rate
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-nunitoSans text-lg font-semibold text-white md:text-xl">
                    25% Discount
                  </p>
                  <p className="font-nunitoSans text-xs text-white/60 md:text-sm">
                    Off Standard Rate*
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* QPARK Branding */}
          <motion.div className="text-center" variants={itemVariants}>
            <div className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
              <span className="font-nunitoSans text-lg font-bold tracking-wider text-white md:text-xl">
                Q-PARK
              </span>
            </div>
          </motion.div>

          {/* Terms and CTA */}
          <motion.div className="space-y-4 text-center" variants={itemVariants}>
            <p className="font-nunitoSans text-xs text-white/60 md:text-sm">
              *Terms & Conditions apply | Use Code:{" "}
              <span className="font-bold text-white/80">SDKParking</span>
            </p>

            <div className="flex flex-col space-y-3 sm:flex-row sm:justify-center sm:space-x-4 sm:space-y-0">
              <motion.div
                className="inline-block"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <Link href="#parking">
                  <Button className="w-full bg-white px-6 py-3 font-nunitoSans text-sm font-medium text-[#095241] transition-all duration-300 hover:bg-white/90 hover:shadow-xl sm:w-auto md:px-8 md:text-base">
                    View Parking Details
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default ParkingSection;
