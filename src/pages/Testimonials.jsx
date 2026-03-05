import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials, stats } from '../data/testimonials';
import testimonialBanner from '../assets/images/reservation-banner.jpg';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-[#faf7f2]">
      {/* Hero */}
      <section className="relative h-[50vh] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${testimonialBanner})` }}
        >
          <div className="absolute inset-0 bg-black/50 overlay-gradient-dark" />
        </div>
        <div className="relative z-10 h-full flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-white px-4"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4 font-display">Testimonials</h1>
            <p className="text-xl opacity-90">What our patients say about their experience</p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-[#4a2c14]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: stats.yearsOfService, label: "Years of Service" },
              { value: stats.patientsTreated, label: "Patients Treated" },
              { value: stats.countries, label: "Countries" },
              { value: stats.birdSpecies, label: "Bird Species" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center text-white"
              >
                <p className="text-4xl md:text-5xl font-bold font-display mb-2">{stat.value}</p>
                <p className="opacity-80 text-sm uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonial Slider */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#4a2c14] mb-4">
              Featured Testimonials
            </h2>
            <p className="text-gray-600">Hear from our patients worldwide</p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5 }}
                  className="bg-[#f5f0e8] rounded-xl p-8 md:p-12 relative"
                >
                  <Quote className="w-12 h-12 text-[#4a2c14]/20 absolute top-6 left-6" />
                  <blockquote className="text-lg md:text-xl text-gray-700 italic relative z-10 pt-8">
                    "{testimonials[currentIndex].message}"
                  </blockquote>
                  <div className="mt-8 text-center">
                    <p className="font-bold text-[#4a2c14] text-lg">{testimonials[currentIndex].name}</p>
                    <p className="text-gray-600">{testimonials[currentIndex].location}</p>
                    <p className="text-sm text-gray-500 mt-1">{testimonials[currentIndex].date}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <button
                onClick={prevTestimonial}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-16 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#f5f0e8] transition-colors"
              >
                <ChevronLeft className="w-6 h-6 text-[#4a2c14]" />
              </button>
              <button
                onClick={nextTestimonial}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-16 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#f5f0e8] transition-colors"
              >
                <ChevronRight className="w-6 h-6 text-[#4a2c14]" />
              </button>
            </div>

            <div className="flex justify-center mt-8 gap-2">
              {testimonials.slice(0, Math.min(7, testimonials.length)).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentIndex ? 'bg-[#4a2c14]' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Testimonials Grid */}
      <section className="py-20 bg-[#faf7f2]">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#4a2c14] mb-4">
              All Testimonials
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <Quote className="w-8 h-8 text-[#4a2c14]/30 mb-4" />
                <p className="text-gray-700 mb-4 line-clamp-4">{testimonial.message}</p>
                <div className="border-t pt-4">
                  <p className="font-bold text-[#4a2c14]">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                  <p className="text-xs text-gray-500">{testimonial.date}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a 
              href="https://www.sdjayur.com/wp-content/uploads/2022/09/SDJ_testimonilas.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#4a2c14] font-medium hover:underline"
            >
              Show More Testimonials (PDF) <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
