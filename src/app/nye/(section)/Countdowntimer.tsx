// "use client";

// import { useState, useEffect } from "react";

// interface TimeLeft {
//   days: number;
//   hours: number;
//   minutes: number;
//   seconds: number;
// }

// export const CountdownTimer = () => {
//   const [timeLeft, setTimeLeft] = useState<TimeLeft>({
//     days: 0,
//     hours: 0,
//     minutes: 0,
//     seconds: 0,
//   });

//   useEffect(() => {
//     const targetDate = new Date("2025-12-31T21:00:00");

//     const calculateTimeLeft = () => {
//       const now = new Date();
//       const difference = targetDate.getTime() - now.getTime();

//       if (difference > 0) {
//         setTimeLeft({
//           days: Math.floor(difference / (1000 * 60 * 60 * 24)),
//           hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
//           minutes: Math.floor((difference / 1000 / 60) % 60),
//           seconds: Math.floor((difference / 1000) % 60),
//         });
//       }
//     };

//     calculateTimeLeft();
//     const timer = setInterval(calculateTimeLeft, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   const TimeBlock = ({ value, label }: { value: number; label: string }) => (
//     <div className="flex flex-col items-center">
//       <div className="bg-[#111111] border border-[#f5d67b]/30 rounded-xl px-4 py-3 md:px-6 md:py-4 min-w-[70px] md:min-w-[90px]">
//         <span className="text-3xl md:text-5xl font-bold text-[#f5d67b]">
//           {value.toString().padStart(2, "0")}
//         </span>
//       </div>
//       <span className="text-xs md:text-sm text-[#f2f2f2]/60 mt-2 uppercase tracking-wider">
//         {label}
//       </span>
//     </div>
//   );

//   return (
//     <div className="flex gap-3 md:gap-6 justify-center">
//       <TimeBlock value={timeLeft.days} label="Days" />
//           <span className="text-3xl md:text-5xl font-bold text-[#f5d67b]">:</span>

//       <TimeBlock value={timeLeft.hours} label="Hours" />
//           <span className="text-3xl md:text-5xl font-bold text-[#f5d67b]">:</span>

//       <TimeBlock value={timeLeft.minutes} label="Minutes" />
//           <span className="text-3xl md:text-5xl font-bold text-[#f5d67b]">:</span>

//       <TimeBlock value={timeLeft.seconds} label="Seconds" />
//     </div>
//   );
// };

"use client";

import { useState, useEffect } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date("2025-12-31T21:00:00");

    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeBlock = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="bg-[#111111] border border-[#f5d67b]/30 rounded-xl px-4 py-3 md:px-6 md:py-4 min-w-[70px] md:min-w-[90px]">
        <span className="text-3xl md:text-5xl font-bold text-[#f5d67b]">
          {value.toString().padStart(2, "0")}
        </span>
      </div>
      <span className="text-xs md:text-sm text-[#f2f2f2]/60 mt-2 uppercase tracking-wider">
        {label}
      </span>
    </div>
  );

  return (
    <div className="flex gap-3 md:gap-6 justify-center">
      <TimeBlock value={timeLeft.days} label="Days" />
          <span className="text-3xl md:text-5xl font-bold text-[#f5d67b]">:</span>

      <TimeBlock value={timeLeft.hours} label="Hours" />
          <span className="text-3xl md:text-5xl font-bold text-[#f5d67b]">:</span>

      <TimeBlock value={timeLeft.minutes} label="Minutes" />
          <span className="text-3xl md:text-5xl font-bold text-[#f5d67b]">:</span>

      <TimeBlock value={timeLeft.seconds} label="Seconds" />
    </div>
  );
};