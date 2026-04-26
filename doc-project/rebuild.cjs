const fs = require('fs');

const fileContent = `import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const DoctorList = ({ department = "All" }) => {
  const [filter, setFilter] = useState('all'); // 'all', 'doctors', 'nurses'
  const [selectedDepartment, setSelectedDepartment] = useState(department);
  
  const staffMembers = [
    // Cardiology (5)
    { id: 1, name: 'Dr. Anika Katoch', role: 'Cardiologist', department: 'Cardiology', type: 'doctor', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '15+ years', patients: '5000+', education: 'Harvard Medical School', availability: '9AM-5PM' },
    { id: 2, name: 'Dr. Ishana', role: 'Cardiologist', department: 'Cardiology', type: 'doctor', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo9pGfwmJKdXccswWyEOqQzVI51KuNSG-Jcg&s', experience: '12+ years', patients: '4000+', education: 'Johns Hopkins', availability: '10AM-6PM' },
    { id: 3, name: 'Dr. Kiran', role: 'Cardiologist', department: 'Cardiology', type: 'doctor', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT67S-Kq1GmFYaxCGKx_JN2Quu0h36vp8Cdzw&s', experience: '10+ years', patients: '3500+', education: 'Stanford University', availability: '8AM-4PM' },
    { id: 4, name: 'Dr. Arvind Sharma', role: 'Cardiologist', department: 'Cardiology', type: 'doctor', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8vSRSoGYohA2SWO0qLf784n1Lrq52HL7LdA&s', experience: '8+ years', patients: '2500+', education: 'Yale School of Medicine', availability: '9AM-5PM' },
    { id: 5, name: 'Dr. Sanya', role: 'Cardiologist', department: 'Cardiology', type: 'doctor', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzFvm3o_psqlmf-MGrToEarXc7mQasUXxbcA&s', experience: '6+ years', patients: '1500+', education: 'Columbia University', availability: '11AM-7PM' },

    // Neurology (5)
    { id: 6, name: 'Dr. Michael Chen', role: 'Neurologist', department: 'Neurology', type: 'doctor', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '12+ years', patients: '3500+', education: 'Johns Hopkins', availability: '10AM-6PM' },
    { id: 7, name: 'Dr. Sarah Williams', role: 'Neurologist', department: 'Neurology', type: 'doctor', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '14+ years', patients: '4200+', education: 'Harvard Medical School', availability: '9AM-5PM' },
    { id: 8, name: 'Dr. Rahul Verma', role: 'Neurologist', department: 'Neurology', type: 'doctor', image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '9+ years', patients: '2800+', education: 'AIIMS Delhi', availability: '8AM-4PM' },
    { id: 9, name: 'Dr. Emily Clark', role: 'Neurologist', department: 'Neurology', type: 'doctor', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '11+ years', patients: '3100+', education: 'Stanford University', availability: '11AM-7PM' },
    { id: 10, name: 'Dr. David Smith', role: 'Neurologist', department: 'Neurology', type: 'doctor', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '7+ years', patients: '1900+', education: 'Oxford University', availability: '9AM-5PM' },

    // Orthopedics (5)
    { id: 11, name: 'Dr. Emily Rodriguez', role: 'Orthopedic Surgeon', department: 'Orthopedics', type: 'doctor', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '10+ years', patients: '2800+', education: 'Stanford University', availability: '8AM-4PM' },
    { id: 12, name: 'Dr. Jason Lee', role: 'Orthopedic Surgeon', department: 'Orthopedics', type: 'doctor', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '15+ years', patients: '4500+', education: 'Yale School of Medicine', availability: '9AM-5PM' },
    { id: 13, name: 'Dr. Priya Patel', role: 'Orthopedic Surgeon', department: 'Orthopedics', type: 'doctor', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '8+ years', patients: '2100+', education: 'Harvard Medical School', availability: '10AM-6PM' },
    { id: 14, name: 'Dr. Mark Johnson', role: 'Orthopedic Surgeon', department: 'Orthopedics', type: 'doctor', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '12+ years', patients: '3400+', education: 'Johns Hopkins', availability: '9AM-5PM' },
    { id: 15, name: 'Dr. Lisa Wong', role: 'Orthopedic Surgeon', department: 'Orthopedics', type: 'doctor', image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '9+ years', patients: '2600+', education: 'Columbia University', availability: '8AM-4PM' },

    // Dermatology (5)
    { id: 16, name: 'Dr. James Wilson', role: 'Dermatologist', department: 'Dermatology', type: 'doctor', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '8+ years', patients: '2200+', education: 'Yale School of Medicine', availability: '9AM-5PM' },
    { id: 17, name: 'Dr. Amanda Chen', role: 'Dermatologist', department: 'Dermatology', type: 'doctor', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '11+ years', patients: '3100+', education: 'Stanford University', availability: '10AM-6PM' },
    { id: 18, name: 'Dr. Rajesh Gupta', role: 'Dermatologist', department: 'Dermatology', type: 'doctor', image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '14+ years', patients: '4100+', education: 'AIIMS Delhi', availability: '9AM-5PM' },
    { id: 19, name: 'Dr. Sophie Taylor', role: 'Dermatologist', department: 'Dermatology', type: 'doctor', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '6+ years', patients: '1800+', education: 'Harvard Medical School', availability: '8AM-4PM' },
    { id: 20, name: 'Dr. Daniel Brown', role: 'Dermatologist', department: 'Dermatology', type: 'doctor', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '10+ years', patients: '2900+', education: 'Johns Hopkins', availability: '11AM-7PM' },

    // Pediatrics (5)
    { id: 21, name: 'Dr. Jennifer', role: 'Pediatrician', department: 'Pediatrics', type: 'doctor', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '15+ years', patients: '5000+', education: 'Harvard Medical School', availability: '9AM-5PM' },
    { id: 22, name: 'Dr. Riya Jha', role: 'Pediatrician', department: 'Pediatrics', type: 'doctor', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '8+ years', patients: '2400+', education: 'Stanford University', availability: '10AM-6PM' },
    { id: 23, name: 'Dr. Kevin White', role: 'Pediatrician', department: 'Pediatrics', type: 'doctor', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '12+ years', patients: '3600+', education: 'Yale School of Medicine', availability: '9AM-5PM' },
    { id: 24, name: 'Dr. Neha Singh', role: 'Pediatrician', department: 'Pediatrics', type: 'doctor', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '9+ years', patients: '2700+', education: 'AIIMS Delhi', availability: '8AM-4PM' },
    { id: 25, name: 'Dr. William Davis', role: 'Pediatrician', department: 'Pediatrics', type: 'doctor', image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '11+ years', patients: '3200+', education: 'Johns Hopkins', availability: '11AM-7PM' },

    // Emergency Care (5)
    { id: 26, name: 'Dr. Robert Kumar', role: 'Emergency Medicine', department: 'Emergency Care', type: 'doctor', image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '9+ years', patients: '3000+', education: 'UCLA Medical Center', availability: '24/7' },
    { id: 27, name: 'Dr. Megan Garcia', role: 'Emergency Medicine', department: 'Emergency Care', type: 'doctor', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '7+ years', patients: '2100+', education: 'Harvard Medical School', availability: '24/7' },
    { id: 28, name: 'Dr. Anil Kapoor', role: 'Emergency Medicine', department: 'Emergency Care', type: 'doctor', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '13+ years', patients: '4200+', education: 'Stanford University', availability: '24/7' },
    { id: 29, name: 'Dr. Olivia Martinez', role: 'Emergency Medicine', department: 'Emergency Care', type: 'doctor', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '10+ years', patients: '3100+', education: 'Yale School of Medicine', availability: '24/7' },
    { id: 30, name: 'Dr. Thomas Anderson', role: 'Emergency Medicine', department: 'Emergency Care', type: 'doctor', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', experience: '14+ years', patients: '4500+', education: 'Johns Hopkins', availability: '24/7' }
  ];

  const departmentsList = ['All', ...new Set(staffMembers.map(staff => staff.department))];

  // Filter staff based on selected filter and department
  const filteredStaff = staffMembers.filter(staff => {
    if (filter !== 'all' && staff.type !== filter) return false;
    if (selectedDepartment !== 'All' && staff.department !== selectedDepartment) return false;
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
              className={\`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 \${
                filter === 'all'
                  ? 'bg-sea-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }\`}
            >
              All Staff
            </button>
            <button
              onClick={() => setFilter('doctor')}
              className={\`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 \${
                filter === 'doctor'
                  ? 'bg-sea-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }\`}
            >
              Doctors Only
            </button>
            <button
              onClick={() => setFilter('nurse')}
              className={\`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 \${
                filter === 'nurse'
                  ? 'bg-sea-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }\`}
            >
              Nurses Only
            </button>
          </div>
        </div>
      </div>
      
      {/* Department Filter */}
      <div className="flex flex-wrap gap-2 py-2 my-2">
        {departmentsList.map((dept) => (
          <button
            key={dept}
            onClick={() => setSelectedDepartment(dept)}
            className={\`px-4 py-2 rounded-full whitespace-nowrap text-xs font-bold transition-all \${
              selectedDepartment === dept
                ? 'bg-green-600 text-white shadow-md'
                : 'bg-white text-gray-500 border border-gray-200 hover:border-green-500 hover:text-green-600'
            }\`}
          >
            {dept}
          </button>
        ))}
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
                  <span className={\`px-3 py-1 rounded-full text-xs font-semibold text-white \${
                    staff.type === 'doctor' ? 'bg-sea-green-600' : 'bg-blue-600'
                  }\`}>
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
                    to={\`/appointment?doctor=\${staff.id}\`}
                    className="flex-1 bg-sea-green-600 text-white text-center py-2 rounded-lg text-sm font-medium hover:bg-sea-green-700 transition-colors duration-200"
                  >
                    Book Appointment
                  </Link>
                  <Link
                    to={\`/doctor/\${staff.id}\`}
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
`;

fs.writeFileSync('src/pages/Doctor.jsx', fileContent, 'utf-8');
console.log("Successfully rebuilt Doctor.jsx");
