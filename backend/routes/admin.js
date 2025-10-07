import express from 'express'
import { ObjectId } from 'mongodb'
import { getDatabase } from '../config/database.js'
import { authenticateToken } from '../middleware/auth.js'

const router = express.Router()

// Get all bookings (admin only)
router.get('/bookings', authenticateToken, async (req, res) => {
  try {
    const db = getDatabase()
    const bookings = await db.collection('bookings')
      .aggregate([
        {
          $lookup: {
            from: 'rooms',
            localField: 'roomId',
            foreignField: '_id',
            as: 'roomId'
          }
        },
        {
          $unwind: '$roomId'
        },
        {
          $sort: { createdAt: -1 }
        }
      ])
      .toArray()

    res.json({
      success: true,
      bookings
    })
  } catch (error) {
    console.error('Error fetching bookings:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch bookings'
    })
  }
})

// Update booking status
router.put('/bookings/:id/status', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid booking ID'
      })
    }

    if (!['pending', 'confirmed', 'cancelled'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      })
    }

    const db = getDatabase()
    await db.collection('bookings').updateOne(
      { _id: new ObjectId(id) },
      { $set: { status, updatedAt: new Date() } }
    )

    res.json({
      success: true,
      message: 'Booking status updated'
    })
  } catch (error) {
    console.error('Error updating booking status:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to update booking status'
    })
  }
})

// Get all feedback (admin only)
router.get('/feedback', authenticateToken, async (req, res) => {
  try {
    const db = getDatabase()
    const feedbacks = await db.collection('feedback')
      .find({})
      .sort({ createdAt: -1 })
      .toArray()

    res.json({
      success: true,
      feedbacks
    })
  } catch (error) {
    console.error('Error fetching feedback:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch feedback'
    })
  }
})

// Get all rooms (admin only)
router.get('/rooms', authenticateToken, async (req, res) => {
  try {
    const db = getDatabase()
    const rooms = await db.collection('rooms')
      .find({})
      .sort({ createdAt: -1 })
      .toArray()

    res.json({
      success: true,
      rooms
    })
  } catch (error) {
    console.error('Error fetching rooms:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch rooms'
    })
  }
})

// Get all contacts (admin only)
router.get('/contacts', authenticateToken, async (req, res) => {
  try {
    const db = getDatabase()
    const contacts = await db.collection('contacts')
      .find({})
      .sort({ createdAt: -1 })
      .toArray()

    res.json({
      success: true,
      contacts
    })
  } catch (error) {
    console.error('Error fetching contacts:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch contacts'
    })
  }
})

// Dashboard statistics
router.get('/dashboard', authenticateToken, async (req, res) => {
  try {
    const db = getDatabase()
    
    const [
      totalBookings,
      totalRooms,
      totalFeedback,
      totalContacts,
      recentBookings,
      monthlyRevenue
    ] = await Promise.all([
      db.collection('bookings').countDocuments(),
      db.collection('rooms').countDocuments(),
      db.collection('feedback').countDocuments(),
      db.collection('contacts').countDocuments(),
      // db.collection('bookings').find({}).sort({ createdAt: -1 }).limit(5).toArray(),
      db.collection('bookings').aggregate([
        {
          $lookup: {
            from: 'rooms',
            localField: 'roomId',
            foreignField: '_id',
            as: 'room'
          }
        },
        {
          $unwind: '$room'
        },
        {$project:{
          guestName: 1, 
          room: '$room.name',
          checkIn: 1,
          status: 1,
          createdAt: 1
        }},
        {
          $sort: { createdAt: -1 }
        }
      ])
      .limit(5)
      .toArray(),
      db.collection('bookings').aggregate([
        {
          $match: {
            status: 'confirmed',
            createdAt: {
              $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
            }
          }
        },
        
        {
          $group: {
            _id: null,
            totalRevenue: { $sum: '$totalAmount' }
          }
        }
      ]).toArray()
    ])

    const stats = {
      totalBookings,
      totalRooms,
      totalFeedback,
      totalContacts,
      recentBookings,
      monthlyRevenue: monthlyRevenue[0]?.totalRevenue || 0
    }
    res.json({
      success: true,
      stats
    })
  } catch (error) {
    console.error('Error fetching dashboard stats:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard statistics'
    })
  }
})

// Room CRUD operations
router.post('/rooms', authenticateToken, async (req, res) => {
  try {
    const { name, description, price, capacity, amenities, image, featured } = req.body

    // Validation
    if (!name || !description || !price || !capacity) {
      return res.status(400).json({
        success: false,
        message: 'Name, description, price, and capacity are required'
      })
    }

    if (price <= 0 || capacity <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Price and capacity must be greater than 0'
      })
    }

    const db = getDatabase()
    const room = {
      name,
      available: true,
      description,
      price: parseFloat(price),
      capacity: parseInt(capacity),
      amenities: amenities || [],
      image: image || '',
      featured: featured || false,
      createdAt: new Date(),
      updatedAt: new Date()
    }

    const result = await db.collection('rooms').insertOne(room)
    
    res.status(201).json({
      success: true,
      message: 'Room created successfully',
      room: { ...room, _id: result.insertedId }
    })
  } catch (error) {
    console.error('Error creating room:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to create room'
    })
  }
})

router.put('/rooms/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params
    const { name, description, price, capacity, amenities, image, featured } = req.body

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid room ID'
      })
    }

    // Validation
    if (!name || !description || !price || !capacity) {
      return res.status(400).json({
        success: false,
        message: 'Name, description, price, and capacity are required'
      })
    }

    if (price <= 0 || capacity <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Price and capacity must be greater than 0'
      })
    }

    const db = getDatabase()
    const updateData = {
      name,
      description,
      available: true,
      price: parseFloat(price),
      capacity: parseInt(capacity),
      amenities: amenities || [],
      image: image || '',
      featured: featured || false,
      updatedAt: new Date()
    }

    const result = await db.collection('rooms').updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    )

    if (result.matchedCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Room not found'
      })
    }

    res.json({
      success: true,
      message: 'Room updated successfully'
    })
  } catch (error) {
    console.error('Error updating room:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to update room'
    })
  }
})

router.delete('/rooms/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid room ID'
      })
    }

    const db = getDatabase()
    
    // Check if room has any bookings
    const hasBookings = await db.collection('bookings').countDocuments({
      roomId: new ObjectId(id)
    })

    if (hasBookings > 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete room with existing bookings'
      })
    }

    const result = await db.collection('rooms').deleteOne({
      _id: new ObjectId(id)
    })

    if (result.deletedCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Room not found'
      })
    }

    res.json({
      success: true,
      message: 'Room deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting room:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to delete room'
    })
  }
})

// Delete feedback
router.delete('/feedback/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid feedback ID'
      })
    }

    const db = getDatabase()
    const result = await db.collection('feedback').deleteOne({
      _id: new ObjectId(id)
    })

    if (result.deletedCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Feedback not found'
      })
    }

    res.json({
      success: true,
      message: 'Feedback deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting feedback:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to delete feedback'
    })
  }
})

// Delete contact
router.delete('/contacts/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid contact ID'
      })
    }

    const db = getDatabase()
    const result = await db.collection('contacts').deleteOne({
      _id: new ObjectId(id)
    })

    if (result.deletedCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      })
    }

    res.json({
      success: true,
      message: 'Contact deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting contact:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to delete contact'
    })
  }
})

export default router