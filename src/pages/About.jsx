import { motion } from 'framer-motion';
import { MapPin, Leaf, Sun, Bird } from 'lucide-react';
import Button from '../components/common/Button';
import { founder, doctors, visionMission, sustainability, location, trust } from '../data/about';
import aboutBanner from '../assets/images/home-banner-3.jpg';

const doctorImages = {
  'Dr. Parthasarathy': '/images/Dr-Parthasarathy.jpg',
  'Dr. Saraniya Parthasarathy': '/images/Dr-SaraniyaParthasarathy.jpg'
};

const About = () => {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${aboutBanner})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/70" />
        </motion.div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm uppercase tracking-[0.4em] text-white/70 mb-4 font-semibold"
          >
            Since 2014
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-5xl md:text-7xl font-display font-bold mb-6 text-shadow-lg"
          >
            About Us
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="w-24 h-1 bg-[#d4a84b] mx-auto rounded-full"
          />
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-[55%_45%] gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="space-y-6 order-2 md:order-1"
            >
              <div className="space-y-2">
                <span className="text-[#d4a84b] font-semibold tracking-[0.3em] text-xs uppercase">Our Inspiration</span>
                <h2 className="text-4xl md:text-5xl font-display text-[#4a2c14] leading-tight">{founder.name}</h2>
                <div className="w-20 h-1 bg-gradient-to-r from-[#d4a84b] to-[#b8860b] rounded-full" />
              </div>
              <p className="text-xl text-[#2d5a3d] font-medium italic">Founder of SDJ Ayurvedalaya</p>
              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p>{founder.description}</p>
                <div className="pt-4">
                  <p className="text-[#4a2c14] font-semibold italic">"The whole problem of life is that we are trying to be someone else. You are already what you want to be."</p>
                  <p className="text-sm text-gray-400 mt-2">— Pujya Swamiji</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative group order-1 md:order-2"
            >
              <div className="absolute -inset-4 bg-[#f5f0e8] rounded-2xl -z-10 transition-transform duration-500 group-hover:scale-105" />
              <div className="relative rounded-xl overflow-hidden shadow-2xl">
                <img
                  src="/images/Founder.jpg"
                  alt="Swami Dayananda Saraswati"
                  className="w-full h-auto object-cover rounded-[12px] transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-[100px] bg-[#f5f0e8] relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 space-y-4"
          >
            <span className="text-[#d4a84b] font-semibold tracking-[0.35em] text-xs uppercase">Expert Oversight</span>
            <h2 className="text-4xl md:text-5xl font-display text-[#4a2c14]">Our Medical Team</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#d4a84b] to-[#b8860b] rounded-full mx-auto" />
            <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
              Our center is led by senior Vaidyas with decades of experience in classical Panchakarma and Ayurvedic lineage.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-[1100px] mx-auto">
            {doctors.map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className="w-full"
              >
                <div className="flex flex-col items-stretch gap-6 p-8 bg-white rounded-2xl shadow-[0_12px_30px_rgba(0,0,0,0.08)] h-full">
                  <div className="w-full h-[260px] overflow-hidden rounded-[12px] flex-shrink-0">
                    <img
                      src={doctorImages[doctor.name] || doctor.image}
                      alt={doctor.name}
                      className="w-full h-full object-cover object-top rounded-[12px]"
                    />
                  </div>
                  <div className="flex flex-col gap-[14px]">
                    <div className="space-y-1">
                      <h3 className="text-[30px] font-display font-semibold text-[#4a2c14] leading-tight">{doctor.name}</h3>
                      <p className="text-[#d4a84b] font-medium text-[15px] tracking-wide">{doctor.title}</p>
                    </div>
                    <div className="space-y-2 text-base leading-[1.6] text-gray-600">
                      <p className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#d4a84b] rounded-full" /> {doctor.qualifications}</p>
                      <p className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#d4a84b] rounded-full" /> {doctor.experience}</p>
                    </div>
                    <p className="text-base leading-[1.6] text-gray-600 max-w-[520px]">{doctor.description}</p>
                    <div className="flex flex-wrap gap-[10px] pt-2">
                      {doctor.specialties.map((specialty) => (
                        <span key={specialty} className="px-[14px] py-1.5 bg-[#f5efe7] text-[#4a2c14] text-xs rounded-[20px]">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-[#4a2c14] mb-4">Vision & Mission</h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-[#f5f0e8] p-8 rounded-lg mb-8"
            >
              <h3 className="text-xl font-bold text-[#4a2c14] mb-4">Our Vision</h3>
              <p className="text-gray-700">{visionMission.vision}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold text-[#4a2c14] mb-4">Our Mission</h3>
              <ul className="space-y-3">
                {visionMission.mission.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-[#4a2c14] rounded-full mt-2 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="py-24 bg-[#1a3a28] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 space-y-4"
          >
            <span className="text-[#d4a84b] font-semibold tracking-[0.35em] text-xs uppercase">Conscious Living</span>
            <h2 className="text-4xl md:text-5xl font-display">{sustainability.title}</h2>
            <div className="w-24 h-1 bg-[#d4a84b] mx-auto rounded-full opacity-60" />
            <p className="opacity-90 max-w-2xl mx-auto text-lg leading-relaxed">{sustainability.description}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sustainability.initiatives.map((initiative, index) => (
              <motion.div
                key={initiative.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.7 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all duration-300"
              >
                {index === 0 && <Leaf className="w-12 h-12 mb-6 text-[#d4a84b]" />}
                {index === 1 && <Sun className="w-12 h-12 mb-6 text-[#d4a84b]" />}
                {index === 2 && <Sun className="w-12 h-12 mb-6 text-[#d4a84b]" />}
                {index === 3 && <Bird className="w-12 h-12 mb-6 text-[#d4a84b]" />}
                <h3 className="text-xl font-display font-bold mb-3">{initiative.title}</h3>
                <p className="text-sm opacity-80 leading-relaxed">{initiative.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-[#4a2c14] mb-6">Our Location</h2>
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="w-6 h-6 text-[#4a2c14] mt-1" />
                <div>
                  <p className="font-semibold text-lg">{location.name}</p>
                  <p className="text-gray-600">{location.district}, {location.state}</p>
                  <p className="text-gray-600">{location.country}</p>
                </div>
              </div>
              <p className="text-gray-600 mb-6">{location.description}</p>
              <Button href="/contact" variant="primary">Get Directions</Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-[#f5f0e8] rounded-lg h-64 flex items-center justify-center"
            >
              <MapPin className="w-16 h-16 text-[#4a2c14]" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Info */}
      <section className="py-16 bg-[#f5f0e8]">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-[#4a2c14] font-medium mb-2">Managed by</p>
            <h2 className="text-2xl font-bold text-[#4a2c14] mb-2">{trust.name}</h2>
            <p className="text-gray-600">Established in {trust.established}</p>
            <p className="text-gray-600 mt-4 max-w-xl mx-auto">{trust.description}</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
