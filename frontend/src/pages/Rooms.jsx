import { useState, useEffect } from 'react'
import { API_ENDPOINTS, createApiRequest, handleApiResponse } from '../config/api'

const Rooms = () => {
  const [rooms, setRooms] = useState([])
  const [bookingData, setBookingData] = useState({
    roomId: '',
    guestName: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
    specialRequests: ''
  })
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetchRooms()
  }, [])

  const fetchRooms = async () => {
    try {
      const response = await createApiRequest(API_ENDPOINTS.ROOMS.BASE)
      const data = await handleApiResponse(response)
      if (data.success) {
        setRooms(data.rooms)
      }
    } catch (error) {
      console.error('Error fetching rooms:', error)
    }
  }

  const handleBookNow = (room) => {
    setSelectedRoom(room)
    setBookingData({ ...bookingData, roomId: room._id })
    setShowBookingModal(true)
  }

  const handleInputChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value
    })
  }

  const handleBookingSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const response = await createApiRequest(API_ENDPOINTS.BOOKINGS.BASE, {
        method: 'POST',
        body: JSON.stringify(bookingData)
      })
      
      const data = await handleApiResponse(response)
      
      if (data.success) {
        setMessage('Booking submitted successfully! You will receive a confirmation email shortly.')
        setShowBookingModal(false)
        setBookingData({
          roomId: '',
          guestName: '',
          email: '',
          phone: '',
          checkIn: '',
          checkOut: '',
          guests: 1,
          specialRequests: ''
        })
      } else {
        setMessage(data.message || 'Booking failed. Please try again.')
      }
    } catch (error) {
      setMessage('Booking failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="pt-16 fade-in">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-900 to-teal-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4 fade-in-up">Our Rooms & Suites</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto fade-in-up">
            Discover comfort and luxury in every room, designed for your perfect stay
          </p>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          {message && (
            <div className={`mb-6 p-4 rounded-lg ${
              message.includes('successfully') 
                ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' 
                : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
            }`}>
              {message}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {rooms.map((room, index) => (
              <div key={room._id} className="card overflow-hidden fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                <div 
                  className="h-64 bg-cover bg-center"
                  style={{
                    backgroundImage: `url("${room.image || 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800'}")`
                  }}
                ></div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-semibold mb-2">{room.name}</h3>
                      <p className="text-gray-600 dark:text-gray-300">{room.description}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-3xl font-bold text-blue-600">₹{room.price}</span>
                      <p className="text-gray-500 dark:text-gray-400">per night</p>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Amenities:</h4>
                    <div className="flex flex-wrap gap-2">
                      {room.amenities?.map((amenity, idx) => (
                        <span key={idx} className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm">
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-300">
                      Max Guests: {room.maxGuests} <br />
                      Rooms Available: {room.maxGuests}
                    </span>
                    <button 
                      onClick={() => handleBookNow(room)}
                      className="btn btn-primary"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">Book {selectedRoom?.name}</h3>
                <button 
                  onClick={() => setShowBookingModal(false)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="guestName"
                    value={bookingData.guestName}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={bookingData.email}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={bookingData.phone}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Check-in *</label>
                    <input
                      type="date"
                      name="checkIn"
                      value={bookingData.checkIn}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Check-out *</label>
                    <input
                      type="date"
                      name="checkOut"
                      value={bookingData.checkOut}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Number of Guests *</label>
                  <select
                    name="guests"
                    value={bookingData.guests}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  >
                    {[...Array(selectedRoom?.maxGuests || 4)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>{i + 1} Guest{i > 0 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Special Requests</label>
                  <textarea
                    name="specialRequests"
                    value={bookingData.specialRequests}
                    onChange={handleInputChange}
                    className="form-input"
                    rows="3"
                    placeholder="Any special requests or dietary requirements..."
                  ></textarea>
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setShowBookingModal(false)}
                    className="btn btn-outline flex-1"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary flex-1"
                  >
                    {loading ? 'Booking...' : 'Book Now'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Rooms