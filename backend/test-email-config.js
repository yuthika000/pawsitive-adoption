require('dotenv').config();
const nodemailer = require('nodemailer');

console.log('🔍 Testing Email Configuration...');
console.log('EMAIL_USER:', process.env.EMAIL_USER);
console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? '***SET***' : 'NOT_SET');

async function testEmailConfig() {
  try {
    console.log('\n📧 Creating transporter...');
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587, // Try port 587 with STARTTLS
      secure: false, // false for STARTTLS
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      },
      tls: {
        rejectUnauthorized: false // Accept self-signed certificates
      }
    });

    console.log('✅ Transporter created successfully');

    // Test connection
    console.log('\n🔗 Testing connection to Gmail SMTP...');
    await transporter.verify();
    console.log('✅ Connection to Gmail SMTP successful');

    // Send test email
    console.log('\n📨 Sending test email...');
    const info = await transporter.sendMail({
      from: '"Pawsitive Adoption Test" <adoption@pawsitive.com>',
      to: process.env.EMAIL_USER, // Send to yourself for testing
      subject: '🧪 Test Email from Pawsitive Adoption',
      html: `
        <h2>Test Email Successful!</h2>
        <p>This is a test email to verify the email configuration is working.</p>
        <p><strong>Sent at:</strong> ${new Date().toLocaleString()}</p>
        <p><strong>From:</strong> Pawsitive Adoption System</p>
        <hr>
        <p>If you receive this email, the email system is working correctly!</p>
      `
    });

    console.log('✅ Test email sent successfully!');
    console.log('📧 Message ID:', info.messageId);
    console.log('📧 Sent to:', process.env.EMAIL_USER);
    
  } catch (error) {
    console.error('❌ Email configuration test failed:', error.message);
    
    if (error.code === 'EAUTH') {
      console.log('\n🔧 Possible solutions:');
      console.log('1. Make sure you are using a Gmail App Password (not your regular password)');
      console.log('2. Enable 2-factor authentication on your Gmail account');
      console.log('3. Generate an App Password at: https://myaccount.google.com/apppasswords');
      console.log('4. Make sure "Less secure app access" is enabled if not using App Password');
    } else if (error.code === 'ECONNECTION') {
      console.log('\n🔧 Connection issues:');
      console.log('1. Check your internet connection');
      console.log('2. Make sure port 465 is not blocked');
      console.log('3. Try using port 587 with secure: false');
    }
  }
}

testEmailConfig();
