import { useState } from "react";
import { motion } from "framer-motion";
const logos = [
  { name: "LinkedIn", url: "https://logo.clearbit.com/linkedin.com" },
  { name: "Naukri.com", url: "https://logo.clearbit.com/naukri.com" },
  { name: "Indeed", url: "https://logo.clearbit.com/indeed.com" },
  { name: "AngelList", url: "https://logo.clearbit.com/angellist.com" },
  { name: "Instahyre", url: "https://logo.clearbit.com/instahyre.com" },
  { name: "Wellfound", url: "https://logo.clearbit.com/wellfound.com" },
  { name: "IIMJobs", url: "https://logo.clearbit.com/iimjobs.com" },
  { name: "Glassdoor", url: "https://logo.clearbit.com/glassdoor.com" },
  { name: "Monster India", url: "https://logo.clearbit.com/monsterindia.com" },
  { name: "Cutshort", url: "https://logo.clearbit.com/cutshort.io" }
];

export default function LogoSlider() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="py-24 bg-gradient-to-b from-white to-blue-50/30 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 mb-16 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Post Once, <span className="text-[#4F46E5]">Reach Everywhere</span>
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto font-medium">
          RecruiterAI automatically syncs your job postings across all major platforms
        </p>
      </div>

      <div className="relative w-full">
        {/* Decorative background element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-32 bg-blue-100/20 blur-3xl rounded-full -z-10"></div>

        {/* Gradients to fade edges */}
        <div className="absolute left-0 top-0 w-32 md:w-48 h-full bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="absolute right-0 top-0 w-32 md:w-48 h-full bg-gradient-to-l from-white to-transparent z-10"></div>

        <div className="flex overflow-hidden">
          <motion.div
            className="flex w-max"
            animate={isPaused ? { x: undefined } : { x: ["-50%", "0%"] }}
            transition={{
              ease: "linear",
              duration: 30,
              repeat: Infinity
            }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Double the logos for seamless loop */}
            {[...logos, ...logos].map((logo, index) => (
              <motion.div
                key={index}
                whileHover={{
                  scale: 1.15,
                  transition: { duration: 0.3 }
                }}
                className="px-8 md:px-12 min-w-[160px] md:min-w-[220px] h-20 md:h-24 flex items-center justify-center cursor-pointer group/word"
              >
                <div className="relative w-full flex items-center justify-center">
                  <span className="text-2xl md:text-3xl font-black text-gray-400 group-hover/word:text-[#4F46E5] group-hover/word:drop-shadow-[0_0_20px_rgba(79,70,229,0.4)] transition-all duration-300 whitespace-nowrap px-4 tracking-tighter">
                    {logo.name}
                  </span>
                  {/* Subtle underline glow effect on hover */}
                  <div className="absolute inset-x-0 -bottom-2 h-1 bg-gradient-to-r from-transparent via-[#4F46E5]/40 to-transparent opacity-0 group-hover/word:opacity-100 transition-opacity duration-300 blur-[2px]"></div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
