import { useState } from 'react'
import { API_ENDPOINTS, createApiRequest, handleApiResponse } from '../config/api'

const Contact = () => {
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleInputChange = (e) => {
    setContactData({
      ...contactData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const response = await createApiRequest(API_ENDPOINTS.CONTACT.BASE, {
        method: 'POST',
        body: JSON.stringify(contactData)
      })
      
      const data = await handleApiResponse(response)
      
      if (data.success) {
        setMessage('Thank you for contacting us! We will get back to you soon.')
        setContactData({ name: '', email: '', phone: '', subject: '', message: '' })
      } else {
        setMessage('Failed to send message. Please try again.')
      }
    } catch (error) {
      setMessage('Failed to send message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="pt-16 fade-in">
      {/* Header */}
      <section className="bg-gradient-to-br from-purple-900 to-blue-800 text-white py-20 mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4 fade-in-up">Contact Us</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto fade-in-up">
            Get in touch with our team - we're here to help make your stay perfect
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="fade-in-up">
            <div className="card p-8">
              <h2 className="text-3xl font-bold mb-6 text-gradient">Send us a Message</h2>
              
              {message && (
                <div className={`mb-6 p-4 rounded-lg ${
                  message.includes('Thank you') 
                    ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' 
                    : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                }`}>
                  {message}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={contactData.name}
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
                      value={contactData.email}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={contactData.phone}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={contactData.subject}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={contactData.message}
                    onChange={handleInputChange}
                    className="form-input"
                    rows="5"
                    placeholder="How can we help you?"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary w-full"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="fade-in-up">
            <div className="space-y-2">
              {/* Contact Details */}
              <div className="card p-8">
                <h2 className="text-3xl font-bold mb-6 text-gradient">Get in Touch</h2>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="text-2xl">📍</div>
                    <div>
                      <h3 className="font-semibold mb-1">Address</h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        Porsha near Jhumulkali Mandir<br />
                        Itahar, Uttar Dinajpur<br />
                        West Bengal, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="text-2xl">📞</div>
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        +91 55123 04567<br />
                        Whatsapp: +91 59826 20123
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="text-2xl">✉️</div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        info@grandlodge.com<br />
                        reservations@grandlodge.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="text-2xl">🕒</div>
                    <div>
                      <h3 className="font-semibold mb-1">Hours</h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        Front Desk: 24/7<br />
                        Reservations: 6:00 AM - 11:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="card p-8">
                <h3 className="text-xl font-bold mb-4 text-gradient">Quick Actions</h3>
                <div className="space-y-3">
                  <a href="/rooms" className="block btn btn-outline text-center">
                    Make a Reservation
                  </a>
                  <a href="/feedback" className="block btn btn-secondary text-center ml-2">
                    Leave Feedback
                  </a>
                  <a href="tel:+15551234567" className="block btn btn-primary text-center ml-2">
                    Call Us Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gradient">Find Us</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Located in the heart of the mountains, surrounded by natural beauty
            </p>
          </div>

          <div className="bg-gray-300 dark:bg-gray-600 rounded-lg h-96 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🗺️</div>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Interactive map would be integrated here<br />
                123 Mountain View Drive, Resort City
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact