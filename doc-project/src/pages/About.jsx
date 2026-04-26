// import React from "react";

// const About = () => {
//   return (
//     <div className="px-6 py-12 max-w-7xl mx-auto">

//       {/* Header */}
//       <div className="text-center mb-12">
//         <h1 className="text-4xl font-bold text-blue-700 mb-4">
//           About DocBook Hospital
//         </h1>
//         <p className="text-gray-600 max-w-2xl mx-auto">
//           We provide trusted healthcare services with experienced doctors
//           and modern medical technology to ensure the best treatment for
//           our patients.
//         </p>
//       </div>

//       {/* Main Section */}
//       <div className="grid md:grid-cols-2 gap-10 items-center">

//         {/* Image */}
//         <div>
//           <img
//             src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3"
//             alt="hospital"
//             className="rounded-2xl shadow-lg w-full"
//           />
//         </div>

//         {/* Content */}
//         <div>
//           <h2 className="text-2xl font-semibold text-gray-800 mb-4">
//             Who We Are
//           </h2>

//           <p className="text-gray-600 mb-4">
//             DocBook Hospital is dedicated to providing high-quality
//             healthcare services. Our team of skilled doctors and medical
//             professionals works together to deliver the best patient care.
//           </p>

//           <p className="text-gray-600 mb-6">
//             We focus on advanced medical treatments, patient safety,
//             and compassionate healthcare services.
//           </p>

//           <button className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition">
//             Book Appointment
//           </button>
//         </div>

//       </div>

//       {/* Features */}
//       <div className="mt-16 text-center">
//         <h2 className="text-3xl font-bold text-gray-800 mb-10">
//           Why Choose Us
//         </h2>

//         <div className="grid md:grid-cols-3 gap-8">

//           <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
//             <h3 className="text-xl font-semibold mb-2">👨‍⚕️ Expert Doctors</h3>
//             <p className="text-gray-600">
//               Highly qualified and experienced medical professionals.
//             </p>
//           </div>

//           <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
//             <h3 className="text-xl font-semibold mb-2">🏥 Modern Equipment</h3>
//             <p className="text-gray-600">
//               Advanced medical technology for accurate diagnosis.
//             </p>
//           </div>

//           <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
//             <h3 className="text-xl font-semibold mb-2">⏰ 24/7 Service</h3>
//             <p className="text-gray-600">
//               Emergency and medical support available anytime.
//             </p>
//           </div>

//         </div>
//       </div>

//     </div>
//   );
// };

// export default About;
import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaHeartbeat } from "react-icons/fa";

const About = () => {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* MAIN CONTENT: BLURRED IMAGE WITH TEXT OVERLAY */}
      <section className="relative flex-grow flex items-center justify-center overflow-hidden h-[80vh]">
        {/* Background Image Container */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105" 
          style={{ 
            backgroundImage: 'url(https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070)', // High quality doctor/hospital image
          }}
        />
        
        {/* Blur & Dark Overlay Layer */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[3px]" />

        {/* Text Content (Centered on Image) */}
        <div className="relative z-10 text-center px-6 max-w-4xl animate-in fade-in slide-in-from-bottom-10 duration-1000">
          <div className="flex justify-center mb-4">
             <FaHeartbeat className="text-green-400 text-5xl animate-pulse" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            About <span className="text-green-400">DocBook</span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-200 leading-relaxed mb-8">
            DocBook Hospital is dedicated to providing high-quality healthcare services. 
            Our team of skilled doctors and medical professionals works together to deliver 
            the best patient care with advanced medical treatments and compassion.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg">
              Our Mission
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105">
              Contact Specialists
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer className="bg-gray-950 text-gray-400 py-10 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-center md:text-left">
          
          {/* Brand */}
          <div className="space-y-3">
            <h3 className="text-2xl font-bold text-white">DocBook</h3>
            <p className="text-sm">Trusted healthcare for a better life.</p>
          </div>

          {/* Quick Contact */}
          <div className="flex flex-col items-center md:items-start space-y-2">
            <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-green-500" />
                <span>+1 234 567 890</span>
            </div>
            <div className="flex items-center gap-3">
                <FaEnvelope className="text-green-500" />
                <span>info@medicare.com</span>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center justify-center md:justify-end gap-2">
            <FaMapMarkerAlt className="text-red-500" />
            <p className="text-sm text-gray-300">123 Health Street, New York, NY</p>
          </div>

        </div>

        <div className="mt-8 text-center text-xs border-t border-gray-900 pt-6">
          &copy; {new Date().getFullYear()} DocBook Hospital. All rights reserved.
        </div>
      </footer>

    </div>
  );
};

export default About;