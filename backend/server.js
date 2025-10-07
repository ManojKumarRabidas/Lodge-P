import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { connectToDatabase } from './config/database.js'
import authRoutes from './routes/auth.js'
import roomRoutes from './routes/rooms.js'
import bookingRoutes from './routes/bookings.js'
import feedbackRoutes from './routes/feedback.js'
import contactRoutes from './routes/contact.js'
import serviceRoutes from './routes/services.js'
import adminRoutes from './routes/admin.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}))
app.use(express.json())

// Connect to Database
connectToDatabase()

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/rooms', roomRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/feedback', feedbackRoutes)
app.use('/api/contact', contactRoutes)
app.use('/api/services', serviceRoutes)
app.use('/api/admin', adminRoutes)

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running!' })
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
})