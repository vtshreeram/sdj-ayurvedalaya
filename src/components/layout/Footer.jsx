import { Link } from 'react-router-dom';
import { Facebook, Youtube, Instagram, MapPin, Phone, Mail } from 'lucide-react';
import logo from '../../assets/images/logo.png';

const Footer = () => {
  return (
    <footer className="bg-[#2d1a0d] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <img 
              src={logo} 
              alt="SDJ Ayurvedalaya" 
              className="h-16 mb-4"
            />
            <p className="text-gray-300 text-sm">
              Swami Dayananda Jayavarthanavelu Ayurvedalaya - A sanctuary for authentic Ayurvedic healing and Panchakarma treatments.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4 text-[#d4a84b]">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/stay" className="text-gray-300 hover:text-white transition-colors">Stay</Link></li>
              <li><Link to="/treatments" className="text-gray-300 hover:text-white transition-colors">Treatments</Link></li>
              <li><Link to="/reservation" className="text-gray-300 hover:text-white transition-colors">Reservation</Link></li>
              <li><Link to="/gallery" className="text-gray-300 hover:text-white transition-colors">Gallery</Link></li>
              <li><Link to="/testimonials" className="text-gray-300 hover:text-white transition-colors">Testimonials</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4 text-[#d4a84b]">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-gray-300">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>Chinna Thadagam, Coimbatore, Tamil Nadu, India - 641108</span>
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span>+91 42 2xx xxxxx</span>
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span>info@sdjayur.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4 text-[#d4a84b]">Follow Us</h4>
            <div className="flex gap-4">
              <a 
                href="https://www.youtube.com/@sdjayurvedalaya4948" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a 
                href="https://www.facebook.com/sdjayurvedalaya/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="https://www.instagram.com/sdjayurvedalaya/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} SDJ Ayurvedalaya. All Rights Reserved.
          </p>
          <p className="text-gray-400 text-sm mt-2 md:mt-0">
            Powered by <a href="https://www.agtindia.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white">AGT</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
