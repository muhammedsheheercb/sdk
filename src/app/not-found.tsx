import React from "react";
import { Search, Home } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#095241] px-4 text-center">
      {/* Background gradient overlay — mirrors Unique section */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5 opacity-5" />

      {/* Large decorative 404 watermark */}
      <div className="pointer-events-none absolute inset-0 flex select-none items-center justify-center">
        <span className="font-nunitoSans text-[22rem] font-[300] leading-none tracking-tight text-white opacity-[0.05] md:text-[30rem]">
          404
        </span>
      </div>

      {/* Decorative top line */}
      <div className="mb-10 h-[1px] w-16 bg-white/30" />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center gap-5">
        <span className="font-nunitoSans text-xs font-light uppercase tracking-widest text-white/60">
          Error 404
        </span>

        <h2 className="font-nunitoSans text-4xl font-normal uppercase leading-tight text-white md:text-6xl lg:text-7xl">
          Page{" "}
          <span className="relative">
            Not Found
            {/* Animated underline — mirrors Unique's "Glance" span */}
            <span className="absolute -bottom-2 left-0 h-1 w-full bg-white/30" />
          </span>
        </h2>

        <p className="max-w-sm font-nunitoSans text-sm font-light leading-relaxed text-white/70 md:text-base">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>

        {/* Decorative bottom line */}
        <div className="my-2 h-[1px] w-16 bg-white/30" />

        {/* Action Buttons */}
        <div className="mt-2 flex flex-col gap-4 sm:flex-row">
          <Link href="/">
            <Button
              size="lg"
              className="cursor-pointer bg-white px-6 py-6 font-nunitoSans text-xs font-medium uppercase tracking-widest text-[#095241] transition-all duration-300 hover:bg-white/90 hover:shadow-xl"
            >
              <Home className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>

          <Link href="/contact">
            <Button
              variant="outline"
              size="lg"
              className="cursor-pointer border-white/40 bg-white/10 px-6 py-6 font-nunitoSans text-xs font-medium uppercase tracking-widest text-white transition-all duration-300 hover:bg-white hover:text-[#095241] hover:shadow-xl"
            >
              <Search className="mr-2 h-4 w-4" />
              Contact us
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
