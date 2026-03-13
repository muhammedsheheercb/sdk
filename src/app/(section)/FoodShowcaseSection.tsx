"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const foodImages = Array.from({ length: 12 }, (_, i) => ({
  src: `/images/unique/${i + 1}.webp`,
  alt: `Mediterranean dish ${i + 1}`,
  title: `Signature Dish ${i + 1}`,
}));

export default function FoodShowcaseSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const options = [
    { id: 1, name: "Masonry" },
    { id: 2, name: "Carousel" },
    { id: 3, name: "Featured" },
    { id: 4, name: "Gallery" },
  ];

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

  return (
    <section
      className="relative w-full bg-white py-16 md:py-20 lg:py-24"
      ref={ref}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-[#095241]/10 via-transparent to-[#095241]/5" />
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
            <motion.p className="mb-4 font-nunitoSans text-base font-light uppercase tracking-widest text-[#095241]/80 md:text-xl">
              Our Cuisine
            </motion.p>

            <motion.h2
              className="mb-4 font-nunitoSans text-3xl font-normal uppercase leading-tight text-[#095241] md:mb-6 md:text-5xl lg:text-6xl xl:text-7xl"
              variants={itemVariants}
            >
              Culinary {""}
              <span className="relative">
                Excellence
                <motion.div
                  className="absolute -bottom-2 left-0 h-1 w-full bg-[#095241]/30"
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                />
              </span>
            </motion.h2>

            <motion.div className="mx-auto max-w-4xl" variants={itemVariants}>
              <p className="font-nunitoSans text-sm font-[400] leading-relaxed text-[#095241]/90 md:text-lg lg:text-xl">
                Experience the finest Mediterranean cuisine, where traditional
                flavors meet contemporary presentation. Every dish is crafted
                with passion, using premium ingredients to deliver an
                unforgettable dining experience.
              </p>
            </motion.div>
          </motion.div>

          {/* Layout Selector - Static Display Only */}
          <motion.div
            className="flex flex-wrap justify-center gap-2 md:gap-3"
            variants={itemVariants}
          >
            {options.map((option) => (
              <div
                key={option.id}
                className={`rounded-full px-4 py-2 font-nunitoSans text-xs font-medium md:px-6 md:py-3 md:text-sm ${
                  option.id === 1
                    ? "bg-[#095241] text-white shadow-lg"
                    : "border-2 border-[#095241]/20 bg-white text-[#095241]"
                }`}
              >
                {option.name}
              </div>
            ))}
          </motion.div>

          {/* Masonry Grid Display */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            variants={containerVariants}
          >
            <div className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4 lg:gap-6">
              {foodImages?.map((image, index) => (
                <motion.div
                  key={index}
                  className="mb-3 break-inside-avoid md:mb-4 lg:mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="group space-y-3 md:space-y-4">
                    <div className="relative overflow-hidden rounded-lg shadow-lg md:rounded-xl">
                      <div className="relative aspect-[3/4] w-full">
                        <Image
                          src={image.src}
                          fill
                          alt={image.alt}
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call to Action - View Menu Button */}
          <motion.div className="text-center" variants={itemVariants}>
            <motion.div
              className="inline-block"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Link href="/contact">
                <Button className="bg-[#095241] px-6 py-6 font-nunitoSans text-sm font-medium text-white transition-all duration-300 hover:bg-[#0a6b52] hover:shadow-xl md:px-8 md:py-3 md:text-base">
                  Contact Us
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
