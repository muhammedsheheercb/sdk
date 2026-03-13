// "use client";
// import { Button } from "@/components/ui/button";
// import {
//   CalendarDays,
//   Wine,
//   Cake,
//   Users,
//   Sparkles,
//   PartyPopper,
// } from "lucide-react";
// import Link from "next/link";
// import React, { useRef } from "react";
// import { motion } from "framer-motion";
// import { useInView } from "framer-motion";

// const packageData = [
//   {
//     type: "Standard Package",
//     price: "£300",
//     groupSize: "Groups up to 6",
//     icon: Users,
//     items: [
//       { icon: Wine, text: "Bottomless cocktails (choice of 3) 🍸" },
//       { icon: Cake, text: "Bottomless signature truffle fries 🍟" },
//       { icon: Wine, text: "2 bottles of Whispering Angel 🥂" },
//       { icon: Wine, text: "1 bottle of Belvedere vodka" },
//       { icon: Cake, text: "Birthday cake or dessert platter 🎂" },
//     ],
//   },
//   {
//     type: "Premium Package",
//     price: "£400",
//     groupSize: "Groups of 6+",
//     icon: Sparkles,
//     featured: true,
//     items: [
//       { icon: Wine, text: "Bottomless cocktails (choice of 6) 🍸" },
//       { icon: Cake, text: "Bottomless signature truffle fries 🍟" },
//       { icon: Wine, text: "4 bottles of Whispering Angel 🥂" },
//       { icon: Wine, text: "1 bottle of Belvedere Vodka" },
//       { icon: Cake, text: "Birthday cake or dessert platter 🎂" },
//     ],
//   },
// ];

// const BirthdayPackage: React.FC = () => {
//   const ref = useRef<HTMLElement>(null);
//   const isInView = useInView(ref, { once: true, amount: 0.2 });

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         duration: 0.8,
//         staggerChildren: 0.15,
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

//   const cardVariants = {
//     hidden: { opacity: 0, scale: 0.95 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: {
//         duration: 0.7,
//         ease: "easeOut",
//       },
//     },
//   };

//   return (
//     <section
//       ref={ref}
//       className="relative w-full bg-white py-16 md:py-24 lg:py-32"
//     >
//       {/* Background Pattern */}
//       <div className="absolute inset-0 opacity-[0.03]">
//         <div className="absolute inset-0 bg-gradient-to-br from-[#095241]/20 via-transparent to-[#095241]/10" />
//       </div>

//       <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           animate={isInView ? "visible" : "hidden"}
//           className="space-y-12 md:space-y-16"
//         >
//           {/* Header */}
//           <motion.div className="text-center" variants={itemVariants}>
//             <motion.p className="mb-4 font-nunitoSans text-base font-light uppercase tracking-widest text-[#095241]/70 md:text-xl">
//               Celebrate in Style
//             </motion.p>

//             <motion.h2
//               className="mb-4 font-nunitoSans text-3xl font-normal uppercase leading-tight text-[#095241] md:mb-6 md:text-5xl lg:text-6xl xl:text-7xl"
//               variants={itemVariants}
//             >
//               Birthday{" "}
//               <span className="relative">
//                 Packages
//                 <motion.div
//                   className="absolute -bottom-2 left-0 h-1 w-full bg-[#095241]/30"
//                   initial={{ scaleX: 0 }}
//                   animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
//                   transition={{ delay: 1, duration: 0.8 }}
//                 />
//               </span>
//             </motion.h2>

//             <motion.p
//               className="mx-auto max-w-4xl font-nunitoSans text-sm font-normal leading-relaxed text-[#095241]/80 md:text-lg lg:text-xl"
//               variants={itemVariants}
//             >
//               Make your celebration unforgettable with our exclusive birthday
//               packages featuring premium drinks, gourmet food, and a festive
//               atmosphere that&apos;ll make your special day truly memorable
//             </motion.p>
//           </motion.div>

//           {/* Package Grid */}
//           <motion.div
//             variants={containerVariants}
//             className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10"
//           >
//             {packageData.map((pkg, index) => (
//               <motion.div
//                 key={index}
//                 variants={cardVariants}
//                 whileHover={{ y: -8, transition: { duration: 0.3 } }}
//                 className={`group relative ${
//                   pkg.featured ? "lg:scale-105" : ""
//                 }`}
//               >
//                 {/* Featured Badge */}
//                 {pkg.featured && (
//                   <motion.div
//                     initial={{ opacity: 0, y: -20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: 0.5 }}
//                     className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 transform"
//                   >
//                     <div className="flex items-center gap-2 rounded-full bg-[#095241] px-4 py-2 shadow-lg">
//                       <Sparkles className="h-4 w-4 text-white" />
//                       <span className="font-nunitoSans text-xs font-semibold uppercase tracking-wide text-white">
//                         Most Popular
//                       </span>
//                     </div>
//                   </motion.div>
//                 )}

//                 {/* Card Container */}
//                 <motion.div
//                   className={`relative space-y-5 overflow-hidden rounded-lg shadow-xl transition-all duration-300 md:space-y-6 md:rounded-xl ${
//                     pkg.featured
//                       ? "bg-gradient-to-br from-[#095241] to-[#0a6b52]"
//                       : "bg-white"
//                   }`}
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
//                 >
//                   {/* Decorative Border */}
//                   <div
//                     className={`absolute inset-0 rounded-lg border-2 transition-colors duration-300 md:rounded-xl ${
//                       pkg.featured
//                         ? "border-white/20 group-hover:border-white/40"
//                         : "border-[#095241]/10 group-hover:border-[#095241]/30"
//                     }`}
//                   />

//                   {/* Background Pattern */}
//                   <div className="absolute inset-0 opacity-5">
//                     <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]" />
//                   </div>

//                   {/* Content */}
//                   <div className="relative space-y-6 p-6 md:p-8 lg:p-10">
//                     {/* Package Header */}
//                     <div className="space-y-3 text-center">
//                       <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
//                         <pkg.icon
//                           className={`h-8 w-8 ${
//                             pkg.featured ? "text-white" : "text-[#095241]"
//                           }`}
//                         />
//                       </div>

//                       <h3
//                         className={`font-nunitoSans text-2xl font-semibold uppercase md:text-3xl lg:text-4xl ${
//                           pkg.featured ? "text-white" : "text-[#095241]"
//                         }`}
//                       >
//                         {pkg.type}
//                       </h3>

//                       <p
//                         className={`font-nunitoSans text-base font-medium md:text-lg ${
//                           pkg.featured ? "text-white/90" : "text-[#095241]/80"
//                         }`}
//                       >
//                         {pkg.groupSize}
//                       </p>

//                       {/* Price */}
//                       <div className="pt-2">
//                         <p
//                           className={`font-nunitoSans text-5xl font-bold md:text-6xl ${
//                             pkg.featured ? "text-white" : "text-[#095241]"
//                           }`}
//                         >
//                           {pkg.price}
//                         </p>
//                       </div>
//                     </div>

//                     {/* Divider */}
//                     <div
//                       className={`h-px ${
//                         pkg.featured ? "bg-white/20" : "bg-[#095241]/10"
//                       }`}
//                     />

//                     {/* Package Items */}
//                     <div className="space-y-4">
//                       {pkg.items.map((item, itemIndex) => (
//                         <motion.div
//                           key={itemIndex}
//                           initial={{ opacity: 0, x: -20 }}
//                           animate={{ opacity: 1, x: 0 }}
//                           transition={{
//                             duration: 0.4,
//                             delay: index * 0.1 + itemIndex * 0.1,
//                           }}
//                           className="flex items-start gap-3"
//                         >
//                           <div
//                             className={`mt-1 flex-shrink-0 rounded-full p-2 ${
//                               pkg.featured ? "bg-white/10" : "bg-[#095241]/10"
//                             }`}
//                           >
//                             <item.icon
//                               className={`h-5 w-5 ${
//                                 pkg.featured ? "text-white" : "text-[#095241]"
//                               }`}
//                             />
//                           </div>
//                           <p
//                             className={`flex-1 font-nunitoSans text-base font-normal md:text-lg ${
//                               pkg.featured
//                                 ? "text-white/90"
//                                 : "text-[#095241]/80"
//                             }`}
//                           >
//                             {item.text}
//                           </p>
//                         </motion.div>
//                       ))}
//                     </div>

//                     {/* Button */}
//                     <div className="pt-4">
//                       <Link href="/bottle-table-service">
//                         <Button
//                           className={`w-full border-2 px-6 py-6 font-nunitoSans text-sm font-semibold uppercase tracking-wide transition-all duration-300 md:text-base ${
//                             pkg.featured
//                               ? "border-white bg-white text-[#095241] hover:bg-transparent hover:text-white"
//                               : "border-[#095241] bg-[#095241] text-white hover:bg-white hover:text-[#095241]"
//                           }`}
//                         >
//                           <PartyPopper className="mr-2 h-5 w-5" />
//                           Book Birthday Package
//                         </Button>
//                       </Link>
//                     </div>
//                   </div>
//                 </motion.div>
//               </motion.div>
//             ))}
//           </motion.div>

//           {/* Additional Info */}
//           <motion.div
//             variants={itemVariants}
//             className="mx-auto max-w-3xl rounded-lg bg-[#095241]/5 p-6 text-center md:p-8"
//           >
//             <CalendarDays className="mx-auto mb-4 h-8 w-8 text-[#095241]" />
//             <p className="font-nunitoSans text-sm font-normal leading-relaxed text-[#095241]/80 md:text-base">
//               Planning a birthday celebration? Contact us to customize your
//               package or for groups larger than 12 people. Our team will work
//               with you to create the perfect celebration experience.
//             </p>
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default BirthdayPackage;

// =================================================================================================

// "use client";
// import { Button } from "@/components/ui/button";
// import {
//   CalendarDays,
//   Wine,
//   Cake,
//   Users,
//   Sparkles,
//   PartyPopper,
//   Download,
//   Crown,
//   Star,
// } from "lucide-react";
// import Link from "next/link";
// import React, { useRef } from "react";
// import { motion } from "framer-motion";
// import { useInView } from "framer-motion";

// const packageData = [
//   {
//     type: "Intimate",
//     price: "£300",
//     groupSize: "Up to 6 Guests",
//     icon: Users,
//     items: [
//       {
//         icon: Wine,
//         text: "60 mins bottomless cocktails & bottomless truffle fries",
//       },
//       { icon: Wine, text: "2 bottles of Whispering Angel 🥂" },
//       { icon: Wine, text: "1 bottle of Belvedere Vodka" },
//       { icon: Cake, text: "Mixers" },
//       { icon: Cake, text: "Dessert platter 🎂" },
//     ],
//     totalValue: "£768",
//     savings: "£468",
//   },
//   {
//     type: "Premium",
//     price: "£450",
//     groupSize: "7-8 Guests",
//     icon: Sparkles,
//     featured: true,
//     items: [
//       {
//         icon: Wine,
//         text: "60 mins bottomless cocktails & bottomless truffle fries",
//       },
//       { icon: Wine, text: "3 bottles of Whispering Angel 🥂" },
//       { icon: Wine, text: "1 bottle of Belvedere Vodka" },
//       { icon: Cake, text: "Mixers" },
//       { icon: Cake, text: "Dessert platter 🎂" },
//     ],
//     totalValue: "£1074",
//     savings: "£624",
//   },
//   {
//     type: "VIP Experience",
//     price: "£650",
//     groupSize: "9-10 Guests",
//     icon: Crown,
//     items: [
//       {
//         icon: Wine,
//         text: "60 mins bottomless cocktails & bottomless truffle fries",
//       },
//       { icon: Wine, text: "4 bottles of Whispering Angel 🥂" },
//       { icon: Wine, text: "2 bottles of Belvedere Vodka" },
//       { icon: Cake, text: "Mixers" },
//       { icon: Cake, text: "Dessert platter 🎂" },
//     ],
//     totalValue: "£1490",
//     savings: "£840",
//   },
//   {
//     type: "Ultimate",
//     price: "£800",
//     groupSize: "11-15 Guests",
//     icon: Star,
//     items: [
//       {
//         icon: Wine,
//         text: "60 mins bottomless cocktails & bottomless truffle fries",
//       },
//       { icon: Wine, text: "5 bottles of Whispering Angel 🥂" },
//       { icon: Wine, text: "2 bottles of Belvedere Vodka" },
//       { icon: Cake, text: "Mixers" },
//       { icon: Cake, text: "Dessert platter 🎂" },
//     ],
//     totalValue: "£1773",
//     savings: "£973",
//   },
// ];

// const BirthdayPackage: React.FC = () => {
//   const ref = useRef<HTMLElement>(null);
//   const isInView = useInView(ref, { once: true, amount: 0.2 });

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         duration: 0.8,
//         staggerChildren: 0.15,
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

//   const cardVariants = {
//     hidden: { opacity: 0, scale: 0.95 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: {
//         duration: 0.7,
//         ease: "easeOut",
//       },
//     },
//   };

//   const handleDownloadPDF = () => {
//     // Create a link element to trigger download
//     const link = document.createElement("a");
//     link.href = "/pdf/birthday-package.pdf";
//     link.download = "SDK-Birthday-Packages.pdf";
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   return (
//     <section
//       ref={ref}
//       className="relative w-full bg-[#e6fce6] py-16 md:py-24 lg:py-32"
//     >
//       {/* Background Pattern */}
//       <div className="absolute inset-0 opacity-[0.03]">
//         <div className="absolute inset-0 bg-gradient-to-br from-[#095241]/20 via-transparent to-[#095241]/10" />
//       </div>

//       <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           animate={isInView ? "visible" : "hidden"}
//           className="space-y-12 md:space-y-16"
//         >
//           {/* Header */}
//           <motion.div className="text-center" variants={itemVariants}>
//             <motion.p className="mb-4 font-nunitoSans text-base font-light uppercase tracking-widest text-[#095241]/70 md:text-xl">
//               Celebrate in Style
//             </motion.p>

//             <motion.h2
//               className="mb-4 font-nunitoSans text-3xl font-normal uppercase leading-tight text-[#095241] md:mb-6 md:text-5xl lg:text-6xl xl:text-7xl"
//               variants={itemVariants}
//             >
//               Birthday{" "}
//               <span className="relative">
//                 Packages
//                 <motion.div
//                   className="absolute -bottom-2 left-0 h-1 w-full bg-[#095241]/30"
//                   initial={{ scaleX: 0 }}
//                   animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
//                   transition={{ delay: 1, duration: 0.8 }}
//                 />
//               </span>
//             </motion.h2>

//             <motion.p
//               className="mx-auto max-w-4xl font-nunitoSans text-sm font-normal leading-relaxed text-[#095241]/80 md:text-lg lg:text-xl"
//               variants={itemVariants}
//             >
//               Make your celebration unforgettable with our exclusive birthday
//               packages featuring premium drinks, gourmet food, and a festive
//               atmosphere that&apos;ll make your special day truly memorable
//             </motion.p>

//             {/* PDF Download Button */}
//             <motion.div className="mt-8" variants={itemVariants}>
//               <Button
//                 onClick={handleDownloadPDF}
//                 className="inline-flex items-center gap-3 border-2 border-[#095241] bg-[#095241] px-6 py-6 font-nunitoSans text-sm font-semibold uppercase tracking-wide text-white transition-all duration-300 hover:bg-white hover:text-[#095241] md:px-8 md:text-base"
//               >
//                 <Download className="h-5 w-5" />
//                 Download Package Details (PDF)
//               </Button>
//             </motion.div>
//           </motion.div>

//           {/* Package Grid */}
//           <motion.div
//             variants={containerVariants}
//             className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10"
//           >
//             {packageData.map((pkg, index) => (
//               <motion.div
//                 key={index}
//                 variants={cardVariants}
//                 whileHover={{ y: -8, transition: { duration: 0.3 } }}
//                 className={`group relative ${
//                   pkg.featured ? "md:scale-105" : ""
//                 }`}
//               >
//                 {/* Featured Badge */}
//                 {pkg.featured && (
//                   <motion.div
//                     initial={{ opacity: 0, y: -20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: 0.5 }}
//                     className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 transform"
//                   >
//                     <div className="flex items-center gap-2 rounded-full bg-[#095241] px-4 py-2 shadow-lg">
//                       <Sparkles className="h-4 w-4 text-white" />
//                       <span className="font-nunitoSans text-xs font-semibold uppercase tracking-wide text-white">
//                         Most Popular
//                       </span>
//                     </div>
//                   </motion.div>
//                 )}

//                 {/* Card Container */}
//                 <motion.div
//                   className={`relative space-y-5 overflow-hidden rounded-lg shadow-xl transition-all duration-300 md:space-y-6 md:rounded-xl ${
//                     pkg.featured
//                       ? "bg-gradient-to-br from-[#095241] to-[#0a6b52]"
//                       : "bg-white"
//                   }`}
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
//                 >
//                   {/* Decorative Border */}
//                   <div
//                     className={`absolute inset-0 rounded-lg border-2 transition-colors duration-300 md:rounded-xl ${
//                       pkg.featured
//                         ? "border-white/20 group-hover:border-white/40"
//                         : "border-[#095241]/10 group-hover:border-[#095241]/30"
//                     }`}
//                   />

//                   {/* Background Pattern */}
//                   <div className="absolute inset-0 opacity-5">
//                     <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]" />
//                   </div>

//                   {/* Content */}
//                   <div className="relative space-y-6 p-6 md:p-8 lg:p-10">
//                     {/* Package Header */}
//                     <div className="space-y-3 text-center">
//                       <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
//                         <pkg.icon
//                           className={`h-8 w-8 ${
//                             pkg.featured ? "text-white" : "text-[#095241]"
//                           }`}
//                         />
//                       </div>

//                       <h3
//                         className={`font-nunitoSans text-2xl font-semibold uppercase md:text-3xl lg:text-4xl ${
//                           pkg.featured ? "text-white" : "text-[#095241]"
//                         }`}
//                       >
//                         {pkg.type}
//                       </h3>

//                       <p
//                         className={`font-nunitoSans text-base font-medium md:text-lg ${
//                           pkg.featured ? "text-white/90" : "text-[#095241]/80"
//                         }`}
//                       >
//                         {pkg.groupSize}
//                       </p>

//                       {/* Price */}
//                       <div className="pt-2">
//                         <p
//                           className={`font-nunitoSans text-5xl font-bold md:text-6xl ${
//                             pkg.featured ? "text-white" : "text-[#095241]"
//                           }`}
//                         >
//                           {pkg.price}
//                         </p>
//                       </div>
//                     </div>

//                     {/* Divider */}
//                     <div
//                       className={`h-px ${
//                         pkg.featured ? "bg-white/20" : "bg-[#095241]/10"
//                       }`}
//                     />

//                     {/* Package Items */}
//                     <div className="space-y-4">
//                       {pkg.items.map((item, itemIndex) => (
//                         <motion.div
//                           key={itemIndex}
//                           initial={{ opacity: 0, x: -20 }}
//                           animate={{ opacity: 1, x: 0 }}
//                           transition={{
//                             duration: 0.4,
//                             delay: index * 0.1 + itemIndex * 0.1,
//                           }}
//                           className="flex items-start gap-3"
//                         >
//                           <div
//                             className={`mt-1 flex-shrink-0 rounded-full p-2 ${
//                               pkg.featured ? "bg-white/10" : "bg-[#095241]/10"
//                             }`}
//                           >
//                             <item.icon
//                               className={`h-5 w-5 ${
//                                 pkg.featured ? "text-white" : "text-[#095241]"
//                               }`}
//                             />
//                           </div>
//                           <p
//                             className={`flex-1 font-nunitoSans text-base font-normal md:text-lg ${
//                               pkg.featured
//                                 ? "text-white/90"
//                                 : "text-[#095241]/80"
//                             }`}
//                           >
//                             {item.text}
//                           </p>
//                         </motion.div>
//                       ))}
//                     </div>

//                     {/* Value and Savings */}
//                     <div
//                       className={`rounded-lg p-4 text-center ${
//                         pkg.featured ? "bg-white/10" : "bg-[#095241]/5"
//                       }`}
//                     >
//                       <p
//                         className={`font-nunitoSans text-sm font-semibold uppercase tracking-wide md:text-base ${
//                           pkg.featured ? "text-white" : "text-[#095241]"
//                         }`}
//                       >
//                         Total Value {pkg.totalValue} - You Save {pkg.savings}
//                       </p>
//                     </div>

//                     {/* Button */}
//                     <div className="pt-4">
//                       <Link href="/bottle-table-service">
//                         <Button
//                           className={`w-full border-2 px-6 py-6 font-nunitoSans text-sm font-semibold uppercase tracking-wide transition-all duration-300 md:text-base ${
//                             pkg.featured
//                               ? "border-white bg-white text-[#095241] hover:bg-transparent hover:text-white"
//                               : "border-[#095241] bg-[#095241] text-white hover:bg-white hover:text-[#095241]"
//                           }`}
//                         >
//                           <PartyPopper className="mr-2 h-5 w-5" />
//                           Book Birthday Package
//                         </Button>
//                       </Link>
//                     </div>
//                   </div>
//                 </motion.div>
//               </motion.div>
//             ))}
//           </motion.div>

//           {/* Additional Info */}
//           <motion.div
//             variants={itemVariants}
//             className="mx-auto max-w-3xl rounded-lg bg-[#095241]/5 p-6 text-center md:p-8"
//           >
//             <CalendarDays className="mx-auto mb-4 h-8 w-8 text-[#095241]" />
//             <p className="mb-4 font-nunitoSans text-sm font-normal leading-relaxed text-[#095241]/80 md:text-base">
//               Planning a birthday celebration? Contact us to customize your
//               package or for groups larger than 15 people. Our team will work
//               with you to create the perfect celebration experience.
//             </p>
//             <Button
//               onClick={handleDownloadPDF}
//               variant="outline"
//               className="inline-flex items-center gap-2 border-2 border-[#095241] text-[#095241] hover:bg-[#095241] hover:text-white"
//             >
//               <Download className="h-4 w-4" />
//               Download Full Details
//             </Button>
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default BirthdayPackage;
"use client";
import { Button } from "@/components/ui/button";
import {
  CalendarDays,
  Wine,
  Cake,
  Users,
  Sparkles,
  PartyPopper,
  Download,
  Crown,
  Star,
} from "lucide-react";
import Link from "next/link";
import React from "react";

const packageData = [
  {
    type: "Intimate",
    price: "£300",
    groupSize: "Up to 6 Guests",
    icon: Users,
    items: [
      {
        icon: Wine,
        text: "60 mins bottomless cocktails & bottomless truffle fries",
      },
      { icon: Wine, text: "2 bottles of Whispering Angel 🥂" },
      { icon: Wine, text: "1 bottle of Belvedere Vodka" },
      { icon: Cake, text: "Mixers" },
      { icon: Cake, text: "Dessert platter 🎂" },
    ],
    totalValue: "£768",
    savings: "£468",
  },
  {
    type: "Premium",
    price: "£450",
    groupSize: "7-8 Guests",
    icon: Sparkles,
    featured: true,
    items: [
      {
        icon: Wine,
        text: "60 mins bottomless cocktails & bottomless truffle fries",
      },
      { icon: Wine, text: "3 bottles of Whispering Angel 🥂" },
      { icon: Wine, text: "1 bottle of Belvedere Vodka" },
      { icon: Cake, text: "Mixers" },
      { icon: Cake, text: "Dessert platter 🎂" },
    ],
    totalValue: "£1074",
    savings: "£624",
  },
  {
    type: "VIP Experience",
    price: "£650",
    groupSize: "9-10 Guests",
    icon: Crown,
    items: [
      {
        icon: Wine,
        text: "60 mins bottomless cocktails & bottomless truffle fries",
      },
      { icon: Wine, text: "4 bottles of Whispering Angel 🥂" },
      { icon: Wine, text: "2 bottles of Belvedere Vodka" },
      { icon: Cake, text: "Mixers" },
      { icon: Cake, text: "Dessert platter 🎂" },
    ],
    totalValue: "£1490",
    savings: "£840",
  },
  {
    type: "Ultimate",
    price: "£800",
    groupSize: "11-15 Guests",
    icon: Star,
    items: [
      {
        icon: Wine,
        text: "60 mins bottomless cocktails & bottomless truffle fries",
      },
      { icon: Wine, text: "5 bottles of Whispering Angel 🥂" },
      { icon: Wine, text: "2 bottles of Belvedere Vodka" },
      { icon: Cake, text: "Mixers" },
      { icon: Cake, text: "Dessert platter 🎂" },
    ],
    totalValue: "£1773",
    savings: "£973",
  },
];

const BirthdayPackage: React.FC = () => {
  const handleDownloadPDF = () => {
    // Create a link element to trigger download
    const link = document.createElement("a");
    link.href = "/pdf/birthday-package.pdf";
    link.download = "SDK-Birthday-Packages.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      className="relative w-full bg-[#e6fce6] py-16 md:py-24 lg:py-32"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#095241]/20 via-transparent to-[#095241]/10" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="space-y-12 md:space-y-16"
        >
          {/* Header */}
          <div className="text-center">
            <p className="mb-4 font-nunitoSans text-base font-light uppercase tracking-widest text-[#095241]/70 md:text-xl">
              Celebrate in Style
            </p>

            <h2
              className="mb-4 font-nunitoSans text-3xl font-normal uppercase leading-tight text-[#095241] md:mb-6 md:text-5xl lg:text-6xl xl:text-7xl"
            >
              Birthday{" "}
              <span className="relative">
                Packages
                <div
                  className="absolute -bottom-2 left-0 h-1 w-full bg-[#095241]/30"
                />
              </span>
            </h2>

            <p
              className="mx-auto max-w-4xl font-nunitoSans text-sm font-normal leading-relaxed text-[#095241]/80 md:text-lg lg:text-xl"
            >
              Make your celebration unforgettable with our exclusive birthday
              packages featuring premium drinks, gourmet food, and a festive
              atmosphere that&apos;ll make your special day truly memorable
            </p>

            {/* PDF Download Button */}
            <div className="mt-8">
              <Button
                onClick={handleDownloadPDF}
                className="inline-flex items-center gap-3 border-2 border-[#095241] bg-[#095241] px-6 py-6 font-nunitoSans text-sm font-semibold uppercase tracking-wide text-white transition-all duration-300 hover:bg-white hover:text-[#095241] md:px-8 md:text-base"
              >
                <Download className="h-5 w-5" />
                Download Package Details (PDF)
              </Button>
            </div>
          </div>

          {/* Package Grid */}
          <div
            className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10"
          >
            {packageData.map((pkg, index) => (
              <div
                key={index}
                className={`group relative ${
                  pkg.featured ? "md:scale-105" : ""
                }`}
              >
                {/* Featured Badge */}
                {pkg.featured && (
                  <div
                    className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 transform"
                  >
                    <div className="flex items-center gap-2 rounded-full bg-[#095241] px-4 py-2 shadow-lg">
                      <Sparkles className="h-4 w-4 text-white" />
                      <span className="font-nunitoSans text-xs font-semibold uppercase tracking-wide text-white">
                        Most Popular
                      </span>
                    </div>
                  </div>
                )}

                {/* Card Container */}
                <div
                  className={`relative space-y-5 overflow-hidden rounded-lg shadow-xl transition-all duration-300 md:space-y-6 md:rounded-xl ${
                    pkg.featured
                      ? "bg-gradient-to-br from-[#095241] to-[#0a6b52]"
                      : "bg-white"
                  }`}
                >
                  {/* Decorative Border */}
                  <div
                    className={`absolute inset-0 rounded-lg border-2 transition-colors duration-300 md:rounded-xl ${
                      pkg.featured
                        ? "border-white/20 group-hover:border-white/40"
                        : "border-[#095241]/10 group-hover:border-[#095241]/30"
                    }`}
                  />

                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-5">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]" />
                  </div>

                  {/* Content */}
                  <div className="relative space-y-6 p-6 md:p-8 lg:p-10">
                    {/* Package Header */}
                    <div className="space-y-3 text-center">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
                        <pkg.icon
                          className={`h-8 w-8 ${
                            pkg.featured ? "text-white" : "text-[#095241]"
                          }`}
                        />
                      </div>

                      <h3
                        className={`font-nunitoSans text-2xl font-semibold uppercase md:text-3xl lg:text-4xl ${
                          pkg.featured ? "text-white" : "text-[#095241]"
                        }`}
                      >
                        {pkg.type}
                      </h3>

                      <p
                        className={`font-nunitoSans text-base font-medium md:text-lg ${
                          pkg.featured ? "text-white/90" : "text-[#095241]/80"
                        }`}
                      >
                        {pkg.groupSize}
                      </p>

                      {/* Price */}
                      <div className="pt-2">
                        <p
                          className={`font-nunitoSans text-5xl font-bold md:text-6xl ${
                            pkg.featured ? "text-white" : "text-[#095241]"
                          }`}
                        >
                          {pkg.price}
                        </p>
                      </div>
                    </div>

                    {/* Divider */}
                    <div
                      className={`h-px ${
                        pkg.featured ? "bg-white/20" : "bg-[#095241]/10"
                      }`}
                    />

                    {/* Package Items */}
                    <div className="space-y-4">
                      {pkg.items.map((item, itemIndex) => (
                        <div
                          key={itemIndex}
                          className="flex items-start gap-3"
                        >
                          <div
                            className={`mt-1 flex-shrink-0 rounded-full p-2 ${
                              pkg.featured ? "bg-white/10" : "bg-[#095241]/10"
                            }`}
                          >
                            <item.icon
                              className={`h-5 w-5 ${
                                pkg.featured ? "text-white" : "text-[#095241]"
                              }`}
                            />
                          </div>
                          <p
                            className={`flex-1 font-nunitoSans text-base font-normal md:text-lg ${
                              pkg.featured
                                ? "text-white/90"
                                : "text-[#095241]/80"
                            }`}
                          >
                            {item.text}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Value and Savings */}
                    <div
                      className={`rounded-lg p-4 text-center ${
                        pkg.featured ? "bg-white/10" : "bg-[#095241]/5"
                      }`}
                    >
                      <p
                        className={`font-nunitoSans text-sm font-semibold uppercase tracking-wide md:text-base ${
                          pkg.featured ? "text-white" : "text-[#095241]"
                        }`}
                      >
                        Total Value {pkg.totalValue} - You Save {pkg.savings}
                      </p>
                    </div>

                    {/* Button */}
                    <div className="pt-4">
                      <Link href="/bottle-table-service">
                        <Button
                          className={`w-full border-2 px-6 py-6 font-nunitoSans text-sm font-semibold uppercase tracking-wide transition-all duration-300 md:text-base ${
                            pkg.featured
                              ? "border-white bg-white text-[#095241] hover:bg-transparent hover:text-white"
                              : "border-[#095241] bg-[#095241] text-white hover:bg-white hover:text-[#095241]"
                          }`}
                        >
                          <PartyPopper className="mr-2 h-5 w-5" />
                          Book Birthday Package
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div
            className="mx-auto max-w-3xl rounded-lg bg-[#095241]/5 p-6 text-center md:p-8"
          >
            <CalendarDays className="mx-auto mb-4 h-8 w-8 text-[#095241]" />
            <p className="mb-4 font-nunitoSans text-sm font-normal leading-relaxed text-[#095241]/80 md:text-base">
              Planning a birthday celebration? Contact us to customize your
              package or for groups larger than 15 people. Our team will work
              with you to create the perfect celebration experience.
            </p>
            <Button
              onClick={handleDownloadPDF}
              variant="outline"
              className="inline-flex items-center gap-2 border-2 border-[#095241] text-[#095241] hover:bg-[#095241] hover:text-white"
            >
              <Download className="h-4 w-4" />
              Download Full Details
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BirthdayPackage;
