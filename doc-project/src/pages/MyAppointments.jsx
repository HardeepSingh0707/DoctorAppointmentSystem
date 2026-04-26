import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../axios/axios';

const STORAGE_KEY = 'medicare_appointments';

const MyAppointments = () => {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch appointments from API (MongoDB) on mount
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await apiClient.get("/appointments");
        if (res.data && res.data.length > 0) {
          // Use data from MongoDB
          const formatted = res.data.map(appt => ({ ...appt, id: appt._id }));
          setAppointments(formatted);
          // Also sync to localStorage
          localStorage.setItem(STORAGE_KEY, JSON.stringify(formatted));
        } else {
          // Fallback to localStorage
          const stored = localStorage.getItem(STORAGE_KEY);
          setAppointments(stored ? JSON.parse(stored) : []);
        }
      } catch (error) {
        console.error("Failed to fetch from API, using localStorage:", error);
        const stored = localStorage.getItem(STORAGE_KEY);
        setAppointments(stored ? JSON.parse(stored) : []);
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, []);
     
  const removeAppointment = async (id) => {
    try {
      // Try deleting from MongoDB
      await apiClient.delete(`/appointments/${id}`);
    } catch (error) {
      console.error("Failed to delete from API:", error);
    }
    // Always remove from local state and localStorage
    const updated = appointments.filter((appt) => appt.id !== id && appt._id !== id);
    setAppointments(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const clearAll = async () => {
    if (window.confirm('Are you sure you want to clear all appointments?')) {
      // Delete each appointment from MongoDB
      for (const appt of appointments) {
        try {
          await apiClient.delete(`/appointments/${appt._id || appt.id}`);
        } catch (error) {
          console.error("Failed to delete appointment:", error);
        }
      }
      setAppointments([]);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-green-600 border-opacity-50 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg font-medium">Loading appointments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-cover bg-center bg-fixed" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1551076805-e1869033e561?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')" }}>
      {/* Premium Glassmorphism Overlay */}
      <div className="absolute inset-0 bg-teal-50/80 backdrop-blur-sm z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            My <span className="text-sea-green-600">Appointments</span>
          </h2>
          <button 
            className="bg-sea-green-600 text-black px-6 py-3 rounded-lg font-semibold hover:bg-sea-green-700 transition-colors duration-200 shadow-md flex items-center gap-2"
            onClick={() => navigate('/book-appointment')}
          >
            <i className="fa-solid fa-plus"></i>
            Book New Appointment
          </button>
        </div>

        {/* Empty State */}
        {appointments.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <div className="text-gray-400 mb-4">
              <i className="fa-solid fa-calendar-check fa-5x"></i>
            </div>
            <h3 className="text-2xl font-semibold text-gray-700 mb-2">No Appointments Yet</h3>
            <p className="text-gray-500 mb-6">You haven't booked any appointments.</p>
            <button 
              className="bg-sea-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-sea-green-700 transition-colors duration-200"
              onClick={() => navigate('/appointment')}
            >
              Book Your First Appointment
            </button>
          </div>
        ) : (
          <>
            {/* Actions Bar */}
            <div className="flex justify-end mb-6">
              <button 
                className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition-colors duration-200 flex items-center gap-2"
                onClick={clearAll}
              >
                <i className="fa-solid fa-trash"></i>
                Clear All
              </button>
            </div>

            {/* Appointments Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {appointments.map((appt) => (
                <div key={appt.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  {/* Card Header */}
                  <div className="bg-sea-green-600 px-6 py-4">
                    <div className="flex justify-between items-start">
                      <h3 className="text-xl font-semibold text-white">{appt.name}</h3>
                      <span className="bg-white text-sea-green-600 text-sm font-medium px-3 py-1 rounded-full">
                        {appt.date}
                      </span>
                    </div>
                    <p className="text-sea-green-100 text-sm mt-1">
                      <i className="fa-regular fa-clock mr-1"></i>
                      {appt.time}
                    </p>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 space-y-3">
                    {/* Department */}
                    <div className="flex items-start gap-2">
                      <i className="fa-solid fa-building text-sea-green-600 mt-1"></i>
                      <div>
                        <p className="text-xs text-gray-500">Department</p>
                        <p className="text-gray-700 font-medium">{appt.department}</p>
                      </div>
                    </div>

                    {/* Doctor */}
                    <div className="flex items-start gap-2">
                      <i className="fa-solid fa-user-doctor text-sea-green-600 mt-1"></i>
                      <div>
                        <p className="text-xs text-gray-500">Doctor</p>
                        <p className="text-gray-700 font-medium">{appt.doctor || 'Any available'}</p>
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="flex items-start gap-2">
                      <i className="fa-solid fa-phone text-sea-green-600 mt-1"></i>
                      <div>
                        <p className="text-xs text-gray-500">Phone</p>
                        <p className="text-gray-700 font-medium">{appt.phone}</p>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-start gap-2">
                      <i className="fa-solid fa-envelope text-sea-green-600 mt-1"></i>
                      <div>
                        <p className="text-xs text-gray-500">Email</p>
                        <p className="text-gray-700 font-medium">{appt.email}</p>
                      </div>
                    </div>

                    {/* Notes */}
                    {appt.message && (
                      <div className="flex items-start gap-2">
                        <i className="fa-solid fa-note-sticky text-sea-green-600 mt-1"></i>
                        <div>
                          <p className="text-xs text-gray-500">Notes</p>
                          <p className="text-gray-700 text-sm">{appt.message}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="px-6 pb-6">
                    <button
                      className="w-full border-2 border-red-500 text-red-500 py-2 rounded-lg font-medium hover:bg-red-500 hover:text-white transition-colors duration-200 flex items-center justify-center gap-2"
                      onClick={() => {
                        if (window.confirm('Are you sure you want to cancel this appointment?')) {
                          removeAppointment(appt.id);
                        }
                      }}
                    >
                      <i className="fa-solid fa-ban"></i>
                      Cancel Appointment
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MyAppointments;