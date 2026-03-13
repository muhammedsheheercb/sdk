import Contact from "@/app/contact/(section)/Contact";
// import FAQ from "@/components/Faq";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SundayRoast from "./(section)/SundayRoast";

const page = () => {
  return (
    // <main className="relative flex h-full w-full">
    //   <div className="flex h-full w-full flex-col items-center justify-center bg-[#06130A]">
    //     <Navbar />
    //     <SundayRoast />
    //     {/* <FAQ /> */}
    //     <Footer />
    //   </div>
    // </main>
    <main className="relative flex h-screen w-full">
      <iframe src="https://sdk-sundays.base44.app/" title="Thank You" className="w-full h-full" />
    </main>
  );
};

export default page;
