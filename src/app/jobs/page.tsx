import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import React from "react";

function page() {
  return (
    <section className="flex w-full flex-col bg-[#edeff4]">
      <Navbar />
      <iframe
        src="https://forms.zohopublic.eu/infosdk1/form/Jobs/formperma/wOyUynImGmhzVmVepDMJcdnPn2J2gZjcveFpDWSsbM0"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-[110vh] mt-[15vh] w-full md:h-[1100px]"
      />
      <Footer />
    </section>
  );
}

export default page;
