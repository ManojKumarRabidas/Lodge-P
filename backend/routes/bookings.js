import express from 'express'
import { ObjectId } from 'mongodb'
import { getDatabase } from '../config/database.js'
import { sendBookingNotification } from '../utils/email.js'

const router = express.Router()

// Create new booking
router.post('/', async (req, res) => {
  try {
    const bookingData = req.body
    
    // Validate required fields
    const requiredFields = ['roomId', 'guestName', 'email', 'phone', 'checkIn', 'checkOut', 'guests']
    for (const field of requiredFields) {
      if (!bookingData[field]) {
        return res.status(400).json({
          success: false,
          message: `${field} is required`
        })
      }
    }

    // Validate room ID
    if (!ObjectId.isValid(bookingData.roomId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid room ID'
      })
    }

    const db = getDatabase()
    
    // Check if room exists and is available
    const room = await db.collection('rooms').findOne({ 
      _id: new ObjectId(bookingData.roomId),
      available: true
    })

    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Room not found or not available'
      })
    }

    // Check date validity
    const checkIn = new Date(bookingData.checkIn)
    const checkOut = new Date(bookingData.checkOut)
    const today = new Date()
    
    if (checkIn < today || checkOut <= checkIn) {
      return res.status(400).json({
        success: false,
        message: 'Invalid booking dates'
      })
    }

    // Create booking
    const booking = {
      roomId: new ObjectId(bookingData.roomId),
      guestName: bookingData.guestName,
      email: bookingData.email.toLowerCase(),
      phone: bookingData.phone,
      checkIn: checkIn,
      checkOut: checkOut,
      guests: parseInt(bookingData.guests),
      specialRequests: bookingData.specialRequests || '',
      status: 'pending',
      createdAt: new Date()
    }

    const result = await db.collection('bookings').insertOne(booking)
    
    // Send notification emails
    await sendBookingNotification(booking, room)

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      bookingId: result.insertedId
    })
  } catch (error) {
    console.error('Error creating booking:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to create booking'
    })
  }
})

export default router