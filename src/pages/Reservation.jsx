import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CreditCard, FileText, MapPin, Plane, Car, Info, DollarSign, Clock, AlertCircle, ChevronDown, ChevronUp, Download } from 'lucide-react';
import Button from '../components/common/Button';
import reservationBanner from '../assets/images/reservation-banner.jpg';
import { rooms, cottages } from '../data/rooms';

const Reservation = () => {
  const [activeSection, setActiveSection] = useState('how-to');
  const [calculator, setCalculator] = useState({
    days: 11,
    roomType: '',
    persons: 1
  });

  const accommodationsList = [...rooms, ...cottages];

  const calculateCostDetails = () => {
    if (!calculator.roomType) return null;
    const room = accommodationsList.find(r => r.id == calculator.roomType); // using loose equality for string/number id mix
    if (!room) return null;

    // Logic for Single vs Double vs Extra Person
    // Assuming: 1 person = priceSingle
    // 2 persons = priceDouble (if available) or priceSingle * 2 (fallback, but rooms usually have double price)
    // >2 persons = priceDouble + extraPerson * (persons - 2)

    let totalPerNight = 0;
    let rateDescription = "";

    if (calculator.persons === 1) {
      totalPerNight = room.priceSingle;
      rateDescription = `Single Occupancy (₹${room.priceSingle.toLocaleString()})`;
    } else if (calculator.persons === 2) {
      if (room.priceDouble) {
        totalPerNight = room.priceDouble;
        rateDescription = `Double Occupancy (₹${room.priceDouble.toLocaleString()})`;
      } else {
        // Fallback if no double price explicitly set (e.g. Single Room)
        // Usually Single Room is for 1 person only. 
        // If user selects 2 for Single Room, we might show unavailable or just double single price if allowed.
        // For now, let's assume if priceDouble is null, it's strictly single.
        if (room.capacity === "Single") {
           // If user selected > 1 for single room, effectively invalid but let's handle graceful
           totalPerNight = room.priceSingle * calculator.persons; 
           rateDescription = `Single Occupancy x ${calculator.persons} (₹${room.priceSingle.toLocaleString()} x ${calculator.persons})`;
        } else {
           totalPerNight = room.priceSingle * 2; // Fallback
           rateDescription = `Standard Rate x 2`;
        }
      }
    } else {
      // > 2 Persons
      if (room.priceDouble) {
        const extraPersons = calculator.persons - 2;
        const extraCost = (room.extraPerson || 0) * extraPersons;
        totalPerNight = room.priceDouble + extraCost;
        rateDescription = `Double Occupancy (₹${room.priceDouble.toLocaleString()}) + ${extraPersons} Extra Person(s) (₹${(room.extraPerson || 0).toLocaleString()} x ${extraPersons})`;
      } else {
         // Fallback logic
         totalPerNight = room.priceSingle * calculator.persons;
         rateDescription = `Rate x ${calculator.persons}`;
      }
    }

    const totalCost = totalPerNight * calculator.days;

    return {
      roomName: room.name,
      rateDescription,
      totalPerNight,
      totalCost
    };
  };

  const costDetails = calculateCostDetails();

  const handleDownloadPDF = () => {
    // In a real app, this would generate a PDF. For this UI demo, we'll alert.
    alert("Downloading estimate as PDF...");
  };

  const sections = [
    { id: 'how-to', label: 'How to Reserve', icon: FileText },
    { id: 'questionnaire', label: 'Medical Questionnaire', icon: FileText },
    { id: 'availability', label: 'Check Availability', icon: Calendar },
    { id: 'cost', label: 'Cost Calculator', icon: DollarSign },
    { id: 'info', label: 'Before Reservation', icon: Info },
    { id: 'payment', label: 'Payment & Cancellation', icon: CreditCard },
    { id: 'transport', label: 'Transport', icon: Car },
  ];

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
              className="text-4xl md:text-6xl font-bold mb-4 font-display"
            >
              Reservation
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl opacity-90"
            >
              Plan your healing journey with us
            </motion.p>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-8 bg-white sticky top-16 z-40 shadow-sm border-b border-gray-100 overflow-x-auto">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-nowrap md:flex-wrap justify-start md:justify-center gap-4 min-w-max pb-2 md:pb-0">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all text-sm whitespace-nowrap ${
                    activeSection === section.id
                      ? 'bg-[#4a2c14] text-white shadow-md'
                      : 'bg-[#f5f0e8] text-[#4a2c14] hover:bg-[#e8decb]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {section.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="bg-[#faf7f2] min-h-screen py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          
          {/* How to Reserve */}
          {activeSection === 'how-to' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto space-y-12"
            >
              <div className="bg-white p-8 rounded-2xl shadow-sm">
                <h2 className="text-3xl font-display font-bold text-[#4a2c14] mb-8 text-center">It's a 3-step Process</h2>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center p-6 bg-[#f5f0e8] rounded-xl relative">
                    <div className="w-12 h-12 bg-[#4a2c14] text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">1</div>
                    <h3 className="text-xl font-bold text-[#4a2c14] mb-2">Medical Questionnaire</h3>
                    <p className="text-gray-600 text-sm">Fill out our basic medical form. Your details remain confidential with our medical team.</p>
                  </div>
                  <div className="text-center p-6 bg-[#f5f0e8] rounded-xl relative">
                    <div className="w-12 h-12 bg-[#4a2c14] text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">2</div>
                    <h3 className="text-xl font-bold text-[#4a2c14] mb-2">Check Availability</h3>
                    <p className="text-gray-600 text-sm">Confirm treatment dates and room availability. Minimum stay of 11 days recommended.</p>
                  </div>
                  <div className="text-center p-6 bg-[#f5f0e8] rounded-xl relative">
                    <div className="w-12 h-12 bg-[#4a2c14] text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">3</div>
                    <h3 className="text-xl font-bold text-[#4a2c14] mb-2">Book Your Stay</h3>
                    <p className="text-gray-600 text-sm">Complete the advance payment to confirm your reservation.</p>
                  </div>
                </div>
                
                <div className="mt-12 flex justify-center">
                  <Button 
                    variant="primary" 
                    size="lg"
                    onClick={() => setActiveSection('questionnaire')}
                  >
                    Start with Medical Questionnaire
                  </Button>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm">
                <h3 className="text-2xl font-bold text-[#4a2c14] mb-6 flex items-center gap-2">
                  <Clock className="w-6 h-6" /> Check-in & Check-out Policy
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="bg-[#f9fafb] p-5 rounded-lg border-l-4 border-[#4a2c14]">
                      <p className="font-bold text-[#4a2c14] text-lg mb-2">Check-In Time: 12:00 Noon</p>
                      <ul className="text-sm text-gray-600 mt-2 space-y-3">
                        <li className="flex items-start gap-2">
                          <span className="text-[#4a2c14] font-bold">•</span>
                          <span><strong>Complimentary early check-in</strong> (11:00 AM – 12:00 Noon) subject to availability.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-[#4a2c14] font-bold">•</span>
                          <span><strong>Early check-in</strong> (10:00 AM – 11:00 AM) chargeable at 10% of daily room rent.</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-[#f9fafb] p-5 rounded-lg border-l-4 border-[#4a2c14]">
                      <p className="font-bold text-[#4a2c14] text-lg mb-2">Check-Out Time: 11:00 AM</p>
                      <ul className="text-sm text-gray-600 mt-2 space-y-3">
                        <li className="flex items-start gap-2">
                          <span className="text-[#4a2c14] font-bold">•</span>
                          <span><strong>Complimentary late check-out</strong> (until 12:00 Noon) with prior confirmation (Lunch not included).</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-[#4a2c14] font-bold">•</span>
                          <span><strong>Late check-out</strong> (12:00 Noon – 2:00 PM) chargeable at 10% of daily room rent (Lunch included).</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-[#fff8e6] rounded-lg border border-[#faeacc]">
                  <p className="text-sm text-[#8a6d3b]">
                    <strong>Extended Early Arrival / Late Departure:</strong> For early arrivals (5:00 AM - 10:00 AM) or late departures (2:00 PM - 10:00 PM), a charge of 50% of the daily room rent will apply, subject to availability.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Basic Medical Questionnaire Form */}
          {activeSection === 'questionnaire' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl mx-auto"
            >
              <div className="bg-white p-8 rounded-2xl shadow-sm">
                <h2 className="text-3xl font-display font-bold text-[#4a2c14] mb-2 text-center">Basic Medical Questionnaire</h2>
                <p className="text-center text-gray-600 mb-8">Medical details will be confidential with the medical team.</p>
                
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Name*</label>
                      <input type="text" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a2c14] focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Email*</label>
                      <input type="email" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a2c14] focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Age</label>
                      <input type="number" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a2c14] focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Gender</label>
                      <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a2c14] focus:outline-none">
                        <option>Select</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Place of Residence</label>
                    <input type="text" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a2c14] focus:outline-none" />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Chief Complaints*</label>
                    <textarea rows="3" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a2c14] focus:outline-none" placeholder="Describe your main health issues..."></textarea>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Current Medications (Allopathy)</label>
                    <textarea rows="3" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a2c14] focus:outline-none" placeholder="List medications with dosage..."></textarea>
                  </div>

                  <div className="flex justify-end">
                    <Button variant="primary" className="px-8">Submit Questionnaire</Button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}

          {/* Check Availability Form */}
          {activeSection === 'availability' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl mx-auto"
            >
              <div className="bg-white p-8 rounded-2xl shadow-sm">
                <h2 className="text-3xl font-display font-bold text-[#4a2c14] mb-2 text-center">Check Availability</h2>
                <p className="text-center text-gray-600 mb-8">Confirm treatment dates and room availability.</p>
                
                <form className="space-y-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Email*</label>
                    <input type="email" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a2c14] focus:outline-none" />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">From Date*</label>
                      <input type="date" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a2c14] focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">To Date*</label>
                      <input type="date" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a2c14] focus:outline-none" />
                    </div>
                  </div>
                  <p className="text-sm text-[#8a6d3b] bg-[#fff8e6] p-3 rounded">
                    For effective treatment results at SDJ Ayurvedalaya, we recommend a minimum stay of 11 days.
                  </p>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Number of persons*</label>
                      <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a2c14] focus:outline-none">
                        {[1, 2, 3, 4].map(n => <option key={n}>{n}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Room Type*</label>
                      <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a2c14] focus:outline-none">
                        <option value="">Select Room</option>
                        {roomTypes.map(room => (
                          <option key={room.id} value={room.id}>{room.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Doubts if any</label>
                    <textarea rows="3" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a2c14] focus:outline-none"></textarea>
                  </div>

                  <div className="flex justify-end">
                    <Button variant="primary" className="px-8">Check Availability</Button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}

          {/* Cost Calculator */}
          {activeSection === 'cost' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-6xl mx-auto"
            >
              <div className="bg-white p-8 rounded-2xl shadow-sm">
                <h2 className="text-3xl font-display font-bold text-[#4a2c14] mb-2 text-center">Cost Calculator</h2>
                <p className="text-center text-gray-600 mb-12">Get an approximate estimate for your stay</p>
                
                <div className="grid md:grid-cols-2 gap-8 items-start">
                  {/* Left Column: Inputs */}
                  <div className="bg-[#f9fafb] p-8 rounded-2xl border border-gray-200">
                    <h3 className="text-xl font-bold text-[#4a2c14] mb-6 flex items-center gap-2">
                      <Info className="w-5 h-5" />
                      Stay Details
                    </h3>
                    
                    <div className="grid gap-6">
                      <div>
                        <label className="block text-[#4a2c14] font-bold mb-2">Duration (Days)</label>
                        <div className="relative">
                          <input
                            type="number"
                            min="1"
                            max="60"
                            value={calculator.days}
                            onChange={(e) => setCalculator({ ...calculator, days: parseInt(e.target.value) || 0 })}
                            className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#4a2c14] focus:outline-none"
                          />
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm">Days</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[#4a2c14] font-bold mb-2">Room Category</label>
                        <div className="relative">
                          <select
                            value={calculator.roomType}
                            onChange={(e) => setCalculator({ ...calculator, roomType: e.target.value })}
                            className="w-full p-4 border border-gray-300 rounded-xl bg-white focus:ring-2 focus:ring-[#4a2c14] focus:outline-none appearance-none"
                          >
                            <option value="">--- Select Type ---</option>
                            {accommodationsList.map((room) => (
                              <option key={room.id} value={room.id}>
                                {room.name}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 pointer-events-none" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[#4a2c14] font-bold mb-2">Number Of Persons</label>
                        <div className="relative">
                          <input
                            type="number"
                            min="1"
                            max="4"
                            value={calculator.persons}
                            onChange={(e) => setCalculator({ ...calculator, persons: parseInt(e.target.value) || 1 })}
                            className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#4a2c14] focus:outline-none"
                          />
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm">Person(s)</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Summary */}
                  <div>
                    {costDetails ? (
                      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg h-full flex flex-col">
                        <h3 className="text-xl font-bold text-[#4a2c14] mb-6 border-b border-gray-100 pb-4">
                          Estimation Summary
                        </h3>
                        
                        <div className="space-y-4 text-gray-700 flex-grow">
                          <div className="flex justify-between items-center py-2">
                            <span className="text-gray-500 font-medium">Accommodation</span>
                            <span className="font-bold text-[#4a2c14] text-right">{costDetails.roomName}</span>
                          </div>
                          
                          <div className="flex justify-between items-center py-2 bg-gray-50 px-3 rounded-lg">
                            <span className="text-gray-500 font-medium">Duration</span>
                            <span className="font-bold text-[#4a2c14]">{calculator.days} Days</span>
                          </div>
                          
                          <div className="flex justify-between items-center py-2 bg-gray-50 px-3 rounded-lg">
                            <span className="text-gray-500 font-medium">Guests</span>
                            <span className="font-bold text-[#4a2c14]">{calculator.persons} Person(s)</span>
                          </div>
                          
                          <div className="py-4 border-t border-dashed border-gray-200 mt-2">
                            <div className="flex justify-between mb-2">
                              <span className="text-gray-500 text-sm">Rate Type</span>
                              <span className="font-medium text-right text-sm text-[#4a2c14]">{costDetails.rateDescription}</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-gray-600 font-medium">Per Night</span>
                              <span className="text-lg font-bold text-[#4a2c14]">₹{costDetails.totalPerNight.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 pt-6 border-t border-gray-100">
                          <div className="bg-[#4a2c14] text-white p-6 rounded-xl flex justify-between items-center mb-6 shadow-md">
                            <div>
                              <p className="text-white/80 text-xs uppercase tracking-wider mb-1">Total Estimate</p>
                              <p className="text-3xl font-bold">₹{costDetails.totalCost.toLocaleString()}</p>
                            </div>
                            <DollarSign className="w-10 h-10 text-white/20" />
                          </div>

                          <Button 
                            variant="outline" 
                            className="w-full flex items-center justify-center gap-2 border-[#4a2c14] text-[#4a2c14] hover:bg-[#4a2c14] hover:text-white py-4"
                            onClick={handleDownloadPDF}
                          >
                            <Download className="w-5 h-5" />
                            Download Estimate PDF
                          </Button>
                          
                          <div className="mt-4 flex gap-2 items-start text-xs text-gray-400 bg-gray-50 p-3 rounded-lg">
                            <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
                            <p>“Tariffs and treatment costs may undergo minor adjustments every April or May. The price shown at the time of your actual treatment will be the final applicable rate.”</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="h-full bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center p-12 text-center">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                          <DollarSign className="w-8 h-8 text-gray-400" />
                        </div>
                        <h4 className="text-lg font-bold text-gray-500 mb-2">Estimate Your Stay</h4>
                        <p className="text-gray-400 max-w-xs">Select your room type and duration on the left to see the cost breakdown here.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Information Before Reservation */}
          {activeSection === 'info' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <div className="bg-white p-8 rounded-2xl shadow-sm">
                <h2 className="text-3xl font-display font-bold text-[#4a2c14] mb-8">Information Before Reservation</h2>
                
                <div className="grid gap-8">
                  <div>
                    <h3 className="text-xl font-bold text-[#4a2c14] mb-3">Wildlife and Safety</h3>
                    <p className="text-gray-600 leading-relaxed bg-[#f9fafb] p-4 rounded-lg border-l-4 border-[#4a2c14]">
                      The campus is surrounded by forests with wildlife, including elephants, wild boars, buffalo, deer, peacocks, and snakes. Stay alert and avoid walking into unlit areas at night. Despite the presence of wildlife, the campus is safe, with many staff families living on-site.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-[#4a2c14] mb-3">Energy Use</h3>
                    <p className="text-gray-600 leading-relaxed bg-[#f9fafb] p-4 rounded-lg border-l-4 border-[#4a2c14]">
                      Our green campus relies primarily on solar energy. Air conditioners use government electricity, which can be erratic. Please keep doors and windows closed when using them. Contact the office for any issues.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-[#4a2c14] mb-3">Maintenance and Supplies</h3>
                    <p className="text-gray-600 leading-relaxed bg-[#f9fafb] p-4 rounded-lg border-l-4 border-[#4a2c14]">
                      The admin meets residents every Monday and Friday for maintenance and non-medical needs. Essential items can be requested with a service charge of INR 50. For urgent needs, please hire a taxi.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm">
                <h2 className="text-2xl font-bold text-[#4a2c14] mb-6">Packing Guide</h2>
                <div className="bg-[#f5f0e8] p-6 rounded-xl">
                  <ol className="space-y-4 list-decimal pl-5 text-gray-700">
                    <li>Bring relevant medical reports and regular medications for your entire stay.</li>
                    <li>Pack simple, comfortable, modest clothing suitable for the season, including some old clothes that can be discarded if they get oil stains.</li>
                    <li>Bring comfortable non-slip footwear for outdoors and separate indoor footwear, plus 2-3 pairs of socks.</li>
                  </ol>
                </div>
              </div>
            </motion.div>
          )}

          {/* Payment */}
          {activeSection === 'payment' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <div className="bg-white p-8 rounded-2xl shadow-sm">
                <h2 className="text-3xl font-display font-bold text-[#4a2c14] mb-6">Payment & Cancellation</h2>
                
                <div className="bg-[#f5f0e8] p-6 rounded-lg border-l-4 border-[#4a2c14] mb-8">
                  <h3 className="font-bold text-[#4a2c14] text-lg mb-2">Reservation Advance</h3>
                  <p className="text-gray-700">
                    As part of the room guarantee policy, the reservation is guaranteed by an advance payment of <strong>Rs 30,000 (INR) or 350 USD or 300 Euros.</strong>
                  </p>
                  <p className="text-sm text-gray-500 mt-2 italic">(To be made only after receiving a booking confirmation email)</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h3 className="text-xl font-bold text-[#4a2c14] mb-4">Banking Details</h3>
                    <div className="space-y-3 text-gray-700 bg-gray-50 p-6 rounded-xl border border-gray-100">
                      <div className="flex justify-between border-b border-gray-200 pb-2">
                        <span className="text-gray-500">Bank</span>
                        <span className="font-semibold text-right">CANARA BANK</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-200 pb-2">
                        <span className="text-gray-500">Account Name</span>
                        <span className="font-semibold text-right">SDJ AYURVEDALAYA</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-200 pb-2">
                        <span className="text-gray-500">Account Number</span>
                        <span className="font-semibold text-right">1656101014000</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-200 pb-2">
                        <span className="text-gray-500">IFSC Code</span>
                        <span className="font-semibold text-right">CNRB0001656</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">SWIFT Code</span>
                        <span className="font-semibold text-right">CNRBINBB</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#4a2c14] mb-4">UPI Payment</h3>
                    <div className="bg-gray-50 p-6 rounded-xl text-center border border-gray-100 h-full flex flex-col justify-center">
                      <p className="font-bold text-gray-500 mb-2 uppercase tracking-wide text-sm">UPI ID</p>
                      <p className="text-[#4a2c14] font-mono text-xl bg-white py-3 px-4 rounded-lg inline-block border border-gray-200 shadow-sm">93994084014000@cnrb</p>
                      <p className="text-sm text-gray-500 mt-4">Scan QR code available on request</p>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-bold text-[#4a2c14] mb-4">Cancellation Charges</h3>
                  <div className="overflow-hidden rounded-xl border border-gray-200">
                    <table className="w-full text-left text-sm text-gray-700">
                      <tbody className="divide-y divide-gray-100 bg-white">
                        <tr className="hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium">60–89 days before</td>
                          <td className="px-4 py-3 text-red-600 font-bold text-right">20% of booking fee</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium">30–59 days before</td>
                          <td className="px-4 py-3 text-red-600 font-bold text-right">40% of booking fee</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium">10–29 days before</td>
                          <td className="px-4 py-3 text-red-600 font-bold text-right">80% of booking fee</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium">3–9 days before</td>
                          <td className="px-4 py-3 text-red-600 font-bold text-right">100% forfeited</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[#4a2c14] mb-4">First Instalment (within 7 days of check-in)</h3>
                  <div className="overflow-x-auto rounded-xl border border-gray-200">
                    <table className="w-full text-sm text-gray-700 text-left">
                      <thead className="bg-[#4a2c14] text-white">
                        <tr>
                          <th className="px-4 py-3">Accommodation</th>
                          <th className="px-4 py-3">11–14 Days</th>
                          <th className="px-4 py-3">15–18 Days</th>
                          <th className="px-4 py-3">19+ Days</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 bg-white">
                        <tr className="hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium">Single / Twin Room</td>
                          <td className="px-4 py-3">₹15,000</td>
                          <td className="px-4 py-3">₹30,000</td>
                          <td className="px-4 py-3">₹50,000</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium">Classic, Deluxe & Premium</td>
                          <td className="px-4 py-3">₹25,000</td>
                          <td className="px-4 py-3">₹40,000</td>
                          <td className="px-4 py-3">₹75,000</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium">Cottages</td>
                          <td className="px-4 py-3">₹35,000</td>
                          <td className="px-4 py-3">₹60,000</td>
                          <td className="px-4 py-3">₹1,00,000</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Transport */}
          {activeSection === 'transport' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl mx-auto space-y-8"
            >
              <div className="bg-white p-8 rounded-2xl shadow-sm">
                <h2 className="text-3xl font-display font-bold text-[#4a2c14] mb-6">Reaching SDJ Ayurvedalaya</h2>
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="flex gap-4 p-4 border border-gray-100 rounded-xl bg-gray-50">
                    <Plane className="w-8 h-8 text-[#4a2c14]" />
                    <div>
                      <h4 className="font-bold text-[#4a2c14]">From Coimbatore Airport</h4>
                      <p className="text-gray-600 text-sm">40 km • Approx. 1 hr 15 mins</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 border border-gray-100 rounded-xl bg-gray-50">
                    <Car className="w-8 h-8 text-[#4a2c14]" />
                    <div>
                      <h4 className="font-bold text-[#4a2c14]">From Railway Station</h4>
                      <p className="text-gray-600 text-sm">29 km • Approx. 45 mins</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#f5f0e8] p-6 rounded-xl mb-8">
                  <h3 className="text-xl font-bold text-[#4a2c14] mb-3">Transport Assistance</h3>
                  <p className="text-gray-700 mb-4 text-sm">
                    There is a good Taxi service called "Red Taxi" at Coimbatore Airport (approx INR 1200-1500). If you prefer a private taxi arranged by us, please fill out the request form below 10 to 3 days before travel.
                  </p>
                </div>

                <h3 className="text-2xl font-bold text-[#4a2c14] mb-6">Transport Request Form</h3>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Passenger Name*</label>
                      <input type="text" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a2c14] focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">No. of Passengers*</label>
                      <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a2c14] focus:outline-none">
                        {[1,2,3,4,5,6].map(n => <option key={n}>{n}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Date of pickup*</label>
                      <input type="date" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a2c14] focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Time of pickup*</label>
                      <input type="time" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a2c14] focus:outline-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Name & Number of Aircraft/Train*</label>
                    <input type="text" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a2c14] focus:outline-none" />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Google Location / Pickup Point*</label>
                    <input type="text" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a2c14] focus:outline-none" />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Preferred type of car</label>
                    <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4a2c14] focus:outline-none">
                      <option>4 Seater</option>
                      <option>6 Seater</option>
                    </select>
                  </div>

                  <div className="flex justify-end">
                    <Button variant="primary" className="px-8">Submit Request</Button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Reservation;
