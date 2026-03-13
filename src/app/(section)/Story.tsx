import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const Story: React.FC = () => {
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

  const imageVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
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
        <motion.div
          className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Image Section */}
          <motion.div
            className="relative order-2 lg:order-1"
            variants={imageVariants}
          >
            <div className="group relative overflow-hidden rounded-2xl shadow-2xl">
              <div className="aspect-[4/3] w-full">
                <Image
                  src="/images/home/follow/image5.png"
                  fill
                  alt="Restaurant interior showcasing our story"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#095241]/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>

              {/* Decorative Elements */}
              <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-[#095241]/10 blur-xl" />
              <div className="absolute -left-4 -top-4 h-16 w-16 rounded-full bg-[#095241]/5 blur-lg" />
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            className="order-1 space-y-8 lg:order-2"
            variants={textVariants}
          >
            <motion.div variants={itemVariants}>
              <motion.p
                className="font-nunitoSans mb-4 text-base font-light tracking-widest text-[#095241] opacity-70 md:text-base"
                variants={itemVariants}
              >
                About Us
              </motion.p>
              <motion.h2
                className="font-nunitoSans text-3xl font-normal uppercase leading-tight text-[#095241] md:text-5xl lg:text-6xl"
                variants={itemVariants}
              >
                At a Glance
              </motion.h2>
              <motion.div
                className="mt-6 h-1 w-24 bg-gradient-to-r from-[#095241] to-transparent"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
              />
            </motion.div>

            <motion.div className="space-y-6" variants={itemVariants}>
              <p className="font-nunitoSans text-lg leading-relaxed text-[#095241]/80 md:text-xl">
                Mediterranean-style meze from grilled octopus to wagyu steak and
                truffle chips, everything is made to share.
              </p>

              <p className="font-nunitoSans text-base leading-relaxed text-[#095241]/70 md:text-lg">
                We also take our cocktails seriously. We’ve brought in top-tier
                mixologists who can shake up everything from timeless classics
                to unique house creations you won’t find anywhere else.
              </p>

              <p className="font-nunitoSans text-base leading-relaxed text-[#095241]/70 md:text-lg">
                As the night moves on, live sax and percussion shift the mood.
                Whether you’re at a bottle table or just passing through, we
                keep the vibe till 3am.
              </p>
              <p className="font-nunitoSans text-base leading-relaxed text-[#095241]/70 md:text-lg">
                Thinking of stopping by during the day? Grab a spot on our
                southwest-facing terrace and enjoy validated, secured parking at
                Q-Park.
              </p>
            </motion.div>

            {/* Features Grid */}
            <motion.div
              className="grid grid-cols-2 gap-6 py-8"
              variants={containerVariants}
            >
              {[
                { number: "10+", label: "Years Experience" },
                { number: "50+", label: "Signature Dishes" },
                { number: "100%", label: "Fresh Ingredients" },
                { number: "24/7", label: "Premium Service" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="font-nunitoSans mb-2 text-2xl font-semibold text-[#095241] md:text-3xl">
                    {stat.number}
                  </div>
                  <div className="font-nunitoSans text-sm text-[#095241]/60 md:text-base">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Call to Actions */}
            <motion.div
              className="flex flex-col gap-4 sm:flex-row sm:gap-6"
              variants={itemVariants}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <Link href="/about">
                  <Button className="font-nunitoSans w-full bg-[#095241] px-8 py-3 text-base font-medium text-white transition-all duration-300 hover:bg-[#095241]/90 hover:shadow-xl sm:w-auto">
                    Read Our Full Story
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <Link href="/menu">
                  <Button
                    variant="outline"
                    className="font-nunitoSans w-full border-2 border-[#095241] px-8 py-3 text-base font-medium text-[#095241] transition-all duration-300 hover:bg-[#095241] hover:text-white sm:w-auto"
                  >
                    Explore Menu
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Story;
