"use client";

import { Icons } from "@/components/Icon";
import { getSocialIcon } from "@/lib/socialMedia";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";
import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import type { Restaurant } from "@/types/restaurant";

const FormValidation = z.object({
  name: z
    .string()
    .min(2, { message: "Name must be at least 2 characters." })
    .regex(/^[A-Za-z\s]+$/, {
      message: "Name must contain only letters and spaces.",
    }),
  email: z.string().email({ message: "Invalid email address." }),
  phone: z.string().regex(/^\d{10,15}$/, {
    message: "Phone number must be 10-15 digits.",
  }),
  message: z.string(),
});

type FormData = z.infer<typeof FormValidation>;

interface SocialMediaLink {
  _id?: string;
  name: string;
  pageUrl: string;
}

interface ContactClientProps {
  restaurant: Restaurant;
  socialMediaLinks: SocialMediaLink[];
}

const ContactClient: React.FC<ContactClientProps> = ({
  restaurant,
  socialMediaLinks,
}) => {
  const [isMounted, setIsMounted] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Build dynamic URLs from restaurant data
  const latitude = restaurant?.address?.coords?.[0];
  const longitude = restaurant?.address?.coords?.[1];
  const address = `${restaurant?.name} ${restaurant?.address?.firstLine} ${restaurant?.address?.city} ${restaurant?.address?.postCode}`;
  const placeQuery = `${restaurant?.name} ${restaurant?.address?.firstLine} ${restaurant?.address?.city}`;

  // Google Maps links
  const mapLink =
    latitude && longitude
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(placeQuery)}`
      : `https://www.google.com/maps?q=${latitude},${longitude}`;

  const mapEmbedUrl =
    latitude && longitude
      ? `https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=15&output=embed`
      : `https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`;

  // Build contact info array from restaurant data
  const contactInfo = [
    {
      icon: "MapPin",
      title: "Visit Us",
      content: `${restaurant?.address?.firstLine}, ${restaurant?.address?.city}\n${restaurant?.address?.postCode}, ${restaurant?.address?.countryCode}`,
      link: mapLink,
      actionText: "Get Directions",
    },
    ...(restaurant?.contactNumber
      ? [
        {
          icon: "Phone",
          title: "Call Us",
          content: restaurant.contactNumber,
          link: `tel:${restaurant.contactNumber}`,
          actionText: null,
        },
      ]
      : []),
    ...((restaurant as any)?.email
      ? [
        {
          icon: "Mail",
          title: "Email Us",
          content: (restaurant as any).email,
          link: `mailto:${(restaurant as any).email}`,
          actionText: null,
        },
      ]
      : []),
  ];

  const form = useForm<FormData>({
    resolver: zodResolver(FormValidation),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: FormData) => {
    contactMutation.mutate(data);
  };

  const contactMutation = useMutation({
    mutationFn: async (values: z.infer<typeof FormValidation>) => {
      return await axios.post("/api/contact", values);
    },
    onSuccess: () => {
      toast.success(
        "Your message has been sent successfully. We'll get back to you soon!",
      );
      form.reset();
    },
    onError: () => {
      toast.error("There was an error sending your message. Please try again.");
    },
  });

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

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "MapPin":
        return <MapPin className="h-6 w-6 text-[#095241]" />;
      case "Phone":
        return <Phone className="h-6 w-6 text-[#095241]" />;
      case "Mail":
        return <Mail className="h-6 w-6 text-[#095241]" />;
      default:
        return null;
    }
  };

  return (
    <section className="w-full bg-white py-4 md:py-12" id="contact" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="mb-16 text-center"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.p
            className="mb-4 font-nunitoSans text-lg font-light tracking-widest text-[#095241] opacity-70 md:text-xl"
            variants={itemVariants}
          >
            CONTACT US
          </motion.p>
          <motion.h1
            className="mb-6 font-nunitoSans text-4xl font-bold uppercase leading-tight text-[#095241] md:text-5xl lg:text-6xl"
            variants={itemVariants}
          >
            Get in
            <br />
            <span className="relative">
              Touch
              <motion.div
                className="absolute -bottom-2 left-0 h-1 w-full bg-[#095241]/30"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
              />
            </span>
          </motion.h1>
          <motion.p
            className="mx-auto max-w-2xl font-nunitoSans text-base leading-relaxed text-[#095241]/70 md:text-lg"
            variants={itemVariants}
          >
            We&apos;d love to hear from you. Send us a message and we&apos;ll
            respond as soon as possible.
          </motion.p>
        </motion.div>

        {/* Main Content */}
        <motion.div
          className="grid gap-12 lg:grid-cols-2 lg:gap-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Contact Information - Dynamic from backend */}
          <motion.div className="space-y-8" variants={itemVariants}>
            <div className="space-y-8">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  className="group flex gap-6 rounded-xl bg-[#095241]/5 p-6 transition-all duration-300 hover:bg-[#095241]/10"
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                >
                  <div className="flex-shrink-0 rounded-full bg-[#095241]/10 p-3">
                    {getIcon(info.icon)}
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2 font-nunitoSans text-lg font-medium text-[#095241]">
                      {info.title}
                    </h3>
                    <Link
                      href={info.link}
                      target={
                        info.link.startsWith("http") ? "_blank" : undefined
                      }
                      className="block font-nunitoSans text-[#095241]/80 transition-colors duration-300 hover:text-[#095241]"
                    >
                      {info.content
                        .split("\n")
                        .map((line: string, i: number) => (
                          <React.Fragment key={i}>
                            {line}
                            {i < info.content.split("\n").length - 1 && <br />}
                          </React.Fragment>
                        ))}
                    </Link>
                    {info.actionText && (
                      <Link
                        href={info.link}
                        target="_blank"
                        className="mt-2 inline-flex items-center gap-2 font-nunitoSans text-sm text-[#095241] transition-colors duration-300 hover:text-[#095241]/80"
                      >
                        {info.actionText}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links - Dynamic from backend */}
            <motion.div
              className="rounded-xl bg-[#095241]/5 p-6"
              variants={itemVariants}
            >
              <h3 className="mb-4 font-nunitoSans text-lg font-medium text-[#095241]">
                Follow Us
              </h3>
              <div className="flex gap-4">
                {socialMediaLinks.length > 0 ? (
                  socialMediaLinks.map((social) => {
                    const IconComponent = getSocialIcon(social.name) || Icons.unknown;
                    return (
                      <Link
                        key={social._id || social.name}
                        href={social.pageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-[#095241]/10 p-3 transition-all duration-300 hover:scale-110 hover:bg-[#095241]/20"
                        aria-label={`Visit our ${social.name}`}
                      >
                        <IconComponent className="h-5 w-5 text-[#095241]" />
                      </Link>
                    )
                  })
                ) : (
                  <Link
                    href={mapLink}
                    target="_blank"
                    className="rounded-full bg-[#095241]/10 p-3 transition-all duration-300 hover:scale-110 hover:bg-[#095241]/20"
                  >
                    <Icons.google className="h-5 w-5 text-[#095241]" />
                  </Link>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="rounded-2xl bg-[#095241]/5 p-8"
            variants={itemVariants}
          >
            <h2 className="mb-6 font-nunitoSans text-2xl font-medium text-[#095241]">
              Send us a Message
            </h2>
            {isMounted ? (
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-nunitoSans text-[#095241]">
                          Full Name
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter your full name"
                            {...field}
                            className="h-12 border-[#095241]/20 bg-white placeholder:text-black focus:border-[#095241] focus:ring-[#095241]"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid gap-6 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-nunitoSans text-[#095241]">
                            Email Address
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter your email"
                              {...field}
                              className="h-12 border-[#095241]/20 bg-white placeholder:text-black focus:border-[#095241] focus:ring-[#095241]"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-nunitoSans text-[#095241]">
                            Phone Number
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter your phone number"
                              {...field}
                              className="h-12 border-[#095241]/20 bg-white placeholder:text-black focus:border-[#095241] focus:ring-[#095241]"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-nunitoSans text-[#095241]">
                          Your Message
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell us how we can help you..."
                            {...field}
                            className="min-h-32 border-[#095241]/20 bg-white placeholder:text-black focus:border-[#095241] focus:ring-[#095241]"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full bg-[#095241] py-3 font-nunitoSans text-base font-medium uppercase tracking-wider text-white transition-all duration-300 hover:bg-[#095241]/90 hover:shadow-lg"
                    disabled={contactMutation.isPending}
                  >
                    {contactMutation.isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Form>
            ) : (
              // Loading skeleton for SSR hydration
              <div className="space-y-6">
                <div className="h-12 animate-pulse rounded bg-[#095241]/10" />
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="h-12 animate-pulse rounded bg-[#095241]/10" />
                  <div className="h-12 animate-pulse rounded bg-[#095241]/10" />
                </div>
                <div className="h-32 animate-pulse rounded bg-[#095241]/10" />
                <div className="h-12 animate-pulse rounded bg-[#095241]/20" />
              </div>
            )}
          </motion.div>
        </motion.div>

        {/* Map Section - Dynamic from restaurant coordinates */}
        <motion.div
          className="mt-16 overflow-hidden rounded-2xl shadow-xl"
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <iframe
            src={mapEmbedUrl}
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-96 w-full md:h-[500px]"
          />
        </motion.div>

        {/* Bottom Image */}
        <motion.div
          className="mt-16 overflow-hidden rounded-2xl shadow-xl"
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <div className="relative h-64 w-full md:h-96">
            <Image
              src="/images/about-us/5.webp"
              alt={`${restaurant?.name} restaurant ambiance`}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#095241]/40 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <h3 className="font-nunitoSans text-xl font-medium text-white md:text-2xl">
                Visit {restaurant?.name}
              </h3>
              <p className="font-nunitoSans text-white/90">
                Experience fine dining in the heart of{" "}
                {restaurant?.address?.city}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactClient;
