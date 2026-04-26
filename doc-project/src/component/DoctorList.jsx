import React from 'react';
import { Link } from 'react-router-dom';

const DoctorList = ({ department }) => {
  // Data for each department: 2 doctors and 1 nurse
  const departmentStaff = {
    Cardiology: [
      { id: 1, name: 'Dr. John Doe', specialty: 'Cardiology', experience: '10 years', rating: 4.5, image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', role: 'Doctor' },
      { id: 2, name: 'Dr. Jane Smith', specialty: 'Cardiology', experience: '8 years', rating: 4.7, image: 'https://images.unsplash.com/photo-1594824804732-ca8db723f8fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', role: 'Doctor' },
      { id: 3, name: 'Nurse Emily Davis', specialty: 'Cardiology Nursing', experience: '5 years', rating: 4.6, image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', role: 'Nurse' }
    ],
    Neurology: [
      { id: 4, name: 'Dr. Mike Johnson', specialty: 'Neurology', experience: '12 years', rating: 4.8, image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', role: 'Doctor' },
      { id: 5, name: 'Dr. Lisa Carter', specialty: 'Neurology', experience: '9 years', rating: 4.6, image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', role: 'Doctor' },
      { id: 6, name: 'Nurse Alex Brown', specialty: 'Neurology Nursing', experience: '7 years', rating: 4.5, image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', role: 'Nurse' }
    ],
    Orthopedics: [
      { id: 7, name: 'Dr. Emma Wilson', specialty: 'Orthopedics', experience: '11 years', rating: 4.7, image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', role: 'Doctor' },
      { id: 8, name: 'Dr. Mark Lewis', specialty: 'Orthopedics', experience: '15 years', rating: 4.9, image: 'https://images.unsplash.com/photo-1524503033411-c9566986fc8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', role: 'Doctor' },
      { id: 9, name: 'Nurse Olivia Grant', specialty: 'Orthopedics Nursing', experience: '6 years', rating: 4.4, image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', role: 'Nurse' }
    ],
    Dermatology: [
      { id: 10, name: 'Dr. Henry Miles', specialty: 'Dermatology', experience: '13 years', rating: 4.8, image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', role: 'Doctor' },
      { id: 11, name: 'Dr. Sophia Patel', specialty: 'Dermatology', experience: '10 years', rating: 4.6, image: 'https://images.unsplash.com/photo-1594824804732-ca8db723f8fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', role: 'Doctor' },
      { id: 12, name: 'Nurse Liam Chen', specialty: 'Dermatology Nursing', experience: '8 years', rating: 4.7, image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', role: 'Nurse' }
    ],
    Pediatrics: [
      { id: 13, name: 'Dr. Ava Rodriguez', specialty: 'Pediatrics', experience: '9 years', rating: 4.5, image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', role: 'Doctor' },
      { id: 14, name: 'Dr. Noah Kim', specialty: 'Pediatrics', experience: '7 years', rating: 4.4, image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', role: 'Doctor' },
      { id: 15, name: 'Nurse Mia Thompson', specialty: 'Pediatrics Nursing', experience: '6 years', rating: 4.6, image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', role: 'Nurse' }
    ],
    'Emergency Care': [
      { id: 16, name: 'Dr. Ethan Hunt', specialty: 'Emergency Medicine', experience: '14 years', rating: 4.9, image: 'https://images.unsplash.com/photo-1524503033411-c9566986fc8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', role: 'Doctor' },
      { id: 17, name: 'Dr. Isabella Ross', specialty: 'Emergency Medicine', experience: '11 years', rating: 4.7, image: 'https://images.unsplash.com/photo-1556228724-4a91cac7d4d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', role: 'Doctor' },
      { id: 18, name: 'Nurse Jack Wilson', specialty: 'Emergency Nursing', experience: '8 years', rating: 4.5, image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', role: 'Nurse' }
    ]
  };

  // Mock data for all doctors (for "All" department)
  const allDoctors = [
    { id: 1, name: 'Dr. John Doe', specialty: 'Cardiology', experience: '10 years', rating: 4.5, image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
    { id: 2, name: 'Dr. Jane Smith', specialty: 'Cardiology', experience: '8 years', rating: 4.7, image: 'https://images.unsplash.com/photo-1594824804732-ca8db723f8fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
    { id: 3, name: 'Dr. Mike Johnson', specialty: 'Neurology', experience: '12 years', rating: 4.8, image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
    { id: 4, name: 'Dr. Lisa Carter', specialty: 'Neurology', experience: '9 years', rating: 4.6, image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
    { id: 5, name: 'Dr. Emma Wilson', specialty: 'Orthopedics', experience: '11 years', rating: 4.7, image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
    { id: 6, name: 'Dr. Mark Lewis', specialty: 'Orthopedics', experience: '15 years', rating: 4.9, image: 'https://images.unsplash.com/photo-1524503033411-c9566986fc8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
    { id: 7, name: 'Dr. Henry Miles', specialty: 'Dermatology', experience: '13 years', rating: 4.8, image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
    { id: 8, name: 'Dr. Sophia Patel', specialty: 'Dermatology', experience: '10 years', rating: 4.6, image: 'https://images.unsplash.com/photo-1594824804732-ca8db723f8fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
    { id: 9, name: 'Dr. Ava Rodriguez', specialty: 'Pediatrics', experience: '9 years', rating: 4.5, image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
    { id: 10, name: 'Dr. Noah Kim', specialty: 'Pediatrics', experience: '7 years', rating: 4.4, image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' }
  ];

  const staff = department === 'All' ? allDoctors : departmentStaff[department] || [];

  return (
    <div className="doctor-list">
      <div className="container">
        <h2>{department === 'All' ? 'Our Doctors' : `${department} Department Staff`}</h2>
        <div className="doctor-grid">
          {staff.map(person => (
            <div key={person.id} className="doctor-card">
              <img src={person.image} alt={person.name} className="doctor-image" />
              <h3>{person.name}</h3>
              <p>Role: {person.role || 'Doctor'}</p>
              <p>Specialty: {person.specialty}</p>
              <p>Experience: {person.experience}</p>
              <p>Rating: {person.rating} ⭐</p>
              <Link to="/book-appointment" className="btn btn-primary">Book Appointment</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DoctorList;