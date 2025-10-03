# 🚀 Quick Setup - Google Sheets Integration

## ⚡ 5-Minute Setup

### Step 1: Create Google Sheet
1. Go to https://sheets.google.com
2. Create new sheet
3. Add headers in Row 1:
   ```
   Timestamp | Name | Email | Phone | Product | Message
   ```

### Step 2: Add Script
1. In your sheet: **Extensions** → **Apps Script**
2. Delete existing code
3. **Copy ALL code from `google-apps-script.js`** file
4. Paste into the script editor
5. Click **Save** (💾)

### Step 3: Deploy
1. Click **Deploy** → **New deployment**
2. Click ⚙️ → Select **Web app**
3. Settings:
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**
5. Click **Authorize** → Select your account → **Allow**
6. **COPY THE URL** (looks like: `https://script.google.com/macros/s/ABC.../exec`)

### Step 4: Update Your Website
1. Open `src/App.jsx`
2. Find line 22:
   ```javascript
   const scriptURL = 'YOUR_GOOGLE_SCRIPT_URL_HERE'
   ```
3. Replace with your URL:
   ```javascript
   const scriptURL = 'https://script.google.com/macros/s/YOUR_URL/exec'
   ```
4. Save file

### Step 5: Test
```bash
npm run dev
```
Fill the form and submit!

---

## 📧 Email Notifications

**Emails will be sent to:**
- ✅ aditimehra0298@gmail.com
- ✅ damnart.seo@gmail.com

**What's included:**
- 🔔 Instant notification when form is submitted
- 📋 All form details in the email
- 🔗 Link to Google Sheet
- 🤝 Auto-reply sent to customer

---

## ✅ What You Get

Every form submission will:
1. ✅ Save to Google Sheets with timestamp
2. 📧 Email both addresses instantly
3. 🤝 Send auto-reply to customer
4. 🎉 Show thank you page

---

## 🧪 Test Your Setup

**Option 1: Test Email Function**
In Google Apps Script editor:
1. Select `testEmail` function (dropdown at top)
2. Click **Run** ▶️
3. Check both email addresses for test email

**Option 2: Test Form**
1. Run `npm run dev`
2. Fill and submit form
3. Check Google Sheet and emails

---

## 🆘 Need Help?

**Script not working?**
- Make sure you authorized the script
- Check deployment settings (Anyone can access)
- Verify you copied the COMPLETE URL

**Not receiving emails?**
- Check spam/junk folders
- Test using the `testEmail()` function
- Verify email addresses in script

**Form not submitting?**
- Open browser console (F12)
- Check for errors
- Verify script URL in App.jsx

---

## 📝 Files in This Project

- **`google-apps-script.js`** - Ready-to-use script code
- **`GOOGLE_SHEETS_SETUP.md`** - Detailed instructions
- **`QUICK_SETUP.md`** - This file (quick reference)
- **`src/App.jsx`** - Form submission code

---

## 🎯 You're All Set!

Once deployed, your form will automatically:
- Capture all submissions
- Store in Google Sheets
- Email notifications to both addresses
- Send professional auto-reply to customers

No monthly fees, no third-party services needed! 🎉

