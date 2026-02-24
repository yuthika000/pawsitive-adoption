const nodemailer = require('nodemailer');

// Create email transporter using Ethereal for testing
const createTransporter = async () => {
  // Create Ethereal account for testing
  let testAccount = await nodemailer.createTestAccount();
  
  console.log('📧 Ethereal Test Account:');
  console.log('   Email:', testAccount.user);
  console.log('   Password:', testAccount.pass);
  console.log('   SMTP:', testAccount.smtp);
  console.log('   Web URL:', `https://ethereal.email/login`);

  return nodemailer.createTransport({
    host: testAccount.smtp.host,
    port: testAccount.smtp.port,
    secure: testAccount.smtp.secure,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass
    },
    tls: {
      rejectUnauthorized: false // Accept self-signed certificates
    }
  });
};

// Send adoption confirmation email
const sendAdoptionConfirmation = async (user, pet) => {
  try {
    const transporter = await createTransporter();
    
    const emailContent = {
      from: '"Pawsitive Adoption" <adoption@pawsitive.com>',
      to: user.email,
      subject: `🎉 Congratulations! Your adoption of ${pet.name} has been approved!`,
      html: generateAdoptionEmailTemplate(user, pet)
    };

    const info = await transporter.sendMail(emailContent);
    
    console.log('📧 Adoption confirmation email sent:', info.messageId);
    console.log('📧 Email sent to:', user.email);
    console.log('📧 Preview URL:', nodemailer.getTestMessageUrl(info));
    
    return { success: true, messageId: info.messageId, previewUrl: nodemailer.getTestMessageUrl(info) };
  } catch (error) {
    console.error('❌ Failed to send adoption confirmation email:', error);
    return { success: false, error: error.message };
  }
};

// Send booking confirmation email
const sendBookingConfirmation = async (user, pet) => {
  try {
    const transporter = await createTransporter();
    
    const emailContent = {
      from: '"Pawsitive Adoption" <adoption@pawsitive.com>',
      to: user.email,
      subject: `🐾 Booking Confirmed for ${pet.name}!`,
      html: generateBookingEmailTemplate(user, pet)
    };

    const info = await transporter.sendMail(emailContent);
    
    console.log('📧 Booking confirmation email sent:', info.messageId);
    console.log('📧 Email sent to:', user.email);
    console.log('📧 Preview URL:', nodemailer.getTestMessageUrl(info));
    
    return { success: true, messageId: info.messageId, previewUrl: nodemailer.getTestMessageUrl(info) };
  } catch (error) {
    console.error('❌ Failed to send booking confirmation email:', error);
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
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #ff6b6b, #ff8e53); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .pet-info { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ff6b6b; }
        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
        .btn { display: inline-block; padding: 12px 24px; background: #ff6b6b; color: white; text-decoration: none; border-radius: 6px; margin: 20px 0; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>🎉 Adoption Approved!</h1>
        <p>Congratulations on your new family member!</p>
      </div>
      
      <div class="content">
        <p>Dear ${user.name},</p>
        <p>We're thrilled to inform you that your adoption request for <strong>${pet.name}</strong> has been approved!</p>
        
        <div class="pet-info">
          <h3>🐾 Pet Details</h3>
          <p><strong>Name:</strong> ${pet.name}</p>
          <p><strong>Type:</strong> ${pet.type}</p>
          <p><strong>Breed:</strong> ${pet.breed}</p>
          <p><strong>Age:</strong> ${pet.age}</p>
          <p><strong>Description:</strong> ${pet.description}</p>
        </div>
        
        <p>Your new companion is excited to meet you! Please contact us to arrange the pickup details.</p>
        
        <div class="footer">
          <p>Best regards,<br>The Pawsitive Adoption Team</p>
          <p>📧 adoption@pawsitive.com | 🌐 www.pawsitive.com</p>
        </div>
      </div>
    </body>
    </html>
  `;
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
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #4a90e2, #357abd); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .pet-info { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #4a90e2; }
        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>🐾 Booking Confirmed!</h1>
        <p>Your adoption request has been received</p>
      </div>
      
      <div class="content">
        <p>Dear ${user.name},</p>
        <p>Thank you for your interest in adopting <strong>${pet.name}</strong>! Your booking request has been received and is currently under review.</p>
        
        <div class="pet-info">
          <h3>🐾 Pet Details</h3>
          <p><strong>Name:</strong> ${pet.name}</p>
          <p><strong>Type:</strong> ${pet.type}</p>
          <p><strong>Breed:</strong> ${pet.breed}</p>
          <p><strong>Age:</strong> ${pet.age}</p>
        </div>
        
        <p>Our team will review your application and contact you soon. You'll receive another email once your adoption is approved.</p>
        
        <div class="footer">
          <p>Best regards,<br>The Pawsitive Adoption Team</p>
          <p>📧 adoption@pawsitive.com | 🌐 www.pawsitive.com</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

module.exports = {
  sendAdoptionConfirmation,
  sendBookingConfirmation
};
