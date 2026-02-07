import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    type: "bubble-left",
    name: "Patricia Johnson",
    role: "Product Designer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&h=150&auto=format&fit=crop",
    quote: "Curabitur gravida sagittis aliquam. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam id nisl non donec ultrices tincidunt ut.",
    bgColor: "bg-[#404040]",
    textColor: "text-white"
  },
  {
    type: "bubble-top",
    name: "Sonia Marmeladova",
    role: "Customer",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop",
    quote: "Nisi vel pretium lectus quam. In massa tempor nec feugiat nisl. Placerat duis ultricies lacus sed turpis.",
    stars: 5,
    bgColor: "bg-[#404040]",
    textColor: "text-white"
  },
  {
    type: "card-large",
    name: "Basil Hallward",
    role: "Studio Head",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop",
    quote: "Senectus et netus et malesuada fames ac turpis. Id interdum velit laoreet id nec nisl nunc sed velit dignissim.",
    title: "I really appreciate!",
    bgColor: "bg-[#404040]",
    textColor: "text-white"
  },
  {
    type: "bubble-right",
    name: "Henry Wotton",
    role: "Creative Director",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&h=150&auto=format&fit=crop",
    quote: "Magna mi ruma nobis at quis, approbatione relatinem nisl nisl ut oro. Praesent id nisl non donec.",
    stars: 5,
    bgColor: "bg-[#404040]",
    textColor: "text-white"
  },
  {
    type: "card-stars",
    name: "Isabella Linton",
    role: "Startup Founder",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&h=150&auto=format&fit=crop",
    quote: "Purus porta lorem sit qua, consectetur elementum sit, nec duis gaudere nisl disordo in nisl.",
    title: "Excellent!",
    stars: 5,
    bgColor: "bg-[#404040]",
    textColor: "text-white"
  },
  {
    type: "bubble-bottom",
    name: "James Vane",
    role: "Mid-Market Co",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&h=150&auto=format&fit=crop",
    quote: "Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit.",
    bgColor: "bg-[#404040]",
    textColor: "text-white"
  },
  {
    type: "card-center",
    name: "Nelly Dean",
    role: "Customer",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=150&h=150&auto=format&fit=crop",
    quote: "Senectus et netus et malesuada fames ac turpis. Id interdum velit laoreet id nec nisl nunc sed velit dignissim.",
    bgColor: "bg-[#404040]",
    textColor: "text-white"
  },
  {
    type: "bubble-quote",
    name: "Catherine Earnshaw",
    role: "Academic Advisor",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&h=150&auto=format&fit=crop",
    quote: "Bibendum ut tristique et egestas quis ipsum suspendisse ultrices. Tortor aliquam nulla facilisi cras.",
    stars: 4,
    bgColor: "bg-[#404040]",
    textColor: "text-white"
  }
];

const StarRating = ({ count }) => (
  <div className="flex gap-1 mb-2">
    {[...Array(count)].map((_, i) => (
      <svg key={i} className="w-4 h-4 text-[#3B82F6] fill-current" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#F3F4F6] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Loved by forward-thinking teams
          </h2>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="break-inside-avoid relative"
            >
              {/* Card Container */}
              <div className={`${item.bgColor} ${item.textColor} p-8 rounded-[2.5rem] shadow-2xl relative`}>

                {/* Variant: Large Avatars or Overlapping Elements */}
                {item.type === 'bubble-left' && (
                  <div className="absolute -left-4 -top-4">
                    <img src={item.image} className="w-16 h-16 rounded-full border-4 border-[#F3F4F6] shadow-lg ring-4 ring-[#404040]" alt="" />
                  </div>
                )}

                {item.type === 'bubble-top' && (
                  <>
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                      <img src={item.image} className="w-16 h-16 rounded-full border-4 border-[#F3F4F6] shadow-lg ring-4 ring-[#404040]" alt="" />
                    </div>
                    <div className="absolute -bottom-4 right-8 bg-[#3B82F6] w-6 h-6 rounded-full flex items-center justify-center border-2 border-[#404040]">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" /></svg>
                    </div>
                  </>
                )}

                {item.type === 'card-large' && (
                  <div className="mb-6">
                    <img src={item.image} className="w-24 h-24 rounded-2xl object-cover mb-4 shadow-xl -mt-16 mx-auto border-4 border-[#3B82F6]" alt="" />
                    <h3 className="text-xl font-bold text-center mt-2">{item.title}</h3>
                    <p className="text-sm text-gray-400 text-center">@{item.name.toLowerCase().replace(' ', '')}</p>
                  </div>
                )}

                {item.type === 'bubble-right' && (
                  <div className="flex gap-4 items-center -mt-4 bg-[#B197FC] rounded-full p-1 pr-6 w-fit mb-4 ml-[-2rem] border-4 border-[#404040] shadow-lg">
                    <img src={item.image} className="w-10 h-10 rounded-full" alt="" />
                    <span className="text-xs font-bold text-white">{item.name} <br /> <span className="opacity-60">{item.role}</span></span>
                  </div>
                )}

                {item.type === 'card-stars' && (
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2">
                    <img src={item.image} className="w-20 h-20 rounded-full border-4 border-[#404040] shadow-2xl" alt="" />
                  </div>
                )}

                {/* Content */}
                <div className="relative z-10">
                  {item.title && !(item.type === 'card-large') && <h3 className="text-2xl font-black mb-4">{item.title}</h3>}
                  {item.stars && <StarRating count={item.stars} />}
                  <p className="text-sm md:text-base leading-relaxed opacity-90 italic">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                {/* Footer / Meta */}
                {['bubble-left', 'card-center', 'bubble-bottom', 'card-stars', 'bubble-quote'].includes(item.type) && (
                  <div className="mt-6 flex items-center gap-3">
                    {item.type !== 'bubble-left' && <img src={item.image} className="w-8 h-8 rounded-full" alt="" />}
                    <div>
                      <p className="font-bold text-sm">{item.name}</p>
                      <p className="text-xs opacity-50">{item.role}</p>
                    </div>
                  </div>
                )}

                {/* Bubble Tails */}
                {['bubble-left', 'bubble-bottom'].includes(item.type) && (
                  <div className={`absolute w-0 h-0 border-t-[15px] border-t-transparent border-b-[15px] border-b-transparent ${item.type === 'bubble-left' ? 'border-r-[20px] border-r-[#404040] -left-[15px] top-1/2 -translate-y-1/2' : 'border-l-[20px] border-l-[#404040] -bottom-[15px] left-12 rotate-45'}`}></div>
                )}

                {item.type === 'bubble-quote' && (
                  <div className="absolute -top-4 -left-4 bg-[#A5D8FF] p-3 rounded-2xl shadow-lg border-2 border-[#404040]">
                    <svg className="w-6 h-6 text-[#3B82F6]" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V12C14.017 12.5523 13.5693 13 13.017 13H11.017C10.4647 13 10.017 12.5523 10.017 12V9C10.017 6.79086 11.8079 5 14.017 5H15.017V3H14.017C10.7033 3 8.017 5.68629 8.017 9V15C8.017 18.3137 10.7033 21 14.017 21ZM5.017 21L5.017 18C5.017 16.8954 5.91243 16 7.017 16H10.017C10.5693 16 11.017 15.5523 11.017 15V9C11.017 8.44772 10.5693 8 10.017 8H6.017C5.46472 8 5.017 8.44772 5.017 9V12C5.017 12.5523 4.56929 13 4.017 13H2.017C1.46472 13 1.017 12.5523 1.017 12V9C1.017 6.79086 2.80786 5 5.017 5H6.017V3H5.017C1.7033 3 -0.983 5.68629 -0.983 9V15C-0.983 18.3137 1.7033 21 5.017 21Z" /></svg>
                  </div>
                )}

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
