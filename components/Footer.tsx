import React from 'react';
import { Sparkles, Instagram, MessageCircle, Phone, MapPin, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-950 text-white pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Column 1: Brand & Description */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-tr from-pink-500 to-purple-600 p-2.5 rounded-xl shadow-lg shadow-pink-500/20">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <span className="font-black text-2xl tracking-tight">
                GlamXpress
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              GlamXpress provides professional beauty and makeup services at home including bridal makeup, party makeup, nail services and more.
            </p>
            <div className="flex items-center gap-3 text-gray-300">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-pink-500 border border-white/10">
                <User className="h-5 w-5" />
              </div>
              <div>
                <p className="text-gray-500 text-[10px] uppercase font-black tracking-widest">Founder & Lead Makeup Artist</p>
                <p className="font-bold text-sm">Shivani Shakya</p>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-black text-lg mb-8 tracking-tight">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-400 hover:text-pink-500 transition-colors text-sm font-medium">Home</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-pink-500 transition-colors text-sm font-medium">Services</Link></li>
              <li><a href="#gallery" className="text-gray-400 hover:text-pink-500 transition-colors text-sm font-medium">Gallery</a></li>
              <li><a href="#pricing" className="text-gray-400 hover:text-pink-500 transition-colors text-sm font-medium">Pricing</a></li>
              <li><a href="#artist" className="text-gray-400 hover:text-pink-500 transition-colors text-sm font-medium">Meet Your Artist</a></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-pink-500 transition-colors text-sm font-medium">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact Information */}
          <div>
            <h3 className="text-white font-black text-lg mb-8 tracking-tight">Contact Information</h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-pink-500 border border-white/10 group-hover:bg-pink-500 group-hover:text-white transition-all">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-gray-500 text-[10px] uppercase font-black tracking-widest">Phone</p>
                  <a href="tel:+919312622229" className="text-gray-300 font-bold text-sm hover:text-pink-500 transition-colors">9312622229</a>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-pink-500 border border-white/10 group-hover:bg-pink-500 group-hover:text-white transition-all">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-gray-500 text-[10px] uppercase font-black tracking-widest">Service Area</p>
                  <p className="text-gray-300 font-bold text-sm">Delhi NCR / Noida / Greater Noida</p>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-pink-500 border border-white/10 group-hover:bg-[#25D366] group-hover:text-white transition-all">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-gray-500 text-[10px] uppercase font-black tracking-widest">WhatsApp</p>
                  <a 
                    href="https://wa.me/919312622229?text=Hi%20GlamXpress!%20I%20would%20like%20to%20know%20more%20about%20your%20beauty%20services." 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-300 font-bold text-sm hover:text-[#25D366] transition-colors"
                  >
                    Chat with us
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Follow Us */}
          <div>
            <h3 className="text-white font-black text-lg mb-8 tracking-tight">Follow Us</h3>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/glamxpress.in/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-gray-400 hover:bg-pink-500 hover:text-white transition-all duration-300 border border-white/10 group"
              >
                <Instagram className="h-6 w-6 group-hover:scale-110 transition-transform"/>
              </a>
              <a 
                href="https://wa.me/919312622229?text=Hi%20GlamXpress!%20I%20would%20like%20to%20know%20more%20about%20your%20beauty%20services." 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#25D366] hover:text-white transition-all duration-300 border border-white/10 group"
              >
                <MessageCircle className="h-6 w-6 group-hover:scale-110 transition-transform"/>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-xs font-medium">
            © GlamXpress – All Rights Reserved
          </p>
          <div className="flex gap-8">
            <Link to="/admin" className="text-gray-500 hover:text-white text-xs font-medium transition-colors">Admin Login</Link>
            <Link to="/contact" className="text-gray-500 hover:text-white text-xs font-medium transition-colors">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
