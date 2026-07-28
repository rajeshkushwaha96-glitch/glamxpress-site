import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

const ServicesPage: React.FC = () => {
  return (
    <div className="bg-pink-50/50 dark:bg-gray-900 min-h-screen py-20">
      <div className="max-w-7xl auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 text-sm font-bold mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Premium Beauty Menu</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Our Luxury <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600">Services</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl text-gray-600 dark:text-gray-400 mx-auto leading-relaxed">
            Indulge in salon-quality beauty treatments delivered directly to your doorstep by our certified experts.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Makeup Services Card */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 rounded-[3rem] overflow-hidden shadow-2xl shadow-pink-500/10 border border-pink-100 dark:border-gray-700 flex flex-col h-full group hover:shadow-pink-500/20 transition-all duration-500"
          >
            <div className="relative h-80 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" 
                alt="Makeup Services" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-8 left-8">
                <h3 className="text-3xl font-black text-white tracking-tight">Makeup Services 💄</h3>
              </div>
            </div>
            <div className="p-10 flex-grow">
              <p className="text-gray-600 dark:text-gray-400 mb-8 font-medium text-lg leading-relaxed">
                Transform your look with our professional makeup services for every special occasion.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  'Bridal Makeup',
                  'Ring Ceremony Makeup',
                  'Party Makeup',
                  'HD Makeup',
                  'Haldi Makeup',
                  'Mehndi Makeup',
                  'Shoot / Photoshoot Makeup'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 dark:text-gray-300 font-bold">
                    <div className="w-2 h-2 bg-pink-500 rounded-full flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-12">
                <a 
                  href="https://wa.me/919312622229?text=Hi%20GlamXpress!%20I%20want%20to%20book%20Bridal%20Makeup.%20Please%20share%20availability%20and%20pricing."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-pink-600 text-white font-black rounded-2xl hover:bg-pink-700 transition-all shadow-lg shadow-pink-500/30"
                >
                  Book Makeup Service
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Hairstyling Services Card */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 rounded-[3rem] overflow-hidden shadow-2xl shadow-pink-500/10 border border-pink-100 dark:border-gray-700 flex flex-col h-full group hover:shadow-pink-500/20 transition-all duration-500"
          >
            <div className="relative h-80 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1560869713-7d0a29430803?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" 
                alt="Hairstyling Services" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-8 left-8">
                <h3 className="text-3xl font-black text-white tracking-tight">Hairstyling Services 💇</h3>
              </div>
            </div>
            <div className="p-10 flex-grow">
              <p className="text-gray-600 dark:text-gray-400 mb-8 font-medium text-lg leading-relaxed">
                Expert hairstyling to complement your beauty and make you stand out.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  'Basic Hairstyle (Straight / Simple)',
                  'Party Hairstyle (Curls / Waves)',
                  'Bridal Hairstyle (Bun / Juda)',
                  'Designer Hairstyle (Advanced / Fancy)'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 dark:text-gray-300 font-bold">
                    <div className="w-2 h-2 bg-pink-500 rounded-full flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-12">
                <a 
                  href="https://wa.me/919312622229?text=Hi%20GlamXpress!%20I%20want%20to%20book%20Hair%20Styling.%20Please%20help%20me."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-purple-600 text-white font-black rounded-2xl hover:bg-purple-700 transition-all shadow-lg shadow-purple-500/30"
                >
                  Book Hairstyling Service
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 p-12 rounded-[3rem] bg-gradient-to-br from-pink-600 to-purple-700 text-center text-white shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-purple-400/20 rounded-full blur-3xl"></div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-6 relative z-10">Can't find what you're looking for?</h2>
          <p className="text-pink-100 text-lg mb-10 max-w-2xl mx-auto relative z-10">
            We offer customized beauty packages for weddings, parties, and special events. Contact us for a personalized quote.
          </p>
          <a 
            href="https://wa.me/919312622229?text=Hi%20GlamXpress!%20I%20have%20an%20enquiry%20regarding%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-10 py-5 bg-white text-pink-600 font-black rounded-2xl hover:bg-pink-50 transition-colors relative z-10 shadow-xl"
          >
            Chat with an Expert
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default ServicesPage;
