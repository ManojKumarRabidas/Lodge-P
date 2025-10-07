import nodemailer from 'nodemailer'

const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  })
}

export const sendBookingNotification = async (bookingData, roomData) => {
  try {
    const transporter = createTransporter()
    
    // Email to admin
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      subject: 'New Booking Received - Grand Lodge',
      html: `
        <h2>New Booking Received</h2>
        <p><strong>Guest:</strong> ${bookingData.guestName}</p>
        <p><strong>Email:</strong> ${bookingData.email}</p>
        <p><strong>Phone:</strong> ${bookingData.phone}</p>
        <p><strong>Room:</strong> ${roomData.name}</p>
        <p><strong>Check-in:</strong> ${new Date(bookingData.checkIn).toDateString()}</p>
        <p><strong>Check-out:</strong> ${new Date(bookingData.checkOut).toDateString()}</p>
        <p><strong>Guests:</strong> ${bookingData.guests}</p>
        <p><strong>Special Requests:</strong> ${bookingData.specialRequests || 'None'}</p>
      `
    })

    // Confirmation email to guest
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: bookingData.email,
      subject: 'Booking Confirmation - Grand Lodge',
      html: `
        <h2>Booking Confirmation</h2>
        <p>Dear ${bookingData.guestName},</p>
        <p>Thank you for your booking at Grand Lodge. Here are your booking details:</p>
        <p><strong>Room:</strong> ${roomData.name}</p>
        <p><strong>Check-in:</strong> ${new Date(bookingData.checkIn).toDateString()}</p>
        <p><strong>Check-out:</strong> ${new Date(bookingData.checkOut).toDateString()}</p>
        <p><strong>Guests:</strong> ${bookingData.guests}</p>
        <p>We look forward to welcoming you!</p>
        <p>Best regards,<br>Grand Lodge Team</p>
      `
    })

    console.log('✅ Booking notification emails sent')
  } catch (error) {
    console.error('❌ Error sending booking notification:', error)
  }
}

export const sendContactNotification = async (contactData) => {
  try {
    const transporter = createTransporter()
    
    // Email to admin
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      subject: `New Contact Message: ${contactData.subject}`,
      html: `
        <h2>New Contact Message</h2>
        <p><strong>Name:</strong> ${contactData.name}</p>
        <p><strong>Email:</strong> ${contactData.email}</p>
        <p><strong>Phone:</strong> ${contactData.phone || 'Not provided'}</p>
        <p><strong>Subject:</strong> ${contactData.subject}</p>
        <p><strong>Message:</strong></p>
        <p>${contactData.message}</p>
      `
    })

    console.log('✅ Contact notification email sent')
  } catch (error) {
    console.error('❌ Error sending contact notification:', error)
  }
}