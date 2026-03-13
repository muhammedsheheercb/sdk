import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Image from "next/image";
import Link from "next/link";
import { type FC } from "react";

interface SidebarProps {
  children: React.ReactNode;
}

const Sidebar: FC<SidebarProps> = ({ children }) => {
  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="w-[300px] overflow-y-auto sm:w-[540px]">
        <SheetHeader>
          <SheetTitle>
            <Image
              src="/images/home/hero/logo.png"
              width={162}
              height={35}
              alt="Foodo"
              className="w-24"
            />
          </SheetTitle>
          <SheetDescription className="flex w-full flex-col items-center justify-center gap-7 overflow-y-auto pt-14">
            <Link
              href="/"
              className="flex w-full justify-center p-0 font-neutra text-3xl font-normal text-white"
            >
              Home
            </Link>

            {/* <Link
              href="/sunday-roast"
              className="flex w-full justify-center p-0 font-neutra text-3xl font-normal text-white"
            >
              Sunday Roast
            </Link> */}
            {/* <Link
              href="/parking"
              className="flex w-full justify-center p-0 font-neutra text-3xl font-normal text-white"
            >
              Parking
            </Link> */}
            <Link
              href="/faq"
              className="flex w-full justify-center p-0 font-neutra text-3xl font-normal text-white"
            >
              FAQ
            </Link>
            <Link
              href="/whats-on"
              className="flex w-full justify-center p-0 font-neutra text-3xl font-normal text-white"
            >
              What’s On
            </Link>
            {/* <Link
              href="/nye"
              className="flex w-full justify-center p-0 font-neutra text-3xl font-normal text-white"
            >
              New Year’s Eve
            </Link> */}
            <Link
              href="/contact"
              className="flex w-full justify-center p-0 font-neutra text-3xl font-normal text-white"
            >
              Contact
            </Link>

            {/* <Link
              href="/hotel-booking"
              className="flex w-full justify-center p-0 font-neutra text-3xl font-normal text-white"
            >
              Hotel Booking
            </Link> */}
          </SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
};

export default Sidebar;
