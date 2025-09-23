import { useEffect, useState } from "react";
import axiosInstance from "./useAxiosInstance";
import toast from "react-hot-toast";
import { format, parseISO, subHours, subMinutes } from "date-fns";

export default function useBookingHistory() {
  
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  const formatBookingsData = (data) => {
    // Handle different response structures
    let bookingsArray = [];
    
    if (Array.isArray(data)) {
      // Direct array response
      bookingsArray = data;
    } else if (data && data.data && Array.isArray(data.data.bookings)) {
      // Nested response structure (from enhanced admin controller)
      bookingsArray = data.data.bookings;
    } else if (data && Array.isArray(data.bookings)) {
      // Alternative nested structure
      bookingsArray = data.bookings;
    } else {
      console.warn('Unexpected response structure:', data);
      return [];
    }

    return bookingsArray.map((booking) => {
      const adjustTime = (timeString) => {
        const date = parseISO(timeString);
        const adjustedDate = subMinutes(subHours(date, 5), 30);
        return adjustedDate;
      };

      // Handle cases where timeSlot might not exist
      if (!booking.timeSlot) {
        console.warn('Booking missing timeSlot:', booking);
        return {
          ...booking,
          timeSlot: {
            formattedStartTime: 'N/A',
            formattedEndTime: 'N/A',
            date: 'N/A'
          }
        };
      }

      const adjustedStartTime = adjustTime(booking.timeSlot.startTime);
      const adjustedEndTime = adjustTime(booking.timeSlot.endTime);

      return {
        ...booking,
        timeSlot: {
          ...booking.timeSlot,
          formattedStartTime: format(adjustedStartTime, "hh:mm a"),
          formattedEndTime: format(adjustedEndTime, "hh:mm a"),
          date: format(adjustedStartTime, "dd MMM yyyy"),
        },
      };
    });
  };

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(
        "/api/user/booking/get-bookings"
      );
      
      // Debug log to see actual response structure
      console.log('API Response:', response.data);
      
      const result = response.data;
      const formattedBookings = formatBookingsData(result);
      setBookings(formattedBookings);
    } catch (error) {
      console.error(error, "error");
      toast.error(error.response?.data?.message || "Failed to fetch bookings");
      setBookings([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return { bookings, loading };
}