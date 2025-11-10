import React, { useState } from 'react';
import { Heart, Mail, User, MessageSquare, Send } from 'lucide-react';
import { CardSpotlightDemo } from './Quote.jsx';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! Your message has been received. We'll get back to you soon.`);
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#07020b] to-[#1b042a] text-gray-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#0b0226] to-[#35064f] text-white shadow-lg border-b border-purple-900/40">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-1 rounded-md bg-gradient-to-br from-purple-700 to-purple-900">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight">Cancer Awareness</span>
            </div>
            <div className="hidden md:flex gap-6">
              <a href="#home" className="hover:text-purple-300 transition">Home</a>
              <a href="#about" className="hover:text-purple-300 transition">About</a>
              <a href="#contact" className="hover:text-purple-300 transition">Contact</a>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                Together We Can
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-200">
                  Fight Cancer
                </span>
              </h1>
              <p className="text-lg text-gray-300 max-w-xl">
                Join us in raising awareness, providing support, and funding research to create a world without cancer. Every voice matters, every action counts.
              </p>

            </div>

            {/* Right Image */}
            <div className="relative w-full h-96 rounded-3xl overflow-hidden shadow-2xl ring-1 ring-purple-900/30">
              <img
                src="https://give.do/blog/wp-content/uploads/2022/09/Cancer.org_-1024x575.jpg"
                alt="Cancer Awareness"
                className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105 filter brightness-90"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/30 to-purple-900/20 mix-blend-overlay"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section (centered) */}
      <section className="flex justify-center items-center py-20">
        <CardSpotlightDemo />
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-white mb-12">Our Mission</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#0b0720] p-8 rounded-2xl shadow-lg hover:shadow-[0_10px_40px_rgba(124,58,237,0.12)] transition-transform transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-700 to-purple-900 rounded-full flex items-center justify-center mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Support</h3>
              <p className="text-gray-300">Providing emotional and practical support to patients and their families throughout their journey.</p>
            </div>

            <div className="bg-[#0b0720] p-8 rounded-2xl shadow-lg hover:shadow-[0_10px_40px_rgba(99,102,241,0.08)] transition-transform transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-700 to-purple-900 rounded-full flex items-center justify-center mb-4">
                <MessageSquare className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Awareness</h3>
              <p className="text-gray-300">Educating communities about prevention, early detection, and the importance of regular screenings.</p>
            </div>

            <div className="bg-[#0b0720] p-8 rounded-2xl shadow-lg hover:shadow-[0_10px_40px_rgba(168,85,247,0.08)] transition-transform transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-700 to-purple-900 rounded-full flex items-center justify-center mb-4">
                <Send className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Research</h3>
              <p className="text-gray-300">Funding groundbreaking research to develop better treatments and find a cure for cancer.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="bg-[#06040a] py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-white mb-4">Get in Touch</h2>
          <p className="text-center text-gray-400 mb-12">Have questions or want to help? We'd love to hear from you.</p>

          <div className="space-y-6">
            <div>
              <label className="block text-gray-300 font-semibold mb-2">
                <User className="inline w-5 h-5 mr-2 text-purple-300" />
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-purple-900/40 rounded-lg bg-[#0b0720] text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block text-gray-300 font-semibold mb-2">
                <Mail className="inline w-5 h-5 mr-2 text-purple-300" />
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-purple-900/40 rounded-lg bg-[#0b0720] text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600"
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <label className="block text-gray-300 font-semibold mb-2">
                <MessageSquare className="inline w-5 h-5 mr-2 text-purple-300" />
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                className="w-full px-4 py-3 border border-purple-900/40 rounded-lg bg-[#0b0720] text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600"
                placeholder="Your message..."
              ></textarea>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-purple-700 to-purple-500 text-white py-3 rounded-lg font-semibold hover:shadow-[0_10px_40px_rgba(124,58,237,0.18)] transform hover:scale-105 transition flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              Send Message
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#06040a] text-gray-300 py-8 border-t border-purple-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-6 h-6 text-purple-400" fill="currentColor" />
            <span className="text-xl font-bold text-white">Cancer Awareness & Support</span>
          </div>
          <p className="text-gray-400">Together, we can make a difference.</p>
          <p className="text-gray-500 text-sm mt-4">Developed by aryan pachandi</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
