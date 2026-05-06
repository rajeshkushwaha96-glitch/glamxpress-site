import React, { useEffect, useState } from 'react';
import { getAllBookings, updateBookingStatus, updateAssignedProfessional } from '../services/logic';
import { Booking, BookingStatus } from '../types';
import { PROFESSIONALS } from '../constants';
import { LayoutDashboard, Calendar, CheckCircle, AlertCircle, MessageCircle, Send } from 'lucide-react';

const AdminPage: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loadingUpdate, setLoadingUpdate] = useState<string | null>(null);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalCommission: 0,
    pending: 0,
    activePros: 0
  });

  const loadData = () => {
    getAllBookings().then(data => {
      setBookings(data);
      calculateStats(data);
    });
  };

  useEffect(() => {
    loadData();
    // Poll for updates (simple sync mechanism)
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  const calculateStats = (data: Booking[]) => {
    const totalCommission = data.reduce((acc, curr) => acc + curr.commission, 0);
    const pending = data.filter(b => b.status === BookingStatus.PENDING).length;
    setStats({
      totalBookings: data.length,
      totalCommission,
      pending,
      activePros: 3 // Mock count
    });
  }

  const handleStatusChange = async (bookingId: string, newStatus: string) => {
    if (!bookingId) return;
    setLoadingUpdate(bookingId);
    try {
      await updateBookingStatus(bookingId, newStatus);
      setToast({ message: "Status updated successfully", type: "success" });
      setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: newStatus as BookingStatus } : b));
    } catch (err) {
      console.error(err);
      setToast({ message: "Failed to update status", type: "error" });
    } finally {
      setLoadingUpdate(null);
      setTimeout(() => setToast(null), 3000);
    }
  };

  const handleProfessionalChange = async (bookingId: string, professionalName: string) => {
    if (!bookingId) return;
    setLoadingUpdate(bookingId);
    try {
      await updateAssignedProfessional(bookingId, professionalName);
      setToast({ message: "Professional updated successfully", type: "success" });
      setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, assignedProfessionalName: professionalName } : b));
    } catch (err) {
      console.error(err);
      setToast({ message: "Failed to assign. Check availability.", type: "error" });
    } finally {
      setLoadingUpdate(null);
      setTimeout(() => setToast(null), 3000);
    }
  };

  const getCustomerWhatsAppLink = (booking: Booking) => {
    let phone = booking.phone.replace(/\D/g, '');
    if (phone.length === 10) phone = '91' + phone;

    const message = `Hi ${booking.customerName}, your booking ${booking.id} is confirmed.
Service: ${booking.serviceName}
Date: ${booking.date}
Time: ${booking.time}
Professional: ${booking.assignedProfessionalName || 'Pending'}
– GlamXpress`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  const getProfessionalWhatsAppLink = (booking: Booking) => {
    const pro = PROFESSIONALS.find(p => p.name === booking.assignedProfessionalName);
    if (!pro) return null;

    let phone = pro.mobile.replace(/\D/g, '');
    if (phone.length === 10) phone = '91' + phone;

    const message = `New booking assigned:
Booking ID: ${booking.id}
Customer: ${booking.customerName}
Service: ${booking.serviceName}
Date: ${booking.date}
Time: ${booking.time}
Location: ${booking.area}, ${booking.city}
Please confirm.`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  const STATUS_OPTIONS = [
    BookingStatus.PENDING,
    BookingStatus.ASSIGNED, 
    BookingStatus.ON_THE_WAY,
    BookingStatus.COMPLETED,
    BookingStatus.CANCELLED
  ];

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6 relative">
      
      {toast && (
        <div className={`fixed top-20 right-6 z-50 px-4 py-3 rounded-lg shadow-lg flex items-center animate-bounce-in ${
          toast.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
        }`}>
          {toast.type === 'success' ? <CheckCircle className="w-5 h-5 mr-2" /> : <AlertCircle className="w-5 h-5 mr-2" />}
          {toast.message}
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">GlamXpress Dashboard</h1>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
           <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
             <div className="flex items-center">
               <div className="p-3 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300">
                 <LayoutDashboard className="h-6 w-6" />
               </div>
               <div className="ml-4">
                 <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Bookings</p>
                 <p className="text-2xl font-semibold text-gray-900 dark:text-white">{stats.totalBookings}</p>
               </div>
             </div>
           </div>
           
           <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
             <div className="flex items-center">
               <div className="p-3 rounded-full bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-300">
                 <Calendar className="h-6 w-6" />
               </div>
               <div className="ml-4">
                 <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Pending</p>
                 <p className="text-2xl font-semibold text-gray-900 dark:text-white">{stats.pending}</p>
               </div>
             </div>
           </div>
        </div>

        {/* Table */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Recent Bookings</h2>
          <div className="overflow-x-auto min-h-[300px]">
            <table className="min-w-full text-left text-sm whitespace-nowrap">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400">
                  <th className="px-4 py-3 font-medium">ID</th>
                  <th className="px-4 py-3 font-medium">Customer</th>
                  <th className="px-4 py-3 font-medium">Service</th>
                  <th className="px-4 py-3 font-medium">Assigned To</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-gray-50 dark:hover:bg-gray-750">
                    <td className="px-4 py-3 font-mono text-gray-500">{booking.id}</td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                      <div className="font-medium text-gray-900 dark:text-white">{booking.customerName}</div>
                      <div className="text-xs text-gray-400">{booking.city}, {booking.area}</div>
                    </td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                      <div className="font-medium">{booking.serviceName}</div>
                      <div className="text-xs text-gray-400">{booking.date} {booking.time}</div>
                    </td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                      <select
                        value={booking.assignedProfessionalName || 'Unassigned'}
                        disabled={loadingUpdate === booking.id}
                        onChange={(e) => handleProfessionalChange(booking.id, e.target.value)}
                        className="px-2 py-1 pr-8 rounded text-xs font-medium border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-pink-500 cursor-pointer w-full max-w-[140px]"
                      >
                        <option value="Unassigned">Unassigned</option>
                        {PROFESSIONALS.map((pro) => (
                          <option key={pro.id} value={pro.name}>
                            {pro.name} ({pro.city})
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={booking.status}
                        disabled={loadingUpdate === booking.id}
                        onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                        className="px-3 py-1 pr-8 rounded-full text-xs font-medium border-0 cursor-pointer focus:ring-2 focus:ring-pink-500 bg-gray-100"
                      >
                        {STATUS_OPTIONS.map(status => (
                          <option key={status} value={status}>{status}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex space-x-2">
                         <a 
                           href={getCustomerWhatsAppLink(booking)}
                           target="_blank"
                           rel="noopener noreferrer"
                           className="p-2 text-green-600 hover:bg-green-100 rounded-full"
                           title="WhatsApp Customer"
                         >
                           <MessageCircle className="w-4 h-4" />
                         </a>
                         {booking.assignedProfessionalName && booking.assignedProfessionalName !== 'Unassigned' && (
                            <a 
                              href={getProfessionalWhatsAppLink(booking) || '#'}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 text-pink-600 hover:bg-pink-100 rounded-full"
                              title="Notify Professional"
                            >
                              <Send className="w-4 h-4" />
                            </a>
                         )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminPage;