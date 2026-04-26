// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { motion } from 'framer-motion'; // Framer motion import kiya
// const STORAGE_KEY = 'medicare_appointments';

// const BookAppointment = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     department: '',
//     doctor: '',
//     date: '',
//     time: '',
//     message: ''
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
//     const newAppointment = {
//       ...formData,
//       id: Date.now()
//     };
//     const updated = [newAppointment, ...stored];
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    
//     alert('Appointment booked successfully!');
//     navigate('/my-appointments'); 
    
//   };

//   return (
 
      
     
        
    

//     <div className="bg-gradient-to-br from-blue-300 to-green-200 py-12 px-4">
//       <div className="max-w-3xl mx-auto">
//         <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
//           <div className="bg-white px-6 py-8 text-center">
//             <h2 className="text-3xl font-bold text-gray-700">Book an Appointment</h2>
//             <p className="text-gray-600 mt-2">Schedule your visit with our specialists</p>
//           </div>
          
//           <form onSubmit={handleSubmit} className="p-8 space-y-6">
//             <div className="grid md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
//                   placeholder="Enter your name"
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
//                   placeholder="Enter your email"
//                 />
//               </div>
//             </div>

//             <div className="grid md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
//                 <input
//                   type="tel"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
//                   placeholder="Enter your phone"
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Department *</label>
//                 <select
//                   name="department"
//                   value={formData.department}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
//                 >
//                   <option value="">Select Department</option>
//                   <option value="Cardiology">Cardiology</option>
//                   <option value="Neurology">Neurology</option>
//                   <option value="Orthopedics">Orthopedics</option>
//                   <option value="Dermatology">Dermatology</option>
//                   <option value="Pediatrics">Pediatrics</option>
//                 </select>
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Doctor (Optional)</label>
//               <input
//                 type="text"
//                 name="doctor"
//                 value={formData.doctor}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
//                 placeholder="Preferred doctor name"
//               />
//             </div>

//             <div className="grid md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Date *</label>
//                 <input
//                   type="date"
//                   name="date"
//                   value={formData.date}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">Time *</label>
//                 <input
//                   type="time"
//                   name="time"
//                   value={formData.time}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Message (Optional)</label>
//               <textarea
//                 name="message"
//                 value={formData.message}
//                 onChange={handleChange}
//                 rows="4"
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none resize-none"
//                 placeholder="Any additional information..."
//               ></textarea>
//             </div>

//             <button
//               type="submit"
//               className="w-full bg-white text-gray-800 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200"
//             >
//               Book Appointment
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BookAppointment;

import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion'; 
import apiClient from '../axios/axios'; 

const STORAGE_KEY = 'medicare_appointments';

const BookAppointment = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: searchParams.get('department') || '',
    doctor: searchParams.get('doctor') || '',
    date: '',
    time: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
    
  //   const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  //   const newAppointment = {
  //     ...formData,
  //     id: Date.now()
  //   };
  //   const updated = [newAppointment, ...stored];
  //   localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    
  //   alert('Appointment booked successfully!');
  //   navigate('/my-appointments'); 
  // };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await apiClient.post("/appointments", formData);

    console.log(res.data);

    // Save to localStorage so MyAppointments page can display it
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    const newAppointment = {
      ...formData,
      id: res.data.appointment?._id || Date.now(),
      _id: res.data.appointment?._id
    };
    const updated = [newAppointment, ...stored];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    alert("Appointment booked successfully!");

    // reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      department: '',
      doctor: '',
      date: '',
      time: '',
      message: ''
    });

    navigate('/my-appointments');

  } catch (error) {
    console.error(error);
    alert("Something went wrong!");
  }
};

  // --- Framer Motion Animation Variants ---
  const containerVariants = {
    hidden: { opacity: 0, y: 50 }, // Initial state
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: "easeOut" 
      } 
    }, // State when component is loaded
  };

  const buttonVariants = {
    hover: { 
      scale: 1.03, // Slight scale up
      backgroundColor: "#15803d", // Green-700
      transition: { duration: 0.2 } 
    },
    tap: { scale: 0.97 }, // Slight scale down
  };

  return (
    // 1. ADDED BACKGROUND IMAGE HERE (Using an external URL)
    // To use a local image, import it (e.g., import bgImg from './my-bg.jpg')
    // and replace the URL with `url(${bgImg})`.
    <div 
      className="bg-cover bg-center bg-no-repeat py-12 px-4"
      style={{
         backgroundImage: 'url(https://png.pngtree.com/thumb_back/fw800/background/20220629/pngtree-concept-of-healthcare-and-medicine-in-a-hospital-the-doctors-medical-team-photo-photo-image_32175300.jpg)', // Soft gradient overlay over the image
      }}
    >
      {/* 2. FRAMER MOTION: Main Container Animation */}
      <motion.div 
        className="max-w-3xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-white px-6 py-8 text-center border-b border-gray-100">
            <h2 className="text-3xl font-bold text-gray-700">Book an Appointment</h2>
            <p className="text-gray-600 mt-2">Schedule your visit with our specialists</p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                  placeholder="Enter your name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                  placeholder="Enter your phone"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department *</label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                >
                  <option value="">Select Department</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Neurology">Neurology</option>
                  <option value="Orthopedics">Orthopedics</option>
                  <option value="Dermatology">Dermatology</option>
                  <option value="Pediatrics">Pediatrics</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Doctor (Optional)</label>
              <input
                type="text"
                name="doctor"
                value={formData.doctor}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                placeholder="Preferred doctor name"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Time *</label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Message (Optional)</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none resize-none"
                placeholder="Any additional information..."
              ></textarea>
            </div>

            {/* 3. FRAMER MOTION: Submit Button Hover/Tap Animation */}
            {/* Note: I've also changed text color to white for contrast on hover */}
            <motion.button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold transition-colors duration-200"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              Book Appointment
            </motion.button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default BookAppointment;


// 'linear-gradient(135deg, rgba(147, 197, 253, 0.9) 0%, rgba(167, 243, 208, 0.8) 100%),