import { useState, useEffect, useMemo } from "react";
import axiosInstance from "../useAxiosInstance";

const useOwnerBookings = () => {
  const [allBookings, setAllBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterDays, setFilterDays] = useState(30);
  const [sortConfig, setSortConfig] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/api/admin/bookings");
      const result = response.data;
      
      // Fix: Handle your specific API response structure
      let bookingsArray = [];
      
      if (result.success && result.data) {
        if (Array.isArray(result.data)) {
          // If data is directly an array
          bookingsArray = result.data;
        } else if (result.data.bookings && Array.isArray(result.data.bookings)) {
          // If data has a bookings property
          bookingsArray = result.data.bookings;
        } else if (Array.isArray(result.data.data)) {
          // If nested data structure
          bookingsArray = result.data.data;
        } else {
          // Handle case where data exists but structure is different
          console.log("API Response data structure:", result.data);
          bookingsArray = [];
        }
      } else if (Array.isArray(result)) {
        // Fallback: if result is directly an array
        bookingsArray = result;
      } else {
        console.log("Full API response for debugging:", result);
        bookingsArray = [];
      }
      
      setAllBookings(bookingsArray);
      setLoading(false);
    } catch (err) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Failed to fetch bookings");
      }
      setLoading(false);
    }
  };

  const filteredBookings = useMemo(() => {
    // Add safety check to ensure allBookings is an array
    if (!Array.isArray(allBookings)) {
      console.warn("allBookings is not an array:", allBookings);
      return [];
    }
    
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - filterDays);
    return allBookings.filter(
      (booking) => new Date(booking.bookingDate) >= cutoffDate
    );
  }, [allBookings, filterDays]);

  const sortedBookings = useMemo(() => {
    let sortableBookings = [...filteredBookings];
    if (sortConfig !== null) {
      sortableBookings.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === "ascending" ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === "ascending" ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableBookings;
  }, [filteredBookings, sortConfig]);

  const requestSort = (key) => {
    let direction = "ascending";
    if (
      sortConfig &&
      sortConfig.key === key &&
      sortConfig.direction === "ascending"
    ) {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  return {
    bookings: sortedBookings,
    loading,
    error,
    filterDays,
    setFilterDays,
    sortConfig,
    requestSort,
  };
};

export default useOwnerBookings;