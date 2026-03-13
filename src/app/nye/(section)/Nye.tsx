
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Ticket, 
  UtensilsCrossed, 
  Crown, 
  Sparkles,
  Music,
  Wine,
  Calendar,
  Clock,
  MapPin,
  PartyPopper,
  ChefHat,
  GlassWater,
  Play,
  Pause
} from "lucide-react";
import { CountdownTimer } from "./Countdowntimer";

// Reusable Components
const Section = ({ 
  children, 
  dark = false, 
  id 
}: { 
  children: React.ReactNode; 
  dark?: boolean; 
  id?: string;
}) => {
  return (
    <section
      id={id}
      className={`py-20 md:py-32 px-4 relative ${
        dark ? "bg-gradient-to-b from-black via-[#0a0a0a] to-black" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto relative z-10">{children}</div>
    </section>
  );
};

const SectionTitle = ({ 
  children, 
  align = "center" 
}: { 
  children: React.ReactNode; 
  align?: "left" | "center";
}) => {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className={`text-4xl md:text-5xl lg:text-6xl mb-8 ${
        align === "center" ? "text-center" : ""
      }`}
    >
      {children}
    </motion.h2>
  );
};

const FeatureCard = ({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05 }}
      className="bg-[#111111] border border-[#f5d67b]/30 rounded-2xl p-8 hover:border-[#f5d67b]/60 transition-all"
    >
      <div className="text-[#f5d67b] mb-4">{icon}</div>
      <h3 className="text-xl mb-3 text-[#f5d67b]">{title}</h3>
      <p className="text-[#f2f2f2]/70 leading-relaxed">{description}</p>
    </motion.div>
  );
};

const Nye = () => {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // const toggleVideo = () => {
  //   if (videoRef.current) {
  //     if (isPlaying) {
  //       videoRef.current.pause();
  //     } else {
  //       videoRef.current.play();
  //     }
  //     setIsPlaying(!isPlaying);
  //   }
  // };
  const toggleVideo = async () => {
  if (!videoRef.current) return;

  try {
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      await videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  } catch (error) {
    console.error("Video play failed:", error);
  }
};


  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen w-full bg-black text-white overflow-x-hidden">
      {/* Fixed Navigation Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-[#f5d67b]/20"
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Image 
            src="/images/nye/logo.webp"
            alt="SDK Bar Restaurant" 
            width={64}
            height={64}
            className="h-12 md:h-16 w-auto cursor-pointer hover:scale-105 transition-transform"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          />
          
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("dining")}
              className="text-[#f2f2f2]/80 hover:text-[#f5d67b] transition-colors"
            >
              Dining
            </button>
            <button
              onClick={() => scrollToSection("vip")}
              className="text-[#f2f2f2]/80 hover:text-[#f5d67b] transition-colors"
            >
              VIP
            </button>
            <button
              onClick={() => scrollToSection("tickets")}
              className="text-[#f2f2f2]/80 hover:text-[#f5d67b] transition-colors"
            >
              Details
            </button>

            <Button
              onClick={() => scrollToSection("tickets")}
              className="gold-gradient text-black px-6 py-2 bg-[#f5d67b] hover:bg-[#f5d67b] hover:scale-105 transition-transform"
            >
              <Ticket className="w-4 h-4 mr-2" />
              Book Now
            </Button>
          </nav>
          
          {/* Mobile Menu Button */}
          <Button
            onClick={() => scrollToSection("tickets")}
            className="md:hidden gold-gradient bg-[#f5d67b] hover:bg-[#f5d67b]  text-black px-4 py-2"
          >
            <Ticket className="w-4 h-4" />
          </Button>
        </div>
      </motion.header>

      {/* Fixed CTA Button for Mobile */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-0 left-0 right-0 z-50 px-4 md:hidden"
      >
<Button
          onClick={() => scrollToSection("tickets")}
          className="w-full gold-gradient text-black shadow-2xl bg-[#f5d67b] hover:bg-[#f5d67b] hover:scale-105 transition-transform"
        >
          <Ticket className="w-5 h-5 mr-2" />
          Buy Tickets - £30
        </Button>
      </motion.div>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax */}
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black z-10" />
          <Image
            src="/images/nye/15.webp"
            alt="Luxury Celebration"
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="text-[#f5d67b] md:mt-0 uppercase tracking-[0.3em] mb-4">
              NYE Special
            </div>
            <h1 className="text-5xl font-playfair_display mt-10 text-[#f5d67b] md:text-7xl lg:text-8xl mb-6 gold-text-gradient">
              SDK: The Journey Into 2026
            </h1>
            <p className="text-xl md:text-2xl text-[#f2f2f2]/90 mb-2">
              House → R&B → Midnight Masquerade
            </p>
            <p className="text-lg md:text-xl text-[#f2f2f2]/70 mb-8">
              Not just dinner. Not just drinks. A journey into the New Year.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mb-12 font-playfair_display"
          >
            <CountdownTimer/>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col -mt-14 md:-mt-0 md:flex-row gap-4 justify-center items-center"
          >
            <Button
              onClick={() => scrollToSection("tickets")}
              className="gold-gradient hover:bg-[#f5d67b] bg-[#f5d67b] text-black px-8 py-6 hover:scale-105 transition-transform shadow-lg shadow-[#f5d67b]/50"
            >
              <Ticket className="mr-2" />
              Buy Tickets - £30
            </Button>
            <Button
              onClick={() => scrollToSection("dining")}
              variant="outline"
              className="border-[#f5d67b] bg-black text-[#f5d67b] hover:bg-[#f5d67b]/10 px-8 py-6 hover:scale-105 transition-transform"
            >
              <UtensilsCrossed className="mr-2" />
              Book Dinner Table
            </Button>
            <Button
              onClick={() => scrollToSection("vip")}
              variant="outline"
              className="border-[#d4af37] bg-black text-[#d4af37] hover:bg-[#d4af37]/10 px-8 py-6 hover:scale-105 transition-transform"
            >
              <Crown className="mr-2" />
              VIP Packages
            </Button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute hidden md:block bottom-5 left-1/2 transform -translate-x-1/2 z-20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-[#f5d67b] rounded-full flex justify-center pt-2"
          >
            <div className="w-1 h-2 bg-[#f5d67b] rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Event Overview Section */}
      <Section>
        <div className="max-w-4xl mx-auto text-center md:-mt-20 -mt-10 font-playfair_display">
          <SectionTitle>A New Year&apos;s Eve Experience Like No Other</SectionTitle>
          <p className="text-lg md:text-xl text-[#f2f2f2]/80 mb-12 leading-relaxed">
            Step into The Journey Into 2026 — an unforgettable celebration at SDK Manchester. 
            Start with a three-course dining experience, then lose yourself in music, masks, 
            and magic as the clock strikes midnight.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <FeatureCard
              icon={<Sparkles className="w-10 h-10" />}
              title="Masquerade at Midnight"
              description="Every guest receives a masquerade mask as the celebration transforms"
            />
            <FeatureCard
              icon={<Music className="w-10 h-10" />}
              title="Live Music & Performers"
              description="Experience world-class DJs, live instrumentalists, and captivating performers"
            />
            <FeatureCard
              icon={<Wine className="w-10 h-10" />}
              title="Champagne Countdown"
              description="Toast to 2026 with premium champagne and spectacular celebrations"
            />
          </div>

          <Button
            onClick={() => scrollToSection("tickets")}
            className="gold-gradient hover:bg-[#f5d67b] bg-[#f5d67b] text-black px-8 py-6 hover:scale-105 transition-transform shadow-lg shadow-[#f5d67b]/50"
          >
            Book Your Journey
          </Button>
        </div>
      </Section>

      {/* Experience Section */}
      <Section dark>
        <div className="grid -mt-32 md:grid-cols-2 gap-12 items-center font-playfair_display">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <SectionTitle align="left">The Experience</SectionTitle>
            <p className="text-lg text-[#f2f2f2]/80 mb-6 leading-relaxed">
              As the night unfolds, House grooves give way to R&B, hip-hop, and urban anthems — 
              each hour revealing new lights, sounds, and energy. Expect live instrumentalists, 
              stilt walkers, and Champagne showers as we welcome 2026.
            </p>
            <p className="text-lg text-[#f2f2f2]/80 mb-8 leading-relaxed">
              This isn&apos;t just a party — it&apos;s a carefully curated journey through sound, taste, 
              and spectacle. From the moment you arrive until the early hours of 2026, every detail 
              is designed to create memories that last a lifetime.
            </p>
            <Button
              onClick={() => scrollToSection("tickets")}
              variant="outline"
              className="border-[#f5d67b] bg-black text-[#f5d67b] hover:bg-[#f5d67b]/10 px-6 py-5"
            >
              See the Full Line-Up
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 pointer-events-none" />
            <video
              ref={videoRef}
              src="/images/nye/video.mp4"
              
              loop
              playsInline
              className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
            />
            <button
              onClick={toggleVideo}
              className="absolute inset-0 z-20 flex items-center justify-center cursor-pointer group"
            >
              <div className="w-20 h-20 rounded-full shadow-xl shadow-black bg-[#f5d67b]/90 flex items-center justify-center transition-transform group-hover:scale-110">
                {isPlaying ? (
                  <Pause className="w-8 h-8 text-black" />
                ) : (
                  <Play className="w-8 h-8 text-black ml-1" />
                )}
              </div>
            </button>
          </motion.div>
        </div>
      </Section>

      {/* Dinner Experience Section */}
      <Section id="dining">
        <div className="grid -mt-32 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden order-2 md:order-1 h-[500px]"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
            <Image
              src="/images/nye/14.webp"
              alt="Elegant Dining"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <div className="flex items-center gap-3 mb-4 font-playfair_display">
              <ChefHat className="w-8 h-8 text-[#f5d67b]" />
              <SectionTitle align="left">Start Your Evening in Style</SectionTitle>
            </div>
            <p className="text-lg text-[#f2f2f2]/80 mb-6 leading-relaxed">
              Indulge in our NYE Special Menu — a three-course celebration featuring Ossobuco Lamb Tagine, 
              Fried Artichoke Aubergine, and Bruleed Lemon Cremeux Tart.
            </p>
            
            <div className="bg-[#111111] border border-[#f5d67b]/30 rounded-xl p-6 mb-8">
              <h3 className="text-[#f5d67b] font-playfair_display mb-4">Dining Highlights</h3>
              <ul className="space-y-3 text-[#f2f2f2]/80">
                <li className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-[#f5d67b] mt-1 flex-shrink-0" />
                  <span>Three-course premium menu crafted by our executive chef</span>
                </li>
                <li className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-[#f5d67b] mt-1 flex-shrink-0" />
                  <span>Limited early seating available before 9PM</span>
                </li>
                <li className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-[#f5d67b] mt-1 flex-shrink-0" />
                  <span>Vegetarian and dietary options available upon request</span>
                </li>
              </ul>
            </div>

            <Button
              onClick={() => scrollToSection("tickets")}
              className="gold-gradient hover:bg-[#f5d67b] bg-[#f5d67b] text-black px-8 py-6 hover:scale-105 transition-transform shadow-lg shadow-[#f5d67b]/50"
            >
              <UtensilsCrossed className="w-5 h-5 mr-2" />
              Reserve Dinner Table
            </Button>
          </motion.div>
        </div>
      </Section>

      {/* Masquerade Section */}
      <Section dark>
        <div className="relative -mt-32">
          <div className="absolute inset-0 rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-black/70 z-10" />
            <Image
              src="/images/nye/1.webp"
              alt="Masquerade"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative z-20 text-center py-20 px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <PartyPopper className="w-16 h-16 text-[#f5d67b] mx-auto mb-6" />
              <h2 className="text-4xl font-playfair_display text-[#f5d67b] md:text-6xl mb-6 gold-text-gradient">
                The Masquerade Begins at Midnight
              </h2>
              <p className="text-xl text-[#f2f2f2]/90 max-w-3xl mx-auto mb-8 leading-relaxed">
                As the clock nears midnight, every guest receives a masquerade mask — your signal 
                that the real celebration begins. Live R&B, dancers, Champagne, and midnight magic until 4AM.
              </p>
              <Button
                onClick={() => scrollToSection("tickets")}
                className="gold-gradient hover:bg-[#f5d67b] bg-[#f5d67b] text-black px-8 py-6 hover:scale-105 transition-transform shadow-lg shadow-[#f5d67b]/50"
              >
                <Ticket className="w-5 h-5 mr-2" />
                Buy After-Party Ticket - £30
              </Button>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* VIP Section */}
      <Section id="vip">
        <div className="max-w-4xl -mt-36 mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Crown className="w-16 h-16 text-[#d4af37] mx-auto mb-6" />
            <h2 className="text-4xl md:text-6xl font-playfair_display mb-6 text-[#f5d67b]">
              VIP & Table Packages
            </h2>
            <p className="text-xl text-[#f2f2f2]/80 mb-12 leading-relaxed">
              Celebrate in true SDK style with bottle service, premium seating, and your own space 
              for the night. Choose from exclusive packages for groups or intimate celebrations.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-gradient-to-br from-[#1a1a1a] to-[#111111] border border-[#d4af37]/30 rounded-2xl p-8">
                <GlassWater className="w-12 h-12 text-[#d4af37] mb-4" />
                <h3 className="text-2xl text-[#d4af37] mb-4 font-playfair_display">Premium Table</h3>
                <ul className="space-y-3 text-[#f2f2f2]/80 text-left mb-6">
                  <li className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-[#d4af37] mt-1 flex-shrink-0" />
                    <span>Reserved premium seating for up to 6 guests</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-[#d4af37] mt-1 flex-shrink-0" />
                    <span>Bottle service with premium spirits selection</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-[#d4af37] mt-1 flex-shrink-0" />
                    <span>Dedicated server for the evening</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-[#d4af37] mt-1 flex-shrink-0" />
                    <span>Priority entry and cloakroom service</span>
                  </li>
                </ul>
                <Button
                  onClick={() => scrollToSection("tickets")}
                  variant="outline"
                  className="w-full bg-black border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37]/10"
                >
                  Book Premium Table
                </Button>
              </div>

              <div className="bg-gradient-to-br from-[#d4af37]/20 to-[#111111] border-2 border-[#d4af37] rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute top-4 right-4 bg-[#d4af37] text-black px-3 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
                <Crown className="w-12 h-12 text-[#d4af37] mb-4" />
                <h3 className="text-2xl text-[#d4af37] mb-4 font-playfair_display">VIP Experience</h3>
                <ul className="space-y-3 text-[#f2f2f2]/80 text-left mb-6">
                  <li className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-[#d4af37] mt-1 flex-shrink-0" />
                    <span>Reserved VIP booth for up to 8 guests</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-[#d4af37] mt-1 flex-shrink-0" />
                    <span>Premium champagne & spirits package</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-[#d4af37] mt-1 flex-shrink-0" />
                    <span>VIP host & exclusive cocktail menu</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-[#d4af37] mt-1 flex-shrink-0" />
                    <span>Private entrance & reserved parking</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-[#d4af37] mt-1 flex-shrink-0" />
                    <span>Complimentary champagne at midnight</span>
                  </li>
                </ul>
                <Button
                  onClick={() => scrollToSection("tickets")}
                  className="w-full bg-[#d4af37] text-black hover:bg-[#f5d67b]"
                >
                  Book VIP Experience
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Event Details Section */}
      <Section dark id="tickets">
        <div className="max-w-4xl -mt-48 mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 font-playfair_display"
          >
            <SectionTitle>Event Details</SectionTitle>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-[#111111] border border-[#f5d67b]/30 rounded-xl p-8"
            >
              <Calendar className="w-10 h-10 text-[#f5d67b] mb-4" />
              <h3 className="text-xl text-[#f5d67b] mb-2 font-playfair_display">Date</h3>
              <p className="text-[#f2f2f2]/80">31st December 2025</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-[#111111] border border-[#f5d67b]/30 rounded-xl p-8"
            >
              <Clock className="w-10 h-10 text-[#f5d67b] mb-4" />
              <h3 className="text-xl text-[#f5d67b] mb-2 font-playfair_display">Time</h3>
              <p className="text-[#f2f2f2]/80">9PM – 4AM</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-[#111111] border border-[#f5d67b]/30 rounded-xl p-8"
            >
              <MapPin className="w-10 h-10 text-[#f5d67b] mb-4" />
              <h3 className="text-xl text-[#f5d67b] mb-2 font-playfair_display">Location</h3>
              <p className="text-[#f2f2f2]/80">SDK Manchester</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-[#111111] border border-[#f5d67b]/30 rounded-xl p-8"
            >
              <Ticket className="w-10 h-10 text-[#f5d67b] mb-4" />
              <h3 className="text-xl text-[#f5d67b] mb-2 font-playfair_display">Pricing</h3>
              <p className="text-[#f2f2f2]/80">£30 Tickets | Dinner & VIP Options</p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row gap-4 justify-center"
          >
            <Link href={'https://www.skiddle.com/e/41645044'}
            target="_blank"
            >
            <Button
              className="gold-gradient bg-[#f5d67b] hover:bg-[#f5d67b] text-black px-8 py-6 hover:scale-105 transition-transform shadow-lg shadow-[#f5d67b]/50"
            >
              <Ticket className="w-5 h-5 mr-2" />
              Book Now - £30
            </Button>
            </Link>
            <Button
              variant="outline"
              className="border-[#f5d67b] bg-black text-[#f5d67b] hover:bg-[#f5d67b]/10 px-8 py-6"
            >
              <UtensilsCrossed className="w-5 h-5 mr-2" />
              View Menu
            </Button>
          </motion.div>
        </div>
      </Section>

      {/* Final CTA Section */}
      <section className="relative py-32 -mt-32 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#f5d67b] via-[#d4af37] to-[#f5d67b] opacity-20" />
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative z-10 max-w-4xl mx-auto text-center"
        >
          <h2 className="text-5xl md:text-7xl mb-8 text-[#f5d67b] gold-text-gradient font-playfair_display">
            Your Journey Into 2026 Awaits
          </h2>
          <p className="text-xl md:text-2xl text-[#f2f2f2]/90 mb-12 max-w-3xl mx-auto leading-relaxed">
            This isn&apos;t just a countdown — it&apos;s a transformation. Be part of the story. 
            Celebrate. Unmask. Dance.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <Link href={'https://www.skiddle.com/e/41645044'}
            target="_blank"
            >
            <Button
              className="gold-gradient bg-[#f5d67b] text-black px-8 py-6 hover:scale-105 hover:bg-[#f5d67b] transition-transform shadow-lg shadow-[#f5d67b]/50"
            >
              <Ticket className="w-5 h-5 mr-2" />
              Buy Tickets Now - £30
            </Button>
            </Link>
            <Button
              variant="outline"
              className="border-[#f5d67b] bg-black text-[#f5d67b] hover:bg-[#f5d67b]/10 px-8 py-6"
            >
              <UtensilsCrossed className="w-5 h-5 mr-2" />
              Book Dinner Experience
            </Button>
            <Button
              variant="outline"
              className="border-[#d4af37] bg-black text-[#d4af37] hover:bg-[#d4af37]/10 px-8 py-6"
            >
              <Crown className="w-5 h-5 mr-2" />
              Reserve VIP Table
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a0a0a] border-t border-[#f5d67b]/20 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#f2f2f2]/60">
            © 2025 SDK Manchester. All rights reserved.
          </p>
          <p className="text-[#f5d67b]/80 mt-2">
            The Journey Into 2026 — An Unforgettable New Year&apos;s Eve
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Nye;
