import React from 'react'
import {Scissors} from 'lucide-react'

export const Gallery = () => {
  
  const images = [1, 2, 3, 4, 5, 6];
  
  return (
    <section id="gallery" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-16" data-aos="fade-up">
          Our Work
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-lg shadow-lg group h-64"
              data-aos="zoom-in"
              data-aos-delay={idx * 100}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center">
                <Scissors className="w-16 h-16 text-white opacity-50" />
              </div>
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
