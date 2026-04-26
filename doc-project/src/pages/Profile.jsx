import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loggedIn = localStorage.getItem("userLoggedIn");
    if (loggedIn !== "true") {
      navigate("/login");
    } else {
      const userEmail = localStorage.getItem("userEmail") || "User";
      setEmail(userEmail);
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-sea-green-600 px-6 py-8 md:p-10 text-center">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
            <i className="fa-solid fa-user text-4xl text-sea-green-600"></i>
          </div>
          <h2 className="text-2xl font-bold text-white">My Profile</h2>
          <p className="text-sea-green-100 mt-2">{email}</p>
        </div>
        <div className="p-6 md:p-10">
          <h3 className="text-xl font-semibold text-gray-800 border-b pb-3 mb-6">Account Details</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-500">Email Address</label>
              <p className="mt-1 text-gray-900 bg-gray-50 px-4 py-2 rounded-md border border-gray-100">{email}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">Status</label>
              <p className="mt-1 text-green-600 font-medium bg-green-50 px-4 py-2 rounded-md border border-green-100 w-max">Active</p>
            </div>
          </div>
          <div className="mt-10 flex gap-4">
            <button 
              onClick={() => navigate('/my-appointments')}
              className="bg-sea-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-sea-green-700 transition-colors duration-200"
            >
              View Appointments
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
