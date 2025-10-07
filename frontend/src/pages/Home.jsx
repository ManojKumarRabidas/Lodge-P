import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { API_ENDPOINTS, createApiRequest, handleApiResponse } from '../config/api'

const Home = () => {
  const [featuredRooms, setFeaturedRooms] = useState([])

  useEffect(() => {
    fetchFeaturedRooms()
  }, [])

  const fetchFeaturedRooms = async () => {
    try {
      const response = await createApiRequest(API_ENDPOINTS.ROOMS.FEATURED)
      const data = await handleApiResponse(response)
      if (data.success) {
        setFeaturedRooms(data.rooms)
      }
    } catch (error) {
      console.error('Error fetching featured rooms:', error)
    }
  }

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 to-teal-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=1920")'
          }}
        ></div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-gradient">Welcome to Grand Lodge</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-500 leading-relaxed">
            Experience luxury and comfort in the heart of nature
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/rooms" className="btn btn-primary text-lg px-8 py-4">
              Book Your Stay
            </Link>
            <Link to="/gallery" className="btn btn-outline text-lg px-8 py-4">
              View Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gradient">Why Choose Grand Lodge?</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Discover the perfect blend of luxury, comfort, and natural beauty
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center card p-8 fade-in-up">
              <div className="text-5xl mb-4">🛏️ </div>
              <h3 className="text-xl font-semibold mb-4">Best Quality Room</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Enjoy spacious, spotlessly clean rooms with premium bedding and modern amenities for ultimate comfort.
              </p>
            </div>

            <div className="text-center card p-8 fade-in-up">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-xl font-semibold mb-4">Best Price Guarantee</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Book with confidence knowing you're getting the lowest possible rate when you reserve directly with us.
              </p>
            </div>

            <div className="text-center card p-8 fade-in-up">
              <div className="text-5xl mb-4">🛎️</div>
              <h3 className="text-xl font-semibold mb-4">Best Hospitality</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Experience exceptional, personalized service from our dedicated staff, committed to making your stay perfect.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Rooms Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gradient">Featured Rooms</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Choose from our selection of luxurious accommodations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredRooms.map((room, index) => (
              <div key={room._id} className="card overflow-hidden fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                <div 
                  className="h-48 bg-cover bg-center"
                  style={{
                    backgroundImage: `url("${room.image || 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800'}")`
                  }}
                ></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{room.name}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{room.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-blue-600"> ₹{room.price}/night</span>
                    <Link to="/rooms" className="btn btn-secondary">Book Now</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/rooms" className="btn btn-primary">View All Rooms</Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-blue-600 to-teal-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready for Your Perfect Getaway?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Book your stay today and experience the ultimate in luxury and comfort
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/rooms" className="btn bg-white text-blue-600 hover:bg-gray-100">
              Book Now
            </Link>
            <Link to="/contact" className="btn border-white text-white hover:bg-white hover:text-blue-600">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home