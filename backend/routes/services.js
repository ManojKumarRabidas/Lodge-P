import express from 'express'
import { getDatabase } from '../config/database.js'

const router = express.Router()

// Get all services
router.get('/', async (req, res) => {
  try {
    const db = getDatabase()
    const services = await db.collection('services')
      .find({})
      .sort({ createdAt: -1 })
      .toArray()

    res.json({
      success: true,
      services
    })
  } catch (error) {
    console.error('Error fetching services:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch services'
    })
  }
})

export default router