import React from 'react';
import { Star } from 'lucide-react'

export const Pricing = () => {


  const plans = [
    { name: 'Basic Cut', price: '$25', features: ['Haircut', 'Shampoo', 'Style'] },
    { name: 'Premium', price: '$45', features: ['Haircut', 'Beard Trim', 'Hot Towel', 'Style'], featured: true },
    { name: 'Deluxe', price: '$65', features: ['Haircut', 'Beard Trim', 'Hot Shave', 'Massage', 'Style'] },
  ];

  return (
    <section id="pricing" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-16" data-aos="fade-up">
          Our Pricing
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-lg p-8 ${
                plan.featured
                  ? 'bg-amber-600 text-white transform scale-105 shadow-2xl'
                  : 'bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white shadow-lg'
              } transition-all duration-300 hover:transform hover:scale-105`}
              data-aos="flip-up"
              data-aos-delay={idx * 100}
            >
              <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
              <p className="text-4xl font-bold mb-6">{plan.price}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center">
                    <Star className="w-5 h-5 mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-full font-bold transition-all duration-300 ${
                plan.featured
                  ? 'bg-white text-amber-600 hover:bg-gray-100'
                  : 'bg-amber-600 text-white hover:bg-amber-700'
              }`}>
                Book Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};