import React from 'react'
import {Scissors, Award, Star, Users }from 'lucide-react'

export const Services = () => {

    const services = [
    { icon: <Scissors className="w-12 h-12" />, title: 'Classic Haircut', desc: 'Traditional cuts with modern flair' },
    { icon: <Award className="w-12 h-12" />, title: 'Beard Styling', desc: 'Expert grooming and shaping' },
    { icon: <Star className="w-12 h-12" />, title: 'Hot Towel Shave', desc: 'Luxurious traditional shaving' },
    { icon: <Users className="w-12 h-12" />, title: 'Kids Cuts', desc: 'Gentle and fun for children' },
  ];

  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-16" data-aos="fade-up">
          Our Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              <div className="text-amber-600 mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
