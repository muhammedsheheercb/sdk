import Contact from "@/app/contact/(section)/Contact";
// import FAQ from "@/components/Faq";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ParkingPage from "./(section)/ParkingPage";
import ParkingSection from "../(section)/ParkingSection";

const page = ({}) => {
  return (
    <main className="relative flex h-full w-full">
      <div className="flex h-full w-full flex-col items-center justify-center bg-white">
        <Navbar />
        <div className="h-[4vh] w-full bg-white md:h-[6vh]" id="hero"></div>
        <ParkingPage />
        <Footer />
      </div>
    </main>
  );
};

export default page;
