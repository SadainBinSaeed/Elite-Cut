

import React from 'react'

export const Hero = () => {
  return (
     <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-amber-900">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 text-center px-4" data-aos="fade-up">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6" data-aos="fade-down" data-aos-delay="200">
          Elite Cuts Barbershop
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8" data-aos="fade-up" data-aos-delay="400">
          Where Style Meets Precision
        </p>
        <button className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105" data-aos="zoom-in" data-aos-delay="600">
          Book Appointment
        </button>
      </div>
    </section>
  )
}
