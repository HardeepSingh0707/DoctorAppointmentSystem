import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './component/Navbar';
import Home from './pages/Home';
import Doctor from './pages/Doctor';
import About from './pages/About';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
import Login from './pages/Login';
import Register from './pages/Register';
import BookAppointment from './pages/BookAppointment';
import MyAppointments from './pages/MyAppointments';
import DoctorList from './component/DoctorList';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctor />} />
        <Route path="/book-appointment" element={<BookAppointment />} />
        <Route path="/my-appointments" element={<MyAppointments />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/* Department routes */}
        <Route path="/cardiology" element={<DoctorList department="Cardiology" />} />
        <Route path="/neurology" element={<DoctorList department="Neurology" />} />
        <Route path="/orthopedics" element={<DoctorList department="Orthopedics" />} />
        <Route path="/dermatology" element={<DoctorList department="Dermatology" />} />
        <Route path="/pediatrics" element={<DoctorList department="Pediatrics" />} />
        <Route path="/emergency" element={<DoctorList department="Emergency Care" />} />
      </Routes>
    </div>
  );
}

export default App;