# Doctor Appointment Website

A modern, responsive web application for booking doctor appointments online.

## Features

✅ **Browse Doctors** - View a list of available doctors with their specialties and ratings  
✅ **Book Appointments** - Easy-to-use booking form to schedule appointments  
✅ **Manage Appointments** - View and cancel your booked appointments  
✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices  
✅ **Local Storage** - Appointments are saved in your browser (no server needed)  
✅ **Modern UI** - Beautiful gradient design with smooth animations  

## How to Use

1. **Clone the repository**
   ```bash
   git clone https://github.com/ROLEX-970/doctor-appointment-website.git
   cd doctor-appointment-website
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - No installation or server setup required!

3. **Book an appointment**
   - Click on any doctor's "Book Appointment" button
   - Fill in your details and appointment information
   - Click "Confirm Booking"
   - Your appointment will be saved

4. **View your appointments**
   - Scroll to the "My Appointments" section
   - View all your booked appointments
   - Cancel any appointment if needed

## File Structure

```
doctor-appointment-website/
├── index.html      # Main HTML file
├── styles.css      # Styling
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## Sample Doctors

The application comes with 6 sample doctors:

1. **Dr. Sarah Johnson** - General Practitioner (⭐ 4.8)
2. **Dr. Michael Chen** - Cardiologist (⭐ 4.9)
3. **Dr. Emily Rodriguez** - Dermatologist (⭐ 4.7)
4. **Dr. James Wilson** - Orthopedic Surgeon (⭐ 4.9)
5. **Dr. Lisa Anderson** - Pediatrician (⭐ 4.8)
6. **Dr. Robert Martinez** - Ophthalmologist (⭐ 4.6)

## Customization

### Add More Doctors

Edit `script.js` and add doctors to the `doctors` array:

```javascript
const doctors = [
    {
        id: 7,
        name: "Dr. Your Name",
        specialty: "Your Specialty",
        rating: 4.9,
        experience: "X years",
        avatar: "👨‍⚕️" // or 👩‍⚕️ for female doctors
    }
];
```

### Change Colors

Edit the gradient colors in `styles.css`:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

Change `#667eea` and `#764ba2` to your preferred colors.

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients and animations
- **JavaScript (ES6+)** - Interactive functionality
- **LocalStorage API** - Client-side data persistence

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Future Enhancements

- Backend integration with database
- Email notifications
- SMS reminders
- Payment integration
- Doctor ratings and reviews
- Search and filter functionality
- User authentication
- Admin dashboard

## License

Free to use and modify for personal and commercial projects.

## Support

If you have any questions or issues, feel free to open an issue on GitHub.

---

**Made with ❤️ by ROLEX-970**
