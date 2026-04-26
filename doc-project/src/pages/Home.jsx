import React from 'react';
import { Link } from 'react-router-dom';
import { departmentsData } from '../data/departments';

const Home = () => {
  const departments = departmentsData;

  return (
    <div className="bg-gray-50">
      {/* HERO SECTION */}
      <section className="relative h-[650px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Hover Zoom */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{ 
            backgroundImage: 'url(https://png.pngtree.com/thumb_back/fw800/background/20220629/pngtree-concept-of-healthcare-and-medicine-in-a-hospital-the-doctors-medical-team-photo-photo-image_32175300.jpg)',
            transition: 'transform 3s ease-in-out'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/45 z-10"></div>

        {/* Hero Content with Animations */}
        <div className="container mx-auto px-4 text-center relative z-20 text-white">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 drop-shadow-lg animate-slideDown">Welcome to DocBook</h1>
          <p className="text-2xl mb-12 max-w-2xl mx-auto drop-shadow-md animate-slideUp">Your health is our priority. Professional healthcare at your fingertips.</p>
          
          {/* CTA Buttons removed as requested */}
        </div>
      </section>

      {/* DEPARTMENTS SECTION */}
      <section className="py-20 container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">Our Departments</h2>
        <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">Specialized medical services for your every need</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {departments.map((dept, index) => (
            <div 
              key={index}
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
            >
              {/* Image with Hover Zoom */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={dept.image} 
                  alt={dept.name} 
                  className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-500"
                />
                {/* Gradient Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              {/* Card Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-emerald-600 transition-colors">{dept.name}</h3>
                <p className="text-gray-600 mb-4">{dept.description}</p>
                <Link
                  to={`/department/${encodeURIComponent(dept.name)}`}
                  className="w-full inline-block text-center bg-gradient-to-r from-blue-500 to-emerald-500 text-white py-2 rounded-lg font-semibold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                >
                  Learn More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">Why Choose DocBook?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '👨‍⚕️', title: 'Expert Doctors', desc: 'Highly qualified and experienced medical professionals' },
              { icon: '⏰', title: '24/7 Service', desc: 'Emergency and appointment services round the clock' },
              { icon: '❤️', title: 'Quality Care', desc: 'Patient-centered care with advanced technology' }
            ].map((feature, idx) => (
              <div 
                key={idx}
                className="p-8 bg-white rounded-xl shadow-md text-center hover:shadow-2xl hover:-translate-y-3 transition-all duration-300 group"
              >
                <div className="text-6xl mb-4 group-hover:scale-125 transition-transform duration-300">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 group-hover:text-gray-900 transition-colors">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION SECTION */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Schedule an Appointment?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">Join thousands of satisfied patients who trust DocBook for their healthcare needs</p>
          
          {/* CTA Buttons removed as requested */}
        </div>
      </section>



      {/* ANIMATIONS STYLES */}
      <style>{`
        @keyframes slideDown {
          from { 
            opacity: 0; 
            transform: translateY(-30px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        @keyframes slideUp {
          from { 
            opacity: 0; 
            transform: translateY(30px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        .animate-slideDown {
          animation: slideDown 0.8s ease-out forwards;
        }
        
        .animate-slideUp {
          animation: slideUp 0.8s ease-out 0.2s forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default Home;
