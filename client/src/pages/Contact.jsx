// src/pages/Contact.js
import React, { useState } from "react";
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub, FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-4xl font-bold mb-6">Get in Touch</h1>
      <p className="mb-6">
        We’d love to hear from you! Contact us via email, phone, social media, or send a message directly below.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Contact Info */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
          <p className="flex items-center mb-2">
            <FaEnvelope className="mr-2" /> Email: <a href="mailto:owner@workconnect.com" className="text-blue-600 hover:underline">owner@workconnect.com</a>
          </p>
          <p className="flex items-center mb-2">
            <FaPhone className="mr-2" /> Phone: <a href="tel:+251912345678" className="text-blue-600 hover:underline">+251 912 345 678</a>
          </p>

          <h3 className="text-xl font-semibold mt-4 mb-2">Follow Us</h3>
          <div className="flex flex-col gap-2">
            <p className="flex items-center">
              <FaLinkedin className="mr-2" /> <a href="https://linkedin.com/in/owner" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">LinkedIn</a>
            </p>
            <p className="flex items-center">
              <FaGithub className="mr-2" /> <a href="https://github.com/owner" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">GitHub</a>
            </p>
            <p className="flex items-center">
              <FaFacebook className="mr-2" /> <a href="https://facebook.com/owner" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Facebook</a>
            </p>
            <p className="flex items-center">
              <FaTwitter className="mr-2" /> <a href="https://twitter.com/owner" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Twitter</a>
            </p>
            <p className="flex items-center">
              <FaInstagram className="mr-2" /> <a href="https://instagram.com/owner" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Instagram</a>
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Send a Message</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              rows={5}
              required
            />
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      <p className="text-gray-600">
        We are active on social media, so feel free to follow and message us there as well!
      </p>
    </div>
  );
}
