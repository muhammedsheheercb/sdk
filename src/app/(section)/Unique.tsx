"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import ParkingSection from "./ParkingSection";

// Import the new parking component

const Unique: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const images = [
    {
      src: "/images/home/story/1.webp",
      alt: "A menu designed for sharing",
      title: "A menu designed for sharing",
    },
    {
      src: "/images/home/story/2.webp",
      alt: "Join our expert mixologist at the bar",
      title: "Join our expert mixologists at the bar",
    },
  ];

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

  // Return early if no images
  if (images.length === 0) {
    return null;
  }

  return (
    <section
      className="relative w-full bg-[#095241] py-16 md:-mt-20 md:py-20 lg:-mt-36"
      ref={ref}
    >
      {/* Background Pattern */}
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
          {/* Header Section */}
          <motion.div className="text-center" variants={itemVariants}>
            <motion.p className="mb-4 font-nunitoSans text-base font-light uppercase tracking-widest text-[#ffff] md:text-xl">
              About Us
            </motion.p>

            <motion.h2
              className="mb-4 font-nunitoSans text-3xl font-normal uppercase leading-tight text-white md:mb-6 md:text-5xl lg:text-6xl xl:text-7xl"
              variants={itemVariants}
            >
              At a {""}
              <span className="relative">
                Glance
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
                SDK Bar • Restaurant is where dining flows seamlessly into
                nightlife. Our menu of Mediterranean-inspired sharing plates
                (حلال) pairs perfectly with a bar that serves both timeless
                classics and creative signature cocktails. As the evening
                unfolds, live entertainment and DJs transform SDK into a vibrant
                late-night destination
              </p>
            </motion.div>
          </motion.div>

          {/* Static Two Images with Titles Below */}
          <motion.div className="block" variants={containerVariants}>
            <div className="grid grid-cols-2 gap-3 md:gap-6 lg:gap-8">
              {images.map((image, index) => (
                <motion.div
                  key={`image-${image.src}`}
                  className="group space-y-3 md:space-y-4"
                  variants={imageVariants}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {/* Image Container */}
                  <motion.div
                    className="relative overflow-hidden rounded-lg shadow-lg md:rounded-xl"
                    whileHover={{ y: -3, scale: 1.02 }}
                  >
                    <div className="max-[200px] relative aspect-[4/5] w-full md:max-h-[350px]">
                      <Image
                        src={image.src}
                        fill
                        alt={image.alt}
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90" />

                      {/* Border Effect */}
                      <div className="absolute inset-0 rounded-lg border-2 border-white/0 transition-colors duration-300 group-hover:border-white/30 md:rounded-xl" />
                    </div>
                  </motion.div>

                  {/* Title Below Image */}
                  <motion.div
                    className="text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                  >
                    <h4 className="font-nunitoSans text-sm font-medium uppercase text-white md:text-lg lg:text-xl">
                      {image.title}
                    </h4>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* NEW: Parking Section */}
          {/* <ParkingSection /> */}

          {/* Features Grid */}
          <motion.div
            className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8"
            variants={containerVariants}
          >
            {[
              {
                title: "Mediterranean Inspired Dining ",
                description: "Authentic flavours from across Mediterranean",
              },
              {
                title: "Premium Ingredients",
                description: "Only the finest quality ingredients",
              },
              {
                title: "Terrace ",
                description: "South West Facing",
              },
              {
                title: "Q-Park 24/7 Parking Next Door",
                description: "Validated parking - 20 yards from the venue",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="group text-center"
                variants={itemVariants}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition-colors duration-300 group-hover:bg-white/20 md:mb-4 md:h-16 md:w-16">
                  <div className="h-6 w-6 rounded-full bg-white/20 md:h-8 md:w-8" />
                </div>
                <h3 className="mb-1 font-nunitoSans text-base font-medium text-white md:mb-2 md:text-lg">
                  {feature.title}
                </h3>
                <p className="font-nunitoSans text-xs font-[400] text-white/70 md:text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Call to Action */}
          <motion.div className="text-center" variants={itemVariants}>
            <motion.div
              className="inline-block"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Link href="/contact">
                <Button className="bg-white px-6 py-6 font-nunitoSans text-sm font-medium text-[#095241] transition-all duration-300 hover:bg-white/90 hover:shadow-xl md:px-8 md:py-3 md:text-base">
                  Contact Us
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Unique;
