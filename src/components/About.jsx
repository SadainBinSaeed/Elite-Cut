import React from 'react'
import { Clock, Award, Users, Scissors } from 'lucide-react'

export const About = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div data-aos="fade-right">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              About Elite Cuts
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
              With over 15 years of experience, Elite Cuts has been the premier destination for men's grooming. Our skilled barbers combine traditional techniques with modern styles to deliver exceptional results.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <Clock className="w-6 h-6 text-amber-600" />
                <span className="text-gray-700 dark:text-gray-300">Expert Barbers</span>
              </div>
              <div className="flex items-center space-x-4">
                <Award className="w-6 h-6 text-amber-600" />
                <span className="text-gray-700 dark:text-gray-300">Award Winning Service</span>
              </div>
              <div className="flex items-center space-x-4">
                <Users className="w-6 h-6 text-amber-600" />
                <span className="text-gray-700 dark:text-gray-300">10,000+ Happy Clients</span>
              </div>
            </div>
          </div>
          <div className="relative" data-aos="fade-left">
            <div className="bg-gradient-to-br from-amber-600 to-amber-800 rounded-lg h-96 flex items-center justify-center">
              <Scissors className="w-32 h-32 text-white opacity-20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
