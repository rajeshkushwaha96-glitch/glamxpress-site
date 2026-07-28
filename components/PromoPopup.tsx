import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MessageCircle, Sparkles } from 'lucide-react';

const PromoPopup: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if popup has already been shown in this session
    const hasShown = sessionStorage.getItem('promo_popup_shown');
    
    if (!hasShown) {
      const timer = setTimeout(() => {
        setIsVisible(true);
        sessionStorage.setItem('promo_popup_shown', 'true');
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, []);

  const closePopup = () => {
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-gradient-to-br from-pink-500 to-purple-600 rounded-[2.5rem] p-8 shadow-[0_20px_50px_rgba(236,72,153,0.3)] pointer-events-auto overflow-hidden"
          >
            {/* Decorative Blobs */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-32 h-32 bg-purple-400/20 rounded-full blur-2xl"></div>

            {/* Close Button */}
            <button
              onClick={closePopup}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-20"
              aria-label="Close popup"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative z-10 text-center">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-black uppercase tracking-[0.2em] mb-8">
                <span>🔥 Launch Offer</span>
              </div>

              <h2 className="text-5xl font-black text-white mb-4 tracking-tighter leading-[1.1]">
                Flat <span className="text-pink-200 block mt-2">Up to 40% OFF</span>
              </h2>

              <p className="text-pink-50 font-bold mb-10 text-xl opacity-90">
                on Makeup & Hairstyling Services
              </p>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl py-4 px-6 inline-block mb-10 border border-white/20 shadow-inner">
                <p className="text-white font-black text-lg tracking-tight">
                  ⚡ Only for First 10 Bookings
                </p>
              </div>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/919312622229?text=Hi%20GlamXpress!%20I%20am%20ready%20to%20book%20my%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-5 bg-white text-pink-600 font-black rounded-2xl shadow-xl hover:bg-pink-50 transition-all text-lg"
              >
                <MessageCircle className="w-6 h-6" />
                Book on WhatsApp
              </motion.a>
              
              <p className="mt-4 text-white/60 text-[10px] font-bold uppercase tracking-widest">
                Limited Time Only • Terms Apply
              </p>
            </div>
          </motion.div>
          
          {/* Backdrop (optional, but request says "floating promotional offer popup", usually implies a modal-like feel) */}
          {/* If I add a backdrop, I should make it clickable to close */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePopup}
            className="absolute inset-0 bg-black/20 backdrop-blur-sm -z-10 pointer-events-auto"
          />
        </div>
      )}
    </AnimatePresence>
  );
};

export default PromoPopup;
