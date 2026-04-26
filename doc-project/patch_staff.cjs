const fs = require('fs');

let content = fs.readFileSync('src/pages/Doctor.jsx', 'utf-8');

const newStaff = `[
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
];`;

const startIndex = content.indexOf('const staffMembers = [');
const endMarker = 'const departmentsList = [';
const endIndexMatch = content.indexOf(endMarker);

if (startIndex !== -1 && endIndexMatch !== -1) {
    // Find the last "];" before endIndexMatch
    const sub = content.substring(startIndex, endIndexMatch);
    const lastBracket = sub.lastIndexOf('];');
    if (lastBracket !== -1) {
        const endIndex = startIndex + lastBracket + 2; // to include '];'
        const newContent = content.substring(0, startIndex) + 'const staffMembers = ' + newStaff + '\n\n  ' + content.substring(endIndexMatch);
        fs.writeFileSync('src/pages/Doctor.jsx', newContent, 'utf-8');
        console.log("Successfully replaced staffMembers.");
    } else {
        console.log("Could not find ending bracket.");
    }
} else {
    console.log("Could not find start or end markers.");
}
