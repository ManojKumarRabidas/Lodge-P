import { MongoClient } from 'mongodb'
import bcrypt from 'bcryptjs'

let db = null

export const connectToDatabase = async () => {
  try {
    const client = new MongoClient(process.env.MONGODB_URI)
    await client.connect()
    db = client.db()
    console.log('✅ Connected to MongoDB')
    
    // Initialize data
    await initializeData()
  } catch (error) {
    console.error('❌ MongoDB connection error:', error)
    process.exit(1)
  }
}

export const getDatabase = () => {
  if (!db) {
    throw new Error('Database not initialized')
  }
  return db
}

const initializeData = async () => {
  try {
    // Create admin user if not exists
    const adminsCollection = db.collection('admins')
    const existingAdmin = await adminsCollection.findOne({ 
      email: 'admin@grandlodge.com' 
    })
    
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash('admin123', 12)
      await adminsCollection.insertOne({
        email: 'admin@grandlodge.com',
        password: hashedPassword,
        role: 'admin',
        name: 'Admin User',
        createdAt: new Date()
      })
      console.log('✅ Admin user created with credentials: admin@grandlodge.com / admin123')
    } else {
      console.log('✅ Admin user already exists')
    }

    // Clean up expired sessions
    const sessionsCollection = db.collection('sessions')
    const expiredSessions = await sessionsCollection.deleteMany({
      $or: [
        { expiresAt: { $lt: new Date() } },
        { isActive: false }
      ]
    })
    
    if (expiredSessions.deletedCount > 0) {
      console.log(`✅ Cleaned up ${expiredSessions.deletedCount} expired sessions`)
    }

    // Initialize rooms if not exists
    const roomsCollection = db.collection('rooms')
    const roomCount = await roomsCollection.countDocuments()
    
    if (roomCount === 0) {
      const sampleRooms = [
        {
          name: 'Mountain View Suite',
          description: 'Luxurious suite with panoramic mountain views and private balcony',
          price: 299,
          maxGuests: 4,
          amenities: ['King Bed', 'Mountain View', 'Fireplace', 'Private Balcony', 'Mini Bar'],
          image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
          featured: true,
          available: true,
          createdAt: new Date()
        },
        {
          name: 'Forest Cabin',
          description: 'Cozy cabin nestled in the forest with rustic charm and modern amenities',
          price: 199,
          maxGuests: 2,
          amenities: ['Queen Bed', 'Forest View', 'Kitchenette', 'Hot Tub'],
          image: 'https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=800',
          featured: true,
          available: true,
          createdAt: new Date()
        },
        {
          name: 'Lakeside Villa',
          description: 'Elegant villa overlooking the pristine lake with private dock access',
          price: 449,
          maxGuests: 6,
          amenities: ['2 Bedrooms', 'Lake View', 'Private Dock', 'Full Kitchen', 'Jacuzzi'],
          image: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800',
          featured: true,
          available: true,
          createdAt: new Date()
        },
        {
          name: 'Standard Room',
          description: 'Comfortable room with all essential amenities for a pleasant stay',
          price: 149,
          maxGuests: 2,
          amenities: ['Double Bed', 'Garden View', 'Air Conditioning', 'WiFi'],
          image: 'https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=800',
          featured: false,
          available: true,
          createdAt: new Date()
        }
      ]
      
      await roomsCollection.insertMany(sampleRooms)
      console.log('✅ Sample rooms created')
    }

    // Initialize services if not exists
    const servicesCollection = db.collection('services')
    const serviceCount = await servicesCollection.countDocuments()
    
    if (serviceCount === 0) {
      const sampleServices = [
        {
          name: 'Spa & Wellness',
          description: 'Rejuvenate with our full-service spa offering massages, facials, and wellness treatments',
          icon: '🧘‍♀️',
          price: 150,
          availability: '9:00 AM - 8:00 PM',
          createdAt: new Date()
        },
        {
          name: 'Fine Dining',
          description: 'Experience culinary excellence at our award-winning restaurant',
          icon: '🍽️',
          price: null,
          availability: '6:00 AM - 11:00 PM',
          createdAt: new Date()
        },
        {
          name: 'Adventure Tours',
          description: 'Guided hiking, kayaking, and mountain biking adventures',
          icon: '🏔️',
          price: 89,
          availability: 'Daily 8:00 AM - 5:00 PM',
          createdAt: new Date()
        },
        {
          name: 'Room Service',
          description: '24/7 in-room dining service with gourmet menu options',
          icon: '🛎️',
          price: null,
          availability: '24/7',
          createdAt: new Date()
        },
        {
          name: 'Concierge Services',
          description: 'Personal assistance with reservations, activities, and local recommendations',
          icon: '🎩',
          price: null,
          availability: '6:00 AM - 10:00 PM',
          createdAt: new Date()
        },
        {
          name: 'Business Center',
          description: 'Fully equipped business center with meeting rooms and conference facilities',
          icon: '💼',
          price: 25,
          availability: '24/7',
          createdAt: new Date()
        }
      ]
      
      await servicesCollection.insertMany(sampleServices)
      console.log('✅ Sample services created')
    }

  } catch (error) {
    console.error('❌ Error initializing data:', error)
  }
}