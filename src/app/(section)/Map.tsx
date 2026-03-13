import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const Map: React.FC = () => {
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

  const mapVariants = {
    hidden: { opacity: 0, scale: 0.95 },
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
          className="mb-12 text-center md:mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.p
            className="font-neutra mb-4 text-lg font-light tracking-widest text-[#095241] opacity-70 md:text-xl"
            variants={itemVariants}
          >
            LOCATION
          </motion.p>
          <motion.h2
            className="font-neutra text-4xl font-normal uppercase leading-tight text-[#095241] md:text-5xl lg:text-6xl"
            variants={itemVariants}
          >
            Find Us In{" "}
            <span className="relative">
              Manchester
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
            variants={itemVariants}
          />
        </motion.div>

        {/* Map and Info Grid */}
        <motion.div
          className="grid gap-8 lg:grid-cols-3 lg:gap-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Map Section */}
          <motion.div className="lg:col-span-2" variants={mapVariants}>
            <div className="overflow-hidden rounded-2xl shadow-2xl">
              <div className="relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2256.5686220585653!2d-2.2458747!3d53.4857252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487bb1cb83b8b4f5%3A0x7737606190785597!2sSDK%20Bar%20Restaurant!5e1!3m2!1sen!2sin!4v1744959041727!5m2!1sen!2sin"
                  width="100%"
                  height="500"
                  style={{ border: "0" }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[400px] w-full transition-all duration-300 hover:scale-105 md:h-[500px] lg:h-[600px]"
                />

                {/* Overlay for branding */}
                <div className="absolute bottom-4 left-4 rounded-lg bg-[#095241]/90 px-4 py-2 backdrop-blur-sm">
                  <h3 className="font-neutra text-sm font-medium text-white md:text-base">
                    SDK Bar Restaurant
                  </h3>
                  <p className="font-neutra text-xs text-white/80">
                    Greengate Square, Manchester
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Location Info */}
          <motion.div className="space-y-8" variants={itemVariants}>
            {/* Address Card */}
            <motion.div
              className="rounded-xl bg-[#095241]/5 p-6 transition-all duration-300 hover:bg-[#095241]/10"
              variants={itemVariants}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-full bg-[#095241]/20 p-2">
                  <svg
                    className="h-5 w-5 text-[#095241]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
                <h3 className="font-neutra text-lg font-medium text-[#095241]">
                  Address
                </h3>
              </div>
              <p className="font-lora leading-relaxed text-[#095241]/80">
                SDK Bar Restaurant
                <br />
                Greengate Square
                <br />
                Manchester, UK
              </p>
            </motion.div>

            {/* Opening Hours Card */}
            <motion.div
              className="rounded-xl bg-[#095241]/5 p-6 transition-all duration-300 hover:bg-[#095241]/10"
              variants={itemVariants}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-full bg-[#095241]/20 p-2">
                  <svg
                    className="h-5 w-5 text-[#095241]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M16.2,16.2L11,13V7H12.5V12.2L17,14.9L16.2,16.2Z" />
                  </svg>
                </div>
                <h3 className="font-neutra text-lg font-medium text-[#095241]">
                  Opening Hours
                </h3>
              </div>
              <div className="space-y-2 font-lora text-sm text-[#095241]/80">
                <div className="flex justify-between">
                  <span>Monday - Thursday</span>
                  <span>5:00 PM - 11:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Friday - Saturday</span>
                  <span>5:00 PM - 12:00 AM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>5:00 PM - 10:00 PM</span>
                </div>
              </div>
            </motion.div>

            {/* Contact Card */}
            <motion.div
              className="rounded-xl bg-[#095241]/5 p-6 transition-all duration-300 hover:bg-[#095241]/10"
              variants={itemVariants}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-full bg-[#095241]/20 p-2">
                  <svg
                    className="h-5 w-5 text-[#095241]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6.62,10.79C8.06,13.62 10.38,15.94 13.21,17.38L15.41,15.18C15.69,14.9 16.08,14.82 16.43,14.93C17.55,15.3 18.75,15.5 20,15.5A1,1 0 0,1 21,16.5V20A1,1 0 0,1 20,21A17,17 0 0,1 3,4A1,1 0 0,1 4,3H7.5A1,1 0 0,1 8.5,4C8.5,5.25 8.7,6.45 9.07,7.57C9.18,7.92 9.1,8.31 8.82,8.59L6.62,10.79Z" />
                  </svg>
                </div>
                <h3 className="font-neutra text-lg font-medium text-[#095241]">
                  Contact
                </h3>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="font-lora text-sm text-[#095241]/60">Phone</p>
                  <a
                    href="tel:+441234567890"
                    className="font-lora text-[#095241]/80 transition-colors duration-200 hover:text-[#095241]"
                  >
                    +44 123 456 7890
                  </a>
                </div>
                <div>
                  <p className="font-lora text-sm text-[#095241]/60">Email</p>
                  <a
                    href="mailto:info@sdkmanchester.com"
                    className="font-lora text-[#095241]/80 transition-colors duration-200 hover:text-[#095241]"
                  >
                    info@sdkmanchester.com
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Directions Button */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=SDK%20Bar%20Restaurant%2C%20Greengate%20Square%2C%20Manchester"
                target="_blank"
                rel="noopener noreferrer"
                className="font-neutra block w-full rounded-xl bg-[#095241] px-6 py-4 text-center text-base font-medium text-white transition-all duration-300 hover:bg-[#095241]/90 hover:shadow-xl"
              >
                Get Directions
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          className="mt-16 text-center lg:mt-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <h3 className="font-neutra mb-4 text-2xl font-medium text-[#095241] md:text-3xl">
            Easy to Find, Hard to Forget
          </h3>
          <p className="mx-auto max-w-2xl font-lora text-base text-[#095241]/70 md:text-lg">
            Located in the heart of Manchester&apos;s vibrant Greengate Square,
            SDK Bar Restaurant is easily accessible and perfectly positioned for
            an unforgettable dining experience.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Map;
