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

      {/* About Hero Intro */}
      <section className="pt-[100px] pb-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="md:w-1/2 mb-8 md:mb-10"
          >
            <span className="text-[#d4a84b] font-semibold tracking-[0.3em] text-xs uppercase block mb-3">About SDJ Ayurvedalaya</span>
            <h2 className="text-[42px] font-display font-semibold text-[#4a2c14] leading-tight">About SDJ Ayurvedalaya</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-[16px] leading-[1.7] text-gray-600"
            >
              <p>
                Swami Dayananda Jayavarthanavelu Ayurvedalaya, or SDJ Ayurvedalaya, is a "temple" of authentic Ayurveda, set in a pristine 16-acre environment against the Western Ghats. Surrounded by mountains and forests, the ambiance is serene and deeply healing.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-[16px] leading-[1.7] text-gray-600"
            >
              <p>
                Since 2014, SDJ has offered authentic Ayurveda treatments, blending personalized care, a beautiful ambiance, and spacious well-maintained accommodations. In a short span, SDJ Ayurvedalaya has gained international recognition, serving patients from around the world while preserving the centuries-old Ayurveda tradition in its purest form.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="w-full h-[240px] md:h-[500px] rounded-[24px] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.12)]"
          >
            <iframe
              src="https://www.youtube.com/embed/SFdzR6ueFuo"
              title="About SDJ Ayurvedalaya"
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </motion.div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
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
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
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
      <section className="py-[100px] bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-[55%_45%] md:grid-rows-[auto_auto] gap-10 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="md:col-start-1 md:row-start-1"
            >
              <h2 className="text-[40px] font-display font-semibold text-[#4a2c14] leading-tight mb-3">Vision & Mission</h2>
              <p className="text-[16px] leading-[1.6] text-gray-600 max-w-[520px]">
                Founded by Pujya Swami Dayananda Saraswati, SDJ Ayurvedalaya is a sanctuary for authentic Ayurvedic healing. Located in the serene foothills of the Western Ghats near Coimbatore, Tamil Nadu, we offer traditional Panchakarma treatments in their purest form.
              </p>
              <div className="mt-5">
                <Button href="/contact" variant="primary">Book your stay</Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="md:col-start-2 md:row-start-1"
            >
              <p className="text-[16px] leading-[1.6] text-gray-600 max-w-[480px] md:pt-[56px]">
                Our 16-acre campus provides the perfect environment for healing, with lush greenery, organic gardens, and a peaceful atmosphere that promotes complete wellness of body, mind, and soul.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              viewport={{ once: true }}
              className="rounded-[16px] overflow-hidden md:col-start-1 md:row-start-2"
            >
              <img
                src="/images/team.jpg"
                alt="SDJ Ayurvedalaya team"
                className="w-full h-[420px] object-cover rounded-[16px]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col gap-6 h-full min-h-[420px] md:col-start-2 md:row-start-2"
            >
              <div className="p-[28px] rounded-[16px] bg-[#f5f0e8] shadow-[0_8px_20px_rgba(0,0,0,0.05)]">
                <h3 className="text-[26px] font-display text-[#4a2c14] mb-[10px]">Our Vision</h3>
                <p className="text-[15px] leading-[1.6] text-gray-700">{visionMission.vision}</p>
              </div>

              <div className="p-[28px] rounded-[16px] bg-[#f5f0e8] shadow-[0_8px_20px_rgba(0,0,0,0.05)] flex-1">
                <h3 className="text-[26px] font-display text-[#4a2c14] mb-[10px]">Our Mission</h3>
                <ul className="space-y-3 mt-2">
                  {visionMission.mission.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-[15px] leading-[1.6] text-gray-700">
                      <span className="text-[#4a2c14] mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="py-24 bg-[#1a3a28] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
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



      {/* Trust Info */}
      <section className="py-16 bg-[#f5f0e8]">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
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
