import React from "react";
import { FaUsersCog, FaUserTie, FaChartLine, FaClock } from "react-icons/fa";

function About() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      {/* Header Section */}
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          About <span className="text-blue-600">Employee Management System</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Our Employee Management System helps organizations streamline their HR processes,
          monitor performance, and enhance workforce productivity with ease and accuracy.
        </p>
      </section>

      {/* Main Content Section */}
      <section className="container mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-10 items-center">
        {/* Left Side – Image */}
        <div className="flex justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1006/1006555.png"
            alt="Employee Management Illustration"
            className="w-full max-w-sm md:max-w-md rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Right Side – Description */}
        <div>
          <h2 className="text-3xl font-semibold text-gray-800 mb-4">Who We Are</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            We are a dedicated team focused on building efficient software solutions
            that simplify HR and employee-related operations. Our system allows admins to
            manage employees, track attendance, and analyze performance — all in one place.
          </p>
          <p className="text-gray-600 leading-relaxed">
            By integrating modern technology, we empower organizations to make data-driven
            decisions and create a transparent work environment.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="mt-20 bg-white py-12 shadow-inner">
        <h2 className="text-center text-3xl font-bold text-gray-800 mb-10">
          Key Features
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 container mx-auto px-6 md:px-12">
          <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition">
            <FaUsersCog className="text-blue-600 text-4xl mb-4 mx-auto" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2 text-center">
              Employee Management
            </h3>
            <p className="text-gray-600 text-center">
              Add, edit, and organize employee data efficiently in one place.
            </p>
          </div>

          <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition">
            <FaChartLine className="text-green-600 text-4xl mb-4 mx-auto" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2 text-center">
              Performance Tracking
            </h3>
            <p className="text-gray-600 text-center">
              Monitor progress, performance, and team productivity with ease.
            </p>
          </div>

          <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition">
            <FaClock className="text-yellow-500 text-4xl mb-4 mx-auto" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2 text-center">
              Attendance Monitoring
            </h3>
            <p className="text-gray-600 text-center">
              Track employee attendance and working hours seamlessly.
            </p>
          </div>

          <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition">
            <FaUserTie className="text-purple-600 text-4xl mb-4 mx-auto" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2 text-center">
              Admin Dashboard
            </h3>
            <p className="text-gray-600 text-center">
              Get real-time insights and control with a powerful admin dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* Footer Quote Section */}
      <section className="text-center mt-20 text-gray-700">
        <blockquote className="text-xl italic font-semibold">
          “Empowering teams through innovation and simplicity.”
        </blockquote>
       
      </section>
    </div>
  );
}

export default About;
