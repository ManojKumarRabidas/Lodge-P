import express from 'express'
import { getDatabase } from '../config/database.js'
import { sendContactNotification } from '../utils/email.js'

const router = express.Router()

// Submit contact form
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, subject, and message are required'
      })
    }

    const db = getDatabase()
    const contact = {
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phone: phone?.trim() || null,
      subject: subject.trim(),
      message: message.trim(),
      createdAt: new Date()
    }

    await db.collection('contacts').insertOne(contact)
    
    // Send notification email
    await sendContactNotification(contact)

    res.status(201).json({
      success: true,
      message: 'Message sent successfully'
    })
  } catch (error) {
    console.error('Error submitting contact form:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to send message'
    })
  }
})

export default router