import React from 'react'
import {MapPin, Phone, Mail, Clock} from 'lucide-react'

export const Contact = () => {
  return (
     <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-16" data-aos="fade-up">
          Get In Touch
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div data-aos="fade-right">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-amber-600 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Address</h3>
                  <p className="text-gray-600 dark:text-gray-400">123 Main Street, City, State 12345</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Phone className="w-6 h-6 text-amber-600 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Phone</h3>
                  <p className="text-gray-600 dark:text-gray-400">(555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Mail className="w-6 h-6 text-amber-600 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Email</h3>
                  <p className="text-gray-600 dark:text-gray-400">info@elitecuts.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Clock className="w-6 h-6 text-amber-600 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">Hours</h3>
                  <p className="text-gray-600 dark:text-gray-400">Mon-Fri: 9AM-8PM</p>
                  <p className="text-gray-600 dark:text-gray-400">Sat: 9AM-6PM</p>
                  <p className="text-gray-600 dark:text-gray-400">Sun: 10AM-4PM</p>
                </div>
              </div>
            </div>
          </div>
          <div data-aos="fade-left">
            <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 mb-4 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 focus:outline-none focus:border-amber-600"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 mb-4 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 focus:outline-none focus:border-amber-600"
              />
              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full p-4 mb-4 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 focus:outline-none focus:border-amber-600"
              ></textarea>
              <button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-lg transition-all duration-300">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
