// "use client";
// import React, { useRef, useState } from "react";
// import { motion, useInView } from "framer-motion";
// import {
//   ChevronDown,
//   ChevronUp,
//   MapPin,
//   Clock,
//   Users,
//   Car,
//   Utensils,
//   CreditCard,
//   Baby,
//   Calendar,
//   ShoppingBag,
//   Shirt,
//   Package,
//   HandPlatter,

// } from "lucide-react";
// import Link from "next/link";

// const FAQ: React.FC = () => {
//   const ref = useRef<HTMLElement>(null);
//   const isInView = useInView(ref, { once: true, amount: 0.2 });
//   const [openFAQ, setOpenFAQ] = useState<number | null>(null);

//   const toggleFAQ = (index: number) => {
//     setOpenFAQ(openFAQ === index ? null : index);
//   };

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         duration: 0.8,
//         staggerChildren: 0.1,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 30 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.6,
//         ease: "easeOut",
//       },
//     },
//   };

//   const titleVariants = {
//     hidden: { opacity: 0, y: 30 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.8,
//         ease: "easeOut",
//       },
//     },
//   };

//   const faqData = [
//     {
//       icon: <Car className="h-5 w-5" />,
//       question: "Is there parking available near your location?",
//       answer:
//         "Yes, there is a Q Park directly opposite the venue which is open 24 hours a day 7 days a week. We recommend checking local parking regulations and availability before your visit.",
//     },
//     {
//       icon: <Clock className="h-5 w-5" />,
//       question: "What are your operating hours?",
//       answer:
//         "Our operating hours may vary depending on the day of the week and any special events. We recommend checking our website or contacting us directly for the most up-to-date information on our hours of operation.",
//     },
//     {
//       icon: <Users className="h-5 w-5" />,
//       question: "Do you have wheelchair accessibility?",
//       answer:
//         "We welcome guests that are mobility challenged. We have an access statement in place to aid access to the venue and ensure that everyone can enjoy their dining experience with ease.",
//     },
//     {
//       icon: <Calendar className="h-5 w-5" />,
//       question: "Are reservations required?",
//       answer:
//         "While reservations are not mandatory, we highly recommend making a reservation, especially during peak hours or for larger groups. This helps us ensure that we can accommodate you promptly and provide you with the best possible service.",
//     },
//      {
//       icon: <HandPlatter className="h-5 w-5" />,
//       question: "Do you serve halal food?",
//       answer:
//         "Yes we are Halal Certified",
//     },
//     {
//       icon: <Utensils className="h-5 w-5" />,
//       question: "Do you offer vegetarian/vegan options?",
//       answer:
//         "Yes, we offer vegetarian and vegan dishes on our menu to cater to different dietary preferences. Our chefs take pride in crafting flavourful plant-based options that are sure to satisfy your taste buds.",
//     },
//      {
//       icon: <HandPlatter className="h-5 w-5" />,
//       question: "Do you serve halal food?",
//       answer:
//         "Yes we are Halal Certified",
//     },
//     {
//       icon: <CreditCard className="h-5 w-5" />,
//       question: "What payment methods do you accept?",
//       answer:
//         "We accept major credit cards as well as cash payments. Additionally, we may offer contactless payment options for added convenience and safety.",
//     },
//     {
//       icon: <Baby className="h-5 w-5" />,
//       question: "Is your restaurant child-friendly?",
//       answer:
//         "Absolutely. We have a kids' menu available for our younger diners. Our staff are trained to provide a family-friendly dining experience, and we aim to accommodate the needs of families with children. Any guests under the age of 18 will not be permitted entry after 9pm.",
//     },
//     {
//       icon: <MapPin className="h-5 w-5" />,
//       question: "Do you have private dining or event space available?",
//       answer:
//         "We offer private hire for special occasions, celebrations, and corporate gatherings. Please contact us in advance to discuss your requirements and to make arrangements for your event.",
//     },
//     {
//       icon: <ShoppingBag className="h-5 w-5" />,
//       question: "Do you offer takeout services?",
//       answer:
//         "Yes, we offer takeout services for your convenience. You can place your order online or by phone, and we'll have it ready for pickup.",
//     },
//     {
//       icon: <Shirt className="h-5 w-5" />,
//       question: "Is there a dress code?",
//       answer:
//         "Smart and elegant. We kindly ask that guests do not wear hoodies, caps, tracksuits, gym leggings, casual shorts, flip flops or beach sliders. Gentlemen are kindly asked to avoid wearing sandals but are welcome to wear smart shorts until 7pm.",
//     },
//     {
//       icon: <Package className="h-5 w-5" />,
//       question: "Do you have a cloakroom?",
//       answer: "Yes, we provide a complimentary cloakroom service.",
//     },
//   ];

//   return (
//     <section className="relative w-full bg-white py-6 md:py-14" ref={ref}>
//       <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
//         {/* Header Section */}
//         <motion.div
//           className="mb-12 text-center md:mb-16 lg:mb-20"
//           variants={titleVariants}
//           initial="hidden"
//           animate={isInView ? "visible" : "hidden"}
//         >
//           <motion.p
//             className="mb-4 font-nunitoSans text-lg font-light tracking-widest text-[#095241] opacity-70 md:text-xl"
//             variants={titleVariants}
//           >
//             HELP CENTER
//           </motion.p>
//           <motion.h1
//             className="font-nunitoSans text-3xl font-normal uppercase leading-tight text-[#095241] md:text-5xl lg:text-6xl xl:text-7xl"
//             variants={titleVariants}
//           >
//             Frequently Asked{" "}
//             <span className="relative">
//               Questions
//               <motion.div
//                 className="absolute -bottom-2 left-0 h-1 w-full bg-[#095241]/30"
//                 initial={{ scaleX: 0 }}
//                 animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
//                 transition={{ delay: 1, duration: 0.8 }}
//               />
//             </span>
//           </motion.h1>
//           <motion.div
//             className="mx-auto mt-6 h-1 w-24 bg-gradient-to-r from-transparent via-[#095241] to-transparent opacity-30"
//             variants={titleVariants}
//           />
//           <motion.p
//             className="mx-auto mt-6 max-w-2xl font-nunitoSans text-base font-[400] leading-relaxed text-[#095241]/70 md:text-lg"
//             variants={titleVariants}
//           >
//             Find answers to common questions about SDK Bars. If you can&apos;t
//             find what you&apos;re looking for, please don&apos;t hesitate to
//             contact us directly.
//           </motion.p>
//         </motion.div>

//         {/* FAQ Items */}
//         <motion.div
//           className="space-y-4"
//           variants={containerVariants}
//           initial="hidden"
//           animate={isInView ? "visible" : "hidden"}
//         >
//           {faqData.map((faq, index) => (
//             <motion.div
//               key={index}
//               className="group overflow-hidden rounded-xl border border-[#095241]/10 bg-white shadow-sm transition-all duration-300 hover:shadow-lg"
//               variants={itemVariants}
//               whileHover={{ y: -2 }}
//             >
//               <button
//                 onClick={() => toggleFAQ(index)}
//                 className="w-full px-6 py-6 text-left transition-colors duration-300 hover:bg-[#095241]/5 focus:outline-none focus:ring-2 focus:ring-[#095241]/20"
//               >
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center space-x-4">
//                     <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#095241]/10 text-[#095241] transition-colors duration-300 group-hover:bg-[#095241]/20">
//                       {faq.icon}
//                     </div>
//                     <h3 className="font-nunitoSans text-lg font-medium text-[#095241] md:text-xl">
//                       {faq.question}
//                     </h3>
//                   </div>
//                   <motion.div
//                     animate={{ rotate: openFAQ === index ? 180 : 0 }}
//                     transition={{ duration: 0.3 }}
//                     className="ml-4 flex-shrink-0"
//                   >
//                     {openFAQ === index ? (
//                       <ChevronUp className="h-5 w-5 text-[#095241]" />
//                     ) : (
//                       <ChevronDown className="h-5 w-5 text-[#095241]" />
//                     )}
//                   </motion.div>
//                 </div>
//               </button>

//               <motion.div
//                 initial={false}
//                 animate={{
//                   height: openFAQ === index ? "auto" : 0,
//                   opacity: openFAQ === index ? 1 : 0,
//                 }}
//                 transition={{ duration: 0.3, ease: "easeInOut" }}
//                 className="overflow-hidden"
//               >
//                 <div className="px-6 pb-6">
//                   <div className="ml-14">
//                     <p className="font-nunitoSans text-base font-[400] leading-relaxed text-[#095241]/70 md:text-lg">
//                       {faq.answer}
//                     </p>
//                   </div>
//                 </div>
//               </motion.div>
//             </motion.div>
//           ))}
//         </motion.div>

//         {/* Contact Section */}
//         <motion.div
//           className="mt-16 text-center lg:mt-20"
//           initial={{ opacity: 0, y: 30 }}
//           animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
//           transition={{ delay: 1.2, duration: 0.6 }}
//         >
//           <div className="rounded-xl bg-gradient-to-br from-[#095241]/5 to-[#095241]/10 p-8">
//             <h3 className="mb-4 font-nunitoSans text-2xl font-medium text-[#095241] md:text-3xl">
//               Still Have Questions?
//             </h3>
//             <p className="mx-auto mb-6 max-w-2xl font-nunitoSans text-base font-[400] text-[#095241]/70 md:text-lg">
//               Our team is here to help. Contact us directly for any additional
//               questions or special requests.
//             </p>
//             <Link href={"/contact"}>
//               <motion.button
//                 className="inline-flex items-center rounded-lg bg-[#095241] px-8 py-3 font-nunitoSans text-base font-medium text-white transition-all duration-300 hover:bg-[#095241]/90 focus:outline-none focus:ring-2 focus:ring-[#095241]/20"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 Contact Us
//               </motion.button>
//             </Link>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default FAQ;

"use client";
import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  ChevronDown,
  ChevronUp,
  MapPin,
  Clock,
  Users,
  Car,
  Utensils,
  CreditCard,
  Baby,
  Calendar,
  ShoppingBag,
  Shirt,
  Package,
  HandPlatter,
  AlertTriangle,
  XCircle,
} from "lucide-react";
import Link from "next/link";

const FAQ: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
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

  const faqData = [
    {
      icon: <Car className="h-5 w-5" />,
      question: "Is there parking available near your location?",
      answer:
        "Yes, there is a Q Park directly opposite the venue which is open 24 hours a day 7 days a week. We recommend checking local parking regulations and availability before your visit.",
    },
    {
      icon: <Clock className="h-5 w-5" />,
      question: "What are your operating hours?",
      answer:
        "Our operating hours may vary depending on the day of the week and any special events. We recommend checking our website or contacting us directly for the most up-to-date information on our hours of operation.",
    },
    {
      icon: <Users className="h-5 w-5" />,
      question: "Do you have wheelchair accessibility?",
      answer:
        "We welcome guests that are mobility challenged. We have an access statement in place to aid access to the venue and ensure that everyone can enjoy their dining experience with ease.",
    },
    {
      icon: <Calendar className="h-5 w-5" />,
      question: "Are reservations required?",
      answer:
        "While reservations are not mandatory, we highly recommend making a reservation, especially during peak hours or for larger groups. This helps us ensure that we can accommodate you promptly and provide you with the best possible service.",
    },
    {
      icon: <XCircle className="h-5 w-5" />,
      question: "What's your cancellation policy?",
      answer:
        "Cancellations made within 24 hours prior will receive a full refund. No refund will be given for cancellations made within 24 hours of the reservation. Cancellations made at least one week before the reservation date for 8+ guests will receive a full refund. Cancellations made between one week and 48 hours prior will receive a 50% refund. No refund will be given for cancellations made within 48 hours of the reservation.",
    },
    {
      icon: <Utensils className="h-5 w-5" />,
      question: "Do you offer vegetarian/vegan options?",
      answer:
        "Yes, we offer vegetarian and vegan dishes on our menu to cater to different dietary preferences. Our chefs take pride in crafting flavourful plant-based options that are sure to satisfy your taste buds.",
    },
    {
      icon: <HandPlatter className="h-5 w-5" />,
      question: "Do you offer Halal food?",
      answer: "Yes all of our food is Halal.",
    },
    {
      icon: <AlertTriangle className="h-5 w-5" />,
      question: "Do you cater for food Allergies?",
      answer:
        "Yes. Please make any food allergies known to the team before the booking and also be aware that diners with anaphylactic or severe food allergies must bring their own EpiPen.",
    },
    {
      icon: <CreditCard className="h-5 w-5" />,
      question: "What payment methods do you accept?",
      answer:
        "We accept major credit cards as well as cash payments. Additionally, we may offer contactless payment options for added convenience and safety.",
    },
    {
      icon: <Baby className="h-5 w-5" />,
      question: "Is your restaurant child-friendly?",
      answer:
        "Absolutely. Our staff are trained to provide a family-friendly dining experience, and we aim to accommodate the needs of families with children. Guests under 18 years of age are not permitted inside the venue after 7pm.",
    },
    {
      icon: <MapPin className="h-5 w-5" />,
      question: "Do you have private dining or event space available?",
      answer:
        "We offer private hire for special occasions, celebrations, and corporate gatherings. Please contact us in advance to discuss your requirements and to make arrangements for your event.",
    },
    {
      icon: <ShoppingBag className="h-5 w-5" />,
      question: "Do you offer takeout services?",
      answer:
        "Unfortunately, we are unable to provide a takeaway service at this time.",
    },
    {
      icon: <Shirt className="h-5 w-5" />,
      question: "Is there a dress code?",
      answer:
        "Smart and elegant. We kindly ask that guests do not wear hoodies, caps, tracksuits, gym leggings, casual shorts, flip flops or beach sliders. Gentlemen are kindly asked to avoid wearing sandals but are welcome to wear smart shorts until 7pm.",
    },
    {
      icon: <Package className="h-5 w-5" />,
      question: "Do you have a cloakroom?",
      answer: "Yes, we provide a complimentary cloakroom service.",
    },
  ];

  return (
    <section className="relative w-full bg-white py-6 md:py-14" ref={ref}>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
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
            HELP CENTER
          </motion.p>
          <motion.h1
            className="font-nunitoSans text-3xl font-normal uppercase leading-tight text-[#095241] md:text-5xl lg:text-6xl xl:text-7xl"
            variants={titleVariants}
          >
            Frequently Asked{" "}
            <span className="relative">
              Questions
              <motion.div
                className="absolute -bottom-2 left-0 h-1 w-full bg-[#095241]/30"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
              />
            </span>
          </motion.h1>
          <motion.div
            className="mx-auto mt-6 h-1 w-24 bg-gradient-to-r from-transparent via-[#095241] to-transparent opacity-30"
            variants={titleVariants}
          />
          <motion.p
            className="mx-auto mt-6 max-w-2xl font-nunitoSans text-base font-[400] leading-relaxed text-[#095241]/70 md:text-lg"
            variants={titleVariants}
          >
            Find answers to common questions about SDK Bars. If you can&apos;t
            find what you&apos;re looking for, please don&apos;t hesitate to
            contact us directly.
          </motion.p>
        </motion.div>

        {/* FAQ Items */}
        <motion.div
          className="space-y-4"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {faqData.map((faq, index) => (
            <motion.div
              key={index}
              className="group overflow-hidden rounded-xl border border-[#095241]/10 bg-white shadow-sm transition-all duration-300 hover:shadow-lg"
              variants={itemVariants}
              whileHover={{ y: -2 }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-6 text-left transition-colors duration-300 hover:bg-[#095241]/5 focus:outline-none focus:ring-2 focus:ring-[#095241]/20"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#095241]/10 text-[#095241] transition-colors duration-300 group-hover:bg-[#095241]/20">
                      {faq.icon}
                    </div>
                    <h3 className="font-nunitoSans text-lg font-medium text-[#095241] md:text-xl">
                      {faq.question}
                    </h3>
                  </div>
                  <motion.div
                    animate={{ rotate: openFAQ === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="ml-4 flex-shrink-0"
                  >
                    {openFAQ === index ? (
                      <ChevronUp className="h-5 w-5 text-[#095241]" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-[#095241]" />
                    )}
                  </motion.div>
                </div>
              </button>

              <motion.div
                initial={false}
                animate={{
                  height: openFAQ === index ? "auto" : 0,
                  opacity: openFAQ === index ? 1 : 0,
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-6">
                  <div className="ml-14">
                    <p className="font-nunitoSans text-base font-[400] leading-relaxed text-[#095241]/70 md:text-lg">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact Section */}
        <motion.div
          className="mt-16 text-center lg:mt-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <div className="rounded-xl bg-gradient-to-br from-[#095241]/5 to-[#095241]/10 p-8">
            <h3 className="mb-4 font-nunitoSans text-2xl font-medium text-[#095241] md:text-3xl">
              Still Have Questions?
            </h3>
            <p className="mx-auto mb-6 max-w-2xl font-nunitoSans text-base font-[400] text-[#095241]/70 md:text-lg">
              Our team is here to help. Contact us directly for any additional
              questions or special requests.
            </p>
            <Link href={"/contact"}>
              <motion.button
                className="inline-flex items-center rounded-lg bg-[#095241] px-8 py-3 font-nunitoSans text-base font-medium text-white transition-all duration-300 hover:bg-[#095241]/90 focus:outline-none focus:ring-2 focus:ring-[#095241]/20"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Us
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
