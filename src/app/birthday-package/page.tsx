import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import BirthdayPackage from "./(section)/BirthdayPackage";

const page = ({}) => {
  return (
    // <main className="relative flex h-full w-full">
    //   <div className="flex h-full w-full flex-col items-center justify-center bg-[#06130A]">
    //     <Navbar />
    //     <div className="h-[5vh] w-full bg-white" id="hero"></div>
    //     <BirthdayPackage />
    //     <Footer />
    //   </div>
    // </main>
    <main className="relative flex h-screen w-full">
      <iframe src="https://sdk-birthdays.base44.app/" title="Thank You" className="w-full h-full" />
    </main>
  );
};

export default page;
