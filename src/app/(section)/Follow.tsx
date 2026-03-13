"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const Follow: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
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

  const centerVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      className="relative w-full bg-white py-16 md:py-24 lg:py-32"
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
            className="mb-4 font-nunitoSans text-lg font-light tracking-widest text-[#095241] opacity-70 md:text-xl"
            variants={titleVariants}
          >
            CONNECT
          </motion.p>
          <motion.h2
            className="font-nunitoSans text-3xl font-normal uppercase leading-tight text-[#095241] md:text-5xl lg:text-6xl xl:text-7xl"
            variants={titleVariants}
          >
            Follow Our{" "}
            <span className="relative">
              Journey
              <motion.div
                className="absolute -bottom-2 left-0 h-1 w-full bg-[#095241]/30"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
              />
            </span>
          </motion.h2>
          <motion.div
            className="mx-auto mt-6 h-1 w-24 bg-gradient-to-r from-transparent via-[#095241] to-transparent opacity-30"
            variants={titleVariants}
          />
          <motion.p
            className="mx-auto mt-6 max-w-2xl font-nunitoSans text-base font-[400] leading-relaxed text-[#095241]/70 md:text-lg"
            variants={titleVariants}
          >
            Stay connected with SDK Manchester and discover the latest culinary
            creations, behind-the-scenes moments, and exclusive events.
          </motion.p>
        </motion.div>

        {/* Instagram Gallery - Desktop */}
        <motion.div
          className="hidden lg:block"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Top Row */}
          <div className="mb-6 grid grid-cols-4 gap-6">
            <motion.div
              className="group relative overflow-hidden rounded-xl shadow-lg"
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="aspect-square w-full">
                <Image
                  src="/images/home/follow/image1.png"
                  alt="SDK Manchester Instagram post"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#095241]/0 transition-colors duration-300 group-hover:bg-[#095241]/20" />
              </div>
            </motion.div>

            {/* Instagram Icon and Handle - Center */}
            <motion.div
              className="col-span-2 flex flex-col items-center justify-center rounded-xl bg-gradient-to-br from-[#095241]/5 to-[#095241]/10 p-8"
              variants={centerVariants}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="mb-6 rounded-full bg-[#095241]/10 p-6"
                whileHover={{ rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src="/images/home/follow/insta.svg"
                  width={48}
                  height={48}
                  alt="Instagram"
                  className="h-12 w-12"
                />
              </motion.div>
              <Link
                href="https://www.instagram.com/sdkmanchester/"
                target="_blank"
                className="group inline-block"
              >
                <h3 className="font-nunitoSans text-2xl font-medium text-[#095241] transition-colors duration-300 group-hover:text-[#095241]/80 md:text-3xl">
                  @SDKManchester
                </h3>
                <p className="mt-2 font-nunitoSans text-sm font-[400] text-[#095241]/70">
                  Follow us for daily updates
                </p>
              </Link>
            </motion.div>

            <motion.div
              className="group relative overflow-hidden rounded-xl shadow-lg"
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="aspect-square w-full">
                <Image
                  src="/images/home/follow/image2.png"
                  alt="SDK Manchester Instagram post"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#095241]/0 transition-colors duration-300 group-hover:bg-[#095241]/20" />
              </div>
            </motion.div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-6 gap-6">
            <motion.div
              className="group relative overflow-hidden rounded-xl shadow-lg"
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="aspect-square w-full">
                <Image
                  src="/images/home/follow/image3.png"
                  alt="SDK Manchester Instagram post"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#095241]/0 transition-colors duration-300 group-hover:bg-[#095241]/20" />
              </div>
            </motion.div>

            <motion.div
              className="group relative col-span-4 overflow-hidden rounded-xl shadow-lg"
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="aspect-[4/1] w-full">
                <Image
                  src="/images/home/follow/image4.png"
                  alt="SDK Manchester Instagram post"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#095241]/0 transition-colors duration-300 group-hover:bg-[#095241]/20" />
              </div>
            </motion.div>

            <motion.div
              className="group relative overflow-hidden rounded-xl shadow-lg"
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="aspect-square w-full">
                <Image
                  src="/images/home/follow/image5.webp"
                  alt="SDK Manchester Instagram post"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#095241]/0 transition-colors duration-300 group-hover:bg-[#095241]/20" />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Instagram Gallery - Mobile & Tablet */}
        <motion.div
          className="block lg:hidden"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {/* Instagram Center */}
            <motion.div
              className="col-span-2 flex flex-col items-center justify-center rounded-xl bg-gradient-to-br from-[#095241]/5 to-[#095241]/10 p-6 md:col-span-1 md:p-8"
              variants={centerVariants}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="mb-4 rounded-full bg-[#095241]/10 p-4"
                whileHover={{ rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src="/images/home/follow/insta.svg"
                  width={32}
                  height={32}
                  alt="Instagram"
                  className="h-8 w-8"
                />
              </motion.div>
              <Link
                href="https://www.instagram.com/sdkmanchester/"
                target="_blank"
                className="group text-center"
              >
                <h3 className="font-nunitoSans text-lg font-medium text-[#095241] transition-colors duration-300 group-hover:text-[#095241]/80 md:text-xl">
                  @SDKManchester
                </h3>
                <p className="mt-1 font-nunitoSans text-xs font-[400] text-[#095241]/70 md:text-sm">
                  Follow us
                </p>
              </Link>
            </motion.div>

            {[
              "/images/home/follow/image1.png",
              "/images/home/follow/image2.png",
              "/images/home/follow/image3.png",
              "/images/home/follow/image4.png",
              "/images/home/follow/image5.webp",
            ].map((imagePath, index) => (
              <motion.div
                key={index}
                className="group relative overflow-hidden rounded-xl shadow-lg"
                variants={itemVariants}
                whileHover={{ y: -3, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="aspect-square w-full">
                  <Image
                    src={imagePath}
                    alt={`SDK Manchester Instagram post ${index + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-[#095241]/0 transition-colors duration-300 group-hover:bg-[#095241]/20" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="mt-16 text-center lg:mt-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <h3 className="mb-4 font-nunitoSans text-2xl font-medium text-[#095241] md:text-3xl">
            Join Our Community
          </h3>
          <p className="mx-auto max-w-2xl font-nunitoSans text-base font-[400] text-[#095241]/70 md:text-lg">
            Be part of the SDK Manchester story. Follow us on Instagram for
            exclusive behind-the-scenes content, new dish reveals, and special
            event announcements.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Follow;
