const nodemailer = require('nodemailer');

// Create email transporter
const createTransporter = () => {
  // Use Gmail SMTP with alternative configuration
  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587, // Try port 587 with STARTTLS
    secure: false, // false for STARTTLS
    auth: {
      user: process.env.EMAIL_USER, // Your Gmail address
      pass: process.env.EMAIL_PASS  // Your Gmail app password
    },
    tls: {
      rejectUnauthorized: false // Accept self-signed certificates
    }
  });
};

// Send adoption confirmation email
const sendAdoptionConfirmation = async (user, pet) => {
  try {
    const transporter = createTransporter();
    
    const emailContent = {
      from: '"Pawsitive Adoption" <adoption@pawsitive.com>',
      to: user.email,
      subject: `🎉 Congratulations! Your adoption of ${pet.name} has been approved!`,
      html: generateAdoptionEmailTemplate(user, pet)
    };

    const info = await transporter.sendMail(emailContent);
    
    console.log('📧 Adoption confirmation email sent:', info.messageId);
    console.log('📧 Email sent to:', user.email);
    
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Failed to send adoption confirmation email:', error);
    return { success: false, error: error.message };
  }
};

// Generate email template for adoption confirmation
const generateAdoptionEmailTemplate = (user, pet) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Adoption Confirmation - Pawsitive Adoption</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
          background-color: #f8f9fa;
        }
        .container {
          background-color: white;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .header {
          text-align: center;
          margin-bottom: 30px;
        }
        .logo {
          font-size: 28px;
          font-weight: bold;
          color: #ff6b35;
          margin-bottom: 10px;
        }
        .title {
          color: #2c3e50;
          font-size: 24px;
          margin-bottom: 20px;
        }
        .pet-info {
          background-color: #fff3e0;
          border-left: 4px solid #ff6b35;
          padding: 20px;
          margin: 20px 0;
          border-radius: 8px;
        }
        .pet-details {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-top: 15px;
        }
        .detail-item {
          margin: 5px 0;
        }
        .detail-label {
          font-weight: bold;
          color: #666;
        }
        .next-steps {
          background-color: #e8f5e8;
          border-left: 4px solid #28a745;
          padding: 20px;
          margin: 20px 0;
          border-radius: 8px;
        }
        .contact-info {
          background-color: #e3f2fd;
          border-left: 4px solid #2196f3;
          padding: 20px;
          margin: 20px 0;
          border-radius: 8px;
        }
        .footer {
          text-align: center;
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid #eee;
          color: #666;
          font-size: 14px;
        }
        .emoji {
          font-size: 20px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">🐾 Pawsitive Adoption</div>
          <h1 class="title">Adoption Confirmation</h1>
        </div>

        <p>Dear <strong>${user.name}</strong>,</p>
        
        <p>We are absolutely thrilled to inform you that your adoption application for <strong>${pet.name}</strong> has been approved! 🎉</p>
        
        <p>Thank you for choosing to give a loving home to one of our rescue animals. Your decision to adopt has made a significant difference in ${pet.name}'s life.</p>

        <div class="pet-info">
          <h3>🐕 Pet Information</h3>
          <div class="pet-details">
            <div class="detail-item">
              <span class="detail-label">Name:</span> ${pet.name}
            </div>
            <div class="detail-item">
              <span class="detail-label">Type:</span> ${pet.animalType}
            </div>
            <div class="detail-item">
              <span class="detail-label">Breed:</span> ${pet.breed}
            </div>
            <div class="detail-item">
              <span class="detail-label">Age:</span> ${pet.age}
            </div>
            <div class="detail-item">
              <span class="detail-label">Gender:</span> ${pet.gender}
            </div>
            <div class="detail-item">
              <span class="detail-label">Color:</span> ${pet.color}
            </div>
          </div>
          ${pet.description ? `<p style="margin-top: 15px;"><strong>About ${pet.name}:</strong> ${pet.description}</p>` : ''}
        </div>

        <div class="next-steps">
          <h3>📋 Next Steps</h3>
          <ul>
            <li>We'll contact you within 24-48 hours to arrange pickup</li>
            <li>Please bring a valid ID and proof of address</li>
            <li>Adoption fee: $50 (covers vaccinations and microchip)</li>
            <li>We'll provide you with a starter kit of food and supplies</li>
          </ul>
        </div>

        <div class="contact-info">
          <h3>📞 Contact Information</h3>
          <p><strong>Email:</strong> adoption@pawsitive.com</p>
          <p><strong>Phone:</strong> (555) 123-4567</p>
          <p><strong>Address:</strong> 123 Pet Street, Animal City, AC 12345</p>
          <p>Feel free to reach out if you have any questions or concerns!</p>
        </div>

        <p>Once again, congratulations on your new family member! We can't wait to see ${pet.name} thrive in their forever home.</p>

        <p>With love and gratitude,<br>
        The Pawsitive Adoption Team <span class="emoji">🐾</span></p>

        <div class="footer">
          <p>This email was sent to ${user.email} because you completed an adoption application at Pawsitive Adoption.</p>
          <p>© 2026 Pawsitive Adoption. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Send booking confirmation email (when pet is first booked)
const sendBookingConfirmation = async (user, pet) => {
  try {
    const transporter = createTransporter();
    
    const emailContent = {
      from: '"Pawsitive Adoption" <adoption@pawsitive.com>',
      to: user.email,
      subject: `📝 Booking Confirmed: ${pet.name} is reserved for you!`,
      html: generateBookingEmailTemplate(user, pet)
    };

    const info = await transporter.sendMail(emailContent);
    
    console.log('📧 Booking confirmation email sent:', info.messageId);
    console.log('📧 Email sent to:', user.email);
    
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Failed to send booking confirmation email:', error);
    return { success: false, error: error.message };
  }
};

// Generate email template for booking confirmation
const generateBookingEmailTemplate = (user, pet) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Booking Confirmation - Pawsitive Adoption</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
          background-color: #f8f9fa;
        }
        .container {
          background-color: white;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .header {
          text-align: center;
          margin-bottom: 30px;
        }
        .logo {
          font-size: 28px;
          font-weight: bold;
          color: #ff6b35;
          margin-bottom: 10px;
        }
        .title {
          color: #2c3e50;
          font-size: 24px;
          margin-bottom: 20px;
        }
        .pet-info {
          background-color: #fff3e0;
          border-left: 4px solid #ff6b35;
          padding: 20px;
          margin: 20px 0;
          border-radius: 8px;
        }
        .status-info {
          background-color: #e3f2fd;
          border-left: 4px solid #2196f3;
          padding: 20px;
          margin: 20px 0;
          border-radius: 8px;
        }
        .footer {
          text-align: center;
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid #eee;
          color: #666;
          font-size: 14px;
        }
        .emoji {
          font-size: 20px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">🐾 Pawsitive Adoption</div>
          <h1 class="title">Booking Confirmation</h1>
        </div>

        <p>Dear <strong>${user.name}</strong>,</p>
        
        <p>Great news! Your booking for <strong>${pet.name}</strong> has been confirmed! 🎉</p>
        
        <p>${pet.name} is now reserved for you, and our team will review your application to ensure it's the perfect match.</p>

        <div class="pet-info">
          <h3>🐕 Reserved Pet</h3>
          <p><strong>Name:</strong> ${pet.name}</p>
          <p><strong>Type:</strong> ${pet.animalType}</p>
          <p><strong>Breed:</strong> ${pet.breed}</p>
          <p><strong>Age:</strong> ${pet.age}</p>
        </div>

        <div class="status-info">
          <h3>📋 What's Next?</h3>
          <p>Your booking is currently <strong>pending review</strong>. Our team will:</p>
          <ul>
            <li>Review your application within 24 hours</li>
            <li>Contact you if any additional information is needed</li>
            <li>Send you an adoption confirmation if approved</li>
          </ul>
        </div>

        <p>We appreciate your interest in adopting ${pet.name} and will be in touch soon!</p>

        <p>Best regards,<br>
        The Pawsitive Adoption Team <span class="emoji">🐾</span></p>

        <div class="footer">
          <p>This email was sent to ${user.email} because you booked a pet at Pawsitive Adoption.</p>
          <p>© 2026 Pawsitive Adoption. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

module.exports = {
  sendAdoptionConfirmation,
  sendBookingConfirmation,
  generateAdoptionEmailTemplate,
  generateBookingEmailTemplate
};
