import { useState, useEffect } from 'react'
import { API_ENDPOINTS, createApiRequest, handleApiResponse } from '../config/api'

const Feedback = () => {
  const [feedbacks, setFeedbacks] = useState([])
  const [feedbackData, setFeedbackData] = useState({
    name: '',
    email: '',
    rating: 5,
    comment: ''
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetchFeedbacks()
  }, [])

  const fetchFeedbacks = async () => {
    try {
      const response = await createApiRequest(API_ENDPOINTS.FEEDBACK.BASE)
      const data = await handleApiResponse(response)
      if (data.success) {
        setFeedbacks(data.feedbacks)
      }
    } catch (error) {
      console.error('Error fetching feedback:', error)
    }
  }

  const handleInputChange = (e) => {
    setFeedbackData({
      ...feedbackData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const response = await createApiRequest(API_ENDPOINTS.FEEDBACK.BASE, {
        method: 'POST',
        body: JSON.stringify(feedbackData)
      })
      
      const data = await handleApiResponse(response)
      
      if (data.success) {
        setMessage('Thank you for your feedback! Your review has been submitted.')
        setFeedbackData({ name: '', email: '', rating: 5, comment: '' })
        fetchFeedbacks() // Refresh feedback list
      } else {
        setMessage('Failed to submit feedback. Please try again.')
      }
    } catch (error) {
      setMessage('Failed to submit feedback. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index} className={index < rating ? 'text-yellow-400' : 'text-gray-300'}>
        ⭐
      </span>
    ))
  }

  const getAverageRating = () => {
    if (feedbacks.length === 0) return 0
    const total = feedbacks.reduce((sum, feedback) => sum + feedback.rating, 0)
    return (total / feedbacks.length).toFixed(1)
  }

  return (
    <div className="pt-16 fade-in">
      {/* Header */}
      <section className="bg-gradient-to-br from-purple-900 to-blue-800 text-white py-20 mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4 fade-in-up">Guest Feedback</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto fade-in-up">
            Share your experience and read what other guests have to say
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Feedback Form */}
          <div className="fade-in-up">
            <div className="card p-8">
              <h2 className="text-3xl font-bold mb-6 text-gradient">Leave Your Feedback</h2>
              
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
                <div>
                  <label className="block text-sm font-medium mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={feedbackData.name}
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
                    value={feedbackData.email}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Rating *</label>
                  <select
                    name="rating"
                    value={feedbackData.rating}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
                    <option value={4}>⭐⭐⭐⭐ Very Good</option>
                    <option value={3}>⭐⭐⭐ Good</option>
                    <option value={2}>⭐⭐ Fair</option>
                    <option value={1}>⭐ Poor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Comments *</label>
                  <textarea
                    name="comment"
                    value={feedbackData.comment}
                    onChange={handleInputChange}
                    className="form-input"
                    rows="5"
                    placeholder="Tell us about your experience..."
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary w-full"
                >
                  {loading ? 'Submitting...' : 'Submit Feedback'}
                </button>
              </form>
            </div>
          </div>

          {/* Feedback Display */}
          <div className="fade-in-up">
            <div className="card p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-gradient">Guest Reviews</h2>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-500">{getAverageRating()}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Average Rating</div>
                </div>
              </div>

              <div className="space-y-6 max-h-96 overflow-y-auto">
                {feedbacks.map((feedback) => (
                  <div key={feedback._id} className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-b-0">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">{feedback.name}</h3>
                      <div className="flex items-center">
                        {renderStars(feedback.rating)}
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">{feedback.comment}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {new Date(feedback.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}

                {feedbacks.length === 0 && (
                  <div className="text-center text-gray-500 dark:text-gray-400 py-8">
                    No reviews yet. Be the first to share your experience!
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gradient">What Our Guests Say</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Trusted by thousands of satisfied guests worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center card p-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">{feedbacks.length}+</div>
              <div className="text-gray-600 dark:text-gray-300">Total Reviews</div>
            </div>
            <div className="text-center card p-6">
              <div className="text-3xl font-bold text-yellow-500 mb-2">{getAverageRating()}</div>
              <div className="text-gray-600 dark:text-gray-300">Average Rating</div>
            </div>
            <div className="text-center card p-6">
              <div className="text-3xl font-bold text-green-600 mb-2">98%</div>
              <div className="text-gray-600 dark:text-gray-300">Satisfaction Rate</div>
            </div>
            <div className="text-center card p-6">
              <div className="text-3xl font-bold text-purple-600 mb-2">50K+</div>
              <div className="text-gray-600 dark:text-gray-300">Happy Guests</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Feedback