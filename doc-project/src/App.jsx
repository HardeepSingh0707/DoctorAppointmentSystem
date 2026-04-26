import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './component/Navbar';
import Footer from './component/Footer';
import Home from './pages/Home';
import Doctor from './pages/Doctor';
import About from './pages/About';
import Contact from './pages/Contact';
import Department from './pages/Department';
// import Gallery from './pages/Gallery';
import Login from './pages/Login';
import Register from './pages/Register';
import BookAppointment from './pages/BookAppointment';
import MyAppointments from './pages/MyAppointments';
import Profile from './pages/Profile';
import DoctorList from './component/DoctorList';
import DoctorProfile from './pages/DoctorProfile';
import ScrollToTop from './component/ScrollToTop';


function App() {
  return (
    <div className="App">
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctor />} />
        <Route path="/book-appointment" element={<BookAppointment />} />
        <Route path="/my-appointments" element={<MyAppointments />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/department/:departmentName" element={<Department />} />
        {/* <Route path="/gallery" element={<Gallery />} /> */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/doctor/:id" element={<DoctorProfile />} />
        {/* Department routes 
        <Route path="/cardiology" element={<DoctorList department="Cardiology" />} />
        <Route path="/neurology" element={<DoctorList department="Neurology" />} />
        <Route path="/orthopedics" element={<DoctorList department="Orthopedics" />} />
        <Route path="/dermatology" element={<DoctorList department="Dermatology" />} />
        <Route path="/pediatrics" element={<DoctorList department="Pediatrics" />} />
        <Route path="/emergency" element={<DoctorList department="Emergency Care" />*/} 
      </Routes>
      <Footer />
    </div>
  );
}

export default App;