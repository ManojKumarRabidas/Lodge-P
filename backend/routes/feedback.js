import express from 'express'
import { getDatabase } from '../config/database.js'

const router = express.Router()

// Get all feedback (public)
router.get('/', async (req, res) => {
  try {
    const db = getDatabase()
    const feedbacks = await db.collection('feedback')
      .find({})
      .sort({ createdAt: -1 })
      .limit(20)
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

// Submit new feedback
router.post('/', async (req, res) => {
  try {
    const { name, email, rating, comment } = req.body

    // Validate required fields
    if (!name || !email || !rating || !comment) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      })
    }

    // Validate rating
    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5'
      })
    }

    const db = getDatabase()
    const feedback = {
      name: name.trim(),
      email: email.toLowerCase().trim(),
      rating: parseInt(rating),
      comment: comment.trim(),
      createdAt: new Date()
    }

    await db.collection('feedback').insertOne(feedback)

    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully'
    })
  } catch (error) {
    console.error('Error submitting feedback:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to submit feedback'
    })
  }
})

export default router