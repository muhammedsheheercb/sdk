import React from "react";

function Iframe() {
  return (
    <div className="h-full w-full bg-[#edeff4]">
      <iframe
        src="https://sdk-sunday-roast-offer.base44.app/"  
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-[120vh] w-full md:h-[105vh]"
        title="Eventify Application"
      />
    </div>
  );
}

export default Iframe;
