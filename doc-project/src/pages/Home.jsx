import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const departments = [
    {
      name: 'Cardiology',
      description: 'Heart care specialists',
      image: 'https://eozxehncj7g.exactdn.com/wp-content/uploads/2025/04/Cardiology-Banner.jpg',
      link: '/cardiology'
    },
    {
      name: 'Neurology',
      description: 'Brain and nervous system',
      image: 'https://vishwarajhospital.com/wp-content/uploads/2023/07/17_Neurology.jpg',
      link: '/neurology'
    },
    {
      name: 'Orthopedics',
      description: 'Bone and joint care',
      image: 'https://www.shutterstock.com/image-vector/strong-healthy-bones-medical-symbol-260nw-2468556733.jpg',
      link: '/orthopedics'
    },
    {
      name: 'Dermatology',
      description: 'Skin care specialists',
      image: 'https://plymouthmeetingdermatology.com/wp-content/uploads/2022/01/plym_What-is-Cosmetic-Dermatology.jpg',
      link: '/dermatology'
    },
    {
      name: 'Pediatrics',
      description: 'Child healthcare',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9t-riqnPsYJAJT8UkXyl244vT7MJ2WN0vEQ&s',
      link: '/pediatrics'
    },
    {
      name: 'Emergency Care',
      description: '24/7 emergency services',
      image: 'https://www.manipalhospitals.com/uploads/blog/best-ambulatory-emergency-care-hospital-in-pune.webp',
      link: '/emergency'
    }
  ];

  return (
    <div className="bg-gray-100">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to MediCare</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Your health is our priority. Book appointments with top doctors.
          </p>
          <Link 
            to="/book-appointment" 
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 shadow-lg"
          >
            Book Appointment
          </Link>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-16 container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Our Departments</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept, index) => (
            <Link 
              key={index} 
              to={dept.link} 
              className="group block"
            >
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img 
                  src={dept.image} 
                  alt={dept.name} 
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{dept.name}</h3>
                  <p className="text-gray-600 mb-4">{dept.description}</p>
                  <span className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium group-hover:bg-blue-700 transition-colors duration-200">
                    Learn More
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose MediCare?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="text-center p-6 rounded-lg hover:shadow-md transition-shadow duration-300">
              <div className="text-blue-600 mb-4">
                <i className="fa-solid fa-user-md fa-3x"></i>
              </div>
              <h4 className="text-xl font-semibold mb-2">Expert Doctors</h4>
              <p className="text-gray-600">
                Highly qualified and experienced medical professionals
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center p-6 rounded-lg hover:shadow-md transition-shadow duration-300">
              <div className="text-blue-600 mb-4">
                <i className="fa-solid fa-clock fa-3x"></i>
              </div>
              <h4 className="text-xl font-semibold mb-2">24/7 Service</h4>
              <p className="text-gray-600">
                Round the clock emergency and appointment services
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center p-6 rounded-lg hover:shadow-md transition-shadow duration-300">
              <div className="text-blue-600 mb-4">
                <i className="fa-solid fa-heart fa-3x"></i>
              </div>
              <h4 className="text-xl font-semibold mb-2">Quality Care</h4>
              <p className="text-gray-600">
                Patient-centered care with advanced medical technology
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;