import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Nye from "./(section)/Nye";

const page = ({}) => {
  return (
    <main className="relative flex h-full w-full">
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#06130A]">
        {/* <Navbar /> */}
        <div className="h-[5vh] w-full bg-white" id="hero"></div>
        <Nye />
        {/* <Footer /> */}
      </div>
    </main>
  );
};

export default page;