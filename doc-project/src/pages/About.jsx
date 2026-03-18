import React from "react";

const About = () => {
  return (
    <div className="px-6 py-12 max-w-7xl mx-auto">

      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-700 mb-4">
          About MediCare Hospital
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          We provide trusted healthcare services with experienced doctors
          and modern medical technology to ensure the best treatment for
          our patients.
        </p>
      </div>

      {/* Main Section */}
      <div className="grid md:grid-cols-2 gap-10 items-center">

        {/* Image */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3"
            alt="hospital"
            className="rounded-2xl shadow-lg w-full"
          />
        </div>

        {/* Content */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Who We Are
          </h2>

          <p className="text-gray-600 mb-4">
            MediCare Hospital is dedicated to providing high-quality
            healthcare services. Our team of skilled doctors and medical
            professionals works together to deliver the best patient care.
          </p>

          <p className="text-gray-600 mb-6">
            We focus on advanced medical treatments, patient safety,
            and compassionate healthcare services.
          </p>

          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition">
            Book Appointment
          </button>
        </div>

      </div>

      {/* Features */}
      <div className="mt-16 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-10">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">👨‍⚕️ Expert Doctors</h3>
            <p className="text-gray-600">
              Highly qualified and experienced medical professionals.
            </p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">🏥 Modern Equipment</h3>
            <p className="text-gray-600">
              Advanced medical technology for accurate diagnosis.
            </p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">⏰ 24/7 Service</h3>
            <p className="text-gray-600">
              Emergency and medical support available anytime.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};

export default About;