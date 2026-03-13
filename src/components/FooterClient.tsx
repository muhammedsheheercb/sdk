"use client";

import Image from "next/image";
import Link from "next/link";
import { Icons } from "@/components/Icon";
import { getSocialIcon } from "@/lib/socialMedia";
import { motion } from "framer-motion";
import type { Restaurant } from "@/types/restaurant";

interface OpeningHoursGroup {
  daysDisplay: string;
  timings: string;
  isOpen: boolean;
}

interface SocialMediaLink {
  _id?: string;
  name: string;
  pageUrl: string;
}

interface FooterClientProps {
  restaurant: Restaurant;
  openingHoursGroups: OpeningHoursGroup[];
  socialMediaLinks: SocialMediaLink[];
}

const FooterClient: React.FC<FooterClientProps> = ({
  restaurant,
  openingHoursGroups,
  socialMediaLinks,
}) => {
  // Build Google Maps link
  const latitude = restaurant?.address?.coords?.[0];
  const longitude = restaurant?.address?.coords?.[1];
  const placeQuery = `${restaurant?.name} ${restaurant?.address?.firstLine} ${restaurant?.address?.city}`;

  const mapLink =
    latitude && longitude
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(placeQuery)}`
      : `https://www.google.com/maps?q=${latitude},${longitude}`;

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
    <footer className="w-full bg-[#095241] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <motion.div
          className="py-12 md:py-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Logo Section */}
          <motion.div
            className="mb-8 text-center md:mb-12"
            variants={itemVariants}
          >
            <div className="flex items-center justify-center gap-4 md:gap-8">
              <div className="h-px flex-1 bg-white/20" />
              <Link href="/" className="group">
                <Image
                  src="/images/home/hero/logo.png"
                  width={120}
                  height={40}
                  alt={`${restaurant?.name} Logo`}
                  className="h-auto w-20 transition-transform duration-300 group-hover:scale-110 md:w-32"
                />
              </Link>
              <div className="h-px flex-1 bg-white/20" />
            </div>
          </motion.div>

          {/* Compact Layout for ALL screen sizes */}
          <div className="block">
            {/* Mobile Layout */}
            <div className="block md:hidden">
              {/* Top Row - Nav + Contact */}
              <motion.div className="mb-8" variants={itemVariants}>
                <div className="grid grid-cols-2 gap-6">
                  {/* Navigation Links */}
                  <div>
                    <h3 className="mb-4 font-nunitoSans text-base font-medium text-white">
                      Navigation
                    </h3>
                    <nav className="space-y-2">
                      {[
                        { href: "/", label: "Home" },

                        { href: "/contact", label: "Contact" },
                        { href: "/faq", label: "Faq" },
                        { href: "/whats-on", label: "What’s On" },
                        {
                          href: "/terms-conditions",
                          label: "Terms & Conditions",
                        },
                      ].map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="block font-nunitoSans text-xs uppercase tracking-wider text-white/80 transition-colors duration-300 hover:text-white"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </nav>
                  </div>

                  {/* Contact Information - Dynamic from backend */}
                  <div>
                    <h3 className="mb-4 font-nunitoSans text-base font-medium text-white">
                      Contact
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <p className="mb-1 font-nunitoSans text-xs text-white/60">
                          Address
                        </p>
                        <Link
                          href={mapLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-nunitoSans text-xs leading-relaxed text-white/80 transition-colors duration-300 hover:text-white"
                        >
                          {restaurant?.address?.firstLine},{" "}
                          {restaurant?.address?.city}{" "}
                          {restaurant?.address?.postCode}
                        </Link>
                      </div>
                      {(restaurant as any)?.email && (
                        <div>
                          <p className="mb-1 font-nunitoSans text-xs text-white/60">
                            Email
                          </p>
                          <Link
                            href={`mailto:${(restaurant as any)?.email}`}
                            className="font-nunitoSans text-xs text-white/80 transition-colors duration-300 hover:text-white"
                          >
                            {(restaurant as any)?.email}
                          </Link>
                        </div>
                      )}
                      {restaurant?.contactNumber && (
                        <div>
                          <p className="mb-1 font-nunitoSans text-xs text-white/60">
                            Phone
                          </p>
                          <Link
                            href={`tel:${restaurant?.contactNumber}`}
                            className="font-nunitoSans text-xs text-white/80 transition-colors duration-300 hover:text-white"
                          >
                            {restaurant?.contactNumber}
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Bottom Row - Hours + Social */}
              <motion.div variants={itemVariants}>
                <div className="grid grid-cols-2 gap-6">
                  {/* Opening Hours - Dynamic from backend */}
                  <div>
                    <h3 className="mb-4 font-nunitoSans text-base font-medium text-white">
                      Opening Hours
                    </h3>
                    <div className="space-y-2">
                      {openingHoursGroups.map((group, index) => (
                        <div key={index} className="flex justify-between">
                          <span className="font-nunitoSans text-xs text-white/80">
                            {group.daysDisplay}
                          </span>
                          <span className="font-nunitoSans text-xs text-white/80">
                            {group.isOpen ? group.timings : "Closed"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Social & Booking */}
                  <div>
                    <h3 className="mb-4 font-nunitoSans text-base font-medium text-white">
                      Connect
                    </h3>
                    <div className="space-y-4">
                      {/* Social Media Links - Dynamic from backend */}
                      <div className="flex gap-3">
                        {socialMediaLinks.length > 0 ? (
                          socialMediaLinks.map((social) => {
                            const IconComponent =
                              getSocialIcon(social.name) ?? Icons.unknown;
                            return (
                              <Link
                                key={social._id ?? social.name}
                                href={social.pageUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group rounded-full bg-white/10 p-2 transition-all duration-300 hover:scale-110 hover:bg-white/20"
                                aria-label={`Visit our ${social.name}`}
                              >
                                <IconComponent className="h-4 w-4 text-white" />
                              </Link>
                            );
                          })
                        ) : (
                          <Link
                            href={mapLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group rounded-full bg-white/10 p-2 transition-all duration-300 hover:scale-110 hover:bg-white/20"
                          >
                            <Icons.google className="h-4 w-4 text-white" />
                          </Link>
                        )}
                      </div>

                      {/* Quick Reservation */}
                      <Link
                        href="/contact"
                        className="inline-block w-full rounded-md bg-white px-3 py-2 text-center font-nunitoSans text-xs font-medium uppercase tracking-wider text-black backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:shadow-lg"
                      >
                        Contact Us
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Desktop Compact Layout */}
            <div className="hidden md:block">
              <motion.div variants={itemVariants}>
                <div className="grid grid-cols-4 gap-8 lg:gap-12">
                  {/* Navigation Links */}
                  <div>
                    <h3 className="mb-4 font-nunitoSans text-base font-medium text-white lg:mb-6 lg:text-lg">
                      Navigation
                    </h3>
                    <nav className="space-y-2 lg:space-y-3">
                      {[
                        { href: "/", label: "Home" },
                        { href: "/contact", label: "Contact" },
                        { href: "/whats-on", label: "What’s On" },
                        { href: "/faq", label: "Faq" },
                        {
                          href: "/terms-conditions",
                          label: "Terms & Conditions",
                        },
                      ].map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="block font-nunitoSans text-xs uppercase tracking-wider text-white/80 transition-colors duration-300 hover:text-white lg:text-sm"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </nav>
                  </div>

                  {/* Contact Information - Dynamic from backend */}
                  <div>
                    <h3 className="mb-4 font-nunitoSans text-base font-medium text-white lg:mb-6 lg:text-lg">
                      Contact
                    </h3>
                    <div className="space-y-3 lg:space-y-4">
                      <div>
                        <p className="mb-1 font-nunitoSans text-xs text-white/60 lg:mb-2 lg:text-sm">
                          Address
                        </p>
                        <Link
                          href={mapLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-nunitoSans text-xs leading-relaxed text-white/80 transition-colors duration-300 hover:text-white lg:text-sm"
                        >
                          {restaurant?.address?.firstLine},{" "}
                          {restaurant?.address?.city}
                          <br className="hidden lg:block" />
                          <span className="lg:hidden"> </span>
                          {restaurant?.address?.postCode},{" "}
                          {restaurant?.address?.countryCode}
                        </Link>
                      </div>
                      {(restaurant as any)?.email && (
                        <div>
                          <p className="mb-1 font-nunitoSans text-xs text-white/60 lg:mb-2 lg:text-sm">
                            Email
                          </p>
                          <Link
                            href={`mailto:${(restaurant as any)?.email}`}
                            className="font-nunitoSans text-xs text-white/80 transition-colors duration-300 hover:text-white lg:text-sm"
                          >
                            {(restaurant as any)?.email}
                          </Link>
                        </div>
                      )}
                      {restaurant?.contactNumber && (
                        <div>
                          <p className="mb-1 font-nunitoSans text-xs text-white/60 lg:mb-2 lg:text-sm">
                            Phone
                          </p>
                          <Link
                            href={`tel:${restaurant?.contactNumber}`}
                            className="font-nunitoSans text-xs text-white/80 transition-colors duration-300 hover:text-white lg:text-sm"
                          >
                            {restaurant?.contactNumber}
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Opening Hours - Dynamic from backend */}
                  <div>
                    <h3 className="mb-4 font-nunitoSans text-base font-medium text-white lg:mb-6 lg:text-lg">
                      Opening Hours
                    </h3>
                    <div className="space-y-2 lg:space-y-3">
                      {openingHoursGroups.map((group, index) => (
                        <div key={index} className="flex justify-between">
                          <span className="font-nunitoSans text-xs text-white/80 lg:text-sm">
                            {group.daysDisplay}
                          </span>
                          <span className="font-nunitoSans text-xs text-white/80 lg:text-sm">
                            {group.isOpen ? group.timings : "Closed"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Social & Booking */}
                  <div>
                    <h3 className="mb-4 font-nunitoSans text-base font-medium text-white lg:mb-6 lg:text-lg">
                      Connect
                    </h3>
                    <div className="space-y-4 lg:space-y-6">
                      <p className="font-nunitoSans text-xs text-white/80 lg:text-sm">
                        Follow us for updates and special offers.
                      </p>

                      {/* Social Media Links - Dynamic from backend */}
                      <div className="flex gap-3 lg:gap-4">
                        {socialMediaLinks.length > 0 ? (
                          socialMediaLinks.map((social) => {
                            const IconComponent =
                              getSocialIcon(social.name) || Icons.unknown;
                            return (
                              <Link
                                key={social._id || social.name}
                                href={social.pageUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group rounded-full bg-white/10 p-2 transition-all duration-300 hover:scale-110 hover:bg-white/20 lg:p-3"
                                aria-label={`Visit our ${social.name}`}
                              >
                                <IconComponent className="h-4 w-4 text-white lg:h-5 lg:w-5" />
                              </Link>
                            );
                          })
                        ) : (
                          <Link
                            href={mapLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group rounded-full bg-white/10 p-2 transition-all duration-300 hover:scale-110 hover:bg-white/20 lg:p-3"
                          >
                            <Icons.google className="h-4 w-4 text-white lg:h-5 lg:w-5" />
                          </Link>
                        )}
                      </div>

                      {/* Quick Reservation */}
                      <Link
                        href="/contact"
                        className="inline-block w-full rounded-md bg-white px-3 py-2 text-center font-nunitoSans text-xs font-medium uppercase tracking-wider text-black backdrop-blur-sm transition-all duration-300 hover:bg-white/50 hover:shadow-lg lg:rounded-lg lg:px-4 lg:py-3 lg:text-sm"
                      >
                        Contact Us
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          className="border-t border-white/20 py-6 md:py-8"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex flex-col items-center justify-center gap-3 md:gap-4">
            <Image
              src="/images/halal.png"
              width={444}
              height={444}
              alt="halal"
              className="h-12 w-12 rounded-full bg-white md:hidden"
            />
            <div className="text-center md:text-left">
              <p className="font-nunitoSans text-xs uppercase tracking-wider text-white/60">
                © {new Date().getFullYear()} {restaurant?.name}. All Rights
                Reserved
              </p>
            </div>

            <Image
              src="/images/halal.png"
              width={444}
              height={444}
              alt="halal"
              className="hidden h-12 w-12 rounded-full bg-white md:block"
            />
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default FooterClient;
