import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const menuData = {
  food: [
    {
      name: "Boquerones",
      price: 9.0,
    },
    {
      name: "Bruschetta",
      price: 8.0,
    },
    {
      name: "Beef Sliders (3 pcs)",
      price: 16.5,
    },
    {
      name: "Merguez Slider (3 Pcs)",
      price: 17,
    },
    {
      name: "Chef's Chicken Sliders (3 Pcs) ",
      price: 16,
    },
    {
      name: "SDK Sliders Showcase (3 Pcs) ",
      price: 18,
    },
  ],
  drinks: [
    {
      name: "Flame Grilled Sirloin Steak",
      price: 27,
    },
    {
      name: "Merguez Dog",
      price: 13,
    },
    {
      name: "Harissa Roasted Aubergine",
      price: 17,
    },
    {
      name: "Izmir Grilled Chicken Thigh's",
      price: 17,
    },
    {
      name: "Caesar Salad",
      price: 17,
    },
    {
      name: "Rigatoni Arrabbiata ",
      price: 16,
    },
  ],
};

const Menu: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [currentIndex, setCurrentIndex] = useState(0);

  // Combine both menu sections for carousel
  const carouselSections = [
    { title: "Featured Dishes", items: menuData.food, key: "food" },
    { title: "Signature Selection", items: menuData.drinks, key: "drinks" },
  ];

  const scrollToNext = () => {
    if (carouselRef.current && currentIndex < carouselSections.length - 1) {
      const nextIndex = currentIndex + 1;
      const cardWidth = carouselRef.current.clientWidth;
      carouselRef.current.scrollTo({
        left: nextIndex * cardWidth,
        behavior: "smooth",
      });
      setCurrentIndex(nextIndex);
    }
  };

  const scrollToPrev = () => {
    if (carouselRef.current && currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      const cardWidth = carouselRef.current.clientWidth;
      carouselRef.current.scrollTo({
        left: prevIndex * cardWidth,
        behavior: "smooth",
      });
      setCurrentIndex(prevIndex);
    }
  };

  const scrollToIndex = (index: number) => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.clientWidth;
      carouselRef.current.scrollTo({
        left: index * cardWidth,
        behavior: "smooth",
      });
      setCurrentIndex(index);
    }
  };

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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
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

  const carouselVariants = {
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

  return (
    <section
      className="relative w-full overflow-hidden bg-white py-16 md:py-24 lg:py-32"
      ref={ref}
    >
      {/* Background Decorative Element */}
      <div className="pointer-events-none absolute right-0 top-1/4 opacity-5">
        <Image
          src="/images/home/follow/bg.png"
          width={400}
          height={600}
          alt="decorative background"
          className="h-[600px] w-auto object-cover"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          className="mb-16 text-center md:mb-20"
          variants={titleVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.p
            className="mb-4 font-nunitoSans text-lg font-light tracking-widest text-[#095241] opacity-70 md:text-xl"
            variants={titleVariants}
          >
            HIGHLIGHTS
          </motion.p>
          <motion.h2
            className="font-nunitoSans text-3xl font-normal uppercase leading-tight text-[#095241] md:text-5xl lg:text-6xl"
            variants={titleVariants}
          >
            What&apos;s in the menu
          </motion.h2>
          <motion.div
            className="mx-auto mt-6 h-1 w-24 bg-gradient-to-r from-transparent via-[#095241] to-transparent opacity-30"
            variants={titleVariants}
          />
        </motion.div>

        {/* Mobile Carousel (visible only on small screens) */}
        <motion.div
          className="relative block md:hidden"
          variants={carouselVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <div className="relative overflow-hidden rounded-2xl">
            <div
              ref={carouselRef}
              className="scrollbar-hide flex snap-x snap-mandatory overflow-x-auto"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {carouselSections.map((section, sectionIndex) => (
                <div
                  key={section.key}
                  className="w-full flex-shrink-0 snap-center"
                >
                  <div className="mx-2 rounded-xl border border-[#095241]/10 bg-white p-6 shadow-sm">
                    {/* Section Header */}
                    <div className="mb-6 flex items-center justify-between">
                      <h3 className="border-b-2 border-[#095241]/20 pb-2 font-nunitoSans text-xl font-medium text-[#095241]">
                        {section.title}
                      </h3>
                      <div className="rounded-full bg-[#095241]/10 px-3 py-1">
                        <span className="font-nunitoSans text-xs font-medium text-[#095241]">
                          {sectionIndex + 1} / {carouselSections.length}
                        </span>
                      </div>
                    </div>

                    {/* Menu Items */}
                    <div className="space-y-4">
                      {section.items.map((item, index) => (
                        <motion.div
                          key={`${section.key}-item-${index}`}
                          className="group flex items-start justify-between border-b border-[#095241]/10 pb-3 transition-all duration-300 hover:border-[#095241]/30"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ x: 3 }}
                        >
                          <div className="flex-1 pr-3">
                            <h4 className="font-nunitoSans text-sm font-medium leading-relaxed text-[#095241] transition-colors duration-300 group-hover:text-[#095241]/80">
                              {item.name}
                            </h4>
                          </div>

                          {/* Dotted Line */}
                          <div className="mb-1 flex-1 border-b border-dotted border-[#095241]/20" />

                          <div className="ml-3">
                            <span className="font-nunitoSans text-base font-semibold text-[#095241]">
                              £
                              {item.price.toFixed(item.price % 1 === 0 ? 0 : 1)}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={scrollToPrev}
            disabled={currentIndex === 0}
            className={`absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-[#095241]/20 p-2 backdrop-blur-sm transition-all duration-300 hover:bg-[#095241]/30 disabled:cursor-not-allowed disabled:opacity-50`}
          >
            <svg
              className="h-5 w-5 text-[#095241]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <button
            onClick={scrollToNext}
            disabled={currentIndex === carouselSections.length - 1}
            className={`absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-[#095241]/20 p-2 backdrop-blur-sm transition-all duration-300 hover:bg-[#095241]/30 disabled:cursor-not-allowed disabled:opacity-50`}
          >
            <svg
              className="h-5 w-5 text-[#095241]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Dot Indicators */}
          <div className="mt-6 flex justify-center space-x-2">
            {carouselSections.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToIndex(index)}
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "scale-125 bg-[#095241]"
                    : "bg-[#095241]/30 hover:bg-[#095241]/50"
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Desktop/Tablet Grid Layout (visible on md screens and above) */}
        <motion.div
          className="hidden gap-12 md:grid lg:grid-cols-2 lg:gap-16 xl:gap-24"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Food Section */}
          <motion.div className="space-y-2" variants={containerVariants}>
            <motion.h3
              className="mb-8 border-b-2 border-[#095241]/20 pb-4 font-nunitoSans text-2xl font-medium text-[#095241] md:text-3xl"
              variants={itemVariants}
            >
              Featured Dishes
            </motion.h3>
            <div className="space-y-6">
              {menuData.food.map((item, index) => (
                <motion.div
                  key={`food-item-${index}`}
                  className="group flex items-start justify-between border-b border-[#095241]/10 pb-4 transition-all duration-300 hover:border-[#095241]/30"
                  variants={itemVariants}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex-1 pr-4">
                    <h4 className="font-nunitoSans text-base font-medium leading-relaxed text-[#095241] transition-colors duration-300 group-hover:text-[#095241]/80 md:text-lg">
                      {item.name}
                    </h4>
                  </div>

                  {/* Dotted Line */}
                  <div className="mb-2 flex-1 border-b-2 border-dotted border-[#095241]/20" />

                  <div className="ml-4">
                    <span className="font-nunitoSans text-lg font-semibold text-[#095241] md:text-xl">
                      £{item.price.toFixed(item.price % 1 === 0 ? 0 : 1)}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Drinks Section */}
          <motion.div className="space-y-2" variants={containerVariants}>
            <motion.h3
              className="mb-8 border-b-2 border-[#095241]/20 pb-4 font-nunitoSans text-2xl font-medium text-[#095241] md:text-3xl"
              variants={itemVariants}
            >
              Signature Selection
            </motion.h3>
            <div className="space-y-6">
              {menuData.drinks.map((item, index) => (
                <motion.div
                  key={`drink-item-${index}`}
                  className="group flex items-start justify-between border-b border-[#095241]/10 pb-4 transition-all duration-300 hover:border-[#095241]/30"
                  variants={itemVariants}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex-1 pr-4">
                    <h4 className="font-nunitoSans text-base font-medium leading-relaxed text-[#095241] transition-colors duration-300 group-hover:text-[#095241]/80 md:text-lg">
                      {item.name}
                    </h4>
                  </div>

                  {/* Dotted Line */}
                  <div className="mb-2 flex-1 border-b-2 border-dotted border-[#095241]/20" />

                  <div className="ml-4">
                    <span className="font-nunitoSans text-lg font-semibold text-[#095241] md:text-xl">
                      £{item.price.toFixed(item.price % 1 === 0 ? 0 : 1)}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="mt-16 text-center md:mt-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          {/* <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <Link href="/menu">
              <Button className="font-nunitoSans bg-[#095241] px-8 py-3 text-base font-medium uppercase tracking-wider text-white transition-all duration-300 hover:bg-[#095241]/90 hover:shadow-xl">
                View Full Menu
              </Button>
            </Link>
          </motion.div> */}

          <motion.p
            className="mt-4 font-nunitoSans text-sm text-[#095241]/60"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            Discover our complete selection of culinary delights
          </motion.p>
        </motion.div>
      </div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default Menu;
