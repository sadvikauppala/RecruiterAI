import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-[800px] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#000000] to-[#404040] font-sans text-white px-4">

      {/* Central Content */}
      <div className="relative z-20 text-center max-w-4xl mx-auto pt-32 pb-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-8 drop-shadow-lg"
        >
          Every Hire, <br className="hidden md:block" />
          <span className="text-[#3B82F6]">Faster</span> and Better
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Stop losing great candidates to slow, manual hiring processes. Let AI handle the heavy lifting while you focus on building your team.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center"
        >
          <button className="bg-[#3B82F6] text-white px-8 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition shadow-blue-500/25 shadow-lg shrink-0 transform hover:-translate-y-1">
            Start Hiring Smarter
          </button>
          <button className="border border-[#3B82F6] text-[#3B82F6] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#3B82F6]/10 transition shrink-0">
            See How It Works
          </button>
        </motion.div>
      </div>

      {/* Decorative Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      {/* Conversation Bubbles (Hidden on mobile/tablet to preserve layout) */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          visible: { transition: { staggerChildren: 0.3 } }
        }}
        className="absolute inset-0 z-10 hidden xl:block pointer-events-none"
      >

        {/* Top Left - Sarah K (With Image) */}
        <ConversationBubble
          position="top-20 left-10"
          name="Sarah K."
          role="Founder, TechStart"
          text="Candidates wait 3 weeks for replies while I'm juggling everything. We're losing great talent to competitors."
          imageSrc="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300&h=300"
          imgPosition="-bottom-12 -right-12"
        />

        {/* Top Right */}
        <ConversationBubble
          position="top-32 right-24"
          name="Rahul M."
          role="Hiring Manager, GrowthCo"
          text="Posted on LinkedIn. Got 200 applications. Skimmed through 20. Hired on gut feeling. They quit in 2 months."
          imageSrc="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300&h=300"
          imgPosition="-bottom-12 -right-12"
        />

        {/* Bottom Left */}
        <ConversationBubble
          position="bottom-32 left-16"
          name="Priya S."
          role="CEO, InnovateLabs"
          text="I'm the CEO, product lead, AND now doing HR? There's zero time to read 200 resumes properly."
          imageSrc="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300&h=300"
          imgPosition="-bottom-12 -right-12"
        />

        {/* Bottom Right */}
        <ConversationBubble
          position="bottom-24 right-28"
          name="Amit T."
          role="Head of HR, ScaleUp"
          text="Our best candidate accepted another offer while we were still scheduling interviews. This keeps happening."
          imageSrc="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300&h=300"
          imgPosition="-bottom-12 -right-12"
        />

      </motion.div>
    </section>
  );
}

function ConversationBubble({ text, name, role, position, imageSrc, imgPosition = "-top-10 -left-10" }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.4
      }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -5 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { duration: 0.5, ease: "backOut" }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  // If having an image, we use the container to sequence them.
  // If no image, we just animate the card directly (or wrapper).

  return (
    <motion.div
      variants={imageSrc ? containerVariants : cardVariants}
      className={`absolute ${position} flex flex-col items-center`}
    >
      {/* Floating Wrapper (Card) - Comes first now for animation sequence */}
      <motion.div
        variants={imageSrc ? cardVariants : undefined}
        animate={{
          y: [0, -15, 0],
          rotate: [0, 2, -2, 0]
        }}
        transition={{
          repeat: Infinity,
          duration: 5,
          ease: "easeInOut",
          delay: Math.random() * 2
        }}
        className="backdrop-blur-md bg-[#F3F4F6] border border-white/20 p-6 rounded-2xl shadow-2xl w-80 relative z-10"
      >
        {/* Quote Icon */}
        <div className="absolute -top-3 -left-3 bg-[#3B82F6] text-white w-8 h-8 rounded-full flex items-center justify-center text-xl font-serif">
          "
        </div>

        <p className="text-gray-800 italic mb-4 leading-normal text-sm">
          {text}
        </p>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-xs font-bold text-white uppercase">
            {name.charAt(0)}
          </div>
          <div>
            <p className="text-gray-900 font-semibold text-sm">{name}</p>
            <p className="text-gray-700 text-xs">{role}</p>
          </div>
        </div>
      </motion.div>

      {/* Image - Comes second for animation sequence, z-20 to be ON top */}
      {imageSrc && (
        <motion.div
          variants={imageVariants}
          className={`absolute ${imgPosition} z-20`}
        >
          <div className="w-32 h-32 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 transform rotate-3">
            <img src={imageSrc} alt={name} className="w-full h-full object-cover" />
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}