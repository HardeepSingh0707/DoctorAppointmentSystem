import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { staffMembers } from '../data/staff';
import { motion } from 'framer-motion';

const DoctorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const doctor = staffMembers.find(doc => doc.id === parseInt(id));

  if (!doctor) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-3xl font-bold text-gray-700">Doctor not found</h2>
        <button 
          onClick={() => navigate('/doctors')}
          className="mt-4 px-6 py-2 bg-green-600 text-white rounded-md font-semibold hover:bg-green-700"
        >
          Back to Doctors
        </button>
      </div>
    );
  }

  const handleBookAppointment = () => {
    // Navigate to book appointment and pass doctor name and department via state or query params
    navigate(`/book-appointment?doctor=${encodeURIComponent(doctor.name)}&department=${encodeURIComponent(doctor.department)}`);
  };

  return (
    <div className="bg-gray-50 py-12 px-4 min-h-screen">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* Doctor Image */}
          <div className="md:w-1/3 bg-gray-200">
            <img 
              src={doctor.image} 
              alt={doctor.name} 
              className="w-full h-full object-cover min-h-[300px]"
            />
          </div>
          
          {/* Doctor Info */}
          <div className="md:w-2/3 p-8">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-800">{doctor.name}</h1>
                <p className="text-lg text-green-600 font-semibold mt-1">{doctor.role}</p>
                <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                  {doctor.department}
                </span>
              </div>
              <span className={`px-4 py-1 rounded-full text-xs font-bold text-white uppercase ${
                doctor.type === 'doctor' ? 'bg-green-500' : 'bg-blue-500'
              }`}>
                {doctor.type}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                <p className="text-sm text-gray-500 uppercase font-semibold">Experience</p>
                <p className="text-lg font-bold text-gray-800">{doctor.experience}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                <p className="text-sm text-gray-500 uppercase font-semibold">Patients</p>
                <p className="text-lg font-bold text-gray-800">{doctor.patients}</p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <h3 className="text-sm text-gray-500 uppercase font-semibold">Education</h3>
                <p className="text-gray-800 font-medium flex items-center mt-1">
                  <i className="fa-solid fa-graduation-cap text-green-500 mr-2"></i>
                  {doctor.education}
                </p>
              </div>
              <div>
                <h3 className="text-sm text-gray-500 uppercase font-semibold">Availability</h3>
                <p className="text-gray-800 font-medium flex items-center mt-1">
                  <i className="fa-regular fa-clock text-green-500 mr-2"></i>
                  {doctor.availability}
                </p>
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleBookAppointment}
                className="flex-1 bg-green-600 text-white py-3 px-6 rounded-xl font-bold text-lg hover:bg-green-700 transition shadow-lg shadow-green-200"
              >
                Book Appointment
              </motion.button>
              <button 
                onClick={() => navigate(-1)}
                className="px-6 py-3 border-2 border-gray-200 text-gray-600 rounded-xl font-bold hover:bg-gray-50 transition"
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
