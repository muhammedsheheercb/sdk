"use client";

import { Icons } from "@/components/Icon";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { type Review } from "@/types/review.type";
import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface ReviewsCarouselProps {
  reviews: Review[];
}

const ReviewsCarousel = ({ reviews }: ReviewsCarouselProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [expandedReviews, setExpandedReviews] = useState<Set<number>>(
    new Set(),
  );

  const toggleExpanded = (index: number) => {
    setExpandedReviews((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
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
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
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

  return (
    <div ref={ref}>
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
          TESTIMONIALS
        </motion.p>
        <motion.h2
          className="font-nunitoSans text-3xl font-normal uppercase leading-tight text-[#095241] md:text-5xl lg:text-6xl xl:text-7xl"
          variants={titleVariants}
        >
          From Our{" "}
          <span className="relative">
            Clients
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
          Discover what our valued guests say about their dining experiences at
          SDK Manchester.
        </motion.p>
      </motion.div>

      {/* Reviews Carousel */}
      <motion.div
        className="relative"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <Carousel className="w-full">
          <CarouselContent className="-ml-4">
            {reviews.map((review, index) => (
              <CarouselItem
                key={index}
                className="pl-4 md:basis-1/2 lg:basis-1/3"
              >
                <motion.div
                  className="group relative h-full overflow-hidden rounded-2xl bg-[#095241] p-8 shadow-xl transition-all duration-300 hover:shadow-2xl"
                  variants={itemVariants}
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Quote Icon */}
                  <div className="absolute right-6 top-6 text-4xl text-white/20">
                    &quot;
                  </div>

                  {/* Star Rating */}
                  <div className="mb-6 flex justify-center gap-1">
                    {Array.from({ length: review?.rating || 5 }).map(
                      (_, starIndex) => (
                        <motion.div
                          key={starIndex}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            delay: 0.1 * starIndex,
                            duration: 0.3,
                          }}
                        >
                          <Icons.star className="h-5 w-5 text-yellow-400" />
                        </motion.div>
                      ),
                    )}
                  </div>

                  {/* Review Content */}
                  <div className="space-y-6">
                    <div className="relative">
                      <blockquote
                        className={`font-nunitoSans text-base font-[400] leading-relaxed text-white transition-all duration-300 md:text-lg ${
                          expandedReviews.has(index) ? "" : "line-clamp-6"
                        }`}
                      >
                        &quot;{review?.text?.text}&quot;
                      </blockquote>

                      {/* Read More Button */}
                      {review?.text?.text && review.text.text.length > 200 && (
                        <motion.button
                          onClick={() => toggleExpanded(index)}
                          className="mt-2 font-nunitoSans text-sm text-white/80 underline transition-colors duration-200 hover:text-white"
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.2 }}
                        >
                          {expandedReviews.has(index)
                            ? "Read Less"
                            : "Read More"}
                        </motion.button>
                      )}
                    </div>

                    {/* Author */}
                    <div className="border-t border-white/20 pt-6">
                      <cite className="font-nunitoSans text-sm font-medium not-italic text-white/90">
                        {review?.authorAttribution?.displayName}
                      </cite>
                      <p className="mt-1 font-nunitoSans text-xs text-white/60">
                        Verified Customer
                      </p>
                    </div>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-white/5 blur-xl transition-opacity duration-300 group-hover:opacity-80" />
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Navigation */}
          <div className="mt-12 flex items-center justify-center gap-4">
            <CarouselPrevious className="static h-12 w-12 border-2 border-[#095241] bg-white text-[#095241] shadow-lg transition-all duration-300 hover:bg-[#095241] hover:text-white" />
            <CarouselNext className="static h-12 w-12 border-2 border-[#095241] bg-white text-[#095241] shadow-lg transition-all duration-300 hover:bg-[#095241] hover:text-white" />
          </div>
        </Carousel>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        className="mt-16 text-center lg:mt-20"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <h3 className="mb-4 font-nunitoSans text-2xl font-medium text-[#095241] md:text-3xl">
          Join Our Happy Customers
        </h3>
        <p className="mx-auto max-w-2xl font-nunitoSans text-base font-[400] text-[#095241]/70 md:text-lg">
          Experience the exceptional service and cuisine that has earned us
          these wonderful reviews. Book your table today and create your own
          memorable dining story.
        </p>
      </motion.div>
    </div>
  );
};

export { ReviewsCarousel };
