import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Calculator, FileText, MapPin, Plane, Car } from 'lucide-react';
import Button from '../components/common/Button';
import reservationBanner from '../assets/images/reservation-banner.jpg';

const steps = [
  { id: 1, title: "Fill Medical Questionnaire", description: "Our medical team reviews your health details" },
  { id: 2, title: "Check Availability", description: "We confirm treatment possibility and dates" },
  { id: 3, title: "Book Your Stay", description: "Complete payment and receive confirmation" }
];

const Reservation = () => {
  const [calculator, setCalculator] = useState({
    days: 7,
    roomType: '',
    persons: 1
  });

  const roomTypes = [
    { id: 'single', name: 'Single Room', price: 1500 },
    { id: 'twin', name: 'Twin Room', price: 2250 },
    { id: 'classic', name: 'Classic Room', price: 2600 },
    { id: 'deluxe-ac', name: 'Deluxe A/C Room', price: 3000 },
    { id: 'premium-non-ac', name: 'Premium Non A/C', price: 3000 },
    { id: 'premium-ac', name: 'Premium A/C Room', price: 3500 },
    { id: 'vana', name: 'Vana Cottage', price: 5000 },
    { id: 'giri', name: 'Giri Cottage', price: 4500 },
    { id: 'soma', name: 'Soma Cottage', price: 5000 },
    { id: 'surya', name: 'Surya Cottage', price: 5000 },
    { id: 'aaranya', name: 'Aaranya Villa', price: 7000 }
  ];

  const calculateCost = () => {
    if (!calculator.roomType) return 0;
    const room = roomTypes.find(r => r.id === calculator.roomType);
    if (!room) return 0;
    return room.price * calculator.days * calculator.persons;
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative h-[60vh]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${reservationBanner})` }}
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
              Reservation
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl opacity-90"
            >
              Begin your healing journey with us
            </motion.p>
          </div>
        </div>
      </section>

      {/* How to Reserve */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-[#4a2c14] mb-4">How to Reserve</h2>
            <p className="text-gray-600">It's a simple 3-step process</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-[#4a2c14] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.id}
                </div>
                <h3 className="text-xl font-bold text-[#4a2c14] mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cost Calculator */}
      <section className="py-16 bg-[#f5f0e8]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-[#4a2c14] mb-4">Cost Calculator</h2>
            <p className="text-gray-600">Get an estimate of your treatment cost</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg"
          >
            <div className="space-y-6">
              <div>
                <label className="block text-[#4a2c14] font-medium mb-2">Number of Days</label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="7"
                    max="35"
                    value={calculator.days}
                    onChange={(e) => setCalculator({ ...calculator, days: parseInt(e.target.value) })}
                    className="flex-1"
                  />
                  <span className="w-16 text-center font-bold text-[#4a2c14]">{calculator.days} days</span>
                </div>
              </div>

              <div>
                <label className="block text-[#4a2c14] font-medium mb-2">Room Type</label>
                <select
                  value={calculator.roomType}
                  onChange={(e) => setCalculator({ ...calculator, roomType: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4a2c14]"
                >
                  <option value="">Select Room Type</option>
                  {roomTypes.map((room) => (
                    <option key={room.id} value={room.id}>
                      {room.name} - ₹{room.price}/night
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[#4a2c14] font-medium mb-2">Number of Persons</label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="1"
                    max="4"
                    value={calculator.persons}
                    onChange={(e) => setCalculator({ ...calculator, persons: parseInt(e.target.value) })}
                    className="flex-1"
                  />
                  <span className="w-16 text-center font-bold text-[#4a2c14]">{calculator.persons}</span>
                </div>
              </div>

              <div className="bg-[#4a2c14] text-white p-6 rounded-lg text-center">
                <p className="text-lg mb-2">Estimated Cost</p>
                <p className="text-4xl font-bold">₹{calculateCost().toLocaleString()}</p>
                <p className="text-sm opacity-80 mt-2">*This is an approximate estimate. Final cost may vary based on treatments.</p>
              </div>

              <Button href="/reservation" variant="primary" className="w-full">
                Start Reservation Process
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Information */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold text-[#4a2c14] mb-6">Reaching SDJ Ayurvedalaya</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <Plane className="w-8 h-8 text-[#4a2c14] flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-[#4a2c14]">By Air</h4>
                    <p className="text-gray-600">Nearest airport: Coimbatore International Airport (CJB) - 25 km</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Car className="w-8 h-8 text-[#4a2c14] flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-[#4a2c14]">By Road</h4>
                    <p className="text-gray-600">Coimbatore to Chinna Thadagam - 15 km</p>
                    <p className="text-gray-600">Taxi services available from airport</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <MapPin className="w-8 h-8 text-[#4a2c14] flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-[#4a2c14]">Location</h4>
                    <p className="text-gray-600">Chinna Thadagam, Coimbatore, Tamil Nadu 641108</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold text-[#4a2c14] mb-6">Payment & Cancellation</h2>
              <div className="space-y-4">
                <div className="bg-[#f5f0e8] p-4 rounded-lg">
                  <h4 className="font-bold text-[#4a2c14] mb-2">Payment Policy</h4>
                  <ul className="text-gray-600 space-y-1">
                    <li>• 50% advance payment required to confirm booking</li>
                    <li>• Balance payment on arrival</li>
                    <li>• Bank transfer or online payment accepted</li>
                  </ul>
                </div>
                <div className="bg-[#f5f0e8] p-4 rounded-lg">
                  <h4 className="font-bold text-[#4a2c14] mb-2">Cancellation Policy</h4>
                  <ul className="text-gray-600 space-y-1">
                    <li>• 30+ days before: Full refund</li>
                    <li>• 15-29 days: 50% refund</li>
                    <li>• Below 15 days: No refund</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#2d5a3d] text-white text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="container mx-auto px-4"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Begin Your Healing Journey?</h2>
          <p className="text-xl opacity-90 mb-8">Our team is here to help you every step of the way</p>
          <Button href="/contact" variant="primary" size="lg" className="bg-white text-[#2d5a3d] hover:bg-gray-100">
            Contact Us for Details
          </Button>
        </motion.div>
      </section>
    </div>
  );
};

export default Reservation;
