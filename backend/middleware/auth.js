import jwt from 'jsonwebtoken'
import { ObjectId } from 'mongodb'
import { getDatabase } from '../config/database.js'

export const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1]

  if (!token) {
    return res.status(401).json({ 
      success: false, 
      message: 'Access token required' 
    })
  }

  try {
    // Check if JWT_SECRET is available
    if (!process.env.JWT_SECRET) {
      console.error('JWT_SECRET not found in environment variables')
      return res.status(500).json({ 
        success: false, 
        message: 'Server configuration error' 
      })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const db = getDatabase()
    
    // Check if session is active
    const session = await db.collection('sessions').findOne({
      token,
      isActive: true,
      expiresAt: { $gt: new Date() }
    })
    
    if (!session) {
      return res.status(403).json({ 
        success: false, 
        message: 'Session expired or invalid' 
      })
    }
    
    // Convert string ID back to ObjectId for database query
    const admin = await db.collection('admins').findOne({ 
      _id: new ObjectId(decoded.id) 
    })
    
    if (!admin) {
      return res.status(403).json({ 
        success: false, 
        message: 'Invalid token - admin not found' 
      })
    }

    req.admin = admin
    req.session = session
    next()
  } catch (error) {
    console.error('Token verification error:', error.message)
    return res.status(403).json({ 
      success: false, 
      message: 'Invalid token - ' + error.message 
    })
  }
}