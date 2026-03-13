"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const Reserve: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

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

  const letterVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      className="relative min-h-screen w-full overflow-hidden py-16 md:py-24 lg:py-32"
      ref={ref}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/home/gallery/1.jpg"
          alt="Restaurant interior"
          fill
          className="object-cover"
          priority
        />
        {/* Dark Overlay for text readability */}
        <div className="absolute inset-0 bg-[#095241]/85" />
      </div>

      {/* Background Letter Elements */}
      <motion.div
        className="absolute -left-[200px] top-1/2 z-10 hidden -translate-y-1/2 lg:block"
        variants={letterVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <h1
          className="font-nunitoSans text-[300px] font-bold uppercase opacity-10 xl:text-[400px]"
          style={{
            background: "linear-gradient(180deg, #ffffff 0%, #ffffff/20 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          S
        </h1>
      </motion.div>

      <motion.div
        className="absolute -right-[200px] top-1/2 z-10 hidden -translate-y-1/2 lg:block"
        variants={letterVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <h1
          className="font-nunitoSans text-[300px] font-bold uppercase opacity-10 xl:text-[400px]"
          style={{
            background: "linear-gradient(180deg, #ffffff 0%, #ffffff/20 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          K
        </h1>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="space-y-8 text-center"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Header Section */}
          <motion.div variants={itemVariants}>
            <motion.p
              className="mb-6 font-nunitoSans text-lg font-light tracking-widest text-white/80 md:text-xl"
              variants={itemVariants}
            >
              BOOKING
            </motion.p>
            <motion.h2
              className="font-nunitoSans text-3xl font-normal uppercase leading-tight text-white md:text-6xl lg:text-7xl xl:text-8xl"
              variants={itemVariants}
            >
              Reserve{" "}
              <span className="relative">
                Your Table
                <motion.div
                  className="absolute -bottom-3 left-0 h-1 w-full bg-white/40"
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                />
              </span>
            </motion.h2>
          </motion.div>

          {/* Description */}
          <motion.div
            className="mx-auto max-w-3xl space-y-6"
            variants={itemVariants}
          >
            <p className="font-nunitoSans text-xl font-[400] leading-relaxed text-white/90 md:text-2xl">
              Experience Mediterranean-inspired cuisine in the heart of
              Manchester. Our expertly crafted dishes and innovative cocktails
              create unforgettable dining moments.
            </p>
          </motion.div>

          {/* Features Cards */}
          <motion.div
            className="grid grid-cols-1 gap-6 py-12 md:grid-cols-3 lg:gap-8"
            variants={containerVariants}
          >
            {[
              {
                title: "Mediterranean inspired menu",
                description:
                  "Sharing plates, signature cocktails, unforgettable nights.",
                icon: "🍽️",
                link: "/menu",
              },
              {
                title: "Bottle service",
                description: "Dedicated hostess service",
                icon: "🍸",
                link: "/bottle-table-service",
              },
              {
                title: "Book Dining",
                description:
                  "Reserve your table for an unforgettable dining experience.",
                icon: "🍴",
                link: "/book-dining",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <Link href={feature.link}>
                  <div className="h-[220px] cursor-pointer rounded-xl border border-white/20 bg-white/10 p-8 backdrop-blur-sm transition-all duration-300 hover:bg-white/20">
                    <div className="mb-4 text-4xl">{feature.icon}</div>
                    <h3 className="mb-3 font-nunitoSans text-xl font-medium text-white">
                      {feature.title}
                    </h3>
                    <p className="font-nunitoSans font-[400] text-white/80">
                      {feature.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            className="flex flex-col items-center justify-center gap-6 md:flex-row md:gap-8"
            variants={containerVariants}
          >
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Link href="/contact">
                <Button className="w-full bg-white px-7 py-4 font-nunitoSans text-lg font-medium uppercase tracking-wider text-[#095241] transition-all duration-300 hover:bg-white/90 hover:shadow-2xl sm:w-auto md:px-10">
                  Contact Us
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Bottom Call to Action */}
          <motion.div className="mt-16 space-y-4" variants={itemVariants}>
            <h3 className="font-nunitoSans text-2xl font-medium text-white md:text-3xl">
              Ready for an Exceptional Experience?
            </h3>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Reserve;
