"use client";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ThankYou = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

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
    <section className="relative  min-h-screen w-full" ref={ref}>
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/about-us/5.webp"
          alt="SDK Manchester restaurant"
          fill
          className="h-full w-full object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#095241]/90 via-[#095241]/80 to-[#095241]/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center">
        <div className="px-4 text-center">
          <motion.div
            className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/20 backdrop-blur-sm"
            variants={itemVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <Check className="h-10 w-10 text-green-400" />
          </motion.div>

          <motion.h1
            className="mb-8 font-nunitoSans text-5xl font-bold uppercase text-white md:text-6xl"
            variants={itemVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            Thank You
          </motion.h1>

          {/*           <motion.div
            variants={itemVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <Link
              href="https://claude.ai/public/artifacts/67766d23-8272-4ed6-858d-40cdad86849a"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-white px-12 py-4 font-nunitoSans text-lg font-medium uppercase tracking-wider text-[#095241] transition-all duration-300 hover:scale-105 hover:bg-white/90 hover:shadow-xl">
                Continue
              </Button>
            </Link>
          </motion.div> */}
        </div>
      </div>
    </section>
  );
};

export default ThankYou;
