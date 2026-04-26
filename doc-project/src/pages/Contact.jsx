import React from 'react';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent successfully! We will contact you soon.');
  };

  return (
    <div className="relative min-h-screen py-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center bg-cover bg-center bg-fixed" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2053&q=80')" }}>
      {/* Premium Glassmorphism Overlay */}
      <div className="absolute inset-0 bg-white/70 backdrop-blur-md"></div>
      
      <div className="relative z-10 w-full max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gray-100 px-6 py-8 text-center sm:px-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Contact Us</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          {/* Form and Contact Info */}
          <div className="grid md:grid-cols-3 gap-8 p-8">
            {/* Contact Form - Takes 2 columns */}
            <div className="md:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sea-green-500 focus:border-sea-green-500 outline-none transition"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sea-green-500 focus:border-sea-green-500 outline-none transition"
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="Enter your phone number"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sea-green-500 focus:border-sea-green-500 outline-none transition"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="What's this about?"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sea-green-500 focus:border-sea-green-500 outline-none transition"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    placeholder="Tell us how we can help you..."
                    rows="5"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sea-green-500 focus:border-sea-green-500 outline-none transition resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-green-800 text-white py-3 rounded-lg font-semibold hover:bg-sea-green-700 active:scale-95 transition-all duration-200 shadow-md"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information - Takes 1 column */}
            <div className="bg-sea-green-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-sea-green-700 mb-6">Get in Touch</h3>
              
              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start space-x-3">
                  <div className="bg-sea-green-600 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-phone"></i>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="text-gray-700 font-medium">123-456-7890</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-3">
                  <div className="bg-sea-green-600 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-gray-700 font-medium">info@medicare.com</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start space-x-3">
                  <div className="bg-sea-green-600 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-map-marker-alt"></i>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Address</p>
                    <p className="text-gray-700 font-medium">123 Health St, Medical City</p>
                  </div>
                </div>

                {/* Office Hours (Optional - add if you want) */}
                <div className="border-t border-gray-200 pt-4 mt-4">
                  <p className="text-sm text-gray-500 mb-1">Office Hours</p>
                  <p className="text-gray-700">Mon - Fri: 9:00 AM - 6:00 PM</p>
                  <p className="text-gray-700">Sat: 10:00 AM - 4:00 PM</p>
                  <p className="text-gray-700">Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;