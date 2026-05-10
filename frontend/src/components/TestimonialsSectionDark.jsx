import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { BsChevronLeft, BsChevronRight, BsChevronDown, BsChevronUp } from 'react-icons/bs';
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Nidhi Sati",
    location: "Delhi",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "I recently shifted to Bangalore and trust me, it is very difficult to find flat or apartment over here. I just came across this app called as Nestaway and I just got through a number of options. I selected my favorite apartment and I am living there and trust me, it's the best app when it's come to the house hunting, the affordability, the security purpose, everything so yes, I want to say thank you Nestaway. Thank you for giving me such a platform where I can select my favorite house, my favorite room where I can stay peacefully and I'm very happy about Nestaway.",
    rating: 5,
  },
  {
    id: 2,
    name: "Prerna Jha",
    location: "Bangalore",
    image: "https://randomuser.me/api/portraits/women/90.jpg",
    text: "Currently, I am living in Mumbai in a Nestaway house. I originally belong to Kanpur and once I came to know I have to come to Mumbai, I was really afraid because I have heard a lot about this unreasonable deposit and unreasonable rent here. I came here, I searched and I found that was true but Nestaway came as a saviour here. I found a genuine flat with some genuine rent and a genuine deposit. It is a full furnished flat and the best thing I like about here that whenever I face any problem with any amenities, any equipment, a regional manager is assigned to me. I just have to call him and it gets resolved within an hour. Once if he is not available, they have their customer care and they take your complaint very seriously so here with the help of Nestaway, I can only focus on my work, nothing else so thank you Nestaway.",
    rating: 5,
  },
  {
    id: 3,
    name: "Devanshu Rai",
    location: "Mumbai",
    image: "https://randomuser.me/api/portraits/men/90.jpg",
    text: "As a student, I needed a safe and affordable place close to campus. This site made it possible and the support team answered all my questions quickly. The entire process was seamless and I found exactly what I was looking for.",
    rating: 5,
  },
  {
    id: 4,
    name: "Sarah Johnson",
    location: "Pune",
    image: "https://randomuser.me/api/portraits/women/45.jpg",
    text: "I relocated for work and was worried about finding a good rental. The reviews and photos helped me choose the perfect house. The move-in was smooth and stress-free! Highly recommend this platform.",
    rating: 5,
  },
  {
    id: 5,
    name: "Michael Chen",
    location: "Hyderabad",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "The rental application process was straightforward and digital. I appreciated the clear communication from both the platform and the property manager. Everything was transparent and professional.",
    rating: 5,
  },
  {
    id: 6,
    name: "Emma Wilson",
    location: "Chennai",
    image: "https://randomuser.me/api/portraits/women/28.jpg",
    text: "I found a pet-friendly apartment for my dog and me. The filters made searching so much easier. I'm grateful for how simple everything was! The customer service was exceptional.",
    rating: 5,
  },
];

// Mobile Accordion Component with Dark Mode
const MobileTestimonialAccordion = ({ testimonial, isOpen, onToggle }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden mb-4 border border-gray-100 dark:border-gray-700"
    >
      <button
        onClick={onToggle}
        className="w-full p-5 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
      >
        <div className="flex items-center gap-4">
          <motion.img
            whileHover={{ scale: 1.05 }}
            src={testimonial.image}
            alt={testimonial.name}
            className="w-16 h-16 rounded-full object-cover ring-4 ring-blue-50 dark:ring-blue-900"
          />
          <div className="text-left">
            <h3 className="font-bold text-lg text-gray-900 dark:text-white">{testimonial.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.location}</p>
          </div>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-blue-600 dark:text-blue-400"
        >
          <BsChevronDown className="w-6 h-6" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-2 border-t border-gray-100 dark:border-gray-700">
              <div className="flex gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="text-yellow-400"
                  >
                    ★
                  </motion.span>
                ))}
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm"
              >
                "{testimonial.text}"
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// Desktop Card Component with Dark Mode
const DesktopTestimonialCard = ({ testimonial, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 h-full flex flex-col border border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-600 transition-all duration-300"
    >
      <div className="flex items-start gap-6 mb-6">
        <motion.img
          whileHover={{ scale: 1.1, rotate: 5 }}
          src={testimonial.image}
          alt={testimonial.name}
          className="w-20 h-20 rounded-full object-cover ring-4 ring-blue-50 dark:ring-blue-900 flex-shrink-O"
        />
        <div className="flex-1">
          <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-1">{testimonial.name}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{testimonial.location}</p>
          <div className="flex gap-1">
            {[...Array(testimonial.rating)].map((_, i) => (
              <span key={i} className="text-yellow-400 text-lg">★</span>
            ))}
          </div>
        </div>
      </div>
      <div className="flex-1">
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed italic">
          "{testimonial.text}"
        </p>
      </div>
      <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-700">
        <span className="text-xs text-blue-600 dark:text-blue-400 font-semibold uppercase tracking-wider">
          Verified Customer
        </span>
      </div>
    </motion.div>
  );
};

const TestimonialsSectionDark = () => {
  const [openAccordion, setOpenAccordion] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const toggleAccordion = (id) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  const visibleTestimonials = showAll ? testimonials : testimonials.slice(0, 3);

  return (
    <section id="testimonials" className="py-20 px-4 bg-linear-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-full text-sm font-semibold mb-4"
          >
            TESTIMONIALS
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-linear-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent">
            Our Happy Customers
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Real stories from real people who found their perfect home
          </p>
        </motion.div>

        {/* Desktop View - Swiper Carousel */}
        <div className="hidden md:block">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <Swiper
              modules={[Navigation]}
              spaceBetween={30}
              navigation={{
                nextEl: '.swiper-button-next-custom',
                prevEl: '.swiper-button-prev-custom',
              }}
              breakpoints={{
                768: {
                  slidesPerView: 2,
                },
                1024: {
                  slidesPerView: 3,
                },
              }}
              className="testimonials-swiper pb-16"
            >
              {testimonials.map((testimonial, index) => (
                <SwiperSlide key={testimonial.id}>
                  <DesktopTestimonialCard testimonial={testimonial} index={index} />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Custom Navigation Buttons */}
            <div className="flex justify-center gap-4 mt-8">
              <motion.button
                whileHover={{ scale: 1.1, backgroundColor: "#3B82F6" }}
                whileTap={{ scale: 0.95 }}
                className="swiper-button-prev-custom w-14 h-14 rounded-full bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-600 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:text-white shadow-lg cursor-pointer transition-all duration-300"
              >
                <BsChevronLeft className="w-6 h-6" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1, backgroundColor: "#3B82F6" }}
                whileTap={{ scale: 0.95 }}
                className="swiper-button-next-custom w-14 h-14 rounded-full bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-600 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:text-white shadow-lg cursor-pointer transition-all duration-300"
              >
                <BsChevronRight className="w-6 h-6" />
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Mobile View - Accordion */}
        <div className="md:hidden">
          <div className="space-y-4">
            {visibleTestimonials.map((testimonial) => (
              <MobileTestimonialAccordion
                key={testimonial.id}
                testimonial={testimonial}
                isOpen={openAccordion === testimonial.id}
                onToggle={() => toggleAccordion(testimonial.id)}
              />
            ))}
          </div>

          {/* Show More Button */}
          {testimonials.length > 3 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center mt-8"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowAll(!showAll)}
                className="px-8 py-4 bg-linear-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 mx-auto"
              >
                {showAll ? (
                  <>
                    Show Less <BsChevronUp className="w-5 h-5" />
                  </>
                ) : (
                  <>
                    Show More <BsChevronDown className="w-5 h-5" />
                  </>
                )}
              </motion.button>
            </motion.div>
          )}
        </div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16 pt-12 border-t border-gray-200 dark:border-gray-700"
        >
          <div className="flex flex-wrap justify-center items-center gap-8 text-gray-600 dark:text-gray-400">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">10,000+</div>
              <div className="text-sm">Happy Customers</div>
            </div>
            <div className="hidden md:block w-px h-12 bg-gray-300 dark:bg-gray-600"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">4.9/5</div>
              <div className="text-sm">Average Rating</div>
            </div>
            <div className="hidden md:block w-px h-12 bg-gray-300 dark:bg-gray-600"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">98%</div>
              <div className="text-sm">Satisfaction Rate</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSectionDark;
