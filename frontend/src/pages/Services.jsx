import { useState, useEffect } from 'react'
import { API_ENDPOINTS, createApiRequest, handleApiResponse } from '../config/api'

const Services = () => {
  const [services, setServices] = useState([])

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    try {
      const response = await createApiRequest(API_ENDPOINTS.SERVICES.BASE)
      const data = await handleApiResponse(response)
      if (data.success) {
        setServices(data.services)
      }
    } catch (error) {
      console.error('Error fetching services:', error)
    }
  }

  return (
    <div className="pt-16 fade-in">
      {/* Header */}
      <section className="bg-gradient-to-br from-teal-900 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4 fade-in-up">Our Services</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto fade-in-up">
            Exceptional amenities and services designed to make your stay unforgettable
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={service._id} className="card p-6 text-center fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-4">{service.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{service.description}</p>
                {service.price && (
                  <div className="text-lg font-bold text-blue-600 mb-4">
                    ₹{service.price} 
                  </div>
                )}
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Available: {service.availability}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gradient">Additional Amenities</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Everything you need for a perfect stay
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center fade-in-up">
              <div className="text-4xl mb-4">👨‍💼</div>
              <h3 className="font-semibold mb-2">24/7 Staff Services</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">24/7 expert staff services available</p>
            </div>
            
            <div className="text-center fade-in-up">
              <div className="text-4xl mb-4">🍃</div>
              <h3 className="font-semibold mb-2">Maintained Hygiene</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Clining services available 24/7 to maintain proper hygine</p>
            </div>
            
            <div className="text-center fade-in-up">
              <div className="text-4xl mb-4">🚗</div>
              <h3 className="font-semibold mb-2">Valet Parking</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Complimentary valet service for all guests</p>
            </div>
            
            <div className="text-center fade-in-up">
              <div className="text-4xl mb-4">📶</div>
              <h3 className="font-semibold mb-2">Free WiFi</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">High-speed internet throughout the property</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-teal-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Experience Our Services?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Book your stay today and enjoy all our premium amenities and services
          </p>
          <a href="/rooms" className="btn bg-white text-teal-600 hover:bg-gray-100">
            Book Your Stay
          </a>
        </div>
      </section>
    </div>
  )
}

export default Services