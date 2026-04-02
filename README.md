# Student Registration Website

A modern, responsive student registration portal built with HTML, CSS, and JavaScript.

## Features

- **Comprehensive Registration Form**
  - Personal information collection
  - Academic details
  - Previous education history
  - Emergency contact information
  - Document upload functionality

- **Form Validation**
  - Real-time validation for email and phone
  - File size and type validation
  - Required field validation
  - Date validation (prevents future dates for DOB)

- **User Experience**
  - Clean, modern design
  - Fully responsive for mobile and desktop
  - Loading states during submission
  - Success confirmation with unique registration ID
  - Form reset functionality

- **File Upload Support**
  - Passport photo (max 2MB, JPG/PNG)
  - ID proof (max 5MB, PDF/JPG/PNG)
  - Academic transcripts (max 10MB, PDF)

## Structure

```
student-registration/
├── index.html       # Main HTML file
├── styles.css       # Styling
├── script.js        # JavaScript functionality
└── README.md        # This file
```

## How to Use

1. Open `index.html` in a web browser
2. Fill out all required fields (marked with *)
3. Upload necessary documents
4. Review and submit the form
5. Receive a unique registration ID upon successful submission

## Customization

### Adding New Fields
To add new form fields:
1. Add the HTML in the appropriate section in `index.html`
2. Add styling if needed in `styles.css`
3. Add validation logic in `script.js`

### Changing Programs/Courses
Edit the program options in the select dropdown in `index.html`:
```html
<select id="program" name="program" required>
    <option value="">Select Program</option>
    <option value="your-program">Your Program Name</option>
    <!-- Add more options here -->
</select>
```

### Styling Changes
- Primary color: `#3498db` (blue)
- Success color: `#27ae60` (green)
- Error color: `#e74c3c` (red)
- Font: System fonts for optimal rendering

## Backend Integration

This is a frontend-only implementation. To connect to a backend:

1. Replace the `setTimeout` in `script.js` with an actual API call:
```javascript
// Instead of setTimeout, use:
fetch('/api/register', {
    method: 'POST',
    body: formData
})
.then(response => response.json())
.then(data => {
    showSuccessMessage(data.registrationId);
});
```

2. Handle file uploads with proper server endpoints
3. Add proper error handling for server responses

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Security Notes

- This is a client-side only implementation
- For production use, implement:
  - Server-side validation
  - HTTPS
  - CSRF protection
  - Rate limiting
  - Proper file upload security

## License

Free to use and modify for educational purposes.