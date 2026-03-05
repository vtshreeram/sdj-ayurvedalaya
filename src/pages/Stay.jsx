import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bed, Users, Wifi, Wind, Coffee, Layout, Mountain, Utensils, Flower, Sun, MapPin, Info, ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '../components/common/Button';
import { rooms, cottages } from '../data/rooms';
import stayBanner from '../assets/images/reservation-banner.jpg';

const Stay = () => {
  const [activeTab, setActiveTab] = useState('rooms');
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Reset image index when room changes
  useEffect(() => {
    if (selectedRoom) {
      setCurrentImageIndex(0);
    }
  }, [selectedRoom]);

  const nextImage = (e) => {
    e.stopPropagation();
    if (selectedRoom && selectedRoom.images) {
      setCurrentImageIndex((prev) => (prev + 1) % selectedRoom.images.length);
    }
  };

  const prevImage = (e) => {
    e.stopPropagation();
    if (selectedRoom && selectedRoom.images) {
      setCurrentImageIndex((prev) => (prev - 1 + selectedRoom.images.length) % selectedRoom.images.length);
    }
  };

  const amenitiesIcons = {
    "Single Bed": Bed,
    "Twin Beds": Bed,
    "Two Bedrooms": Bed,
    "Attached Bathroom": Bed,
    "Private Bathroom": Bed,
    "Spacious Bathroom": Bed,
    "Ceiling Fan": Wind,
    "Air Conditioning": Wind,
    "WiFi": Wifi,
    "Electric Kettle": Coffee,
    "Basic Furniture": Users,
    "Seating Area": Users,
    "Living Room": Users,
    "Family Area": Users,
    "Study Table": Users,
    "Dressing Room": Users,
    "TV": Coffee,
    "Mini Fridge": Coffee,
    "Balcony": Wind,
    "Veranda": Wind,
    "Patio": Wind,
    "Private Deck": Wind,
    "Courtyard": Wind,
    "Semi-Private Garden": Flower,
    "Nature View": Mountain,
    "Mountain View": Mountain,
    "Garden View": Flower,
    "Stunning Views": Mountain,
    "Cozy Interior": Users,
    "Spacious": Layout,
    "Larger Space": Layout,
    "Natural Light": Sun,
    "Large Balcony": Wind,
    "Multiple Rooms": Layout,
    "Kitchenette": Utensils,
    "Washing Machine": Wind
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative h-[60vh]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${stayBanner})` }}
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
              Accommodations
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl opacity-90 font-light"
            >
              Comfortable rooms and cottages surrounded by nature
            </motion.p>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="py-8 bg-[#f5f0e8] sticky top-16 z-40 shadow-sm">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setActiveTab('rooms')}
              className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
                activeTab === 'rooms'
                  ? 'bg-[#4a2c14] text-white shadow-md transform scale-105'
                  : 'bg-white text-[#4a2c14] hover:bg-[#e8decb]'
              }`}
            >
              Rooms
            </button>
            <button
              onClick={() => setActiveTab('cottages')}
              className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
                activeTab === 'cottages'
                  ? 'bg-[#4a2c14] text-white shadow-md transform scale-105'
                  : 'bg-white text-[#4a2c14] hover:bg-[#e8decb]'
              }`}
            >
              Cottages
            </button>
          </div>
        </div>
      </section>

      {/* Rooms & Cottages Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {(activeTab === 'rooms' ? rooms : cottages).map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.12)] transition-all duration-300 border border-gray-100 group flex flex-col h-full"
                >
                  <div className="h-64 overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-[#4a2c14] shadow-sm uppercase tracking-wider">
                      {item.capacity} Occupancy
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="mb-4">
                      <h3 className="text-2xl font-display font-semibold text-[#4a2c14] mb-1 group-hover:text-[#b8860b] transition-colors">{item.name}</h3>
                      {item.subtitle && (
                        <p className="text-sm text-[#d4a84b] font-medium tracking-wide">{item.subtitle}</p>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4 pb-4 border-b border-gray-100">
                       <span className="flex items-center gap-1.5">
                         <Layout className="w-4 h-4 text-[#d4a84b]" />
                         {item.size}
                       </span>
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">{item.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {item.amenities.slice(0, 3).map((amenity) => {
                        const Icon = amenitiesIcons[amenity] || Wifi;
                        return (
                          <span key={amenity} className="flex items-center gap-1.5 px-2.5 py-1 bg-[#f5f0e8] text-[#4a2c14] text-xs font-medium rounded-md">
                            <Icon className="w-3 h-3" />
                            {amenity}
                          </span>
                        );
                      })}
                      {item.amenities.length > 3 && (
                        <span className="px-2.5 py-1 bg-gray-50 text-gray-500 text-xs font-medium rounded-md border border-gray-200">
                          +{item.amenities.length - 3} more
                        </span>
                      )}
                    </div>

                    <div className="mt-auto">
                      <div className="flex justify-between items-end mb-4">
                        <div>
                          <p className="text-xs text-gray-400 uppercase tracking-wide">Starting from</p>
                          <p className="text-xl font-bold text-[#4a2c14]">₹{item.priceSingle.toLocaleString()}<span className="text-sm font-normal text-gray-500">/night</span></p>
                        </div>
                      </div>

                      <Button 
                        variant="outline" 
                        className="w-full hover:bg-[#4a2c14] hover:text-white border-[#4a2c14] text-[#4a2c14]"
                        onClick={() => setSelectedRoom(item)}
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* New Information Sections */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="max-w-4xl mx-auto space-y-20">
            
            {/* Location & Weather */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 md:p-12 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="w-6 h-6 text-[#d4a84b]" />
                <h2 className="text-3xl font-display font-bold text-[#4a2c14]">Location and Weather</h2>
              </div>
              
              <div className="prose prose-lg text-gray-600 max-w-none">
                <p className="mb-6">
                  Nestled in the foothills of the Nilgiris mountain range, Anaikatti is a picturesque locale with verdant hills, gushing streams, and thick forests teeming with wildlife. Just 25 km from Coimbatore city, it offers a unique climate and is an ideal destination to experience the natural beauty of the Western Ghats year-round.
                </p>
                
                <h4 className="font-semibold text-[#4a2c14] mb-3">Climate Overview:</h4>
                <ul className="grid sm:grid-cols-2 gap-4 mb-8 list-none pl-0">
                  <li className="flex items-start gap-2"><span className="w-2 h-2 mt-2 rounded-full bg-[#d4a84b] flex-shrink-0"></span><span><strong>Nov - Mid-Feb:</strong> Long winter, 18°C to 24°C</span></li>
                  <li className="flex items-start gap-2"><span className="w-2 h-2 mt-2 rounded-full bg-[#d4a84b] flex-shrink-0"></span><span><strong>Mid-Feb - Mid-Mar:</strong> Spring, 25°C to 30°C</span></li>
                  <li className="flex items-start gap-2"><span className="w-2 h-2 mt-2 rounded-full bg-[#d4a84b] flex-shrink-0"></span><span><strong>Mid-Mar - May:</strong> Peak summer, 27°C to 31°C</span></li>
                  <li className="flex items-start gap-2"><span className="w-2 h-2 mt-2 rounded-full bg-[#d4a84b] flex-shrink-0"></span><span><strong>Jun - Oct:</strong> Monsoon and autumn, 19°C to 28°C</span></li>
                </ul>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <img src="https://www.sdjayur.com/wp-content/uploads/2024/06/location_and_weather-1.jpg" alt="Weather" className="rounded-lg h-32 w-full object-cover" />
                  <img src="https://www.sdjayur.com/wp-content/uploads/2024/06/location_and_weather-2.jpg" alt="Weather" className="rounded-lg h-32 w-full object-cover" />
                  <img src="https://www.sdjayur.com/wp-content/uploads/2024/06/location_and_weather-3.jpg" alt="Weather" className="rounded-lg h-32 w-full object-cover" />
                  <img src="https://www.sdjayur.com/wp-content/uploads/2024/06/location_and_weather-4.jpg" alt="Weather" className="rounded-lg h-32 w-full object-cover" />
                </div>
              </div>
            </motion.div>

            {/* Cuisine */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 md:p-12 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <Utensils className="w-6 h-6 text-[#d4a84b]" />
                <h2 className="text-3xl font-display font-bold text-[#4a2c14]">Cuisine</h2>
              </div>
              
              <div className="grid md:grid-cols-[1fr_250px] gap-8">
                <div className="prose prose-lg text-gray-600 max-w-none">
                  <p className="mb-4">
                    At SDJ Ayurvedalaya, our cuisine reflects our philosophy, viewing food as a divine offering. We offer exquisite vegetarian cuisine using fresh, organic produce primarily from our garden.
                  </p>
                  <p className="mb-4">
                    Our cuisine is primarily traditional South Indian, prepared without red or green chilies, tamarind, maida, or legumes other than moong dal. Despite these restrictions, our food remains unbelievably tasty. Each dish is meticulously researched and created to adhere to Ayurvedic principles.
                  </p>
                  <p className="mb-4 text-sm bg-[#f5f0e8] p-4 rounded-lg border-l-4 border-[#d4a84b]">
                    <strong>Note:</strong> We do not serve coffee, tea (except herbal), or milk. Meals are non-vegan (buttermilk & ghee used). Outside food is not recommended.
                  </p>
                </div>
                <div className="space-y-4">
                  <img src="https://www.sdjayur.com/wp-content/uploads/2024/06/cuisine-1.jpg" alt="Cuisine" className="rounded-lg w-full h-40 object-cover" />
                  <img src="https://www.sdjayur.com/wp-content/uploads/2024/06/cuisine-2.jpg" alt="Cuisine" className="rounded-lg w-full h-40 object-cover" />
                </div>
              </div>
            </motion.div>

            {/* Life at SDJ */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 md:p-12 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <Flower className="w-6 h-6 text-[#d4a84b]" />
                <h2 className="text-3xl font-display font-bold text-[#4a2c14]">Life at SDJ</h2>
              </div>
              
              <div className="mb-8">
                <img src="https://www.sdjayur.com/wp-content/uploads/2024/06/life-at-sdj.jpg" alt="Life at SDJ" className="w-full h-64 md:h-80 object-cover rounded-xl" />
              </div>
              
              <div className="prose prose-lg text-gray-600 max-w-none">
                <p className="mb-4">
                  SDJ Ayurvedalaya is a serene 16-acre campus nestled between lush forests and the Western Ghats. This tranquil retreat offers a warm and healing environment where nature thrives. The campus hosts a variety of wildlife, including birds, deer, cows, and butterflies.
                </p>
                <p>
                  Daily life here focuses on introspection and rest. Days begin with birdsong before sunrise, followed by medication, treatments, and meals, ending with rest by 9:30 PM. Activities include guided meditation, Yoga Nidra, bhajans, and prayers.
                </p>
              </div>
            </motion.div>

            {/* Wellbeing Practices */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#4a2c14] text-white rounded-2xl p-8 md:p-12 shadow-lg"
            >
              <div className="flex items-center gap-3 mb-8">
                <Info className="w-6 h-6 text-[#d4a84b]" />
                <h2 className="text-3xl font-display font-bold">Wellbeing Practices</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
                <ul className="space-y-4 list-disc pl-5 opacity-90">
                  <li>Rise early during "Brahma Muhurtha" (4:00 AM - 6:00 AM).</li>
                  <li>Sip 100-200ml of room temperature water after waking up.</li>
                  <li>Approach medication with a prayerful mindset.</li>
                  <li>Dinner is served around 7:45 PM; retire by 9:00 PM.</li>
                  <li>Enjoy ample free time for introspection and relaxation.</li>
                  <li>Eat only when hungry; avoid overeating and rushing meals.</li>
                </ul>
                <ul className="space-y-4 list-disc pl-5 opacity-90">
                  <li>Walk 50-60 steps after meals, then rest for 20 mins (sitting).</li>
                  <li>Food is delivered to rooms for a meditative eating experience.</li>
                  <li>Drink water as needed, sipping with meals.</li>
                  <li>Avoid daytime naps, except for a brief 1-hour rest if tired.</li>
                  <li>Hot water is recommended during your stay.</li>
                </ul>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Pricing Note */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-[#4a2c14] mb-2">Pricing Information</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Prices are per night and include all meals and treatments as per your package. 
              Extra person charges apply for additional guests. For detailed pricing and availability, 
              please check our reservation page or contact us directly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Room Detail Modal */}
      <AnimatePresence>
        {selectedRoom && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setSelectedRoom(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-6xl bg-white rounded-2xl z-50 shadow-2xl h-[90vh] flex flex-col md:flex-row overflow-hidden"
            >
              {/* Image Section - Left Side on Desktop */}
              <div className="relative w-full md:w-[55%] h-64 md:h-full bg-black group">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    src={selectedRoom.images ? selectedRoom.images[currentImageIndex] : selectedRoom.image}
                    alt={selectedRoom.name}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                
                {/* Navigation Arrows */}
                {selectedRoom.images && selectedRoom.images.length > 1 && (
                  <>
                    <button 
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-md flex items-center justify-center text-white transition-all opacity-0 group-hover:opacity-100"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button 
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-md flex items-center justify-center text-white transition-all opacity-0 group-hover:opacity-100"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                    
                    {/* Image Counter */}
                    <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-white text-xs font-medium">
                      {currentImageIndex + 1} / {selectedRoom.images.length}
                    </div>
                  </>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden pointer-events-none" />
                
                {/* Close Button Mobile */}
                <button
                  onClick={() => setSelectedRoom(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md hover:bg-white text-white hover:text-black rounded-full flex items-center justify-center transition-all duration-300 md:hidden z-10"
                >
                  <span className="text-2xl leading-none">&times;</span>
                </button>

                {/* Mobile Title Overlay */}
                <div className="absolute bottom-4 left-4 text-white md:hidden p-4">
                  <h3 className="text-2xl font-bold">{selectedRoom.name}</h3>
                  {selectedRoom.subtitle && <p className="opacity-90 text-sm">{selectedRoom.subtitle}</p>}
                </div>
              </div>
              
              {/* Content Section - Right Side on Desktop */}
              <div className="w-full md:w-[45%] flex flex-col h-full bg-white relative">
                {/* Close Button Desktop */}
                <button
                  onClick={() => setSelectedRoom(null)}
                  className="absolute top-4 right-4 w-8 h-8 hover:bg-gray-100 rounded-full flex items-center justify-center transition-colors duration-200 hidden md:flex z-10"
                >
                  <span className="text-2xl text-gray-500 hover:text-gray-800 leading-none">&times;</span>
                </button>

                <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
                  {/* Desktop Header */}
                  <div className="hidden md:block mb-6 pr-8">
                    <h3 className="text-3xl font-display font-bold text-[#4a2c14] mb-1">{selectedRoom.name}</h3>
                    {selectedRoom.subtitle && (
                      <p className="text-[#d4a84b] font-medium text-lg">{selectedRoom.subtitle}</p>
                    )}
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-3 mb-6">
                    <span className="px-3 py-1.5 bg-[#f5f0e8] text-[#4a2c14] text-sm font-medium rounded-full flex items-center gap-1.5">
                      <Users className="w-4 h-4" />
                      {selectedRoom.capacity} Occupancy
                    </span>
                    <span className="px-3 py-1.5 bg-[#f5f0e8] text-[#4a2c14] text-sm font-medium rounded-full flex items-center gap-1.5">
                      <Layout className="w-4 h-4" />
                      {selectedRoom.size}
                    </span>
                  </div>

                  {/* Description */}
                  <div className="prose prose-sm text-gray-600 mb-8 max-w-none">
                    <p className="leading-relaxed text-[15px]">{selectedRoom.description}</p>
                  </div>

                  {/* Amenities */}
                  <div className="mb-8">
                    <h4 className="font-bold text-[#4a2c14] mb-4 flex items-center gap-2 text-sm uppercase tracking-wide">
                      <div className="w-1 h-4 bg-[#d4a84b] rounded-full"></div>
                      Room Amenities
                    </h4>
                    <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                      {selectedRoom.amenities.map((amenity) => {
                        const Icon = amenitiesIcons[amenity] || Wifi;
                        return (
                          <div key={amenity} className="flex items-center gap-2.5 text-gray-700 text-sm group">
                            <div className="w-6 h-6 rounded-full bg-[#f9fafb] flex items-center justify-center group-hover:bg-[#f5f0e8] transition-colors">
                              <Icon className="w-3.5 h-3.5 text-[#d4a84b]" />
                            </div>
                            <span className="font-medium text-gray-600">{amenity}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Gallery Thumbs */}
                  {selectedRoom.images && selectedRoom.images.length > 1 && (
                    <div className="mb-6">
                      <h4 className="font-bold text-[#4a2c14] mb-3 text-sm uppercase tracking-wide">Gallery</h4>
                      <div className="grid grid-cols-4 gap-2">
                         {selectedRoom.images.slice(0, 8).map((img, idx) => (
                           <div 
                              key={idx} 
                              onClick={() => setCurrentImageIndex(idx)}
                              className={`aspect-square rounded-lg overflow-hidden border cursor-pointer transition-all ${currentImageIndex === idx ? 'border-[#4a2c14] ring-2 ring-[#4a2c14]/20' : 'border-gray-100 hover:opacity-80'}`}
                           >
                             <img src={img} alt="" className="w-full h-full object-cover" />
                           </div>
                         ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Sticky Footer Pricing */}
                <div className="p-6 bg-white border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-20 sticky bottom-0">
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center pb-2 border-b border-gray-50">
                      <span className="text-gray-600 text-sm font-medium">Single Occupancy</span>
                      <span className="text-lg font-bold text-[#4a2c14]">₹{selectedRoom.priceSingle.toLocaleString()} <span className="text-xs font-normal text-gray-400">/night</span></span>
                    </div>
                    
                    {selectedRoom.priceDouble && (
                      <div className="flex justify-between items-center pb-2 border-b border-gray-50">
                        <span className="text-gray-600 text-sm font-medium">Double Occupancy</span>
                        <span className="text-lg font-bold text-[#4a2c14]">₹{selectedRoom.priceDouble.toLocaleString()} <span className="text-xs font-normal text-gray-400">/night</span></span>
                      </div>
                    )}
                    
                    {selectedRoom.extraPerson && (
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">Extra Person</span>
                        <span className="font-semibold text-gray-700">₹{selectedRoom.extraPerson.toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                  
                  <Button href="/reservation" variant="primary" className="w-full justify-center py-3.5 text-[15px] font-semibold tracking-wide">
                    Book This Accommodation
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Stay;
