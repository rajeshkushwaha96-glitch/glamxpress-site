import { Booking, BookingStatus, Professional } from '../types';
import { PROFESSIONALS, GOOGLE_SHEETS_WEB_APP_URL } from '../constants';

// In-memory store for session (resets on refresh)
let bookingsStore: Booking[] = [];

export const getAllBookings = (): Promise<Booking[]> => {
  return Promise.resolve([...bookingsStore]);
};

export const createBooking = async (
  bookingData: Omit<Booking, 'id' | 'status' | 'commission'>
): Promise<Booking> => {
  
  if (!GOOGLE_SHEETS_WEB_APP_URL) {
    throw new Error("Configuration Error: API URL is missing.");
  }

  try {
    // 1. Prepare Payload with Explicit Action
    const payload = {
      action: 'create',
      customerName: bookingData.customerName,
      mobile: bookingData.phone,
      service: bookingData.serviceName,
      city: bookingData.city,
      area: bookingData.area,
      address: bookingData.address,
      date: bookingData.date,
      time: bookingData.time,
      assignedProfessional: bookingData.assignedProfessionalName, // Suggestion only
      notes: bookingData.notes || '',
    };

    console.log("Sending booking request...", payload);

    // 2. Call Backend
    const response = await fetch(GOOGLE_SHEETS_WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    
    const result = await response.json();
    console.log("Server Response:", result);

    if (result.success === false) {
      throw new Error(result.message || "Server declined the booking.");
    }

    // 3. ID Handling (Robust Fallback)
    let serverBookingId = result.bookingId;

    if (!serverBookingId) {
      // If backend is outdated or fails to return ID, generate a fallback to keep app functional
      console.warn("BACKEND WARNING: Response missing 'bookingId'. Using fallback ID to prevent crash.", result);
      serverBookingId = "GX-LOC-" + Math.floor(100000 + Math.random() * 900000); 
    } else {
      serverBookingId = String(serverBookingId);
    }

    // 4. Resolve Final Data
    let assignedProName = result.assignedProfessional;
    
    // If backend didn't return a pro, use the suggested one or Default to Unassigned
    if (!assignedProName) {
        assignedProName = bookingData.assignedProfessionalName || "Unassigned";
    }

    let assignedProId: string | undefined = undefined;
    let status = BookingStatus.PENDING;

    // Map Name to ID locally if assigned
    if (assignedProName && assignedProName !== "Unassigned") {
      status = BookingStatus.ASSIGNED;
      const pro = PROFESSIONALS.find(p => p.name === assignedProName);
      if (pro) assignedProId = pro.id;
    }

    // 5. Create Object
    const newBooking: Booking = {
      ...bookingData,
      id: serverBookingId,
      status: status,
      assignedProfessionalName: assignedProName,
      assignedProfessionalId: assignedProId,
      commission: 0,
    };

    // 6. Update Local Store
    bookingsStore.unshift(newBooking);
    return newBooking;

  } catch (error) {
    console.error("Booking Logic Failed:", error);
    throw error;
  }
};

export const updateBookingStatus = async (bookingId: string, status: string): Promise<void> => {
  // Update local store optimistic
  const booking = bookingsStore.find(b => b.id === bookingId);
  if (booking) booking.status = status as BookingStatus;

  if (GOOGLE_SHEETS_WEB_APP_URL) {
    try {
      await fetch(GOOGLE_SHEETS_WEB_APP_URL, {
        method: "POST",
        body: JSON.stringify({
          action: 'updateStatus',
          bookingId: bookingId,
          status: status
        }),
      });
    } catch (error) {
      console.error("Status update failed on server:", error);
    }
  }
};

export const updateAssignedProfessional = async (bookingId: string, professionalName: string): Promise<void> => {
  const booking = bookingsStore.find(b => b.id === bookingId);
  
  if (GOOGLE_SHEETS_WEB_APP_URL) {
    try {
      const response = await fetch(GOOGLE_SHEETS_WEB_APP_URL, {
        method: "POST",
        body: JSON.stringify({
          action: 'assignProfessional',
          bookingId: bookingId,
          professional: professionalName
        }),
      });
      
      const result = await response.json();
      
      // We process success but log errors softly to not break UI if server is picky
      if (!result.success) {
        console.warn("Server reported issue assigning professional:", result.message);
      }

      // Update local state regardless to reflect UI change (Optimistic UI)
      if (booking) {
        booking.assignedProfessionalName = professionalName;
        const pro = PROFESSIONALS.find(p => p.name === professionalName);
        booking.assignedProfessionalId = pro ? pro.id : undefined;
        booking.status = BookingStatus.ASSIGNED;
      }

    } catch (error) {
      console.error("Professional assignment failed:", error);
      // Don't throw here to avoid crashing the Admin UI
    }
  }
};