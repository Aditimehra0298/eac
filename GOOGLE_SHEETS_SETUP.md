# 📊 Google Sheets Integration Setup Guide

## Step-by-Step Instructions

### 1️⃣ Create Your Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it: "EAC Certification Form Submissions"
4. Add these column headers in Row 1:
   - **A1:** Timestamp
   - **B1:** Name
   - **C1:** Email
   - **D1:** Phone
   - **E1:** Product
   - **F1:** Message

---

### 2️⃣ Set Up Google Apps Script

1. In your Google Sheet, click **Extensions** → **Apps Script**
2. Delete any existing code
3. Copy and paste the code below:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    var timestamp = new Date();
    
    // Add data to sheet
    sheet.appendRow([
      timestamp,
      data.name,
      data.email,
      data.phone,
      data.product,
      data.message
    ]);
    
    // Send email notification to multiple recipients
    var emailBody = 
      "New Quote Request Received!\n\n" +
      "Name: " + data.name + "\n" +
      "Email: " + data.email + "\n" +
      "Phone: " + data.phone + "\n" +
      "Product Description: " + data.product + "\n" +
      "Message: " + data.message + "\n\n" +
      "Submitted at: " + timestamp;
    
    // Send to multiple email addresses (comma-separated)
    MailApp.sendEmail({
      to: "aditimehra0298@gmail.com, damnart.seo@gmail.com",
      subject: "🔔 New EAC Certification Quote Request",
      body: emailBody
    });
    
    return ContentService
      .createTextOutput(JSON.stringify({
        'result': 'success',
        'message': 'Data saved successfully'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        'result': 'error',
        'message': error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. Click the **💾 Save** icon (or Ctrl+S / Cmd+S)
5. Name your project: "EAC Form Handler"

---

### 3️⃣ Deploy as Web App

1. Click **Deploy** → **New deployment**
2. Click the ⚙️ gear icon next to "Select type"
3. Choose **Web app**
4. Fill in the settings:
   - **Description:** EAC Form Handler
   - **Execute as:** Me (your email)
   - **Who has access:** Anyone
5. Click **Deploy**
6. **Authorize** the script (click "Authorize access" → Select your Google account → Click "Allow")
7. **COPY THE WEB APP URL** - it looks like:
   ```
   https://script.google.com/macros/s/ABC123.../exec
   ```

---

### 4️⃣ Update Your React App

1. Open `src/App.jsx`
2. Find line 22 where it says:
   ```javascript
   const scriptURL = 'YOUR_GOOGLE_SCRIPT_URL_HERE'
   ```
3. Replace `YOUR_GOOGLE_SCRIPT_URL_HERE` with your Web App URL:
   ```javascript
   const scriptURL = 'https://script.google.com/macros/s/YOUR_ACTUAL_URL/exec'
   ```
4. Save the file

---

### 5️⃣ Test Your Form

1. Run your development server:
   ```bash
   npm run dev
   ```
2. Fill out and submit the form
3. Check your Google Sheet - you should see a new row with the submitted data!
4. Check your email for the notification

---

## 🔧 Troubleshooting

### Form not submitting?
- Make sure you deployed the script as "Anyone" can access
- Check that you copied the ENTIRE Web App URL
- Check browser console for errors (F12)

### Not receiving email notifications?
- Make sure you updated the email address in the script
- Check your spam/junk folder
- Verify Gmail quota limits (max 100 emails/day for free accounts)

### Data not appearing in sheet?
- Make sure column headers match exactly (case-sensitive)
- Check if the script has permission to access the sheet
- Re-deploy the web app and get a new URL

---

## 🎨 Customization Options

### Add More Fields
If you add new form fields, update:

1. **Google Sheet:** Add new column header
2. **Apps Script:** Add field to `sheet.appendRow()` array
3. **Apps Script:** Add field to email body

### Change Email Template
Edit the `emailBody` variable in the script to customize the email format.

### Multiple Notification Recipients (Already Configured!)
Your script is already set up to send to:
- ✅ aditimehra0298@gmail.com
- ✅ damnart.seo@gmail.com

To add more recipients:
```javascript
MailApp.sendEmail({
  to: "email1@example.com, email2@example.com, email3@example.com",
  subject: "New Quote Request",
  body: emailBody
});
```

### Add Auto-Reply to Customer
```javascript
// After the main email notification
MailApp.sendEmail({
  to: data.email,
  subject: "Thank you for your EAC Certification inquiry",
  body: "Dear " + data.name + ",\n\nThank you for contacting us..."
});
```

---

## 🔐 Security Notes

- The script runs under YOUR Google account permissions
- Form data is stored in YOUR Google Sheet
- Email notifications come from YOUR Gmail account
- Anyone with the Web App URL can submit data
- Consider adding reCAPTCHA for production use

---

## 📝 Data Privacy

Remember to comply with data protection regulations (GDPR, etc.):
- Store form submissions securely
- Don't share the Google Sheet publicly
- Delete old submissions regularly
- Inform users about data collection in your privacy policy

---

## ✅ Success!

Once set up, every form submission will:
1. ✅ Save to Google Sheets automatically
2. 📧 Send email notification
3. 🎉 Show thank you page to user

Need help? Contact your developer or check the Google Apps Script documentation.

