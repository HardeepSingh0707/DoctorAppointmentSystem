import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { departmentsData } from '../data/departments';
import DoctorList from './Doctor';

const Department = () => {
  const { departmentName } = useParams();
  const decodedName = decodeURIComponent(departmentName || 'All');
  
  const departmentInfo = departmentsData.find(d => d.name === decodedName);

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Department Hero Section */}
      <div className="relative h-[400px] flex items-center justify-center overflow-hidden">
        {departmentInfo ? (
          <div 
            className="absolute inset-0 w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${departmentInfo.image})` }}
          />
        ) : (
          <div className="absolute inset-0 w-full h-full bg-slate-800" />
        )}
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        
        <div className="relative z-20 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-md">
            {decodedName === 'All' ? 'All Departments' : `${decodedName} Department`}
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto drop-shadow">
            {departmentInfo ? departmentInfo.description : 'Explore our comprehensive medical services.'}
          </p>
        </div>
      </div>

      {/* Department Details */}
      <div className="container mx-auto px-4 -mt-16 relative z-30 mb-16">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          {departmentInfo ? (
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b-2 border-green-500 pb-2 inline-block">About the Department</h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {departmentInfo.detailedDescription}
                </p>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b-2 border-blue-500 pb-2 inline-block">Key Services</h2>
                <ul className="space-y-4">
                  {departmentInfo.services.map((service, idx) => (
                    <li key={idx} className="flex items-center text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-100 shadow-sm">
                      <i className="fa-solid fa-check-circle text-green-500 mr-3 text-xl"></i>
                      <span className="font-medium">{service}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <h2 className="text-2xl font-bold text-gray-700 mb-4">Select a specific department to see more details</h2>
              <Link to="/" className="inline-block px-6 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition">
                Return Home
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Doctors in this Department */}
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Specialists</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            {decodedName === 'All' 
              ? 'Meet our highly qualified team of medical professionals.' 
              : `Meet our expert team of doctors dedicated to providing the best ${decodedName} care.`}
          </p>
        </div>
        
        {/* We reuse the DoctorList component here, passing the current department as default filter! */}
        <DoctorList department={decodedName} />
      </div>
    </div>
  );
};

export default Department;
