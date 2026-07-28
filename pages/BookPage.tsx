import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { SERVICES, PROFESSIONALS } from '../constants';
import { createBooking } from '../services/logic';
import { Calendar, Clock, MapPin, User, Phone, CheckCircle, Loader2, AlertCircle, FileText, Building, MessageCircle, Share2 } from 'lucide-react';
import { Service, Booking } from '../types';

const CITIES = ['Delhi', 'Noida'];
const AREAS_BY_CITY: Record<string, string[]> = {
  'Delhi': ['Mukundpur', 'Azadpur', 'Sonia Vihar'],
  'Noida': ['Sector 15', 'Sector 18', 'Sector 62', 'Other Sectors']
};

const BookPage: React.FC = () => {
  const { search } = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(search);
  const preSelectedServiceId = queryParams.get('service');

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    serviceId: preSelectedServiceId || '',
    city: '',
    area: '',
    address: '',
    date: '',
    time: '',
    notes: '',
    agreedToSafety: false,
  });

  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [successBooking, setSuccessBooking] = useState<Booking | null>(null);
  const [availableAreas, setAvailableAreas] = useState<string[]>([]);

  useEffect(() => {
    if (formData.serviceId) {
      const s = SERVICES.find(svc => svc.id === formData.serviceId);
      setSelectedService(s || null);
    }
  }, [formData.serviceId]);

  useEffect(() => {
    if (formData.city) {
      setAvailableAreas(AREAS_BY_CITY[formData.city] || []);
      if (!AREAS_BY_CITY[formData.city]?.includes(formData.area)) {
        setFormData(prev => ({ ...prev, area: '' }));
      }
    } else {
      setAvailableAreas([]);
    }
  }, [formData.city]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    setError(null);
  };

  const handleServiceSelect = (id: string) => {
    setFormData({...formData, serviceId: id});
    setStep(2);
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date || !formData.time || !formData.city || !formData.area || !formData.serviceId || !formData.address || !formData.agreedToSafety) {
      setError("Please fill in all required fields and confirm the safety agreement.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // 1. Send data to Logic Layer -> Server
      const booking = await createBooking({
        customerName: formData.name,
        phone: formData.phone,
        serviceId: formData.serviceId,
        serviceName: selectedService?.name || 'Unknown',
        city: formData.city,
        area: formData.area,
        address: formData.address,
        date: formData.date,
        time: formData.time,
        notes: formData.notes,
        assignedProfessionalName: undefined // Server decides
      });
      
      // 2. Only proceed if valid booking object returned with ID
      if (booking && booking.id) {
        const message = `Hello GlamXpress,

Name: ${formData.name}
Phone: ${formData.phone}
Service: ${selectedService?.name || 'Unknown'}
Date: ${formData.date}
Time: ${formData.time}
Address: ${formData.address}, ${formData.area}, ${formData.city}`;

        const whatsappUrl = `https://wa.me/919312622229?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
        
        // Navigate home after opening WhatsApp
        navigate('/');
      } else {
        throw new Error("Invalid booking response from server.");
      }
      
    } catch (err: any) {
      console.error("Booking Page Error:", err);
      setError(err.message || "Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getCustomerWhatsAppLink = () => {
    if (!successBooking?.id) return '#';
    
    const message = `Hi ${successBooking.customerName} 👋

Your booking is confirmed ✅

🆔 Booking ID: ${successBooking.id}
💄 Service: ${successBooking.serviceName}
📅 Date: ${successBooking.date}
⏰ Time: ${successBooking.time}
📍 Area: ${successBooking.area}, ${successBooking.city}
👩‍🎨 Professional: ${successBooking.assignedProfessionalName || 'Unassigned'}

Thank you for choosing GlamXpress 💖`;

    let phone = successBooking.phone.replace(/\D/g, '');
    if (phone.length === 10) phone = '91' + phone;

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  const getProfessionalWhatsAppLink = () => {
    if (!successBooking?.assignedProfessionalId) return '#';
    const pro = PROFESSIONALS.find(p => p.id === successBooking.assignedProfessionalId);
    if (!pro) return '#';

    const message = `Hi ${pro.name} 👋

New booking assigned to you ✅

🆔 Booking ID: ${successBooking.id}
💄 Service: ${successBooking.serviceName}
📅 Date: ${successBooking.date}
⏰ Time: ${successBooking.time}
📍 Location: ${successBooking.area}, ${successBooking.city}
📞 Customer: ${successBooking.customerName} (${successBooking.phone})

Please confirm availability.`;

    let phone = pro.mobile.replace(/\D/g, '');
    if (phone.length === 10) phone = '91' + phone;

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        
        {/* Progress Steps */}
        <div className="mb-10">
          <div className="flex items-center justify-center">
             {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${step >= s ? 'bg-pink-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'}`}>
                    {s}
                  </div>
                  {s < 3 && <div className={`w-16 h-1 ${step > s ? 'bg-pink-600' : 'bg-gray-200 dark:bg-gray-700'}`}></div>}
                </div>
             ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-2 px-10 max-w-sm mx-auto">
             <span>Service</span>
             <span>Details</span>
             <span>Confirm</span>
          </div>
        </div>

        {/* Safety & Quality Notice */}
        <div className="mb-8 bg-[#ffe6ea] border border-pink-100 rounded-2xl p-5 sm:p-6 shadow-sm transition-all duration-300">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 bg-white p-2 rounded-xl shadow-sm">
              <AlertCircle className="h-6 w-6 text-pink-600" />
            </div>
            <div>
              <h3 className="text-base font-black text-gray-900 tracking-tight mb-2">
                For Safety & Quality Service:
              </h3>
              <ul className="space-y-2">
                {[
                  "Full customer details are mandatory",
                  "Advance payment is required to confirm booking",
                  "Fake or incomplete bookings will be rejected"
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-sm text-gray-800 font-bold">
                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mr-3 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
          
          {/* STEP 1: Select Service */}
          {step === 1 && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Select a Service</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SERVICES.map((service) => (
                  <div 
                    key={service.id}
                    onClick={() => handleServiceSelect(service.id)}
                    className={`cursor-pointer border rounded-xl p-4 flex items-center space-x-4 transition-all hover:bg-pink-50 dark:hover:bg-gray-700 ${formData.serviceId === service.id ? 'border-pink-500 bg-pink-50 dark:bg-gray-700 ring-2 ring-pink-500' : 'border-gray-200 dark:border-gray-600'}`}
                  >
                    <img src={service.image} alt={service.name} className="w-16 h-16 rounded-lg object-cover" />
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{service.name}</h3>
                      <p className="text-sm text-gray-500">₹{service.price} • {service.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Details Form */}
          {step === 2 && selectedService && (
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                 <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Booking Details</h2>
                 <button onClick={() => setStep(1)} className="text-sm text-pink-600 hover:underline">Change Service</button>
              </div>

              <div className="bg-pink-50 dark:bg-pink-900/20 rounded-lg p-4 mb-6 flex items-center">
                 <img src={selectedService.image} alt="Service" className="w-12 h-12 rounded object-cover mr-4" />
                 <div>
                    <p className="font-bold text-gray-900 dark:text-white">{selectedService.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Total: ₹{selectedService.price}</p>
                 </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Service Required *</label>
                    <select 
                      name="serviceId" 
                      required 
                      value={formData.serviceId} 
                      onChange={handleChange} 
                      className="block w-full p-3 border border-gray-300 rounded-xl dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                    >
                      <option value="">Select a Service</option>
                      {SERVICES.map(s => <option key={s.id} value={s.id}>{s.name} - ₹{s.price}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Full Name *</label>
                    <input type="text" name="name" required value={formData.name} onChange={handleChange} className="block w-full p-3 border border-gray-300 rounded-xl dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all" placeholder="Enter your full name" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Phone Number *</label>
                    <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="block w-full p-3 border border-gray-300 rounded-xl dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all" placeholder="10-digit mobile number" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">City *</label>
                    <select name="city" required value={formData.city} onChange={handleChange} className="block w-full p-3 border border-gray-300 rounded-xl dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all">
                      <option value="">Select City</option>
                      {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Area *</label>
                    <select name="area" required disabled={!formData.city} value={formData.area} onChange={handleChange} className="block w-full p-3 border border-gray-300 rounded-xl dark:bg-gray-700 dark:text-white disabled:opacity-50 focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all">
                      <option value="">{formData.city ? 'Select Area' : 'Select City First'}</option>
                      {availableAreas.map(a => <option key={a} value={a}>{a}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Preferred Date *</label>
                    <input type="date" name="date" required min={new Date().toISOString().split('T')[0]} value={formData.date} onChange={handleChange} className="block w-full p-3 border border-gray-300 rounded-xl dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Preferred Time *</label>
                    <select name="time" required value={formData.time} onChange={handleChange} className="block w-full p-3 border border-gray-300 rounded-xl dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all">
                      <option value="">Select Time</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="13:00">01:00 PM</option>
                      <option value="14:00">02:00 PM</option>
                      <option value="15:00">03:00 PM</option>
                      <option value="16:00">04:00 PM</option>
                      <option value="17:00">05:00 PM</option>
                      <option value="18:00">06:00 PM</option>
                    </select>
                  </div>
                </div>
                
                <div>
                   <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Full Address with landmark *</label>
                   <textarea name="address" rows={3} required value={formData.address} onChange={handleChange} className="block w-full p-3 border border-gray-300 rounded-xl dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all" placeholder="House No, Street, Landmark, Apartment Name"></textarea>
                </div>

                <div>
                   <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Special Instructions (Optional)</label>
                   <textarea name="notes" rows={2} value={formData.notes} onChange={handleChange} className="block w-full p-3 border border-gray-300 rounded-xl dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all" placeholder="Any specific requirements..."></textarea>
                </div>

                <div className="flex items-start space-x-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-100 dark:border-gray-700">
                  <input 
                    type="checkbox" 
                    id="agreedToSafety" 
                    name="agreedToSafety" 
                    required 
                    checked={formData.agreedToSafety} 
                    onChange={handleChange}
                    className="mt-1 h-5 w-5 text-pink-600 border-gray-300 rounded focus:ring-pink-500 cursor-pointer"
                  />
                  <label htmlFor="agreedToSafety" className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer font-medium leading-tight">
                    I confirm this is a genuine booking and agree to verification for safety purposes *
                  </label>
                </div>

                {error && (
                  <div className="bg-red-50 text-red-700 p-3 rounded-lg flex items-center text-sm border border-red-200">
                    <AlertCircle className="h-4 w-4 mr-2" />
                    {error}
                  </div>
                )}

                <div className="bg-[#fff3cd] p-[10px] rounded-[8px] font-semibold text-center mb-[10px] text-gray-800 text-sm border border-yellow-100">
                  Booking will be confirmed only after ₹199 advance payment (adjusted in final bill).
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 disabled:opacity-70 transition-all"
                >
                  {loading ? <Loader2 className="animate-spin h-5 w-5" /> : 'Confirm Booking'}
                </button>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default BookPage;