import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const DoctorList = ({ department = "All" }) => {
  const [filter, setFilter] = useState('all'); // 'all', 'doctors', 'nurses'
  
  const staffMembers = [
    // Doctors (6)
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      role: 'Cardiologist',
      department: 'Cardiology',
      type: 'doctor',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      experience: '15+ years',
      patients: '5000+',
      education: 'Harvard Medical School',
      availability: 'Mon-Fri, 9AM-5PM'
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      role: 'Neurologist',
      department: 'Neurology',
      type: 'doctor',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      experience: '12+ years',
      patients: '3500+',
      education: 'Johns Hopkins University',
      availability: 'Mon-Wed, Fri, 10AM-6PM'
    },
    {
      id: 3,
      name: 'Dr. Emily Rodriguez',
      role: 'Orthopedic Surgeon',
      department: 'Orthopedics',
      type: 'doctor',
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      experience: '10+ years',
      patients: '2800+',
      education: 'Stanford University',
      availability: 'Tue-Sat, 8AM-4PM'
    },
    {
      id: 4,
      name: 'Dr. James Wilson',
      role: 'Dermatologist',
      department: 'Dermatology',
      type: 'doctor',
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      experience: '8+ years',
      patients: '2200+',
      education: 'Yale School of Medicine',
      availability: 'Mon-Thu, 9AM-5PM'
    },
    {
      id: 5,
      name: 'Dr. Lisa Thompson',
      role: 'Pediatrician',
      department: 'Pediatrics',
      type: 'doctor',
      image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      experience: '14+ years',
      patients: '4200+',
      education: 'Columbia University',
      availability: 'Mon-Fri, 8AM-4PM'
    },
    {
      id: 6,
      name: 'Dr. Robert Kumar',
      role: 'Emergency Medicine',
      department: 'Emergency Care',
      type: 'doctor',
      image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      experience: '9+ years',
      patients: '3000+',
      education: 'UCLA Medical Center',
      availability: 'Rotating shifts, 24/7'
    },
    
    // Nurses (3)
    {
      id: 7,
      name: 'Nurse Jennifer Adams',
      role: 'Head Nurse',
      department: 'Cardiology',
      type: 'nurse',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      experience: '12+ years',
      patients: '6000+',
      education: 'Johns Hopkins School of Nursing',
      availability: 'Mon-Fri, 7AM-3PM'
    },
    {
      id: 8,
      name: 'Nurse David Martinez',
      role: 'ER Nurse',
      department: 'Emergency Care',
      type: 'nurse',
      image: 'https://images.unsplash.com/photo-1622901975131-2269b673bacb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      experience: '8+ years',
      patients: '4500+',
      education: 'NYU Rory Meyers College of Nursing',
      availability: 'Night shifts, 7PM-7AM'
    },
    {
      id: 9,
      name: 'Nurse Sarah Williams',
      role: 'Pediatric Nurse',
      department: 'Pediatrics',
      type: 'nurse',
      image: 'https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      experience: '6+ years',
      patients: '3200+',
      education: 'Duke University School of Nursing',
      availability: 'Tue-Sat, 8AM-4PM'
    }
  ];

  // Filter staff based on selected filter and department prop
  const filteredStaff = staffMembers.filter(staff => {
    if (filter !== 'all' && staff.type !== filter) return false;
    if (department !== 'All' && staff.department !== department) return false;
    return true;
  });

  // Count staff by type
  const doctorCount = staffMembers.filter(s => s.type === 'doctor').length;
  const nurseCount = staffMembers.filter(s => s.type === 'nurse').length;

  return (
    <div className="space-y-8">
      {/* Filter Header with Counts */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-4">
            <h3 className="text-lg font-semibold text-gray-800">Our Healthcare Team</h3>
            <div className="flex space-x-2">
              <span className="px-3 py-1 bg-sea-green-100 text-sea-green-700 rounded-full text-sm font-medium">
                {doctorCount} Doctors
              </span>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                {nurseCount} Nurses
              </span>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex space-x-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                filter === 'all'
                  ? 'bg-sea-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Staff
            </button>
            <button
              onClick={() => setFilter('doctor')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                filter === 'doctor'
                  ? 'bg-sea-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Doctors Only
            </button>
            <button
              onClick={() => setFilter('nurse')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                filter === 'nurse'
                  ? 'bg-sea-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Nurses Only
            </button>
          </div>
        </div>
      </div>

      {/* Staff Grid */}
      {filteredStaff.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStaff.map((staff) => (
            <div
              key={staff.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={staff.image}
                  alt={staff.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Type Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
                    staff.type === 'doctor' ? 'bg-sea-green-600' : 'bg-blue-600'
                  }`}>
                    {staff.type === 'doctor' ? ' Doctor' : ' Nurse'}
                  </span>
                </div>
                {/* Department Badge */}
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-800 rounded-full text-xs font-medium">
                    {staff.department}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-1">{staff.name}</h3>
                <p className="text-sea-green-600 font-medium mb-3">{staff.role}</p>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-gray-500">Experience</p>
                    <p className="text-sm font-semibold text-gray-800">{staff.experience}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-gray-500">Patients</p>
                    <p className="text-sm font-semibold text-gray-800">{staff.patients}</p>
                  </div>
                </div>

                {/* Education */}
                <div className="mb-4">
                  <p className="text-xs text-gray-500 mb-1">Education</p>
                  <p className="text-sm text-gray-700">{staff.education}</p>
                </div>

                {/* Availability */}
                <div className="mb-4">
                  <p className="text-xs text-gray-500 mb-1">Availability</p>
                  <p className="text-sm text-gray-700 flex items-center">
                    <i className="fa-regular fa-clock mr-2 text-sea-green-600"></i>
                    {staff.availability}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <Link
                    to={`/appointment?doctor=${staff.id}`}
                    className="flex-1 bg-sea-green-600 text-white text-center py-2 rounded-lg text-sm font-medium hover:bg-sea-green-700 transition-colors duration-200"
                  >
                    Book Appointment
                  </Link>
                  <Link
                    to={`/doctor/${staff.id}`}
                    className="px-4 py-2 border border-sea-green-600 text-sea-green-600 rounded-lg text-sm font-medium hover:bg-sea-green-50 transition-colors duration-200"
                  >
                    View Profile
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        // No results message
        <div className="text-center py-12 bg-white rounded-xl shadow-sm">
          <div className="text-gray-400 mb-4">
            <i className="fa-solid fa-user-md fa-4x"></i>
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No staff members found</h3>
          <p className="text-gray-500">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
};

export default DoctorList;