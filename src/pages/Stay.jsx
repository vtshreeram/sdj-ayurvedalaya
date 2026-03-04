import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bed, Users, Wifi, Wind, Coffee } from 'lucide-react';
import Button from '../components/common/Button';
import { rooms, cottages } from '../data/rooms';
import stayBanner from '../assets/images/reservation-banner.jpg';

const Stay = () => {
  const [activeTab, setActiveTab] = useState('rooms');
  const [selectedRoom, setSelectedRoom] = useState(null);

  const amenitiesIcons = {
    "Attached Bathroom": Bed,
    "Private Bathroom": Bed,
    "Fan": Wind,
    "WiFi": Wifi,
    "Basic Furniture": Users,
    "Seating Area": Users,
    "Study Table": Users,
    "Air Conditioning": Wind,
    "TV": Coffee,
    "Mini Fridge": Coffee,
    "Balcony": Wind,
    "Nature View": Wind,
    "Mountain View": Wind,
    "Garden View": Wind,
    "Patio": Wind,
    "Cozy Interior": Users,
    "Spacious": Users,
    "Natural Light": Wind,
    "Large Balcony": Wind,
    "Family Area": Users,
    "Stunning Views": Wind,
    "Multiple Rooms": Users,
    "Larger Space": Users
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
              className="text-4xl md:text-6xl font-bold mb-4"
            >
              Accommodations
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl opacity-90"
            >
              Comfortable rooms and cottages surrounded by nature
            </motion.p>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="py-8 bg-[#f5f0e8] sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setActiveTab('rooms')}
              className={`px-8 py-3 rounded-md font-medium transition-all ${
                activeTab === 'rooms'
                  ? 'bg-[#4a2c14] text-white'
                  : 'bg-white text-[#4a2c14] hover:bg-[#4a2c14] hover:text-white'
              }`}
            >
              Rooms
            </button>
            <button
              onClick={() => setActiveTab('cottages')}
              className={`px-8 py-3 rounded-md font-medium transition-all ${
                activeTab === 'cottages'
                  ? 'bg-[#4a2c14] text-white'
                  : 'bg-white text-[#4a2c14] hover:bg-[#4a2c14] hover:text-white'
              }`}
            >
              Cottages
            </button>
          </div>
        </div>
      </section>

      {/* Rooms & Cottages Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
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
                  className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="h-56 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-bold text-[#4a2c14]">{item.name}</h3>
                        {item.subtitle && (
                          <p className="text-sm text-[#2d5a3d]">{item.subtitle}</p>
                        )}
                      </div>
                      <span className="px-3 py-1 bg-[#f5f0e8] text-[#4a2c14] text-sm rounded-full">
                        {item.capacity}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.amenities.slice(0, 4).map((amenity) => {
                        const Icon = amenitiesIcons[amenity] || Wifi;
                        return (
                          <span key={amenity} className="flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                            <Icon className="w-3 h-3" />
                            {amenity}
                          </span>
                        );
                      })}
                      {item.amenities.length > 4 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          +{item.amenities.length - 4} more
                        </span>
                      )}
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm text-gray-500">Single Occupancy</p>
                          <p className="text-xl font-bold text-[#4a2c14]">₹{item.priceSingle.toLocaleString()}</p>
                        </div>
                        {item.priceDouble && (
                          <div className="text-right">
                            <p className="text-sm text-gray-500">Double Occupancy</p>
                            <p className="text-xl font-bold text-[#4a2c14]">₹{item.priceDouble.toLocaleString()}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    <Button 
                      variant="primary" 
                      className="w-full mt-4"
                      onClick={() => setSelectedRoom(item)}
                    >
                      View Details
                    </Button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Pricing Note */}
      <section className="py-12 bg-[#f5f0e8]">
        <div className="container mx-auto px-4 text-center">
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
              className="fixed inset-0 bg-black/50 z-50"
              onClick={() => setSelectedRoom(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white rounded-lg z-50 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="relative">
                <img
                  src={selectedRoom.image}
                  alt={selectedRoom.name}
                  className="w-full h-64 object-cover"
                />
                <button
                  onClick={() => setSelectedRoom(null)}
                  className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg"
                >
                  ✕
                </button>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-[#4a2c14]">{selectedRoom.name}</h3>
                    {selectedRoom.subtitle && (
                      <p className="text-[#2d5a3d]">{selectedRoom.subtitle}</p>
                    )}
                  </div>
                  <span className="px-3 py-1 bg-[#f5f0e8] text-[#4a2c14] text-sm rounded-full">
                    {selectedRoom.capacity}
                  </span>
                </div>

                <p className="text-gray-600 mb-6">{selectedRoom.description}</p>

                <h4 className="font-bold text-[#4a2c14] mb-3">Amenities</h4>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedRoom.amenities.map((amenity) => {
                    const Icon = amenitiesIcons[amenity] || Wifi;
                    return (
                      <span key={amenity} className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 text-sm rounded">
                        <Icon className="w-4 h-4 text-[#4a2c14]" />
                        {amenity}
                      </span>
                    );
                  })}
                </div>

                <div className="border-t pt-4 mb-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-gray-500">Single Occupancy</p>
                      <p className="text-2xl font-bold text-[#4a2c14]">₹{selectedRoom.priceSingle.toLocaleString()}/night</p>
                    </div>
                    {selectedRoom.priceDouble && (
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Double Occupancy</p>
                        <p className="text-2xl font-bold text-[#4a2c14]">₹{selectedRoom.priceDouble.toLocaleString()}/night</p>
                      </div>
                    )}
                  </div>
                  {selectedRoom.extraPerson && (
                    <p className="text-sm text-gray-500 mt-2">Extra person: ₹{selectedRoom.extraPerson.toLocaleString()}/night</p>
                  )}
                </div>

                <Button href="/reservation" variant="primary" className="w-full">
                  Book This Room
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Stay;
