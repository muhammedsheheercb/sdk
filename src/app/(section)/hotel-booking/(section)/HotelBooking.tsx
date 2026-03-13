// import { Button } from "@/components/ui/button";
// import React from "react";
// import { Building2, MapPin, ExternalLink } from "lucide-react";
// import Link from "next/link";

// const MobileHotelBooking: React.FC = () => {
//   const hotels = [
//     {
//       name: "The Lowry Hotel",
//       level: "5★",
//       img: "/images/hotel/1.webp",
//       bookingUrl: "https://www.booking.com/Share-LyfPa7",
//       distance: "5min Walk - 1min taxi",
//     },
//     {
//       name: "Maldron Hotel Manchester Cathedral Quarter",
//       level: "4★",
//       img: "/images/hotel/2.webp",
//       bookingUrl: "https://www.booking.com/Share-IamEmCJ",
//       distance: "3min walk",
//     },
//     {
//       name: "CitySuites Aparthotel",
//       level: "4★",
//       img: "/images/hotel/3.webp",
//       bookingUrl: "https://www.booking.com/Share-9OLgsR",
//       distance: "1min walk",
//     },
//     {
//       name: "Hilton Manchester Deansgate",
//       level: "4★",
//       img: "/images/hotel/4.webp",
//       bookingUrl: "https://www.booking.com/Share-P6pHEW0",
//       distance: "5min Uber",
//     },
//     {
//       name: "Dakota Manchester",
//       level: "4★",
//       img: "/images/hotel/5.webp",
//       bookingUrl: "https://www.booking.com/Share-UZG0mv0",
//       distance: "5min Taxi",
//     },
//     {
//       name: "YOTEL Manchester Deansgate",
//       level: "4★",
//       img: "/images/hotel/6.webp",
//       bookingUrl:
//         "https://www.booking.com/searchresults.en-gb.html?ss=YOTEL+Manchester+Deansgate%2C+Manchester%2C+Greater+Manchester%2C+United+Kingdom&ssne=Manchester&ssne_untouched=Manchester&highlighted_hotels=4314556&efdco=1&label=gog235jc-1FCAsoUEIRZGFrb3RhLW1hbmNoZXN0ZXJIM1gDaFCIAQGYAQm4ARfIAQzYAQHoAQH4AQOIAgGoAgO4AonxvsMGwAIB0gIkNmQ2NzZlYWMtZmJlZi00MDA4LTk0MmMtYjVhMjA5YmFjZTAz2AIF4AIB&sid=923055b51a3773dcbbfe1550b5252445&aid=356980&lang=en-gb&sb=1&src_elem=sb&src=searchresults&dest_id=6280914&dest_type=hotel&place_id=hotel%2F6280914&ac_position=0&ac_click_type=b&ac_langcode=en&ac_suggestion_list_length=1&search_selected=true&search_pageview_id=fd9a47a84394500ba91f322ef9949026&ac_meta=GiBmZDlhNDdhODQzOTQ1MDBiYTkxZjMyMmVmOTk0OTAyNiAAKAEyAmVuOhpZT1RFTCBNYW5jaGVzdGVyIERlYW5zZ2F0ZUAASgBQAA%3D%3D&group_adults=2&no_rooms=1&group_children=0",
//       distance: "10min walk - 2min uber",
//     },
//     {
//       name: "Manchester Marriott Hotel Piccadilly",
//       level: "4★",
//       img: "/images/hotel/7.webp",
//       bookingUrl:
//         "https://www.booking.com/searchresults.en-gb.html?ss=Manchester+Marriott+Hotel+Piccadilly%2C+Manchester%2C+Greater+Manchester%2C+United+Kingdom&ssne=Manchester&ssne_untouched=Manchester&highlighted_hotels=4314556&efdco=1&label=gog235jc-1FCAsoUEIRZGFrb3RhLW1hbmNoZXN0ZXJIM1gDaFCIAQGYAQm4ARfIAQzYAQHoAQH4AQOIAgGoAgO4AonxvsMGwAIB0gIkNmQ2NzZlYWMtZmJlZi00MDA4LTk0MmMtYjVhMjA5YmFjZTAz2AIF4AIB&sid=923055b51a3773dcbbfe1550b5252445&aid=356980&lang=en-gb&sb=1&src_elem=sb&src=searchresults&dest_id=34767&dest_type=hotel&place_id=hotel%2F34767&ac_position=0&ac_click_type=b&ac_langcode=en&ac_suggestion_list_length=2&search_selected=true&search_pageview_id=afc9af40d7ac0a1c66496c3c90b42642&ac_meta=GiBhZmM5YWY0MGQ3YWMwYTFjNjY0OTZjM2M5MGI0MjY0MiAAKAEyAmVuOiRNYW5jaGVzdGVyIE1hcnJpb3R0IEhvdGVsIFBpY2NhZGlsbHlAAEoAUAA%3D&group_adults=2&no_rooms=1&group_children=0",
//       distance: "City Centre",
//     },
//     {
//       name: "Maldron Hotel Manchester City Centre",
//       level: "4★",
//       img: "/images/hotel/8.webp",
//       bookingUrl: "https://www.booking.com/Share-8OFpBF4",
//       distance: "3min walk",
//     },
//     {
//       name: "Treehouse Manchester",
//       level: "4★",
//       img: "/images/hotel/9.webp",
//       bookingUrl:
//         "https://www.booking.com/searchresults.en-gb.html?ss=Treehouse+Manchester&ssne=Manchester&ssne_untouched=Manchester&highlighted_hotels=7341098&efdco=1&label=gog235jc-122AEB2AIB&sid=923055b51a3773dcbbfe1550b5252445&aid=356980&lang=en-gb&sb=1&src_elem=sb&src=searchresults&dest_id=36886&dest_type=hotel&place_id=hotel%2F36886&ac_position=0&ac_click_type=b&ac_langcode=en&ac_suggestion_list_length=1&search_selected=true&search_pageview_id=c6ac7a38488801cebd21f866c9375a79&ac_meta=GiBjNmFjN2EzODQ4ODgwMWNlYmQyMWY4NjZjOTM3NWE3OSAAKAEyAmVuOhRUcmVlaG91c2UgTWFuY2hlc3RlckAASgBQAA%3D%3D&group_adults=2&no_rooms=1&group_children=0",
//       distance: "2mins walk",
//     },
//     {
//       name: "The Edwardian Manchester, A Radisson Collection Hotel",
//       level: "5★",
//       img: "/images/hotel/10.webp",
//       bookingUrl: "https://www.booking.com/Share-pwqHuTV",
//       distance: "5mins in Uber",
//     },
//     {
//       name: "Premier Inn - Spinningfields",
//       level: "3★",
//       img: "/images/hotel/11.webp",
//       bookingUrl:
//         "https://www.premierinn.com/gb/en/hotels/england/greater-manchester/salford/manchester-city-centre-west.html",
//       distance: "3mins in Uber",
//     },
//     {
//       name: "Premier Inn - Deansgate",
//       level: "3★",
//       img: "/images/hotel/12.webp",
//       bookingUrl:
//         "https://www.premierinn.com/gb/en/hotels/england/greater-manchester/salford/manchester-city-centre-arenaprintworks.html?ARRdd=10&ARRmm=07&ARRyyyy=2025&NIGHTS=1&ROOMS=1&ADULT1=1&CHILD1=0&COT1=0&INTTYP1=DB&BRAND=P",
//       distance: "1min walk",
//     },
//   ];

//   return (
//     <section className="relative w-full bg-white py-6 md:py-20 lg:py-20">
//       {/* Background Pattern */}
//       <div className="absolute inset-0 opacity-5">
//         <div
//           className="absolute inset-0"
//           style={{
//             backgroundImage: `radial-gradient(circle at 25% 25%, #095241 2px, transparent 2px),
//                            radial-gradient(circle at 75% 75%, #095241 1px, transparent 1px)`,
//             backgroundSize: "60px 60px, 40px 40px",
//           }}
//         ></div>
//       </div>

//       {/* Background Letters for larger screens */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <div className="absolute -left-20 top-1/2 hidden -translate-y-1/2 lg:block">
//           <span className="select-none text-[300px] font-bold text-[#095241]/5 xl:text-[400px]">
//             H
//           </span>
//         </div>
//         <div className="absolute -right-20 top-1/2 hidden -translate-y-1/2 lg:block">
//           <span className="select-none text-[300px] font-bold text-[#095241]/5 xl:text-[400px]">
//             M
//           </span>
//         </div>
//       </div>

//       <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="mb-8 text-center md:mb-12 lg:mb-16">
//           <p className="mb-4 text-sm font-light uppercase tracking-widest text-[#095241]/70 md:mb-6 md:text-base lg:text-lg">
//             ACCOMMODATION
//           </p>
//           <h2 className="mb-4 text-3xl font-bold uppercase leading-tight text-[#095241] sm:text-4xl md:mb-6 md:text-5xl lg:text-6xl xl:text-7xl">
//             Hotel
//             <br className="sm:hidden" />
//             <span className="relative ml-0 sm:ml-4">
//               Manchester
//               <div className="absolute bottom-0 left-0 mt-2 h-0.5 w-full bg-[#095241]/40 md:h-1"></div>
//             </span>
//           </h2>
//           <p className="mx-auto max-w-3xl px-4 text-base leading-relaxed text-gray-700 sm:px-0 md:text-lg lg:text-xl">
//             Discover Manchester&apos;s finest accommodations. From luxury hotels
//             to boutique stays, find the perfect base for your visit to this
//             vibrant city.
//           </p>
//         </div>

//         {/* Hotels Grid */}
//         <div className="mb-12 grid grid-cols-2 gap-4 sm:grid-cols-2 md:mb-16 md:gap-6 lg:grid-cols-3 lg:gap-8 xl:grid-cols-4">
//           {hotels.map((hotel, index) => (
//             <div
//               key={index}
//               className="group flex h-full flex-col rounded-2xl border border-[#095241]/20 bg-gradient-to-br from-[#095241] to-[#0a5d4a] p-4 shadow-lg transition-all duration-300 hover:scale-105 hover:transform hover:shadow-xl md:p-6"
//             >
//               {/* Hotel Icon */}
//               <div className="mb-3 flex justify-center md:mb-4">
//                 <div className="rounded-full bg-white/20 p-2 transition-colors group-hover:bg-white/30 md:p-3">
//                   <Building2 className="h-5 w-5 text-white md:h-6 md:w-6" />
//                 </div>
//               </div>

//               {/* Star Rating */}
//               <div className="mb-3 flex justify-end md:mb-4">
//                 <span className="rounded-full bg-white/20 px-2 py-1 text-xs font-medium text-white/90 md:text-sm">
//                   {hotel.level}
//                 </span>
//               </div>

//               {/* Hotel Name */}
//               <h3 className="mb-4 flex flex-grow items-center justify-center px-2 text-center text-sm font-medium leading-tight text-white md:mb-6 md:text-base lg:text-lg">
//                 {hotel.name}
//               </h3>

//               {/* Distance */}
//               <div className="mb-4 flex items-center justify-center text-white/80 md:mb-6">
//                 <MapPin className="mr-1 h-3 w-3 md:mr-2 md:h-4 md:w-4" />
//                 <span className="text-center text-xs md:text-sm">
//                   {hotel.distance}
//                 </span>
//               </div>

//               {/* Booking Button */}
//               <Link
//                 href={hotel.bookingUrl}
//                 target="_blank"
//                 className="block w-full"
//               >
//                 <Button className="flex w-full items-center justify-center gap-1 rounded-lg bg-white px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-[#095241] transition-all duration-300 hover:bg-gray-50 hover:shadow-lg group-hover:scale-105 md:gap-2 md:py-3 md:text-sm">
//                   Book Now
//                   <ExternalLink className="h-3 w-3 md:h-4 md:w-4" />
//                 </Button>
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default MobileHotelBooking;

import { Button } from "@/components/ui/button";
import React from "react";
import { Building2, MapPin, ExternalLink, Star } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const MobileHotelBooking: React.FC = () => {
  const hotels = [
    {
      name: "The Lowry Hotel",
      level: "5★",
      img: "/images/hotel/1.webp",
      bookingUrl: "https://www.booking.com/Share-LyfPa7",
      distance: "5min Walk - 1min taxi",
    },
    {
      name: "Maldron Hotel Manchester Cathedral Quarter",
      level: "4★",
      img: "/images/hotel/2.webp",
      bookingUrl: "https://www.booking.com/Share-IamEmCJ",
      distance: "3min walk",
    },
    {
      name: "CitySuites Aparthotel",
      level: "4★",
      img: "/images/hotel/3.webp",
      bookingUrl: "https://www.booking.com/Share-9OLgsR",
      distance: "1min walk",
    },
    {
      name: "Hilton Manchester Deansgate",
      level: "4★",
      img: "/images/hotel/4.webp",
      bookingUrl: "https://www.booking.com/Share-P6pHEW0",
      distance: "5min Uber",
    },
    {
      name: "Dakota Manchester",
      level: "4★",
      img: "/images/hotel/5.webp",
      bookingUrl: "https://www.booking.com/Share-UZG0mv0",
      distance: "5min Taxi",
    },
    {
      name: "YOTEL Manchester Deansgate",
      level: "4★",
      img: "/images/hotel/6.webp",
      bookingUrl:
        "https://www.booking.com/searchresults.en-gb.html?ss=YOTEL+Manchester+Deansgate%2C+Manchester%2C+Greater+Manchester%2C+United+Kingdom&ssne=Manchester&ssne_untouched=Manchester&highlighted_hotels=4314556&efdco=1&label=gog235jc-1FCAsoUEIRZGFrb3RhLW1hbmNoZXN0ZXJIM1gDaFCIAQGYAQm4ARfIAQzYAQHoAQH4AQOIAgGoAgO4AonxvsMGwAIB0gIkNmQ2NzZlYWMtZmJlZi00MDA4LTk0MmMtYjVhMjA5YmFjZTAz2AIF4AIB&sid=923055b51a3773dcbbfe1550b5252445&aid=356980&lang=en-gb&sb=1&src_elem=sb&src=searchresults&dest_id=6280914&dest_type=hotel&place_id=hotel%2F6280914&ac_position=0&ac_click_type=b&ac_langcode=en&ac_suggestion_list_length=1&search_selected=true&search_pageview_id=fd9a47a84394500ba91f322ef9949026&ac_meta=GiBmZDlhNDdhODQzOTQ1MDBiYTkxZjMyMmVmOTk0OTAyNiAAKAEyAmVuOhpZT1RFTCBNYW5jaGVzdGVyIERlYW5zZ2F0ZUAASgBQAA%3D%3D&group_adults=2&no_rooms=1&group_children=0",
      distance: "10min walk - 2min uber",
    },
    {
      name: "Manchester Marriott Hotel Piccadilly",
      level: "4★",
      img: "/images/hotel/7.webp",
      bookingUrl:
        "https://www.booking.com/searchresults.en-gb.html?ss=Manchester+Marriott+Hotel+Piccadilly%2C+Manchester%2C+Greater+Manchester%2C+United+Kingdom&ssne=Manchester&ssne_untouched=Manchester&highlighted_hotels=4314556&efdco=1&label=gog235jc-1FCAsoUEIRZGFrb3RhLW1hbmNoZXN0ZXJIM1gDaFCIAQGYAQm4ARfIAQzYAQHoAQH4AQOIAgGoAgO4AonxvsMGwAIB0gIkNmQ2NzZlYWMtZmJlZi00MDA4LTk0MmMtYjVhMjA5YmFjZTAz2AIF4AIB&sid=923055b51a3773dcbbfe1550b5252445&aid=356980&lang=en-gb&sb=1&src_elem=sb&src=searchresults&dest_id=34767&dest_type=hotel&place_id=hotel%2F34767&ac_position=0&ac_click_type=b&ac_langcode=en&ac_suggestion_list_length=2&search_selected=true&search_pageview_id=afc9af40d7ac0a1c66496c3c90b42642&ac_meta=GiBhZmM5YWY0MGQ3YWMwYTFjNjY0OTZjM2M5MGI0MjY0MiAAKAEyAmVuOiRNYW5jaGVzdGVyIE1hcnJpb3R0IEhvdGVsIFBpY2NhZGlsbHlAAEoAUAA%3D&group_adults=2&no_rooms=1&group_children=0",
      distance: "City Centre",
    },
    {
      name: "Maldron Hotel Manchester City Centre",
      level: "4★",
      img: "/images/hotel/8.webp",
      bookingUrl: "https://www.booking.com/Share-8OFpBF4",
      distance: "3min walk",
    },
    {
      name: "Treehouse Manchester",
      level: "4★",
      img: "/images/hotel/9.webp",
      bookingUrl:
        "https://www.booking.com/searchresults.en-gb.html?ss=Treehouse+Manchester&ssne=Manchester&ssne_untouched=Manchester&highlighted_hotels=7341098&efdco=1&label=gog235jc-122AEB2AIB&sid=923055b51a3773dcbbfe1550b5252445&aid=356980&lang=en-gb&sb=1&src_elem=sb&src=searchresults&dest_id=36886&dest_type=hotel&place_id=hotel%2F36886&ac_position=0&ac_click_type=b&ac_langcode=en&ac_suggestion_list_length=1&search_selected=true&search_pageview_id=c6ac7a38488801cebd21f866c9375a79&ac_meta=GiBjNmFjN2EzODQ4ODgwMWNlYmQyMWY4NjZjOTM3NWE3OSAAKAEyAmVuOhRUcmVlaG91c2UgTWFuY2hlc3RlckAASgBQAA%3D%3D&group_adults=2&no_rooms=1&group_children=0",
      distance: "2mins walk",
    },
    {
      name: "The Edwardian Manchester, A Radisson Collection Hotel",
      level: "5★",
      img: "/images/hotel/10.webp",
      bookingUrl: "https://www.booking.com/Share-pwqHuTV",
      distance: "5mins in Uber",
    },
    {
      name: "Premier Inn - Spinningfields",
      level: "3★",
      img: "/images/hotel/11.webp",
      bookingUrl:
        "https://www.premierinn.com/gb/en/hotels/england/greater-manchester/salford/manchester-city-centre-west.html",
      distance: "3mins in Uber",
    },
    {
      name: "Premier Inn - Deansgate",
      level: "3★",
      img: "/images/hotel/12.webp",
      bookingUrl:
        "https://www.premierinn.com/gb/en/hotels/england/greater-manchester/salford/manchester-city-centre-arenaprintworks.html?ARRdd=10&ARRmm=07&ARRyyyy=2025&NIGHTS=1&ROOMS=1&ADULT1=1&CHILD1=0&COT1=0&INTTYP1=DB&BRAND=P",
      distance: "1min walk",
    },
  ];

  return (
    <section className="relative w-full bg-white py-6 md:py-20 lg:py-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, #095241 2px, transparent 2px),
                           radial-gradient(circle at 75% 75%, #095241 1px, transparent 1px)`,
            backgroundSize: "60px 60px, 40px 40px",
          }}
        ></div>
      </div>

      {/* Background Letters for larger screens */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-1/2 hidden -translate-y-1/2 lg:block">
          <span className="select-none text-[300px] font-bold text-[#095241]/5 xl:text-[400px]">
            H
          </span>
        </div>
        <div className="absolute -right-20 top-1/2 hidden -translate-y-1/2 lg:block">
          <span className="select-none text-[300px] font-bold text-[#095241]/5 xl:text-[400px]">
            M
          </span>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-center md:mb-12 lg:mb-16">
          <p className="mb-4 text-sm font-light uppercase tracking-widest text-[#095241]/70 md:mb-6 md:text-base lg:text-lg">
            ACCOMMODATION
          </p>
          <h2 className="mb-4 text-3xl font-bold uppercase leading-tight text-[#095241] sm:text-4xl md:mb-6 md:text-5xl lg:text-6xl xl:text-7xl">
            Hotel
            <br className="sm:hidden" />
            <span className="relative ml-0 sm:ml-4">
              Manchester
              <div className="absolute bottom-0 left-0 mt-2 h-0.5 w-full bg-[#095241]/40 md:h-1"></div>
            </span>
          </h2>
          <p className="mx-auto max-w-3xl px-4 text-base leading-relaxed text-gray-700 sm:px-0 md:text-lg lg:text-xl">
            Discover Manchester&apos;s finest accommodations. From luxury hotels
            to boutique stays, find the perfect base for your visit to this
            vibrant city.
          </p>
        </div>

        {/* Hotels Grid */}
        <div className="mb-12 grid grid-cols-2 gap-4 sm:grid-cols-2 md:mb-16 md:gap-6 lg:grid-cols-3 lg:gap-8 xl:grid-cols-4">
          {hotels.map((hotel, index) => (
            <div
              key={index}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl"
            >
              {/* Hotel Image */}
              <div className="relative h-48 overflow-hidden md:h-52 lg:h-56">
                <Image
                  src={hotel.img}
                  alt={hotel.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90" />

                {/* Star Rating Badge */}
                <div className="absolute right-3 top-3">
                  <div className="flex items-center space-x-1 rounded-full bg-white/95 px-3 py-1.5 backdrop-blur-sm">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-semibold text-gray-800">
                      {hotel.level.replace("★", "")}
                    </span>
                  </div>
                </div>

                {/* Quick Distance Badge */}
                <div className="absolute bottom-3 left-3">
                  <div className="flex items-center space-x-1 rounded-full bg-[#095241]/90 px-3 py-1.5 backdrop-blur-sm">
                    <MapPin className="h-3 w-3 text-white" />
                    <span className="text-xs font-medium text-white">
                      {hotel.distance}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="flex flex-grow flex-col p-4 md:p-5">
                {/* Hotel Name */}
                <h3 className="mb-3 flex-grow text-center text-base font-semibold leading-tight text-gray-800 md:text-lg">
                  {hotel.name}
                </h3>

                {/* Features Row */}
                <div className="mb-4 flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Building2 className="h-4 w-4 text-[#095241]" />
                    <span>Hotel</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4 text-[#095241]" />
                    <span className="text-xs">Manchester</span>
                  </div>
                </div>

                {/* Booking Button */}
                <Link
                  href={hotel.bookingUrl}
                  target="_blank"
                  className="relative z-10 block w-full"
                >
                  <Button className="group/btn flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#095241] to-[#0a5d4a] px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:from-[#0a5d4a] hover:to-[#095241] hover:shadow-lg">
                    <span>Book Now</span>
                    <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                  </Button>
                </Link>
              </div>

              {/* Hover Effect Border */}
              <div className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-transparent transition-colors duration-300 group-hover:border-[#095241]/20" />
            </div>
          ))}
        </div>

        {/* Bottom Call-to-Action */}
        {/* <div className="text-center">
          <div className="mx-auto max-w-2xl rounded-2xl bg-gradient-to-r from-[#095241]/5 to-[#0a5d4a]/5 p-8 md:p-10">
            <Building2 className="mx-auto mb-4 h-12 w-12 text-[#095241]" />
            <h3 className="mb-3 text-2xl font-bold text-[#095241] md:text-3xl">
              Need Help Choosing?
            </h3>
            <p className="mb-6 text-gray-600 md:text-lg">
              Our concierge team can help you find the perfect accommodation
              based on your preferences and budget.
            </p>
            <Button className="bg-[#095241] px-8 py-3 text-white transition-all duration-300 hover:bg-[#0a5d4a] hover:shadow-lg">
              Contact Concierge
            </Button>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default MobileHotelBooking;
