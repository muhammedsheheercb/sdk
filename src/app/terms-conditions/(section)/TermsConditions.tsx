// "use client";
// import { useState } from "react";
// import {
//   ChevronDown,
//   ChevronUp,
//   Users,
//   CreditCard,
//   AlertTriangle,
//   XCircle,
//   Calendar,
//   FileText,
//   Wine,
//   PoundSterling,
// } from "lucide-react";

// const TermsConditions = () => {
//   const [openSection, setOpenSection] = useState<number | null>(null);

//   const toggleSection = (index: number) => {
//     setOpenSection(openSection === index ? null : index);
//   };

//   const termsData = [
//     {
//       icon: <Users className="h-5 w-5" />,
//       title: "Dining Table Reservations",
//       content: [
//         "On busy peak times we may have to limit table sizes to ensure we can serve the freshest food with the best possible hospitality to all of our guests.",
//         "If you are running late for your booking, please be aware we can hold your table for 15 minutes maximum and this may be taken off your time allocation. Please contact our reservations team so appropriate action can be taken by management.",
//         "Tables for dining and bookings of 4 and under have a time allocation of 90 minutes, for parties exceeding 4 the allocation will be 120 minutes.",
//         "Tables of 6+ guests will be assigned across a number of tables next to each other.",
//         "For reservations of 8+ guests, to ensure smooth and timely service, guests are required to order from a set menu. Set menu selections must be confirmed in advance.",
//       ],
//     },
//     {
//       icon: <Wine className="h-5 w-5" />,
//       title: "Bottle Service",
//       content: [
//         "Please be aware that if you do not arrive within 30 minutes of your booking your deposit will be forfeit and your table may be re-sold.",
//         "If you have reached your allocated minimum spend and paid your bill in full and do not spend any further monies, management reserve the right to re-sell and or re-locate your table.",
//         "No guest(s) will be permitted entry and or allowed to place a drinks order until the person whom has booked/paid for the table is present.",
//         "If you have booked a booth for a designated number of guests and there is an increase within this number upon arrival, your minimum spend will be increased by £50 per head.",
//         "Please be aware that if you arrive with more males in your party than what has been agreed and stipulated upon confirmation of your booking your party may well be refused entry due to security protocol.",
//         "Whilst we endeavour to provide the best experience for you, please be advised that the number of guests up to which your table can seat is a guideline.",
//         "A deposit will be required to secure your table. Please note deposits are non-refundable, but are transferable to another date.",
//         "If you have paid your deposit or full amount of your minimum spend by debit card please ensure that you have this card to hand upon arrival. This is to ensure that fraudulent transactions do not take place. If this is not possible, your payment will be refunded and your booking cancelled.",
//         "To help us maintain our high standard of customer service, we require all customers to pre-order one bottle from our menu. The selected bottle will be served to you and your guests upon arrival and will be charged to your final bill.",
//         "Guests may be subject to an entry fee of which is subject to vary depending upon the date & event in question.",
//         "A valid copy of your ID may be requested (Drivers Licence or Passport) for our records. This will be used solely for the purpose of crime prevention.",
//         "If guests appear intoxicated, demonstrate anti-social behaviour and do not adhere to our dress-code you will be refused entry and your deposit will be non-refundable. Entry is at the discretion of Security and they have the right to refuse entry at any point, regardless of whether a deposit has been paid.",
//       ],
//     },
//     {
//       icon: <XCircle className="h-5 w-5" />,
//       title: "Cancellation Policy",
//       content: [
//         "We kindly ask that any reservation cancellations be made at least 24 hours in advance. For late cancellations or no-shows, a charge of £20 per person will be applied to the card on file.",
//         "By confirming your reservation, you agree to these terms, and any chargeback attempts related to these fees will be actively disputed.",
//         "Cancellations made within 24 hours prior will receive a full refund. No refund will be given for cancellations made within 24 hours of the reservation.",
//         "For 8+ guests: Cancellations made at least one week before the reservation date will receive a full refund. Cancellations made between one week and 48 hours prior will receive a 50% refund. No refund will be given for cancellations made within 48 hours of the reservation.",
//       ],
//     },
//     {
//       icon: <PoundSterling className="h-5 w-5" />,
//       title: "Deposits & Payment",
//       content: [
//         "For reservations of 8+ guests, a deposit of £50 per person is required at the time of booking.",
//         "This deposit must be authorised by the cardholder and will be deducted from your final bill.",
//         "A discretionary service charge of 10% will be added to your bill. This may increase for certain dates & months of the year.",
//         "All tips go to our team.",
//       ],
//     },
//     {
//       icon: <AlertTriangle className="h-5 w-5" />,
//       title: "Food Allergies & Safety",
//       content: [
//         "Please make any food allergies known to the team before the booking.",
//         "Diners with anaphylactic or severe food allergies must bring their own EpiPen and will be asked to sign a disclaimer on arrival.",
//         "Your safety is our priority - please communicate all dietary requirements in advance.",
//       ],
//     },
//     {
//       icon: <Calendar className="h-5 w-5" />,
//       title: "Atmosphere & Environment",
//       content: [
//         "As the evening progresses, the music will transition through different vibes, gradually getting louder and more energetic.",
//         "The lighting will gradually dim, creating a dynamic ambiance that evolves with the mood of the event.",
//         "This event may include dynamic lighting effects, including flashing or strobe-like transitions.",
//         "Individuals with epilepsy or light sensitivity are advised to take necessary precautions, as these effects could potentially trigger seizures or other adverse reactions.",
//       ],
//     },
//     {
//       icon: <CreditCard className="h-5 w-5" />,
//       title: "Entry Requirements",
//       content: [
//         "If guests appear intoxicated, demonstrate anti-social behaviour and do not adhere to our dress-code, you will be refused entry and your deposit will be non-refundable.",
//         "Entry is at the discretion of Security and they have the right to refuse entry at any point, regardless of whether a deposit has been paid.",
//         "Smart and elegant dress code applies - no hoodies, caps, tracksuits, gym leggings, casual shorts, flip flops or beach sliders.",
//         "Gentlemen are kindly asked to avoid wearing sandals but are welcome to wear smart shorts until 7pm.",
//       ],
//     },
//   ];

//   return (
//     <section className="relative w-full bg-white py-6 md:py-14">
//       <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
//         {/* Header Section */}
//         <div className="mb-12 text-center md:mb-16 lg:mb-20">
//           <p className="mb-4 text-lg font-light tracking-widest text-[#095241] opacity-70 md:text-xl">
//             POLICIES & GUIDELINES
//           </p>
//           <h1 className="text-3xl font-normal uppercase leading-tight text-[#095241] md:text-5xl lg:text-6xl xl:text-7xl">
//             Terms &{" "}
//             <span className="relative">
//               Conditions
//               <div className="absolute -bottom-2 left-0 h-1 w-full bg-[#095241]/30" />
//             </span>
//           </h1>
//           <div className="mx-auto mt-6 h-1 w-24 bg-gradient-to-r from-transparent via-[#095241] to-transparent opacity-30" />
//           <p className="mx-auto mt-6 max-w-2xl text-base font-[400] leading-relaxed text-[#095241]/70 md:text-lg">
//             Please read these terms and conditions carefully. By making a
//             reservation, you acknowledge and agree to comply with all policies
//             outlined below.
//           </p>
//         </div>

//         {/* Terms Sections */}
//         <div className="space-y-4">
//           {termsData.map((section, index) => (
//             <div
//               key={index}
//               className="group overflow-hidden rounded-xl border border-[#095241]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
//             >
//               <button
//                 onClick={() => toggleSection(index)}
//                 className="w-full px-6 py-6 text-left transition-colors duration-300 hover:bg-[#095241]/5 focus:outline-none focus:ring-2 focus:ring-[#095241]/20"
//               >
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center space-x-4">
//                     <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#095241]/10 text-[#095241] transition-colors duration-300 group-hover:bg-[#095241]/20">
//                       {section.icon}
//                     </div>
//                     <h3 className="text-lg font-medium text-[#095241] md:text-xl">
//                       {section.title}
//                     </h3>
//                   </div>
//                   <div
//                     className="ml-4 flex-shrink-0 transition-transform duration-300"
//                     style={{
//                       transform:
//                         openSection === index
//                           ? "rotate(180deg)"
//                           : "rotate(0deg)",
//                     }}
//                   >
//                     {openSection === index ? (
//                       <ChevronUp className="h-5 w-5 text-[#095241]" />
//                     ) : (
//                       <ChevronDown className="h-5 w-5 text-[#095241]" />
//                     )}
//                   </div>
//                 </div>
//               </button>

//               <div
//                 className="overflow-hidden transition-all duration-300 ease-in-out"
//                 style={{
//                   maxHeight: openSection === index ? "1000px" : "0px",
//                   opacity: openSection === index ? 1 : 0,
//                 }}
//               >
//                 <div className="px-6 pb-6">
//                   <div className="ml-14 space-y-4">
//                     {section.content.map((paragraph, pIndex) => (
//                       <p
//                         key={pIndex}
//                         className="text-base font-[400] leading-relaxed text-[#095241]/70 md:text-lg"
//                       >
//                         {paragraph}
//                       </p>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Important Notice Section */}
//         <div className="mt-16 lg:mt-20">
//           <div className="rounded-xl border border-[#095241]/20 bg-gradient-to-br from-[#095241]/5 to-[#095241]/10 p-8">
//             <div className="flex items-start space-x-4">
//               <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#095241]/20">
//                 <FileText className="h-5 w-5 text-[#095241]" />
//               </div>
//               <div>
//                 <h3 className="mb-4 text-2xl font-medium text-[#095241] md:text-3xl">
//                   Important Notice
//                 </h3>
//                 <p className="text-base font-[400] leading-relaxed text-[#095241]/70 md:text-lg">
//                   These terms and conditions are subject to change without prior
//                   notice. By making a reservation with SDK Bars, you acknowledge
//                   that you have read, understood, and agree to be bound by these
//                   terms and conditions. If you have any questions or concerns,
//                   please contact our team before your visit.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TermsConditions;

"use client";
import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Users,
  CreditCard,
  AlertTriangle,
  XCircle,
  Calendar,
  FileText,
  Wine,
  PoundSterling,
} from "lucide-react";

export default function TermsConditions() {
  const [openSection, setOpenSection] = useState<number | null>(null);

  const toggleSection = (index: number) => {
    setOpenSection(openSection === index ? null : index);
  };

  const termsData = [
    {
      icon: <Users className="h-5 w-5" />,
      title: "Dining Table Reservations",
      content: [
        "On busy peak times we may have to limit table sizes to ensure we can serve the freshest food with the best possible hospitality to all of our guests.",
        "If you are running late for your booking, please be aware we can hold your table for 15 minutes maximum and this may be taken off your time allocation. Please contact our reservations team so appropriate action can be taken by management.",
        "Tables for dining and bookings of 4 and under have a time allocation of 90 minutes, for parties exceeding 4 the allocation will be 120 minutes.",
        "Tables of 6+ guests will be assigned across a number of tables next to each other.",
        "For reservations of 8+ guests, to ensure smooth and timely service, guests are required to order from a set menu. Set menu selections must be confirmed in advance.",
        "On busy peak times we may have to limit table sizes, we do this to ensure we are able to serve the freshest food with the best possible hospitality to all of our guests.",
        "If you are running late for your booking, please be aware we can hold your table for 15 minutes maximum and this may be taken off your time allocation on the table. Please ensure you contact our reservations team so that the appropriate action can be taken by management.  ",
        "Tables for dining and bookings of 4 and under have a time allocation of 90 minutes, for parties exceeding 4 the allocation will be 120 minutes.",
        "We kindly ask that any reservation cancellations be made at least 24 hours in advance. For late cancellations or no-shows, a charge of £20 per person will be applied to the card on file. By confirming your reservation, you agree to these terms, and any chargeback attempts related to these fees will be actively disputed.",
        "Tables of 6+ guests will be assigned across a number of tables next to each other. ",
        "For reservations of 8+ guests, to ensure a smooth and timely service, guests are required to pre order. This allows our kitchen and service teams to deliver the best possible experience for your group. Please note that pre orders must be confirmed in advance.",
        "As the evening progresses, the music will transition through different vibes, gradually getting louder and more energetic. Similarly, the lighting will gradually dim, creating a dynamic ambiance that evolves with the mood of the event.",
        "Please note: This event may include dynamic lighting effects, including flashing or strobe-like transitions. Individuals with epilepsy or light sensitivity are advised to take necessary precautions, as these effects could potentially trigger seizures or other adverse reactions. Your safety and comfort are important to us.",
        
      ],
    },
    {
      icon: <Wine className="h-5 w-5" />,
      title: "Bottle Service",
      content: [
        "Please be aware that if you do not arrive within 30 minutes of your booking your deposit will be forfeit and your table may be re-sold.",
        "If you have reached your allocated minimum spend and paid your bill in full and do not spend any further monies, management reserve the right to re-sell and or re-locate your table.",
        "No guest(s) will be permitted entry and or allowed to place a drinks order until the person whom has booked/paid for the table is present.",
        "If you have booked a booth for a designated number of guests and there is an increase within this number upon arrival, your minimum spend will be increased by £50 per head.",
        "Please be aware that if you arrive with more males in your party than what has been agreed and stipulated upon confirmation of your booking your party may well be refused entry due to security protocol.",
        "Whilst we endeavour to provide the best experience for you, please be advised that the number of guests up to which your table can seat is a guideline.",
        "A deposit will be required to secure your table. Please note deposits are non-refundable, but are transferable to another date.",
        "If you have paid your deposit or full amount of your minimum spend by debit card please ensure that you have this card to hand upon arrival. This is to ensure that fraudulent transactions do not take place. If this is not possible, your payment will be refunded and your booking cancelled.",
        "To help us maintain our high standard of customer service, we require all customers to pre-order one bottle from our menu. The selected bottle will be served to you and your guests upon arrival and will be charged to your final bill.",
        "Guests may be subject to an entry fee of which is subject to vary depending upon the date & event in question.",
        "A valid copy of your ID may be requested (Drivers Licence or Passport) for our records. This will be used solely for the purpose of crime prevention.",
        "If guests appear intoxicated, demonstrate anti-social behaviour and do not adhere to our dress-code you will be refused entry and your deposit will be non-refundable. Entry is at the discretion of Security and they have the right to refuse entry at any point, regardless of whether a deposit has been paid.",
        "Please note that a discretionary service charge of 12.5% will be added to your bill. This may increase for certain dates & months of the year. All tips go to our team.",
      ],
    },
    {
      icon: <XCircle className="h-5 w-5" />,
      title: "Cancellation Policy",
      content: [
        "We kindly ask that any reservation cancellations be made at least 24 hours in advance. For late cancellations or no-shows, a charge of £20 per person will be applied to the card on file.",
        "By confirming your reservation, you agree to these terms, and any chargeback attempts related to these fees will be actively disputed.",
        "Cancellations made within 24 hours prior will receive a full refund. No refund will be given for cancellations made within 24 hours of the reservation.",
        "For 8+ guests: Cancellations made at least one week before the reservation date will receive a full refund. Cancellations made between one week and 48 hours prior will receive a 50% refund. No refund will be given for cancellations made within 48 hours of the reservation.",
        "Cancellations made within 24 hours prior will receive a full refund. No refund will be given for cancellations made within 24 hours of the reservation.",
        "Cancellations made at least one week before the reservation date for 9+ guests will receive a full refund. Cancellations made between one week and 48 hours prior will receive a 50% refund. No refund will be given for cancellations made within 48 hours of the reservation.",
      ],
    },
    {
      icon: <PoundSterling className="h-5 w-5" />,
      title: "Deposits & Payment",
      content: [
        "For reservations of 8+ guests, a deposit of £50 per person is required at the time of booking.",
        "This deposit must be authorised by the cardholder and will be deducted from your final bill.",
        "A discretionary service charge of 10% will be added to your bill. This may increase for certain dates & months of the year.",
        "All tips go to our team.",
        "For reservations of 9+ guests, a deposit of £100 is required at the time of booking. This deposit must be authorised by the cardholder and will be deducted from your final bill.",
      ],
    },
    {
      icon: <AlertTriangle className="h-5 w-5" />,
      title: "Food Allergies & Safety",
      content: [
        "Please make any food allergies known to the team before the booking.",
        "Diners with anaphylactic or severe food allergies must bring their own EpiPen and will be asked to sign a disclaimer on arrival.",
        "Your safety is our priority - please communicate all dietary requirements in advance.",
        "Please make any food allergies known to the team before the booking and also be aware that diners with anaphylactic or severe food allergies must bring their own EpiPen.",
      ],
    },
    {
      icon: <Calendar className="h-5 w-5" />,
      title: "Atmosphere & Environment",
      content: [
        "As the evening progresses, the music will transition through different vibes, gradually getting louder and more energetic.",
        "The lighting will gradually dim, creating a dynamic ambiance that evolves with the mood of the event.",
        "This event may include dynamic lighting effects, including flashing or strobe-like transitions.",
        "Individuals with epilepsy or light sensitivity are advised to take necessary precautions, as these effects could potentially trigger seizures or other adverse reactions.",
      ],
    },
    {
      icon: <CreditCard className="h-5 w-5" />,
      title: "Entry Requirements",
      content: [
        "If guests appear intoxicated, demonstrate anti-social behaviour and do not adhere to our dress-code, you will be refused entry and your deposit will be non-refundable.",
        "Entry is at the discretion of Security and they have the right to refuse entry at any point, regardless of whether a deposit has been paid.",
        "Smart and elegant dress code applies - no hoodies, caps, tracksuits, gym leggings, casual shorts, flip flops or beach sliders.",
        "Gentlemen are kindly asked to avoid wearing sandals but are welcome to wear smart shorts until 7pm.",
        "If guests appear intoxicated, demonstrate anti-social behaviour and do not adhere to our dress-code you will be refused entry and your deposit will be non-refundable.",
        "Entry is at the discretion of Security and they have the right to refuse entry at any point, regardless of whether a deposit has been paid.",
      ],
    },
  ];

  return (
    <section className="relative w-full bg-white py-6 md:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-12 text-center md:mb-16 lg:mb-20">
          <p className="mb-4 text-lg font-light tracking-widest text-[#095241] opacity-70 md:text-xl">
            POLICIES & GUIDELINES
          </p>
          <h1 className="text-3xl font-normal uppercase leading-tight text-[#095241] md:text-5xl lg:text-6xl xl:text-7xl">
            Terms &{" "}
            <span className="relative">
              Conditions
              <div className="absolute -bottom-2 left-0 h-1 w-full bg-[#095241]/30" />
            </span>
          </h1>
          <div className="mx-auto mt-6 h-1 w-24 bg-gradient-to-r from-transparent via-[#095241] to-transparent opacity-30" />
          <p className="mx-auto mt-6 max-w-2xl text-base font-[400] leading-relaxed text-[#095241]/70 md:text-lg">
            Please read these terms and conditions carefully. By making a
            reservation, you acknowledge and agree to comply with all policies
            outlined below.
          </p>
        </div>

        {/* Terms Sections */}
        <div className="space-y-4">
          {termsData.map((section, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-xl border border-[#095241]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <button
                onClick={() => toggleSection(index)}
                className="w-full px-6 py-6 text-left transition-colors duration-300 hover:bg-[#095241]/5 focus:outline-none focus:ring-2 focus:ring-[#095241]/20"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#095241]/10 text-[#095241] transition-colors duration-300 group-hover:bg-[#095241]/20">
                      {section.icon}
                    </div>
                    <h3 className="text-lg font-medium text-[#095241] md:text-xl">
                      {section.title}
                    </h3>
                  </div>
                  <div
                    className="ml-4 flex-shrink-0 transition-transform duration-300"
                    style={{
                      transform:
                        openSection === index
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                    }}
                  >
                    {openSection === index ? (
                      <ChevronUp className="h-5 w-5 text-[#095241]" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-[#095241]" />
                    )}
                  </div>
                </div>
              </button>

              <div
                className="overflow-hidden transition-all duration-500 ease-in-out"
                style={{
                  maxHeight: openSection === index ? "2500px" : "0px",
                  opacity: openSection === index ? 1 : 0,
                }}
              >
                <div className="px-6 pb-6">
                  <div className="ml-14 space-y-4">
                    {section.content.map((paragraph, pIndex) => (
                      <div key={pIndex} className="flex items-start space-x-3">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#095241]/40" />
                        <p className="text-base font-[400] leading-relaxed text-[#095241]/70 md:text-lg">
                          {paragraph}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Important Notice Section */}
        <div className="mt-16 lg:mt-20">
          <div className="rounded-xl border border-[#095241]/20 bg-gradient-to-br from-[#095241]/5 to-[#095241]/10 p-8">
            <div className="flex items-start space-x-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#095241]/20">
                <FileText className="h-5 w-5 text-[#095241]" />
              </div>
              <div>
                <h3 className="mb-4 text-2xl font-medium text-[#095241] md:text-3xl">
                  Important Notice
                </h3>
                <p className="text-base font-[400] leading-relaxed text-[#095241]/70 md:text-lg">
                  These terms and conditions are subject to change without prior
                  notice. By making a reservation with SDK Bars, you acknowledge
                  that you have read, understood, and agree to be bound by these
                  terms and conditions. If you have any questions or concerns,
                  please contact our team before your visit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
