import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

// Type definitions
interface Section {
  id: string;
  title: string;
  icon: string;
  preview: string;
  content: string[];
}

interface ReservationInfoData {
  header: {
    title: string;
    subtitle: string;
  };
  sections: Section[];
}

// JSON Data Configuration
const reservationInfo: ReservationInfoData = {
  header: {
    title: "Guest Information & Policies",
    subtitle: "Important details for your visit",
  },
  sections: [
    {
      id: "dress-code",
      title: "Dress Code",
      icon: "👔",
      preview: "Smart and elegant attire required",
      content: [
        "Our dress code is smart and elegant. We kindly ask that guests do not wear hoodies, caps, tracksuits, gym leggings, casual shorts, flip flops or beach sliders.",
        "Gentlemen are kindly asked to avoid wearing sandals but are welcome to wear smart shorts until 7pm.",
      ],
    },
    {
      id: "age-policy",
      title: "Age Policy",
      icon: "🆔",
      preview: "All ages welcome with evening considerations",
      content: [
        "We warmly welcome guests of all ages. However, we kindly advise that on Friday and Saturday evenings, our ambiance exudes a vibrant atmosphere, accentuated by flowing cocktails and champagne. We recommend guests consider this ambiance when planning their visit during these peak times.",
        "We reserve the right to request physical proof of age if deemed necessary. Entry is at management's discretion.",
      ],
    },
    {
      id: "cancellation",
      title: "Cancellation Policy",
      icon: "📋",
      preview: "24hr notice required - £30 fee applies",
      content: [
        "Cancellations must be made through your confirmation email with receiving a valid confirmation of cancellation email as proof, or via email at  bookings@sdk-bar.restaurant. These are the only cancellation method(s) accepted to avoid being charged.",
        "A £30 per person charge will be applied in the instance of a no show or cancellation. The cardholders account details will be securely stored on our system and the above fee will only be applied if the reservation is cancelled later than 24hrs prior to the reservation date.",
      ],
    },
  ],
};

const ReservationInfoBox = () => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(),
  );

  const toggleSection = (sectionId: string): void => {
    setExpandedSections((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(sectionId)) {
        newSet.delete(sectionId);
      } else {
        newSet.add(sectionId);
      }
      return newSet;
    });
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  const contentVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeIn",
      },
    },
  };

  return (
    <motion.div
      className="mx-auto max-w-4xl rounded-2xl border border-[#095241]/10 bg-white p-6 shadow-lg md:p-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div className="mb-8 text-center" variants={itemVariants}>
        <p className="mb-2 font-neutra text-base uppercase tracking-wider text-[#095241]/70">
          {reservationInfo.header.subtitle}
        </p>
        <h2 className="mb-4 font-neutra text-2xl font-semibold text-[#095241] md:text-3xl">
          {reservationInfo.header.title}
        </h2>
        <div className="mx-auto h-1 w-24 bg-gradient-to-r from-transparent via-[#095241] to-transparent opacity-30" />
      </motion.div>

      {/* Expandable Sections */}
      <div className="space-y-4">
        {reservationInfo.sections.map((section, index) => (
          <motion.div
            key={section.id}
            className="overflow-hidden rounded-xl border border-[#095241]/10 bg-[#095241]/5 transition-all duration-300 hover:bg-[#095241]/10"
            variants={itemVariants}
          >
            {/* Section Header - Clickable */}
            <motion.button
              onClick={() => toggleSection(section.id)}
              className="w-full p-6 text-left transition-all duration-200 hover:bg-[#095241]/5"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#095241]/10">
                    <span className="text-xl">{section.icon}</span>
                  </div>
                  <div>
                    <h3 className="font-neutra text-lg font-semibold text-[#095241] md:text-xl">
                      {section.title}
                    </h3>
                    <p className="font-lora text-sm text-[#095241]/70 md:text-base">
                      {section.preview}
                    </p>
                  </div>
                </div>

                <motion.div
                  animate={{
                    rotate: expandedSections.has(section.id) ? 180 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="h-5 w-5 text-[#095241]" />
                </motion.div>
              </div>
            </motion.button>

            {/* Expandable Content */}
            <AnimatePresence>
              {expandedSections.has(section.id) && (
                <motion.div
                  variants={contentVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="overflow-hidden"
                >
                  <div className="border-t border-[#095241]/10 bg-white/50 px-6 py-6">
                    <div className="space-y-4 pl-16">
                      {section.content.map((paragraph, pIndex) => (
                        <p
                          key={pIndex}
                          className="font-lora text-base leading-relaxed text-[#095241]/80"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Footer Notice */}
      <motion.div
        className="mt-8 rounded-xl border-l-4 border-[#095241] bg-gradient-to-r from-[#095241]/10 to-[#095241]/5 p-6"
        variants={itemVariants}
      >
        <div className="flex items-start gap-3">
          <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#095241]">
            <span className="text-sm text-white">ℹ️</span>
          </div>
          <div>
            <h4 className="mb-2 font-neutra text-lg font-semibold text-[#095241]">
              Before You Visit
            </h4>
            <p className="font-lora text-sm leading-relaxed text-[#095241]/80">
              Please review all policies above. By making a reservation, you
              agree to these terms. For questions, contact us at{" "}
              <a
                href="mailto: bookings@sdk-bar.restaurant"
                className="font-medium text-[#095241] underline transition-colors duration-200 hover:text-[#095241]/70"
              >
                bookings@sdk-bar.restaurant
              </a>
            </p>
          </div>
        </div>
      </motion.div>

      {/* Quick Summary */}
      <motion.div className="mt-6 text-center" variants={itemVariants}>
        <p className="font-neutra text-sm text-[#095241]/60">
          Click any section above to read the full details
        </p>
      </motion.div>
    </motion.div>
  );
};

export default ReservationInfoBox;
