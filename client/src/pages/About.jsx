// src/pages/About.js
import React from "react";
import platformImage from "../assets/logo.jpg";

export default function About() {
  return (
    <div className="flex-1 w-full min-h-[calc(100vh-8rem)] bg-gradient-to-b from-blue-50 to-blue-100 p-8 flex flex-col items-center">
      {/* Inner content wrapper */}
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl p-8 md:p-12 flex flex-col items-center relative">
        <h1 className="text-4xl font-bold mb-6 text-center">About WorkConnect</h1>

        {/* Animated circular image */}
        <div className="mb-6">
          <img
            src={platformImage}
            alt="WorkConnect Platform"
            className="w-48 h-48 object-cover object-top rounded-full border-4 border-blue-400 shadow-lg animate-pulse"
          />
        </div>

        <p className="mb-4 text-center">
          <strong>WorkConnect</strong> is a modern platform designed to bridge the gap 
          between employers and workers. Whether you are looking for talent or seeking 
          job opportunities, WorkConnect makes the process seamless and efficient.
        </p>

        <h2 className="text-2xl font-semibold mt-4 mb-2">Our Mission</h2>
        <p className="mb-4 text-center">
          Our mission is to empower both employers and workers by providing a platform 
          where job opportunities and skilled workers meet in real-time. We aim to 
          create a transparent, trustworthy, and easy-to-use environment for everyone.
        </p>

        <h2 className="text-2xl font-semibold mt-4 mb-2">Key Features</h2>
        <ul className="list-disc ml-6 mb-4">
          <li>Post and manage jobs efficiently.</li>
          <li>View available workers and their profiles.</li>
          <li>Send and receive job requests in real-time.</li>
          <li>Chat directly with employers or workers.</li>
          <li>Receive notifications for updates and requests.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-4 mb-2">Why Choose Us?</h2>
        <p className="text-center">
          We believe in connecting the right talent with the right opportunity. 
          Our platform focuses on ease of use, transparency, and timely communication 
          to ensure both employers and workers have the best experience.
        </p>
      </div>
    </div>
  );
}
