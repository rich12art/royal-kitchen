import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, UtensilsCrossed } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-secondary p-2 rounded-full text-white">
                <UtensilsCrossed size={24} />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl leading-none text-white">
                  Royal Kitchen
                </span>
                <span className="text-[10px] tracking-widest uppercase text-gray-400">
                  & Foods Co. Ltd
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium catering and event services in Lagos. We bring the fresh taste that makes the difference to your special occasions.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary transition-colors text-white">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary transition-colors text-white">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary transition-colors text-white">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-secondary">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'Services', 'About Us', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-secondary">Our Services</h3>
            <ul className="space-y-3">
              {['Event Planning', 'Wedding Catering', 'Corporate Events', 'Outdoor Catering', 'Private Parties'].map((item) => (
                <li key={item}>
                  <Link to="/services" className="text-gray-400 hover:text-white transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6 text-secondary">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin size={18} className="text-secondary shrink-0 mt-0.5" />
                <span>104, St. Finbars College Road, Akoka, Lagos, Nigeria</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone size={18} className="text-secondary shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:08068477033" className="hover:text-white">0806 847 7033</a>
                  <a href="tel:08103206110" className="hover:text-white">0810 320 6110</a>
                </div>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail size={18} className="text-secondary shrink-0" />
                <a href="mailto:royalwelmatnigltd@gmail.com" className="hover:text-white break-all">
                  royalwelmatnigltd@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            &copy; {currentYear} Royal Kitchen & Foods Company Limited. All rights reserved.
          </p>
          <div className="flex gap-6 text-gray-500 text-xs">
            <Link to="#" className="hover:text-white">Privacy Policy</Link>
            <Link to="#" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
