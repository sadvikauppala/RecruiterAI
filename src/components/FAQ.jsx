import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "How does AI screening work?",
    a: "Our AI analyzes candidates by understanding context, experience depth, and semantic fit rather than just matching keywords. It reviews resumes and screening data against your specific requirements to provide a highly accurate 'Fit Score'."
  },
  {
    q: "Does RecruiterAI integrate with our existing ATS?",
    a: "Yes, we support one-click integrations with Greenhouse, Lever, Ashby, and Workday. We also provide a robust API for custom talent management systems."
  },
  {
    q: "What's the pricing structure?",
    a: "Our pricing is transparent and scalable, based on your active hiring volume. We offer monthly plans that grow with your company, with no hidden setup fees or per-user costs."
  },
  {
    q: "How long does setup take?",
    a: "Most teams are fully onboarded in less than 30 minutes. Once you connect your job boards or ATS, the AI begins processing your pipeline immediately."
  },
  {
    q: "Is candidate data secure?",
    a: "Security is built into our core. We are SOC2 Type II compliant and fully GDPR ready. All data is encrypted with enterprise-grade standards, and we never use your data to train public models."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-[#000000] to-[#A5D8FF] overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 mb-6 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm"
          >
            <span className="text-[10px] font-bold tracking-widest text-white uppercase">
              RecruiterAI - Smart Solution
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold text-white mb-4 tracking-tight"
          >
            Frequently Asked Questions
          </motion.h2>
        </div>

        {/* Accordions */}
        <div className="space-y-6">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`relative overflow-hidden rounded-[2rem] transition-all duration-300 shadow-xl border-2 ${isOpen ? 'bg-white border-[#4F46E5]/30' : 'bg-white/95 hover:bg-white border-white/20 hover:border-white/40'
                  }`}
              >
                {/* Left Accent Border */}
                <div className={`absolute left-0 top-0 bottom-0 w-[5px] bg-[#4F46E5] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-40'}`}></div>

                <div className="px-8 py-6">
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full text-left flex items-center justify-between focus:outline-none group"
                  >
                    <div className="pr-8">
                      <span className={`text-xl font-bold tracking-tight transition-colors duration-300 ${isOpen ? 'text-[#4F46E5]' : 'text-[#1E1B4B]/80 group-hover:text-[#4F46E5]'
                        }`}>
                        {faq.q}
                      </span>

                      {/* Integrated Answer View (As seen in mockup) */}
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                          >
                            <p className="mt-4 text-sm md:text-base text-[#1E1B4B]/60 leading-relaxed max-w-2xl">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-md ${isOpen ? 'bg-[#4F46E5] text-white rotate-180' : 'bg-[#4F46E5] text-white opacity-90 group-hover:opacity-100'
                      }`}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </div>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
