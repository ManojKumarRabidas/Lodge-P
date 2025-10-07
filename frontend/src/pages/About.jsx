const About = () => {
  return (
    <div className="pt-16 fade-in">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-900 to-teal-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4 fade-in-up">About Grand Lodge</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto fade-in-up">
            A legacy of hospitality and luxury in the heart of nature
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in-up">
              <h2 className="text-4xl font-bold mb-6 text-gradient">Our Story</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                Founded in 1985, Grand Lodge has been a beacon of luxury hospitality for over three decades. 
                Nestled in the pristine mountain wilderness, our hotel combines rustic charm with modern elegance, 
                offering guests an unparalleled escape from the ordinary.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                What started as a small family-owned retreat has grown into a world-renowned destination, 
                welcoming guests from around the globe who seek authentic experiences and exceptional service.
              </p>
              <div className="flex items-center space-x-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">35+</div>
                  <div className="text-gray-600 dark:text-gray-300">Years of Excellence</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">50K+</div>
                  <div className="text-gray-600 dark:text-gray-300">Happy Guests</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">4.9★</div>
                  <div className="text-gray-600 dark:text-gray-300">Average Rating</div>
                </div>
              </div>
            </div>
            <div className="fade-in-up">
              <img 
                src="https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Grand Lodge exterior" 
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gradient">Our Values</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center card p-8 fade-in-up">
              <div className="text-5xl mb-4">🌟</div>
              <h3 className="text-xl font-semibold mb-4">Excellence</h3>
              <p className="text-gray-600 dark:text-gray-300">
                We strive for perfection in every detail, from service to amenities, 
                ensuring each guest experiences the very best.
              </p>
            </div>

            <div className="text-center card p-8 fade-in-up">
              <div className="text-5xl mb-4">🌿</div>
              <h3 className="text-xl font-semibold mb-4">Sustainability</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Committed to preserving the natural beauty that surrounds us through 
                eco-friendly practices and responsible tourism.
              </p>
            </div>

            <div className="text-center card p-8 fade-in-up">
              <div className="text-5xl mb-4">❤️</div>
              <h3 className="text-xl font-semibold mb-4">Hospitality</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Our warm, personalized service creates lasting memories and makes 
                every guest feel like part of our family.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gradient">Meet Our Team</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              The dedicated professionals who make your stay exceptional
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center fade-in-up">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-teal-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl font-bold">JD</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">John Davis</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">General Manager</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                With 20 years in hospitality, John ensures every guest has an unforgettable experience.
              </p>
            </div>

            <div className="text-center fade-in-up">
              <div className="w-32 h-32 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl font-bold">SM</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Sarah Martinez</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">Head Chef</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Sarah creates culinary masterpieces using fresh, local ingredients from our region.
              </p>
            </div>

            <div className="text-center fade-in-up">
              <div className="w-32 h-32 bg-gradient-to-br from-orange-400 to-red-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl font-bold">MR</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Michael Roberts</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">Concierge Director</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Michael helps guests discover the best activities and experiences in our beautiful area.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-blue-600 to-teal-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Experience the Grand Lodge Difference</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied guests who have made Grand Lodge their home away from home
          </p>
          <a href="/rooms" className="btn bg-white text-blue-600 hover:bg-gray-100">
            Book Your Stay Today
          </a>
        </div>
      </section>
    </div>
  )
}

export default About