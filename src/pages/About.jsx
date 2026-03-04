import { motion } from 'framer-motion';
import { MapPin, Leaf, Sun, Bird } from 'lucide-react';
import Button from '../components/common/Button';
import { founder, doctors, visionMission, sustainability, location, trust } from '../data/about';
import aboutBanner from '../assets/images/home-banner-3.jpg';

const About = () => {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative h-[60vh]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${aboutBanner})` }}
        >
          <div className="absolute inset-0 bg-black/50 overlay-gradient-dark" />
        </div>
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center text-white px-4">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold mb-4"
            >
              About Us
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl opacity-90"
            >
              Discover the story behind SDJ Ayurvedalaya
            </motion.p>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                src={founder.image}
                alt={founder.name}
                className="rounded-lg shadow-xl w-full"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-[#4a2c14] mb-2">{founder.name}</h2>
              <p className="text-lg text-[#2d5a3d] mb-4">{founder.title}</p>
              <p className="text-gray-600 leading-relaxed">{founder.description}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#4a2c14] mb-4">Our Medical Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Experienced practitioners dedicated to authentic Ayurvedic healing</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {doctors.map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg overflow-hidden shadow-lg"
              >
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 md:w-2/3">
                    <h3 className="text-xl font-bold text-[#4a2c14]">{doctor.name}</h3>
                    <p className="text-[#2d5a3d] font-medium">{doctor.title}</p>
                    <p className="text-sm text-gray-500 mb-2">{doctor.qualifications}</p>
                    <p className="text-sm text-gray-600 mb-3">{doctor.experience}</p>
                    <p className="text-gray-600 text-sm">{doctor.description}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {doctor.specialties.map((specialty) => (
                        <span key={specialty} className="px-2 py-1 bg-[#f5f0e8] text-[#4a2c14] text-xs rounded">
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
      <section className="py-20 bg-[#2d5a3d] text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{sustainability.title}</h2>
            <p className="opacity-90 max-w-2xl mx-auto">{sustainability.description}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sustainability.initiatives.map((initiative, index) => (
              <motion.div
                key={initiative.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/10 p-6 rounded-lg"
              >
                {index === 0 && <Leaf className="w-10 h-10 mb-4 text-[#d4a84b]" />}
                {index === 1 && <Sun className="w-10 h-10 mb-4 text-[#d4a84b]" />}
                {index === 2 && <Sun className="w-10 h-10 mb-4 text-[#d4a84b]" />}
                {index === 3 && <Bird className="w-10 h-10 mb-4 text-[#d4a84b]" />}
                <h3 className="text-lg font-bold mb-2">{initiative.title}</h3>
                <p className="text-sm opacity-90">{initiative.description}</p>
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
