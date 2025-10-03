// Google Apps Script for EAC Certification Form
// Copy and paste this entire code into your Google Apps Script editor

function doPost(e) {
  try {
    // Get the active spreadsheet
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Parse the incoming data
    var data = JSON.parse(e.postData.contents);
    
    // Get current timestamp
    var timestamp = new Date();
    
    // Append data to sheet
    sheet.appendRow([
      timestamp,
      data.name,
      data.email,
      data.phone,
      data.product,
      data.message
    ]);
    
    // Prepare email content
    var emailBody = 
      "New EAC Certification Quote Request Received!\n\n" +
      "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n" +
      "📋 CONTACT DETAILS:\n" +
      "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
      "Name: " + data.name + "\n" +
      "Email: " + data.email + "\n" +
      "Phone: " + data.phone + "\n\n" +
      "📦 PRODUCT INFORMATION:\n" +
      "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
      data.product + "\n\n" +
      "💬 ADDITIONAL MESSAGE:\n" +
      "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
      (data.message || "No additional message provided") + "\n\n" +
      "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
      "⏰ Submitted at: " + timestamp.toLocaleString() + "\n" +
      "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n" +
      "Please respond to this inquiry within 24 hours.\n\n" +
      "View all submissions: " + SpreadsheetApp.getActiveSpreadsheet().getUrl();
    
    // Send email notification to multiple recipients
    MailApp.sendEmail({
      to: "aditimehra0298@gmail.com, damnart.seo@gmail.com",
      subject: "🔔 New EAC Certification Quote Request from " + data.name,
      body: emailBody
    });
    
    // Optional: Send auto-reply to customer
    try {
      MailApp.sendEmail({
        to: data.email,
        subject: "Thank You for Your EAC Certification Inquiry",
        body: 
          "Dear " + data.name + ",\n\n" +
          "Thank you for contacting us regarding EAC Mark Certification services!\n\n" +
          "We have received your inquiry and our certification experts will review your requirements. " +
          "You can expect to hear from us within 24 hours.\n\n" +
          "In the meantime, if you have any urgent questions, please feel free to contact us:\n" +
          "📧 Email: n.khatri@eurotechworld.net\n" +
          "📱 Phone: +91 987 123 1133\n" +
          "💬 WhatsApp: +91 987 123 1133\n\n" +
          "Your submission details:\n" +
          "━━━━━━━━━━━━━━━━━━━━━━━━\n" +
          "Product: " + data.product + "\n" +
          "Submitted: " + timestamp.toLocaleString() + "\n\n" +
          "Best regards,\n" +
          "EAC Certification Team\n" +
          "Eurasian Economic Union Certification Services"
      });
    } catch (autoReplyError) {
      // If auto-reply fails, log but don't stop the process
      console.log("Auto-reply failed: " + autoReplyError.toString());
    }
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({
        'result': 'success',
        'message': 'Data saved successfully'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Log error
    console.error('Error:', error.toString());
    
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({
        'result': 'error',
        'message': error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Test function - you can run this to test the script
function testEmail() {
  MailApp.sendEmail({
    to: "aditimehra0298@gmail.com, damnart.seo@gmail.com",
    subject: "Test: EAC Form Script is Working!",
    body: "This is a test email to confirm your Google Apps Script is set up correctly.\n\nIf you receive this, your script is ready to receive form submissions!"
  });
  
  Logger.log("Test email sent successfully!");
}

