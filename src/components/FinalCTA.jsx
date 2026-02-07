import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section id="contact" className="py-24 bg-[#F3F4F6] relative overflow-hidden">

      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-0 w-[40%] h-[40%] bg-[#6366F1]/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-[50%] h-[50%] bg-[#4F46E5]/10 rounded-full blur-[120px] translate-x-1/4 translate-y-1/4"></div>
      <div className="absolute bottom-[-10%] left-[10%] w-64 h-64 bg-[#818CF8]/20 rounded-full blur-[80px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-[3rem] shadow-2xl border border-gray-100 overflow-hidden relative"
        >
          {/* Wavy Lines SVG Background (Top Right) */}
          <div className="absolute top-0 right-0 w-1/2 h-full pointer-events-none opacity-40">
            <svg width="100%" height="100%" viewBox="0 0 400 600" preserveAspectRatio="none">
              <path
                d="M400,0 Q350,150 400,300 Q450,450 400,600"
                fill="none"
                stroke="#6366F1"
                strokeWidth="2"
                className="opacity-20"
              />
              <path
                d="M380,0 Q330,150 380,300 Q430,450 380,600"
                fill="none"
                stroke="#6366F1"
                strokeWidth="2"
                className="opacity-40"
              />
              <path
                d="M360,0 Q310,150 360,300 Q410,450 360,600"
                fill="none"
                stroke="#6366F1"
                strokeWidth="2"
                className="opacity-60"
              />
            </svg>
          </div>

          <div className="flex flex-col lg:flex-row min-h-[600px]">

            {/* Left Column: CTA Content */}
            <div className="flex-1 p-8 md:p-16 lg:p-20">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl lg:text-6xl font-black text-[#1E1B4B] mb-8 leading-tight"
              >
                Ready to Hire <br />
                <span className="text-[#4F46E5]">Better, Faster?</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-xl text-gray-500 mb-12 max-w-xl"
              >
                Join 500+ companies hiring smarter with AI
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-5"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#4F46E5] text-white px-10 py-5 rounded-2xl font-bold text-xl shadow-xl shadow-indigo-100 hover:bg-[#4338CA] transition-all"
                >
                  Start Free Trial
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-gray-200 text-[#1E1B4B] px-10 py-5 rounded-2xl font-bold text-xl hover:bg-gray-50 transition-all font-bold"
                >
                  Schedule Demo
                </motion.button>
              </motion.div>

            </div>

            {/* Right Column: Supporting Info */}
            <div className="w-full lg:w-1/3 bg-[#F8F9FF] p-8 md:p-16 lg:p-20 flex flex-col justify-center border-l border-gray-100 relative">
              <div className="relative z-10">
                <h3 className="text-2xl font-black text-[#1E1B4B] mb-4">Why RecruiterAI?</h3>
                <ul className="space-y-4 mb-10">
                  <li className="flex items-center gap-3 text-gray-600 font-medium">
                    <svg className="w-5 h-5 text-[#4F46E5]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    90% faster candidate screening
                  </li>
                  <li className="flex items-center gap-3 text-gray-600 font-medium">
                    <svg className="w-5 h-5 text-[#4F46E5]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    Enterprise-grade security
                  </li>
                  <li className="flex items-center gap-3 text-gray-600 font-medium">
                    <svg className="w-5 h-5 text-[#4F46E5]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    Infinite scalability
                  </li>
                </ul>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="p-4 bg-white rounded-2xl shadow-lg border border-gray-50 flex items-center gap-4 group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-[#4F46E5]/10 flex items-center justify-center text-[#4F46E5]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-sm text-[#1E1B4B]">Pricing Guide.pdf</p>
                    <p className="text-[10px] text-gray-401 opacity-60">View our transparent plans</p>
                  </div>
                </motion.div>
              </div>

              {/* Decorative Blob in Right Panel */}
              <div className="absolute top-1/2 right-0 w-64 h-64 bg-[#4F46E5]/10 rounded-full blur-[60px] translate-x-1/2"></div>
            </div>

          </div>
        </motion.div>
      </div>

      {/* Floating Organic Blobs behind card */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[5%] right-[5%] w-96 h-96 bg-[#4F46E5]/40 rounded-full blur-3xl rounded-tl-[10rem] flex-shrink-0 z-0"
      ></motion.div>
      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[10%] left-[-5%] w-80 h-80 bg-[#6366F1]/30 rounded-full blur-[80px] rounded-br-[12rem] z-0"
      ></motion.div>

    </section>
  );
}
