require('dotenv').config();
const { sendAdoptionConfirmation, sendBookingConfirmation } = require('./services/emailServiceFallback');

console.log('🔍 Testing Fallback Email Service...');

async function testFallbackEmail() {
  try {
    // Test user and pet data
    const testUser = {
      name: 'Test User',
      email: 'test@example.com'
    };
    
    const testPet = {
      name: 'Buddy',
      type: 'Dog',
      breed: 'Golden Retriever',
      age: '2 years',
      description: 'Friendly and playful dog looking for a loving home.'
    };

    console.log('\n📧 Testing adoption confirmation email...');
    const adoptionResult = await sendAdoptionConfirmation(testUser, testPet);
    
    if (adoptionResult.success) {
      console.log('✅ Adoption email sent successfully!');
      console.log('📧 Message ID:', adoptionResult.messageId);
      console.log('🌐 Preview URL:', adoptionResult.previewUrl);
      console.log('\n📖 You can view the email at the preview URL above!');
    } else {
      console.log('❌ Adoption email failed:', adoptionResult.error);
    }

    console.log('\n📧 Testing booking confirmation email...');
    const bookingResult = await sendBookingConfirmation(testUser, testPet);
    
    if (bookingResult.success) {
      console.log('✅ Booking email sent successfully!');
      console.log('📧 Message ID:', bookingResult.messageId);
      console.log('🌐 Preview URL:', bookingResult.previewUrl);
      console.log('\n📖 You can view the email at the preview URL above!');
    } else {
      console.log('❌ Booking email failed:', bookingResult.error);
    }

  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

testFallbackEmail();
