"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Sidebar from "./SideBar";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useRestaurant } from "@/context/RestaurantContext";

const Navbar = ({ position = "fixed" }: { position?: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { restaurant } = useRestaurant();

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/faq", label: "Faq" },
    { href: "/parking", label: "Parking" },
    { href: "/whats-on", label: "What’s On" },
    // { href: "/nye", label: "New Year’s Eve" },
    // { href: "/sunday-roast", label: "Sunday Roast" },
    // { href: "/hotel-booking", label: "Hotel Booking" },
  ];

  const isCartEnabled =
    restaurant?.isDeliveryEnabled ?? restaurant?.isTakeAwayEnabled;

  return (
    <motion.nav
      className={cn(
        `${position} top-0 z-50 w-full transition-all duration-300`,
        scrolled
          ? "bg-[#095241]/95 shadow-lg backdrop-blur-md"
          : "bg-transparent",
        pathname !== "/" && "bg-[#095241]/95 backdrop-blur-md",
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Desktop Navigation */}
      <div className="relative hidden md:block">
        <div className="mx-auto max-w-full px-4 sm:px-6 md:px-16 lg:px-16">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <motion.div
              className="flex-shrink-0"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Link href="/">
                <Image
                  src="/images/home/hero/logo.png"
                  width={120}
                  height={40}
                  alt="SDK Manchester Logo"
                  className="h-auto w-24 lg:w-28"
                />
              </Link>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "relative font-neutra text-sm font-medium uppercase tracking-wider transition-colors duration-300",
                        pathname === item.href
                          ? "text-white"
                          : "text-white/80 hover:text-white",
                      )}
                    >
                      {item.label}
                      {pathname === item.href && (
                        <motion.div
                          className="absolute -bottom-1 left-0 h-0.5 w-full bg-white"
                          layoutId="activeTab"
                          initial={false}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 30,
                          }}
                        />
                      )}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex items-center justify-center gap-5">
              {/* {isCartEnabled && <Cart />} */}
              <motion.div
                className="hidden md:block"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
              >
                <Link href="/contact">
                  <Button className="ml-1 bg-white px-6 py-2 font-neutra text-sm font-medium uppercase tracking-wider text-[#095241] transition-all duration-300 hover:bg-white/90 hover:shadow-lg">
                    Contact Us
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="block md:hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between">
            {/* Mobile Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Link href="/">
                <Image
                  src="/images/home/hero/logo.png"
                  width={80}
                  height={30}
                  alt="SDK Manchester Logo"
                  className="h-auto w-20"
                />
              </Link>
            </motion.div>

            {/* Mobile Right Side - Book Now Button & Menu Button */}
            <div className="flex items-center gap-3">
              {/* Mobile Book Now Button */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ scale: 1.05 }}
              >
                <Link href="/contact">
                  <Button className="bg-white px-4 py-2 font-neutra text-xs font-medium uppercase tracking-wider text-[#095241] transition-all duration-300 hover:bg-white/90 hover:shadow-lg">
                    Contact Us
                  </Button>
                </Link>
              </motion.div>

              {/* Mobile Menu Button */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Sidebar>
                  <Button
                    variant="ghost"
                    className="flex px-2 py-2 text-white hover:bg-white/10 hover:text-white"
                    onClick={toggleMenu}
                  >
                    <EqualizerIcon />
                  </Button>
                </Sidebar>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;

const EqualizerIcon: React.FC = () => {
  return (
    <div className="equalizer-icon flex items-center gap-1">
      <motion.div
        className="h-6 w-1 rounded-full bg-white"
        animate={{
          scaleY: [1, 1.5, 0.8, 1.2, 1],
          opacity: [0.6, 1, 0.7, 1, 0.8],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="h-6 w-1 rounded-full bg-white"
        animate={{
          scaleY: [1.2, 0.8, 1.5, 1, 1.3],
          opacity: [0.8, 1, 0.6, 1, 0.7],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.2,
        }}
      />
      <motion.div
        className="h-6 w-1 rounded-full bg-white"
        animate={{
          scaleY: [0.9, 1.3, 1, 0.7, 1.4],
          opacity: [0.7, 0.9, 1, 0.8, 1],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.4,
        }}
      />
    </div>
  );
};
