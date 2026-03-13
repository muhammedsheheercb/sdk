"use client";
import { useState, type FC } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Image from "next/image";
import { Calendar, Clock, Music, Info, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface SpecialPopupProps {
  children: React.ReactNode;
  item: {
    image: string;
    date?: string;
    time?: string;
    food: string;
    dj?: string;
    name?: string;
  };
}

const SpecialPopup: FC<SpecialPopupProps> = ({ children, item }) => {
  const [open, setOpen] = useState(false);

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const contentVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: 20,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 300,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { delay: 0.2, duration: 0.5 },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { delay: 0.3, duration: 0.5 },
    },
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <AnimatePresence>
        {open && (
          <DialogContent className="max-w-4xl border-0 bg-white p-0 shadow-2xl">
            <motion.div
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="relative overflow-hidden rounded-lg"
            >
              {/* Close Button */}
              <button
                onClick={() => setOpen(false)}
                className="absolute right-4 top-4 z-50 rounded-full bg-white/90 p-2 text-[#095241] shadow-lg transition-all duration-200 hover:scale-110 hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex flex-col md:flex-row">
                {/* Image Section */}
                <motion.div
                  variants={imageVariants}
                  className="relative h-64 w-full md:h-auto md:w-1/2"
                >
                  <Image
                    src={item?.image}
                    alt={item?.name ?? "Special offer"}
                    width={417}
                    height={531}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20 md:bg-gradient-to-r md:from-transparent md:to-black/30" />
                </motion.div>

                {/* Content Section */}
                <motion.div
                  variants={textVariants}
                  className="flex w-full flex-col justify-between p-8 md:w-1/2"
                >
                  <div className="space-y-6">
                    {/* Title */}
                    {item?.name && (
                      <DialogHeader>
                        <DialogTitle className="font-nunitoSans text-2xl font-semibold leading-tight text-[#095241] md:text-3xl">
                          {item.name}
                        </DialogTitle>
                      </DialogHeader>
                    )}

                    {/* Details */}
                    <div className="space-y-4">
                      {item?.date && (
                        <motion.div
                          className="flex items-start gap-3"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 }}
                        >
                          <div className="rounded-full bg-[#095241]/10 p-2">
                            <Calendar className="h-5 w-5 text-[#095241]" />
                          </div>
                          <span className="font-nunitoSans text-base text-[#095241]/80">
                            {item.date}
                          </span>
                        </motion.div>
                      )}

                      {item?.time && (
                        <motion.div
                          className="flex items-start gap-3"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 }}
                        >
                          <div className="rounded-full bg-[#095241]/10 p-2">
                            <Clock className="h-5 w-5 text-[#095241]" />
                          </div>
                          <span className="font-nunitoSans text-base text-[#095241]/80">
                            {item.time}
                          </span>
                        </motion.div>
                      )}

                      {item?.dj && (
                        <motion.div
                          className="flex items-start gap-3"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.6 }}
                        >
                          <div className="rounded-full bg-[#095241]/10 p-2">
                            <Music className="h-5 w-5 text-[#095241]" />
                          </div>
                          <span className="font-nunitoSans text-base text-[#095241]/80">
                            {item.dj}
                          </span>
                        </motion.div>
                      )}

                      {/* Terms & Conditions */}
                      {item?.food && (
                        <motion.div
                          className="rounded-lg bg-[#095241]/5 p-4"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.7 }}
                        >
                          <div className="flex items-start gap-3">
                            <Info className="mt-0.5 h-4 w-4 text-[#095241]/60" />
                            <span className="font-nunitoSans text-sm text-[#095241]/70">
                              {item.food}
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Action Button */}
                  <motion.div
                    className="mt-8 flex justify-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    <Link href="/table-booking" className="w-full">
                      <Button
                        className="font-nunitoSans w-full bg-[#095241] px-8 py-3 text-base font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-[#095241]/90 hover:shadow-lg focus:ring-2 focus:ring-[#095241]/50"
                        onClick={() => setOpen(false)}
                      >
                        Book A Table
                      </Button>
                    </Link>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </DialogContent>
        )}
      </AnimatePresence>
    </Dialog>
  );
};

export default SpecialPopup;
