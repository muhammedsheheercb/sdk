import Contact from "@/app/contact/(section)/Contact";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import MobileHotelBooking from "./(section)/HotelBooking";

const page = () => {
  return (
    <main className="relative flex h-full w-full">
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#06130A]">
        <Navbar />
        <div className="h-[15vh] w-full bg-white" id="hero"></div>
        <MobileHotelBooking />
        <Footer />
      </div>
    </main>
  );
};

export default page;
