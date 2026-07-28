import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ServicesPage from './pages/ServicesPage';
import BookPage from './pages/BookPage';
import ProfessionalsPage from './pages/ProfessionalsPage';
import AdminPage from './pages/AdminPage';

// Simple Contact Placeholder since it wasn't a complex requirement, we can inline it or route to a page. 
// For structure, I'll add a simple text page for Contact/Support if accessed directly.
const ContactPlaceholder = () => (
  <div className="min-h-[50vh] flex flex-col items-center justify-center p-8 text-center dark:bg-gray-900">
    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Contact Support</h1>
    <p className="text-gray-600 dark:text-gray-300">For immediate assistance, please call +91 9312622229 or email glamxpress.beauty@gmail.com</p>
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/book" element={<BookPage />} />
            <Route path="/professionals" element={<ProfessionalsPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/contact" element={<ContactPlaceholder />} />
          </Routes>
        </main>
        
        {/* Floating WhatsApp Button */}
        <motion.a
          initial={{ scale: 0, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          transition={{ 
            type: "spring", 
            stiffness: 260, 
            damping: 20,
            delay: 1 
          }}
          href="https://wa.me/919312622229?text=Hello%20GlamXpress!%20I%20would%20like%20to%20book%20a%20beauty%20service."
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-8 right-8 bg-[#25D366] text-white p-5 rounded-full shadow-[0_20px_50px_rgba(37,211,102,0.4)] hover:bg-[#20bd5a] transition-all z-[100] flex items-center justify-center group"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-8 h-8 fill-white/10" />
          
          {/* Tooltip */}
          <span className="absolute right-full mr-4 bg-white text-gray-900 px-4 py-2 rounded-xl text-sm font-black shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0 whitespace-nowrap pointer-events-none border border-gray-100">
            Book on WhatsApp
            <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-white rotate-45 border-t border-r border-gray-100"></div>
          </span>

          {/* Pulse Effect */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse opacity-40 pointer-events-none"></span>
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 pointer-events-none"></span>
        </motion.a>

        <Footer />
      </div>
    </Router>
  );
};

export default App;