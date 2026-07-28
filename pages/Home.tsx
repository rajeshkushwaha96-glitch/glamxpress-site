import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, ShieldCheck, MapPin, X, ZoomIn, PlayCircle, Sparkles, MessageCircle, Users, Home as HomeIcon, Award, User, Phone, Instagram, CheckCircle, CalendarCheck, Headset, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES, PROFESSIONALS } from '../constants';
import PromoPopup from '../components/PromoPopup';

// Professional Gallery Data
const GALLERY_ITEMS = [
  {
    id: 1,
    type: 'image',
    category: 'Bridal Makeup',
    src: "https://i.ibb.co/p6hPn40T/Whats-App-Image-2026-03-11-at-7-26-51-PM.jpg",
    alt: "Bridal Makeup by GlamXpress Delhi NCR",
  },
  {
    id: 2,
    type: 'image',
    category: 'Party Makeup',
    src: "https://i.ibb.co/5DbSCpK/Whats-App-Image-2026-03-11-at-7-28-12-PM-2.jpg",
    alt: "Party Makeup by GlamXpress",
  },
  {
    id: 3,
    type: 'image',
    category: 'Hairstyles',
    src: "https://images.unsplash.com/photo-1560869713-7d0a29430803?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    alt: "Elegant Bridal Updo",
  },
  {
    id: 4,
    type: 'image',
    category: 'Nail Art',
    src: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    alt: "Modern Nail Design",
  },
  {
    id: 5,
    type: 'image',
    category: 'Bridal Makeup',
    src: "https://images.unsplash.com/photo-1546171753-97d7676e4602?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    alt: "Classic Wedding Makeup",
  },
  {
    id: 6,
    type: 'image',
    category: 'Hairstyles',
    src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    alt: "Soft Waves Styling",
  },
  {
    id: 7,
    type: 'image',
    category: 'Party Makeup',
    src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    alt: "Vibrant Party Look",
  },
  {
    id: 8,
    type: 'image',
    category: 'Nail Art',
    src: "https://images.unsplash.com/photo-1604654894610-df490c9a55af?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    alt: "Minimalist Manicure",
  }
];

const FILTERS = ['All', 'Bridal Makeup', 'Party Makeup', 'Nail Art', 'Hairstyles'];

const PRICING_CATEGORIES = ['Makeup Services', 'Hairstyling', 'Combo Packages'];

const PRICING_DATA = {
  'Makeup Services': [
    { name: 'Bridal Makeup', oldPrice: 14999, newPrice: 9999, icon: '💄' },
    { name: 'Ring Ceremony Makeup', oldPrice: 8999, newPrice: 4999, icon: '💍' },
    { name: 'Party Makeup', oldPrice: 3999, newPrice: 2499, icon: '✨' },
    { name: 'HD Makeup', oldPrice: 7999, newPrice: 5999, icon: '📸' },
    { name: 'Haldi Makeup', oldPrice: 3999, newPrice: 2499, icon: '💛' },
    { name: 'Mehndi Makeup', oldPrice: 3999, newPrice: 2499, icon: '🌿' },
    { name: 'Shoot / Photoshoot Makeup', oldPrice: 5999, newPrice: 3999, icon: '🎬' },
  ],
  'Hairstyling': [
    { name: 'Basic Hairstyle', oldPrice: 799, newPrice: 599, icon: '💇' },
    { name: 'Party Hairstyle', oldPrice: 1299, newPrice: 999, icon: '💁' },
    { name: 'Bridal Hairstyle', oldPrice: 1999, newPrice: 1499, icon: '👰' },
    { name: 'Designer Hairstyle', oldPrice: 2499, newPrice: 1999, icon: '🌟' },
  ],
  'Combo Packages': [
    { name: 'Party Makeup + Hairstyle', newPrice: 2999, icon: '🎁', bestOffer: true },
    { name: 'Ring Ceremony Makeup + Hairstyle', newPrice: 5499, icon: '💝', bestOffer: true },
    { name: 'Bridal Makeup + Hairstyle', newPrice: 10999, icon: '💎', bestOffer: true },
    { name: 'Bridal Premium (HD + Hairstyle)', newPrice: 12999, icon: '👑', bestOffer: true },
    { name: 'Haldi + Mehndi Makeup', newPrice: 3999, icon: '🌺', bestOffer: true },
  ]
};

const Home: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activePricingTab, setActivePricingTab] = useState('Makeup Services');
  const [lightboxItem, setLightboxItem] = useState<typeof GALLERY_ITEMS[0] | null>(null);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    address: '',
    message: '',
    agreedToSafety: false
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { name, phone, service, date, time, address } = formState;

    const message = `Hello GlamXpress,

Name: ${name}
Phone: ${phone}
Service: ${service}
Date: ${date}
Time: ${time}
Address: ${address}`;

    const whatsappUrl = `https://wa.me/919312622229?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank');
  };

  const filteredItems = activeFilter === 'All'
    ? GALLERY_ITEMS
    : activeFilter === 'Videos'
      ? GALLERY_ITEMS.filter(item => item.type === 'video')
      : GALLERY_ITEMS.filter(item => item.category === activeFilter);

  return (
    <div className="flex flex-col min-h-screen">

      {/* Premium Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Blur */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80"
            alt="Professional Beauty Salon"
            className="w-full h-full object-cover scale-105 blur-[2px]"
            referrerPolicy="no-referrer"
          />
          {/* Soft Pink to Purple Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-pink-500/60 via-purple-600/50 to-purple-900/80 mix-blend-multiply"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="text-5xl sm:text-7xl md:text-8xl font-black text-white tracking-tight mb-6 leading-[1.1] drop-shadow-2xl"
            >
              Professional Makeup and Hairstyling at Home
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-xl sm:text-2xl md:text-3xl text-white font-bold max-w-5xl mb-10 leading-relaxed tracking-wide drop-shadow-lg"
            >
              Bridal, Party & HD Makeup by Verified Experts in Delhi NCR.
              <br />
              Safe, Verified & Affordable Makeup & Hairstyling Services at Your Doorstep.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mb-12 px-10 py-4 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full shadow-[0_0_30px_rgba(219,39,119,0.4)] border border-white/20 inline-block"
            >
              <span className="text-xl md:text-2xl font-black text-white tracking-wider">
                Up to 40% OFF on Makeup Services | Limited Time Offer
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 1 }}
              className="flex flex-col sm:flex-row gap-6 justify-center w-full sm:w-auto mb-16 relative z-30"
            >
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="#booking"
                className="flex items-center justify-center gap-3 px-12 py-5 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-black rounded-full transition-all shadow-[0_20px_50px_rgba(219,39,119,0.3)] hover:shadow-[0_20px_50px_rgba(219,39,119,0.5)] border-2 border-white/20 text-lg relative z-30"
              >
                Book Now – Get Discount
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/919312622229?text=Hi%20GlamXpress!%20I%20would%20like%20to%20book%20a%20beauty%20service.%20Please%20help%20me."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-12 py-5 bg-[#25D366] text-white font-black rounded-full transition-all shadow-[0_20px_50px_rgba(37,211,102,0.2)] hover:shadow-[0_20px_50px_rgba(37,211,102,0.4)] text-lg relative z-30"
              >
                <MessageCircle className="w-6 h-6" />
                Chat on WhatsApp
              </motion.a>
            </motion.div>

            {/* Trust Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 1 }}
              className="flex flex-wrap justify-center gap-10 text-white/80 font-bold text-sm md:text-base mt-12"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-5 h-5 text-white/60" />
                <span>Verified Professionals</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-5 h-5 text-white/60" />
                <span>Safe Home Service</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-5 h-5 text-white/60" />
                <span>100+ Happy Clients</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-gray-50 dark:from-gray-900 to-transparent z-10 pointer-events-none"></div>
      </section>

      {/* Why Choose GlamXpress Section */}
      <section className="py-24 bg-white relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">
              Why Choose <span className="text-pink-600">GlamXpress</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Professional Makeup Artists',
                desc: 'Our experienced beauty professionals provide high-quality makeup and beauty services.',
                icon: <Users className="h-10 w-10 text-pink-600" />,
              },
              {
                title: 'At-Home Beauty Service',
                desc: 'Enjoy salon-quality beauty services in the comfort of your home.',
                icon: <HomeIcon className="h-10 w-10 text-pink-600" />,
              },
              {
                title: 'Premium Beauty Products',
                desc: 'We use trusted and high-quality beauty products for the best results.',
                icon: <Sparkles className="h-10 w-10 text-pink-600" />,
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-pink-500/5 border border-pink-50 flex flex-col items-center text-center group hover:shadow-2xl hover:shadow-pink-500/10 transition-all duration-500"
              >
                <div className="mb-8 p-6 rounded-3xl bg-pink-50 group-hover:scale-110 group-hover:bg-pink-100 transition-all duration-500">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">{feature.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-base text-pink-600 font-semibold tracking-wide uppercase">Easy Process</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              How GlamXpress Works
            </p>
          </div>

          <div className="mt-10">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { title: 'Choose Service', desc: 'Select from our wide range of beauty services.', icon: <Star className="h-8 w-8 text-white" /> },
                { title: 'Book Slot', desc: 'Pick a date and time that works for you.', icon: <Clock className="h-8 w-8 text-white" /> },
                { title: 'Relax', desc: 'Our professional arrives at your doorstep.', icon: <ShieldCheck className="h-8 w-8 text-white" /> },
              ].map((item, index) => (
                <div key={index} className="flex flex-col items-center text-center p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 mb-6 shadow-md">
                    {item.icon}
                  </div>
                  <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-base text-gray-500 dark:text-gray-400">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modern Services Section */}
      <section id="services" className="py-24 bg-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight"
            >
              Our Beauty Services
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 max-w-2xl mx-auto font-medium"
            >
              Professional salon-quality beauty treatments delivered to your doorstep.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Makeup Services Card */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[3rem] overflow-hidden shadow-2xl shadow-pink-500/10 border border-pink-100 flex flex-col h-full group hover:shadow-pink-500/20 transition-all duration-500"
            >
              <div className="relative h-72 overflow-hidden">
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
                <p className="text-gray-600 mb-8 font-medium text-lg leading-relaxed">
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
                    <li key={i} className="flex items-center gap-3 text-gray-700 font-bold">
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
              className="bg-white rounded-[3rem] overflow-hidden shadow-2xl shadow-pink-500/10 border border-pink-100 flex flex-col h-full group hover:shadow-pink-500/20 transition-all duration-500"
            >
              <div className="relative h-72 overflow-hidden">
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
                <p className="text-gray-600 mb-8 font-medium text-lg leading-relaxed">
                  Expert hairstyling to complement your beauty and make you stand out.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    'Basic Hairstyle (Straight / Simple)',
                    'Party Hairstyle (Curls / Waves)',
                    'Bridal Hairstyle (Bun / Juda)',
                    'Designer Hairstyle (Advanced / Fancy)'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700 font-bold">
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
        </div>
      </section>

      {/* Your Safety is Our Priority Section */}
      <section className="py-24 bg-pink-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4">
              Your Safety is <span className="text-pink-600">Our Priority</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium">
              We take every measure to ensure a safe, professional, and comfortable experience for you.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Verified Customers Only",
                desc: "Every booking goes through a strict verification process to ensure safety for our professionals.",
                icon: ShieldCheck,
                color: "bg-blue-50 text-blue-600"
              },
              {
                title: "Trained Female Professionals",
                desc: "Our team consists of highly skilled and background-verified female beauty experts.",
                icon: Award,
                color: "bg-purple-50 text-purple-600"
              },
              {
                title: "Advance Booking Confirmation",
                desc: "All appointments are confirmed in advance with full transparency on services and pricing.",
                icon: CalendarCheck,
                color: "bg-pink-50 text-pink-600"
              },
              {
                title: "Real-time Communication Support",
                desc: "Our support team is available in real-time to assist you before, during, and after your service.",
                icon: Headset,
                color: "bg-emerald-50 text-emerald-600"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-md transition-all border border-pink-100/50 flex flex-col sm:flex-row items-center sm:items-start gap-6"
              >
                <div className={`w-16 h-16 rounded-2xl ${item.color} flex items-center justify-center flex-shrink-0 shadow-inner`}>
                  <item.icon className="w-8 h-8" />
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="text-xl font-black text-gray-900 mb-2 tracking-tight">{item.title}</h3>
                  <p className="text-gray-600 font-medium leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Beauty Gallery Section */}
      <section id="gallery" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4">
              Our Work & <span className="text-pink-600">Transformations</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium">
              Explore our portfolio of stunning transformations and expert beauty work.
            </p>
          </motion.div>

          {/* Modern Filter Bar */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-8 py-3 rounded-2xl text-sm font-black transition-all duration-500 ${activeFilter === filter
                  ? 'bg-pink-600 text-white shadow-2xl shadow-pink-500/40 scale-105'
                  : 'bg-pink-50 text-pink-600 hover:bg-pink-100'
                  }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Premium Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="group relative aspect-[4/5] rounded-[2.5rem] overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-500"
                  onClick={() => setLightboxItem(item)}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />

                  {/* Premium Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-pink-900/90 via-pink-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                    <p className="text-pink-300 text-xs font-black uppercase tracking-[0.3em] mb-3">{item.category}</p>
                    <h3 className="text-white font-black text-2xl tracking-tight leading-tight">{item.alt}</h3>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      className="mt-6 w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30"
                    >
                      <ZoomIn className="text-white w-6 h-6" />
                    </motion.div>
                  </div>

                  {/* Mobile Category Tag */}
                  <div className="absolute top-6 left-6 sm:hidden bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-black text-pink-600 shadow-lg">
                    {item.category}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredItems.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-32 text-gray-400 font-bold text-xl"
            >
              No masterpieces found in this category yet.
            </motion.div>
          )}
        </div>
      </section>

      {/* Real Client Transformations */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight"
            >
              Real Client <span className="text-pink-600">Transformations</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 max-w-2xl mx-auto font-medium"
            >
              See the magic of professional makeup. Drag the slider to compare.
            </motion.p>
          </div>

          <div className="relative max-w-4xl mx-auto aspect-[16/9] rounded-[3rem] overflow-hidden shadow-2xl border border-pink-100 group">
            {/* After Image */}
            <img
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
              alt="After Transformation"
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />

            {/* Before Image (Clipped) */}
            <div
              className="absolute inset-0 w-full h-full overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img
                src="https://images.unsplash.com/photo-1503910361347-3c39aa6bb240?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
                alt="Before Transformation"
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Labels */}
            <div className="absolute top-6 left-6 bg-black/50 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest pointer-events-none">
              Before
            </div>
            <div className="absolute top-6 right-6 bg-pink-600/90 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest pointer-events-none">
              After
            </div>

            {/* Slider Control */}
            <div
              className="absolute inset-0 w-full h-full flex items-center justify-center"
              style={{ pointerEvents: 'none' }}
            >
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_15px_rgba(0,0,0,0.3)] z-10"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center border-4 border-pink-600 cursor-ew-resize pointer-events-auto">
                  <div className="flex gap-1">
                    <div className="w-1 h-4 bg-pink-600 rounded-full"></div>
                    <div className="w-1 h-4 bg-pink-600 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Input Range (Invisible but functional) */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
            />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight"
            >
              Our Pricing
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 max-w-2xl mx-auto font-medium"
            >
              Transparent pricing with premium quality services at your doorstep
            </motion.p>
          </div>

          {/* Pricing Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {PRICING_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActivePricingTab(category)}
                className={`px-8 py-3 rounded-2xl text-sm font-black transition-all duration-500 ${activePricingTab === category
                  ? 'bg-pink-600 text-white shadow-2xl shadow-pink-500/40 scale-105'
                  : 'bg-white text-pink-600 hover:bg-pink-50 border border-pink-100'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence mode="wait">
              {PRICING_DATA[activePricingTab as keyof typeof PRICING_DATA].map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ y: -10 }}
                  className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-pink-500/5 border border-pink-100/50 hover:shadow-2xl hover:shadow-pink-500/10 transition-all duration-500 flex flex-col group"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="text-4xl bg-pink-50 w-16 h-16 rounded-2xl flex items-center justify-center shadow-inner">
                      {item.icon}
                    </div>
                    {item.oldPrice && (
                      <div className="bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
                        Save ₹{item.oldPrice - item.newPrice}
                      </div>
                    )}
                    {item.bestOffer && (
                      <div className="bg-pink-100 text-pink-700 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
                        Best Offer
                      </div>
                    )}
                  </div>

                  <h3 className="text-xl font-black text-gray-900 mb-4 tracking-tight leading-tight flex-grow">
                    {item.name}
                  </h3>

                  <div className="mb-8">
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                      {item.oldPrice ? 'Special Offer Price' : 'Package Price'}
                    </div>
                    <div className="flex items-center gap-3">
                      {item.oldPrice && (
                        <span className="text-sm text-gray-400 line-through font-bold">₹{item.oldPrice}</span>
                      )}
                      <span className="text-3xl font-black text-pink-600">₹{item.newPrice}</span>
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/919312622229?text=${encodeURIComponent(`Hi GlamXpress! I have checked your pricing and want to book ${item.name}. Please share details.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center py-4 bg-pink-50 text-pink-600 font-black rounded-xl group-hover:bg-pink-600 group-hover:text-white transition-all duration-300 shadow-sm"
                  >
                    Book Now
                  </a>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight"
            >
              What Our <span className="text-pink-600">Clients Say</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Priya Sharma',
                review: 'Amazing makeup service! Very professional and friendly. Highly recommended.',
                rating: 5
              },
              {
                name: 'Neha Verma',
                review: 'The bridal makeup was perfect. GlamXpress made my wedding day even more special.',
                rating: 5
              },
              {
                name: 'Riya Gupta',
                review: 'Great service at home. Very convenient and affordable.',
                rating: 5
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-pink-50/50 p-10 rounded-[2.5rem] shadow-xl shadow-pink-500/5 border border-pink-100 flex flex-col"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-pink-500 text-pink-500" />
                  ))}
                </div>
                <p className="text-gray-700 text-lg italic mb-8 flex-grow leading-relaxed">
                  "{testimonial.review}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-pink-200 flex items-center justify-center text-pink-600 font-black text-xl">
                    {testimonial.name.charAt(0)}
                  </div>
                  <h4 className="text-xl font-black text-gray-900 tracking-tight">{testimonial.name}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Pros */}
      <section className="py-16 bg-gradient-to-br from-pink-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">Our Top Professionals</h2>
            <p className="mt-2 text-gray-500 dark:text-gray-400">Serving Delhi, Noida, and nearby areas</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROFESSIONALS.map((pro) => (
              <div key={pro.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden flex flex-col items-center p-6 text-center hover:-translate-y-1 transition-transform duration-300">
                <img className="h-24 w-24 rounded-full object-cover border-4 border-pink-100 dark:border-pink-900" src={pro.image} alt={pro.name} />
                <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">{pro.name}</h3>
                <div className="flex items-center mt-1 text-yellow-400">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="ml-1 text-gray-600 dark:text-gray-300 text-sm">{pro.rating} ({pro.jobsCompleted} jobs)</span>
                </div>
                <div className="mt-4 w-full">
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-2">Service Areas</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {pro.areas.slice(0, 3).map((area, i) => (
                      <span key={i} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Your Artist Section */}
      <section id="artist" className="py-24 bg-gradient-to-b from-white via-pink-50/50 to-white relative overflow-hidden">
        {/* Ambient background glows */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-pink-300/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-300/25 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Side: Photo with Floating Effect and Soft Luxury Glow */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 flex justify-center relative"
            >
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="relative w-full max-w-md aspect-[4/5] rounded-[3rem] p-3 bg-gradient-to-tr from-pink-500 via-purple-500 to-pink-300 shadow-[0_20px_60px_rgba(219,39,119,0.25)] hover:shadow-[0_25px_70px_rgba(219,39,119,0.35)] transition-shadow duration-500"
              >
                <div className="w-full h-full rounded-[2.5rem] overflow-hidden bg-white relative group">
                  <img
                    src="/artists/shivani-shakya-1.jpg"
                    alt="Shivani Shakya - Founder & Lead Makeup Artist"
                    className="w-full h-full object-cover object-center scale-[1.18] group-hover:scale-[1.25] transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent opacity-85" />

                  {/* Image Card Overlay */}
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 text-white shadow-lg">
                    <p className="text-[11px] font-extrabold uppercase tracking-widest text-pink-300 mb-0.5">
                      Founder & Lead Makeup Artist
                    </p>
                    <p className="text-2xl font-black tracking-tight text-white">
                      Shivani Shakya
                    </p>
                  </div>
                </div>

                {/* Certification Badge */}
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="absolute -bottom-6 -right-3 sm:-right-6 bg-white/95 backdrop-blur-md px-5 py-3.5 rounded-2xl shadow-2xl border border-pink-100/90 flex items-center gap-3 z-20"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-600 to-purple-600 text-white flex items-center justify-center font-black shadow-md shadow-pink-500/30">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-pink-600 uppercase tracking-widest">Verified Pro</p>
                    <p className="text-sm font-black text-gray-900 flex items-center gap-1">
                      <span>✔ Certified Bridal Makeup Artist</span>
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right Side: Information, Description, Quote, Badges, Stats, Socials & CTA */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 flex flex-col justify-center"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-100 to-purple-100 text-pink-700 text-xs font-black uppercase tracking-widest mb-4 w-fit border border-pink-200/70 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-pink-600 animate-pulse" />
                <span>Meet Your Artist</span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight leading-tight mb-2">
                Shivani Shakya
              </h2>
              <p className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 mb-6">
                Founder & Lead Makeup Artist
              </p>

              {/* Description */}
              <p className="text-gray-600 text-lg font-medium leading-relaxed mb-6">
                Shivani Shakya is the Founder & Lead Makeup Artist at GlamXpress. With 5+ years of professional experience, she specializes in Bridal Makeup, HD Makeup, Party Makeup, Engagement Looks and Premium Hairstyling. Her mission is to make every client look beautiful, confident and camera-ready through personalized beauty services at home using hygienic practices and premium products.
              </p>

              {/* Founder Quote */}
              <div className="mb-8 p-5 rounded-2xl bg-gradient-to-r from-pink-50/80 via-purple-50/40 to-white border-l-4 border-pink-500 shadow-sm relative">
                <Quote className="w-6 h-6 text-pink-400/50 absolute top-3 right-4" />
                <p className="text-gray-800 font-semibold italic text-base sm:text-lg leading-snug">
                  &ldquo;Every woman deserves to look confident, beautiful, and unforgettable.&rdquo;
                </p>
                <p className="text-xs font-black text-pink-600 uppercase tracking-widest mt-2">
                  — Shivani Shakya
                </p>
              </div>

              {/* Highlight Tags */}
              <div className="mb-8">
                <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Expertise & Service Guarantee</h4>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    'Bridal Specialist',
                    'HD Makeup Expert',
                    'Party Makeup',
                    'Premium Hairstylist',
                    'Home Service Expert',
                    'Hygienic Products'
                  ].map((badge, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ scale: 1.04, y: -2 }}
                      className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-pink-100 shadow-sm text-gray-800 font-bold text-sm hover:border-pink-300 hover:shadow-md transition-all"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{badge}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Four Statistic Cards (Glassmorphism) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                {[
                  { value: '500+', label: 'Happy Clients' },
                  { value: '5+', label: 'Years Experience' },
                  { value: '150+', label: 'Bridal Makeovers' },
                  { value: '4.9★', label: 'Client Rating' }
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="p-4 rounded-2xl bg-white/80 backdrop-blur-md border border-pink-100/90 shadow-sm text-center hover:shadow-lg hover:border-pink-300 transition-all duration-300 group"
                  >
                    <p className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 mb-1 group-hover:scale-105 transition-transform">
                      {stat.value}
                    </p>
                    <p className="text-xs font-bold text-gray-600">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Social Icons & CTA Container */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6">
                {/* Premium CTA Button */}
                <motion.a
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  href="#booking"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4.5 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-black rounded-full transition-all shadow-[0_15px_35px_rgba(219,39,119,0.35)] hover:shadow-[0_20px_45px_rgba(219,39,119,0.5)] border border-white/20 text-lg group"
                >
                  <span>Book Your Appointment</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.a>

                {/* Social & Contact Icons */}
                <div className="flex items-center justify-center sm:justify-start gap-3">
                  <motion.a
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    href="https://www.instagram.com/glamxpress.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Follow on Instagram"
                    className="w-12 h-12 rounded-full bg-white border border-pink-100 shadow-sm flex items-center justify-center text-pink-600 hover:bg-gradient-to-tr hover:from-pink-500 hover:to-purple-600 hover:text-white hover:border-transparent transition-all duration-300"
                  >
                    <Instagram className="w-5 h-5" />
                  </motion.a>

                  <motion.a
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    href="https://wa.me/919312622229?text=Hi%20Shivani!%20I%20would%20like%20to%20book%20an%20appointment%20with%20you."
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Chat on WhatsApp"
                    className="w-12 h-12 rounded-full bg-white border border-pink-100 shadow-sm flex items-center justify-center text-emerald-600 hover:bg-[#25D366] hover:text-white hover:border-transparent transition-all duration-300"
                  >
                    <MessageCircle className="w-5 h-5" />
                  </motion.a>

                  <motion.a
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    href="tel:+919312622229"
                    title="Call Artist"
                    className="w-12 h-12 rounded-full bg-white border border-pink-100 shadow-sm flex items-center justify-center text-purple-600 hover:bg-purple-600 hover:text-white hover:border-transparent transition-all duration-300"
                  >
                    <Phone className="w-5 h-5" />
                  </motion.a>
                </div>
              </div>

            </motion.div>

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-8 tracking-tight">
                Get in Touch with <span className="text-pink-600">GlamXpress</span>
              </h2>
              <p className="text-xl text-gray-600 mb-12 font-medium leading-relaxed">
                GlamXpress provides professional beauty and makeup services at home including bridal makeup, party makeup, nail services and more.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-pink-50 flex items-center justify-center text-pink-600 shadow-lg shadow-pink-500/10 border border-pink-100">
                    <User className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-pink-600 uppercase tracking-widest mb-1">Founder & Lead Makeup Artist</h4>
                    <p className="text-2xl font-black text-gray-900">Shivani Shakya</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-pink-50 flex items-center justify-center text-pink-600 shadow-lg shadow-pink-500/10 border border-pink-100">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-pink-600 uppercase tracking-widest mb-1">Phone</h4>
                    <a href="tel:+919312622229" className="text-2xl font-black text-gray-900 hover:text-pink-600 transition-colors">9312622229</a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-pink-50 flex items-center justify-center text-pink-600 shadow-lg shadow-pink-500/10 border border-pink-100">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-pink-600 uppercase tracking-widest mb-1">Service Area</h4>
                    <p className="text-2xl font-black text-gray-900">Delhi NCR / Noida / Greater Noida</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-pink-500 to-purple-600 rounded-[3rem] blur-2xl opacity-10"></div>
              <div className="relative bg-white p-10 rounded-[3rem] shadow-2xl border border-pink-100">
                <h3 className="text-3xl font-black text-gray-900 mb-6 tracking-tight">Ready to Glow?</h3>
                <p className="text-gray-600 mb-10 font-medium">
                  Scan the QR or click below to start your booking on WhatsApp. We're ready to bring the salon to you!
                </p>
                <a
                  href="https://wa.me/919312622229?text=Hi%20GlamXpress!%20I%20have%20an%20enquiry%20regarding%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-4 w-full py-6 bg-[#25D366] text-white font-black rounded-2xl hover:bg-[#20bd5a] transition-all shadow-xl shadow-green-500/20 text-xl"
                >
                  <MessageCircle className="w-7 h-7" />
                  Chat on WhatsApp
                </a>
                <div className="mt-8 pt-8 border-t border-gray-100 flex justify-center">
                  <div className="flex items-center gap-2 text-gray-400 font-bold text-sm">
                    <Sparkles className="w-4 h-4 text-pink-500" />
                    Trusted by 500+ Happy Clients
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Booking Form Section */}
      <section id="booking" className="py-24 bg-pink-50/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight flex flex-wrap items-center justify-center gap-4"
            >
              <span>Book Your <span className="text-pink-600">Appointment</span></span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-100 text-gray-900 rounded-full text-xs font-bold border border-green-200 shadow-sm whitespace-nowrap">
                <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                Verified Booking Only
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 font-medium"
            >
              Fill in the details below and we'll get back to you to confirm your slot.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-pink-100"
          >
            {/* Safety Notice Box */}
            <div className="bg-[#ffe6ea] p-[12px] rounded-[10px] mb-[15px] text-gray-900 border border-pink-100 shadow-sm">
              <div className="font-black text-sm mb-2 flex items-center gap-2">
                <span>⚠️</span> For Safety & Quality Service:
              </div>
              <ul className="text-xs space-y-1 font-bold opacity-90">
                <li className="flex items-start gap-2">
                  <span className="text-pink-600">•</span>
                  Full customer details are mandatory
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600">•</span>
                  Advance payment is required to confirm booking
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-600">•</span>
                  Fake or incomplete bookings will be rejected
                </li>
              </ul>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-black text-gray-700 uppercase tracking-widest ml-1">Full Name *</label>
                  <input
                    required
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all font-medium"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-black text-gray-700 uppercase tracking-widest ml-1">Phone Number *</label>
                  <input
                    required
                    type="tel"
                    placeholder="10-digit mobile number"
                    className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all font-medium"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-black text-gray-700 uppercase tracking-widest ml-1">Service Required *</label>
                  <select
                    required
                    className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all font-medium appearance-none"
                    value={formState.service}
                    onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                  >
                    <option value="" disabled>Select a Service</option>
                    {SERVICES.map(service => (
                      <option key={service.id} value={service.name}>{service.name}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-black text-gray-700 uppercase tracking-widest ml-1">Date *</label>
                    <input
                      required
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all font-medium"
                      value={formState.date}
                      onChange={(e) => setFormState({ ...formState, date: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-black text-gray-700 uppercase tracking-widest ml-1">Time *</label>
                    <select
                      required
                      className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all font-medium appearance-none"
                      value={formState.time || ''}
                      onChange={(e) => setFormState({ ...formState, time: e.target.value })}
                    >
                      <option value="">Time</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="12:00 PM">12:00 PM</option>
                      <option value="01:00 PM">01:00 PM</option>
                      <option value="02:00 PM">02:00 PM</option>
                      <option value="03:00 PM">03:00 PM</option>
                      <option value="04:00 PM">04:00 PM</option>
                      <option value="05:00 PM">05:00 PM</option>
                      <option value="06:00 PM">06:00 PM</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-black text-gray-700 uppercase tracking-widest ml-1">Full Address with landmark *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="House No, Street, Landmark, Apartment Name"
                  className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all font-medium resize-none"
                  value={formState.address || ''}
                  onChange={(e) => setFormState({ ...formState, address: e.target.value })}
                ></textarea>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-black text-gray-700 uppercase tracking-widest ml-1">Message (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="Any special requests or details..."
                  className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all font-medium resize-none"
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                ></textarea>
              </div>

              <div className="flex items-start space-x-3 p-4 bg-pink-50/50 rounded-2xl border border-pink-100">
                <input
                  type="checkbox"
                  id="agreedToSafetyHome"
                  required
                  checked={formState.agreedToSafety || false}
                  onChange={(e) => setFormState({ ...formState, agreedToSafety: e.target.checked })}
                  className="mt-1 h-5 w-5 text-pink-600 border-gray-300 rounded focus:ring-pink-500 cursor-pointer"
                />
                <label htmlFor="agreedToSafetyHome" className="text-sm text-gray-700 cursor-pointer font-bold leading-tight">
                  I confirm this is a genuine booking and agree to verification for safety purposes *
                </label>
              </div>

              <div className="bg-[#fff3cd] p-[10px] rounded-[8px] font-semibold text-center mb-[10px] text-gray-800 text-sm border border-yellow-100">
                Booking will be confirmed only after ₹199 advance payment (adjusted in final bill).
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-6 bg-pink-600 text-white font-black rounded-2xl hover:bg-pink-700 transition-all shadow-xl shadow-pink-500/20 text-xl"
              >
                Confirm Booking
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Instagram Beauty Feed */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-center gap-2 mb-4"
            >
              <Instagram className="w-6 h-6 text-pink-600" />
              <span className="text-pink-600 font-black uppercase tracking-[0.3em] text-sm">@glamxpress.beauty</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight"
            >
              Follow Our Beauty <span className="text-pink-600">Work on Instagram</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-16">
            {[
              "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1560869713-7d0a29430803?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1604654894610-df490c9a55af?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
            ].map((img, index) => (
              <motion.a
                key={index}
                href="https://www.instagram.com/glamxpress.in/"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative aspect-square rounded-3xl overflow-hidden shadow-lg"
              >
                <img
                  src={img}
                  alt={`Instagram post ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Instagram className="text-white w-10 h-10 drop-shadow-lg" />
                </div>
              </motion.a>
            ))}
          </div>

          <div className="text-center">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://www.instagram.com/glamxpress.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-10 py-5 bg-pink-600 text-white font-black rounded-full hover:bg-pink-700 transition-all shadow-xl shadow-pink-500/20"
            >
              <Instagram className="w-6 h-6" />
              Follow us on Instagram
            </motion.a>
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-br from-pink-600 to-purple-700">
        {/* Decorative Blobs */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-white"
          >
            <h2 className="text-4xl md:text-7xl font-black mb-8 tracking-tight leading-tight">
              Book Your Beauty <br className="hidden md:block" /> Appointment Today
            </h2>
            <p className="text-xl md:text-2xl text-pink-100 mb-14 max-w-3xl mx-auto font-medium leading-relaxed">
              Get professional salon services at home with GlamXpress. Experience luxury beauty treatments in the comfort of your own space.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/919312622229?text=Hi%20GlamXpress!%20I%20would%20like%20to%20book%20a%20beauty%20service.%20Please%20help%20me."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-12 py-6 bg-white text-pink-600 font-black rounded-full hover:bg-pink-50 transition-all shadow-2xl shadow-black/20 text-lg w-full sm:w-auto"
              >
                <MessageCircle className="w-6 h-6" />
                Book on WhatsApp
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center justify-center px-12 py-6 bg-white/10 backdrop-blur-md border-2 border-white/30 text-white font-black rounded-full hover:bg-white/20 transition-all shadow-2xl text-lg w-full sm:w-auto"
              >
                View Services
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WhatsApp Group Section */}
      <section className="py-24 bg-gradient-to-br from-pink-500 to-purple-600 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:w-1/2"
            >
              <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight leading-tight">
                Join Our WhatsApp <br /> <span className="text-pink-200">Beauty Offers Group</span>
              </h2>
              <p className="text-xl text-pink-50 mb-8 font-medium leading-relaxed">
                Get exclusive discounts, beauty tips, and early access to our new packages directly on your phone. Don't miss out on our special deals!
              </p>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://chat.whatsapp.com/BU16qdl7rRv64NSAmZw2K2"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-10 py-5 bg-white text-pink-600 font-black rounded-full hover:bg-pink-50 transition-all shadow-2xl shadow-black/20 text-lg"
              >
                <MessageCircle className="w-6 h-6" />
                Join Group Now
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:w-1/2 flex justify-center"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 rounded-[3rem] blur-2xl"></div>
                <div className="relative bg-white/10 backdrop-blur-md p-8 rounded-[3rem] border border-white/20 shadow-2xl">
                  <div className="bg-white p-4 rounded-2xl mb-6 inline-block">
                    <MessageCircle className="w-12 h-12 text-pink-600" />
                  </div>
                  <h3 className="text-2xl font-black mb-2">Exclusive Community</h3>
                  <p className="text-pink-100 font-medium">Join 200+ beauty lovers in our community.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-8"
            onClick={() => setLightboxItem(null)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute top-6 right-6 text-white hover:text-pink-500 transition-colors p-3 z-[110] bg-white/10 backdrop-blur-md rounded-2xl border border-white/20"
              onClick={() => setLightboxItem(null)}
            >
              <X className="w-8 h-8" />
            </motion.button>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                className="max-h-[80vh] w-auto rounded-[2.5rem] shadow-2xl border border-white/10"
                referrerPolicy="no-referrer"
              />

              <div className="mt-8 text-center">
                <span className="inline-block bg-pink-600 px-4 py-2 rounded-2xl text-xs font-black text-white uppercase tracking-[0.3em] mb-4 shadow-lg shadow-pink-500/40">
                  {lightboxItem.category}
                </span>
                <h3 className="text-white font-black text-3xl md:text-4xl tracking-tight">{lightboxItem.alt}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <PromoPopup />
    </div>
  );
};

export default Home;