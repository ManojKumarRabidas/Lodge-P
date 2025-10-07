import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { ObjectId } from 'mongodb'
import { getDatabase } from '../config/database.js'
import { authenticateToken } from '../middleware/auth.js'

const router = express.Router()

// Admin login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      })
    }

    const db = getDatabase()
    const admin = await db.collection('admins').findOne({ email })

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    const isPasswordValid = await bcrypt.compare(password, admin.password)
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    const token = jwt.sign(
      { id: admin._id.toString(), email: admin.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    // Store session in database
    const sessionId = new ObjectId()
    await db.collection('sessions').insertOne({
      _id: sessionId,
      adminId: admin._id,
      token,
      createdAt: new Date(),
      lastAccessed: new Date(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      isActive: true
    })

    res.json({
      success: true,
      token,
      sessionId: sessionId.toString(),
      user: {
        id: admin._id,
        email: admin.email,
        name: admin.name,
        role: admin.role
      }
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    })
  }
})

// Verify token
router.get('/verify', authenticateToken, async (req, res) => {
  try {
    // Update last accessed time
    const db = getDatabase()
    await db.collection('sessions').updateOne(
      { adminId: req.admin._id, isActive: true },
      { $set: { lastAccessed: new Date() } }
    )

    res.json({
      success: true,
      user: {
        id: req.admin._id,
        email: req.admin.email,
        name: req.admin.name,
        role: req.admin.role
      }
    })
  } catch (error) {
    console.error('Token verification error:', error)
    res.status(500).json({
      success: false,
      message: 'Token verification failed'
    })
  }
})

// Logout
router.post('/logout', authenticateToken, async (req, res) => {
  try {
    const db = getDatabase()
    const token = req.headers['authorization']?.split(' ')[1]
    
    // Deactivate session
    await db.collection('sessions').updateOne(
      { token, isActive: true },
      { $set: { isActive: false, loggedOutAt: new Date() } }
    )

    res.json({
      success: true,
      message: 'Logged out successfully'
    })
  } catch (error) {
    console.error('Logout error:', error)
    res.status(500).json({
      success: false,
      message: 'Logout failed'
    })
  }
})

export default router