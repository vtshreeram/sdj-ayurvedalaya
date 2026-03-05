import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import logo from '../../assets/images/logo.png';
import Button from '../common/Button';

const navItems = [
  { name: 'About Us', path: '/about' },
  { name: 'Stay', path: '/stay' },
  { name: 'Treatments', path: '/treatments' },
  { name: 'Reservation', path: '/reservation' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Testimonials', path: '/testimonials' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-center transition-all duration-300 px-8 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 relative">
          <div className="flex items-center justify-between">
            {/* Logo Container */}
            <Link to="/" className="relative z-50 group block">
              <div className="relative">
                <img 
                  src={logo} 
                  alt="SDJ Ayurvedalaya" 
                  className={`transition-all duration-500 ease-in-out object-contain origin-top-left ${
                    isScrolled 
                      ? 'h-14 relative translate-y-0' 
                      : 'h-32 absolute -top-5 left-0'
                  }`}
                />
                {/* Invisible spacer to maintain layout width when logo is absolute */}
                <div className={`transition-all duration-500 ${isScrolled ? 'w-0' : 'w-32'}`} aria-hidden="true" />
              </div>
            </Link>

            {/* Nav & Action */}
            <div className="flex items-center gap-8">
              <nav className="hidden md:flex items-center gap-8">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`relative inline-flex items-center justify-center font-normal text-base leading-[1.2] transition-all duration-300 link-underline ${
                      location.pathname === item.path
                        ? 'text-[#4a2c14] font-medium'
                        : isScrolled
                          ? 'text-gray-700 hover:text-[#4a2c14]'
                          : 'text-[#4a2c14] hover:text-[#6b3d1f]'
                    }`}
                  >
                    {item.name}
                    {location.pathname === item.path && (
                      <motion.div
                        layoutId="underline"
                        className="absolute left-0 right-0 -bottom-1 h-0.5 bg-[#4a2c14]"
                      />
                    )}
                  </Link>
                ))}
              </nav>

              <div className="hidden md:block">
                <Button href="/contact" variant="primary">Contact Us</Button>
              </div>

              <button
                className="md:hidden p-2"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open menu"
              >
                <Menu className={`w-6 h-6 ${isScrolled ? 'text-gray-700' : 'text-[#4a2c14]'}`} />
              </button>
            </div>
          </div>
        </div>
      </header>

        <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-white z-50 shadow-xl"
            >
              <div className="flex justify-end p-4">
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="w-6 h-6 text-gray-700" />
                </button>
              </div>
              <nav className="flex flex-col px-6 py-4">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      to={item.path}
                      className={`block py-3 text-lg font-medium border-b border-gray-100 ${
                        location.pathname === item.path
                          ? 'text-[#4a2c14]'
                          : 'text-gray-700'
                      }`}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
