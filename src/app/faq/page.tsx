import Contact from "@/app/contact/(section)/Contact";
// import FAQ from "@/components/Faq";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import FAQ from "./(section)/Faq";

const page = ({}) => {
  return (
    <main className="relative flex h-full w-full">
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#06130A]">
        <Navbar />
        <div className="h-[15vh] w-full bg-white" id="hero"></div>
        <FAQ />
        <Footer />
      </div>
    </main>
  );
};

export default page;
