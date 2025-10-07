import express from 'express'
import { ObjectId } from 'mongodb'
import { getDatabase } from '../config/database.js'

const router = express.Router()

// Get all rooms
router.get('/', async (req, res) => {
  try {
    console.log("abcd")
    const db = getDatabase()
    const rooms = await db.collection('rooms')
      .find({ available: true })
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

// Get featured rooms
router.get('/featured', async (req, res) => {
  try {
    const db = getDatabase()
    const rooms = await db.collection('rooms')
      .find({ featured: true, available: true })
      .limit(3)
      .toArray()

    res.json({
      success: true,
      rooms
    })
  } catch (error) {
    console.error('Error fetching featured rooms:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch featured rooms'
    })
  }
})

// Get room by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params
    
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid room ID'
      })
    }

    const db = getDatabase()
    const room = await db.collection('rooms').findOne({ 
      _id: new ObjectId(id) 
    })

    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Room not found'
      })
    }

    res.json({
      success: true,
      room
    })
  } catch (error) {
    console.error('Error fetching room:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch room'
    })
  }
})

export default router