import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import TermsConditions from "./(section)/TermsConditions";

const page = ({}) => {
  return (
    <main className="relative flex h-full w-full">
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#06130A]">
        <Navbar />
        <div className="h-[15vh] w-full bg-white" id="hero"></div>
        <TermsConditions />
        {/* <FAQ /> */}
        <Footer />
      </div>
    </main>
  );
};

export default page;
