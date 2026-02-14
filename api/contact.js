const { Resend } = require('resend');

// Use environment variable for API key
const RESEND_API_KEY = process.env.RESEND_API_KEY;
console.log('🔑 API Key being used:', RESEND_API_KEY);
const resend = new Resend(RESEND_API_KEY);

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).setHeader('Access-Control-Allow-Origin', '*').json({ error: 'Method not allowed' });
  }

  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    return res.status(200).end();
  }

  try {
    const { name, email, message } = req.body;

    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).setHeader('Access-Control-Allow-Origin', '*').json({ 
        success: false, 
        error: 'Missing required fields: name, email, message' 
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).setHeader('Access-Control-Allow-Origin', '*').json({ 
        success: false, 
        error: 'Invalid email format' 
      });
    }

    console.log('📧 Sending email from:', 'contact@renifler.in');
    console.log('📧 Sending to:', 'fragrarenifler@gmail.com');
    console.log('📧 From name:', name);

    // Send email to recipient (your email)
    const { data, error } = await resend.emails.send({
      from: 'contact@renifler.in',
      to: 'fragrarenifler@gmail.com',
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #333; border-bottom: 2px solid #ddd; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          
          <div style="margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>Name:</strong> ${name}</p>
            <p style="margin: 10px 0;"><strong>Email:</strong> ${email}</p>
          </div>
          
          <div style="margin: 20px 0;">
            <h3 style="color: #555; margin-bottom: 10px;">Message:</h3>
            <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #007bff; border-radius: 4px;">
              <p style="margin: 0; white-space: pre-wrap;">${message}</p>
            </div>
          </div>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px;">
            <p>This email was sent from the contact form on your website.</p>
            <p>Sent on: ${new Date().toLocaleString()}</p>
          </div>
        </div>
      `,
      replyTo: email,
    });

    if (error) {
      console.error('❌ Resend API error (recipient email):', error);
      return res.status(500).setHeader('Access-Control-Allow-Origin', '*').json({ 
        success: false, 
        error: 'Failed to send email. Please try again later.' 
      });
    }

    console.log('✅ Email sent to recipient successfully:', data);

    // Send confirmation email to sender
    const { data: confirmData, error: confirmError } = await resend.emails.send({
      from: 'contact@renifler.in',
      to: email,
      subject: 'Thank you for contacting Renifler',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #333; border-bottom: 2px solid #ddd; padding-bottom: 10px;">
            Thank You for Contacting Us
          </h2>
          
          <div style="margin: 20px 0;">
            <p style="margin: 10px 0; font-size: 16px;">Dear ${name},</p>
            <p style="margin: 10px 0; line-height: 1.6;">
              Thank you for reaching out to Renifler. We have received your message and will get back to you as soon as possible.
            </p>
          </div>
          
          <div style="margin: 20px 0;">
            <h3 style="color: #555; margin-bottom: 10px;">Your Message:</h3>
            <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #007bff; border-radius: 4px;">
              <p style="margin: 0; white-space: pre-wrap;">${message}</p>
            </div>
          </div>
          
          <div style="margin: 30px 0;">
            <p style="margin: 10px 0; font-weight: bold;">Best regards,</p>
            <p style="margin: 10px 0;">The Renifler Team</p>
          </div>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px;">
            <p>This is an automated confirmation email.</p>
            <p>Sent on: ${new Date().toLocaleString()}</p>
          </div>
        </div>
      `,
    });

    if (confirmError) {
      console.error('❌ Resend API error (confirmation email):', confirmError);
      // Don't fail the request if confirmation email fails, just log it
      console.log('⚠️ Main email sent but confirmation email failed');
    } else {
      console.log('✅ Confirmation email sent successfully:', confirmData);
    }

    return res.status(200).setHeader('Access-Control-Allow-Origin', '*').json({ 
      success: true, 
      message: 'Email sent successfully!' 
    });

  } catch (error) {
    console.error('💥 Function error:', error);
    
    return res.status(500).setHeader('Access-Control-Allow-Origin', '*').json({ 
      success: false, 
      error: 'Internal server error' 
    });
  }
}
