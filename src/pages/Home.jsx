import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, Heart, Users, Globe, Leaf, CheckCircle2 } from 'lucide-react';
import Button from '../components/common/Button';
import homeBanner1 from '../assets/images/home-banner-1.jpg';
import homeBanner2 from '../assets/images/home-banner-2.jpg';
import homeBanner3 from '../assets/images/home-banner-3.jpg';
import treatmentBanner2 from '../assets/images/treatment-banner.jpg';
import wellness from '../assets/images/vihara.jpg';
import room1 from '../assets/images/about-intro.jpg';
import founderPortrait from '../assets/images/founder-portrait.jpg';
import teamJourney from '../assets/images/team-journey.jpg';

const banners = [
  {
    id: 1,
    image: homeBanner1,
    title: "Welcome to",
    subtitle: "Swami Dayananda Jayavarthanavelu Ayurvedalaya",
    description: "Experience authentic Ayurvedic healing in the serene foothills of the Western Ghats"
  },
  {
    id: 2,
    image: homeBanner2,
    title: "Traditional Panchakarma",
    subtitle: "Ancient Wisdom, Modern Care",
    description: "Purify your body, mind, and soul with authentic detoxification treatments"
  },
  {
    id: 3,
    image: homeBanner3,
    title: "Sanctuary of Healing",
    subtitle: "16 Acres of Natural Bliss",
    description: "Heal surrounded by nature in our eco-friendly campus"
  }
];

const stats = [
  { icon: Heart, value: "12+", label: "Years of Service" },
  { icon: Users, value: "1900+", label: "Patients Treated" },
  { icon: Globe, value: "46+", label: "Countries" },
  { icon: Leaf, value: "177+", label: "Bird Species" }
];

const countryFlags = [
  { code: "US", name: "USA", flag: "🇺🇸" },
  { code: "GB", name: "UK", flag: "🇬🇧" },
  { code: "DE", name: "Germany", flag: "🇩🇪" },
  { code: "FR", name: "France", flag: "🇫🇷" },
  { code: "CH", name: "Switzerland", flag: "🇨🇭" },
  { code: "AU", name: "Australia", flag: "🇦🇺" },
  { code: "CA", name: "Canada", flag: "🇨🇦" },
  { code: "IT", name: "Italy", flag: "🇮🇹" },
  { code: "ES", name: "Spain", flag: "🇪🇸" },
  { code: "NL", name: "Netherlands", flag: "🇳🇱" },
  { code: "SE", name: "Sweden", flag: "🇸🇪" },
  { code: "NO", name: "Norway", flag: "🇳🇴" },
  { code: "DK", name: "Denmark", flag: "🇩🇰" },
  { code: "FI", name: "Finland", flag: "🇫🇮" },
  { code: "AT", name: "Austria", flag: "🇦🇹" },
  { code: "BE", name: "Belgium", flag: "🇧🇪" },
  { code: "IE", name: "Ireland", flag: "🇮🇪" },
  { code: "PT", name: "Portugal", flag: "🇵🇹" },
  { code: "GR", name: "Greece", flag: "🇬🇷" },
  { code: "PL", name: "Poland", flag: "🇵🇱" },
  { code: "BR", name: "Brazil", flag: "🇧🇷" },
  { code: "AR", name: "Argentina", flag: "🇦🇷" },
  { code: "MX", name: "Mexico", flag: "🇲🇽" },
  { code: "JP", name: "Japan", flag: "🇯🇵" },
  { code: "SG", name: "Singapore", flag: "🇸🇬" },
  { code: "AE", name: "UAE", flag: "🇦🇪" },
  { code: "SA", name: "Saudi Arabia", flag: "🇸🇦" },
  { code: "ZA", name: "South Africa", flag: "🇿🇦" },
  { code: "MU", name: "Mauritius", flag: "🇲🇺" },
  { code: "NZ", name: "New Zealand", flag: "🇳🇿" }
];

const journeyHighlights = [
  {
    title: 'Authentic Ayurveda Experience',
    description: 'Immerse yourself in traditional Ayurveda practices in the perfect healing environment.'
  },
  {
    title: 'Expert Medical Team',
    description: 'Benefit from the expertise of Dr. Parthasarathy and Dr. Saraniya, supported by a highly trained medical staff.'
  },
  {
    title: 'Perfect Locale',
    description: 'Located in a peaceful 16-acre campus in the Western Ghats, offering a calm and natural healing environment.'
  },
  {
    title: 'Eco-Friendly and Sustainable',
    description: 'Our campus follows sustainable practices and promotes an eco-friendly lifestyle.'
  },
  {
    title: 'Comfortable Accommodations',
    description: 'Guests enjoy well-maintained cottages, rooms, and treatment facilities designed for healing and relaxation.'
  },
  {
    title: 'Global Trust',
    description: 'With over 12 years of service, SDJ Ayurvedalaya has treated more than 1900 patients from 46+ countries.'
  }
];

const Home = () => {
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length);
  };

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <div>
      <section className="relative min-h-[90vh] overflow-hidden">
        <div className="absolute inset-0 flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${currentBanner * 100}%)` }}>
          {banners.map((banner) => (
            <div key={banner.id} className="relative min-w-full h-full flex-shrink-0">
              <div 
                className="absolute inset-0 bg-cover bg-center parallax-bg"
                style={{ backgroundImage: `url(${banner.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70" />
              </div>
            </div>
          ))}
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 border border-white/20 rounded-full animate-float hidden lg:block" />
        <div className="absolute bottom-32 right-16 w-24 h-24 border border-white/10 rounded-full animate-float hidden lg:block" style={{ animationDelay: '1s' }} />
        <div className="absolute top-40 right-1/4 w-16 h-16 border border-white/10 rotate-45 hidden lg:block" />

        <div className="relative z-10 min-h-[90vh] flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-4xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={`text-${currentBanner}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.7 }}
              >
                <p className="text-xl md:text-2xl font-medium mb-4 tracking-wider text-shadow-md">{banners[currentBanner].title}</p>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 font-heading leading-tight text-shadow-lg">
                  {banners[currentBanner].subtitle}
                </h1>
                <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 opacity-95 leading-relaxed text-shadow-md">
                  {banners[currentBanner].description}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button href="/reservation" variant="primary" size="lg">
                    Book Your Stay
                  </Button>
                  <Button href="/treatments" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-[#4a2c14]">
                    Explore Treatments
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <button
          onClick={prevBanner}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center transition-all hover:scale-110"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={nextBanner}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center transition-all hover:scale-110"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentBanner(index)}
              className={`h-1 rounded-full transition-all duration-300 ${
                index === currentBanner ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2 text-white/60"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
          >
            <div className="w-1.5 h-3 bg-white/60 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-warm relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#4a2c14]/20 to-transparent" />
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#4a2c14]/5 mb-4 group-hover:bg-[#4a2c14]/10 transition-colors">
                  <stat.icon className="w-7 h-7 text-[#4a2c14]" />
                </div>
                <p className="text-4xl md:text-5xl font-bold text-[#4a2c14] font-display">{stat.value}</p>
                <p className="text-gray-500 mt-2 text-sm uppercase tracking-wide">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#4a2c14]/20 to-transparent" />
      </section>

      {/* Welcome Section */}
      <section className="py-24 bg-white relative">
        <div className="absolute top-0 left-0 w-32 h-32 bg-[#4a2c14]/5 rounded-br-full -translate-x-full" />
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#4a2c14]/5 rounded-tl-full translate-x-full" />
        
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <span className="text-[#d4a84b] font-medium tracking-wider uppercase text-sm mb-2 block">Discover Wellness</span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#4a2c14] mb-6 font-display">
                Welcome to SDJ Ayurvedalaya
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-[#d4a84b] to-[#b8860b] rounded-full mb-6" />
              <p className="text-gray-600 mb-5 text-lg leading-relaxed">
                Founded by Pujya Swami Dayananda Saraswati, SDJ Ayurvedalaya is a sanctuary for authentic Ayurvedic healing. Located in the serene foothills of the Western Ghats near Coimbatore, Tamil Nadu, we offer traditional Panchakarma treatments in their purest form.
              </p>
              <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                Our 16-acre campus provides the perfect environment for healing, with lush greenery, organic gardens, and a peaceful atmosphere that promotes complete wellness of body, mind, and soul.
              </p>
              <Button href="/about" variant="primary">
                Learn More About Us <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative rounded-[16px] overflow-hidden group shadow-2xl h-full"
            >
              <img
                src="https://www.sdjayur.com/wp-content/themes/sdj-ayurvedalaya/images/about-img.jpg"
                alt="Pujya Swami Dayananda Saraswati"
                className="w-full h-full object-cover transition-all duration-500 group-hover:brightness-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Wave Divider */}
      <div className="relative">
        <svg className="absolute top-0 left-0 w-full h-12 md:h-16 text-[#f5f0e8]" viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path fill="currentColor" d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,0 L0,0 Z" />
        </svg>
      </div>

      {/* Services Highlight */}
      <section className="py-24 bg-[#f5f0e8]">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#d4a84b] font-medium tracking-wider uppercase text-sm mb-2 block">What We Offer</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#4a2c14] mb-4 font-display">
              Our Services
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#d4a84b] to-[#b8860b] rounded-full mx-auto mb-6" />
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Experience authentic Ayurvedic treatments designed to restore balance and promote natural healing
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Panchakarma",
                description: "Complete detoxification and purification treatments following ancient Ayurvedic procedures",
                image: treatmentBanner2,
                link: "/treatments"
              },
              {
                title: "Wellness Packages",
                description: "Tailored programs for general wellness, stress management, and weight management",
                image: wellness,
                link: "/treatments"
              },
              {
                title: "Accommodation",
                description: "Comfortable rooms and cottages surrounded by nature for a peaceful recovery",
                image: room1,
                link: "/stay"
              }
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl overflow-hidden shadow-lg card-shadow-hover group"
              >
                <div className="h-56 overflow-hidden relative">
                  <div className="absolute inset-0 bg-[#4a2c14]/10 group-hover:bg-transparent transition-colors z-10" />
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                    <ArrowRight className="w-5 h-5 text-[#4a2c14]" />
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-[#4a2c14] mb-3 font-display">{service.title}</h3>
                  <p className="text-gray-600 mb-5 leading-relaxed">{service.description}</p>
                  <Link to={service.link} className="text-[#d4a84b] font-semibold hover:text-[#b8860b] inline-flex items-center gap-2 transition-colors">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid lg:grid-cols-[55%_45%] gap-8 items-stretch">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              viewport={{ once: true }}
              className="h-full"
            >
              <div className="h-full min-h-[560px] rounded-xl overflow-hidden">
                <img
                  src="https://www.sdjayur.com/wp-content/themes/sdj-ayurvedalaya/images/team.jpg"
                  alt="SDJ Ayurvedalaya Team"
                  className="w-full h-full object-cover transition-transform duration-500 ease-in-out hover:scale-[1.02]"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              viewport={{ once: true }}
              className="h-full bg-[#f5f0e8] rounded-xl p-8 md:p-10 flex flex-col justify-center"
            >
              <h2 className="font-display text-[36px] leading-tight text-[#4a2c14] mb-8">
                Your Journey to Holistic Healing Begins Here
              </h2>

              <div className="space-y-4">
                {journeyHighlights.map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#2d5a3d] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-base text-[#4a2c14] leading-[1.3]">{item.title}</p>
                      <p className="text-base text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Wave Divider Inverted */}
      <div className="relative">
        <svg className="absolute top-0 left-0 w-full h-12 md:h-16 text-white" viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path fill="currentColor" d="M0,40 C360,0 720,80 1080,40 C1260,20 1380,30 1440,40 L1440,0 L0,0 Z" />
        </svg>
      </div>

      {/* Country Flags */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[#d4a84b] font-medium tracking-wider uppercase text-sm mb-2 block">Global Trust</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#4a2c14] mb-4 font-display">
              Patients from 46+ Countries
            </h2>
            <p className="text-gray-500">Trusted by patients worldwide</p>
          </motion.div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4">
            {countryFlags.map((country, index) => (
              <motion.div
                key={country.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
                viewport={{ once: true }}
                className="flex items-center gap-[10px] px-4 py-3 bg-[#f5f0e8] rounded-xl hover:bg-[#4a2c14] hover:text-white transition-all cursor-default group"
              >
                <img
                  src={`https://flagcdn.com/${country.code.toLowerCase()}.svg`}
                  alt={`${country.name} flag`}
                  className="w-[22px] h-auto rounded-[2px] object-cover"
                  loading="lazy"
                />
                <span className="font-medium text-sm">{country.name}</span>
              </motion.div>
            ))}
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-10 text-gray-500"
          >
            + Many more countries worldwide
          </motion.p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-[100px] bg-gradient-green relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/2 translate-y-1/2" />
        <div className="absolute top-1/2 left-1/4 w-4 h-4 bg-[#d4a84b] rounded-full opacity-50" />
        <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-[#d4a84b] rounded-full opacity-30" />
        
        <div className="max-w-[1200px] mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display text-[#FFFFFF]">
              Begin Your Healing Journey
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#d4a84b] to-[#b8860b] rounded-full mx-auto mb-8" />
            <p className="mt-3 mb-8 max-w-[520px] mx-auto text-base md:text-lg text-[rgba(255,255,255,0.9)] leading-relaxed">
              Take the first step towards better health. Our team is here to guide you through your Ayurvedic journey.
            </p>
            <div className="flex justify-center items-center gap-4">
              <Button
                href="/reservation"
                variant="primary"
                size="lg"
                className="bg-[#FFFFFF] !text-[#1F3D2B] rounded-lg px-[30px] py-[14px] text-base font-semibold hover:bg-[#F3F3F3] hover:-translate-y-0.5 transition-all duration-[250ms] ease-in-out shadow-xl"
              >
                Book Your Stay
              </Button>
              <Button
                href="/contact"
                variant="outline"
                size="lg"
                className="bg-transparent border-[1.5px] border-white text-white rounded-lg px-7 py-[14px] text-base font-medium hover:bg-white/10 hover:text-white transition-all duration-[250ms] ease-in-out"
              >
                Contact Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
