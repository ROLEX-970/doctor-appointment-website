// Sample Doctors Data
const doctors = [
    {
        id: 1,
        name: "Dr. Sarah Johnson",
        specialty: "General Practitioner",
        rating: 4.8,
        experience: "10 years",
        avatar: "👨‍⚕️"
    },
    {
        id: 2,
        name: "Dr. Michael Chen",
        specialty: "Cardiologist",
        rating: 4.9,
        experience: "15 years",
        avatar: "👨‍⚕️"
    },
    {
        id: 3,
        name: "Dr. Emily Rodriguez",
        specialty: "Dermatologist",
        rating: 4.7,
        experience: "8 years",
        avatar: "👩‍⚕️"
    },
    {
        id: 4,
        name: "Dr. James Wilson",
        specialty: "Orthopedic Surgeon",
        rating: 4.9,
        experience: "12 years",
        avatar: "👨‍⚕️"
    },
    {
        id: 5,
        name: "Dr. Lisa Anderson",
        specialty: "Pediatrician",
        rating: 4.8,
        experience: "9 years",
        avatar: "👩‍⚕️"
    },
    {
        id: 6,
        name: "Dr. Robert Martinez",
        specialty: "Ophthalmologist",
        rating: 4.6,
        experience: "11 years",
        avatar: "👨‍⚕️"
    }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    displayDoctors();
    displayAppointments();
    setMinDate();
});

// Display doctors on the page
function displayDoctors() {
    const container = document.getElementById('doctorsContainer');
    container.innerHTML = '';
    
    doctors.forEach(doctor => {
        const stars = '⭐'.repeat(Math.floor(doctor.rating)) + (doctor.rating % 1 !== 0 ? '✨' : '');
        const card = document.createElement('div');
        card.className = 'doctor-card';
        card.innerHTML = `
            <div class="doctor-avatar">${doctor.avatar}</div>
            <h3>${doctor.name}</h3>
            <div class="doctor-specialty">${doctor.specialty}</div>
            <div class="doctor-rating">${stars} ${doctor.rating}</div>
            <div class="doctor-info">
                <p><strong>Experience:</strong> ${doctor.experience}</p>
            </div>
            <button class="btn btn-primary" onclick="openModal(${doctor.id}, '${doctor.name}')">Book Appointment</button>
        `;
        container.appendChild(card);
    });
}

// Open appointment modal
function openModal(doctorId, doctorName) {
    const modal = document.getElementById('appointmentModal');
    document.getElementById('doctorId').value = doctorId;
    document.getElementById('doctorName').value = doctorName;
    document.getElementById('appointmentForm').reset();
    modal.style.display = 'block';
}

// Close modal
function closeModal() {
    const modal = document.getElementById('appointmentModal');
    modal.style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('appointmentModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Book appointment
function bookAppointment(event) {
    event.preventDefault();
    
    const appointment = {
        id: Date.now(),
        doctorId: document.getElementById('doctorId').value,
        doctorName: document.getElementById('doctorName').value,
        patientName: document.getElementById('patientName').value,
        patientEmail: document.getElementById('patientEmail').value,
        patientPhone: document.getElementById('patientPhone').value,
        date: document.getElementById('appointmentDate').value,
        time: document.getElementById('appointmentTime').value,
        reason: document.getElementById('appointmentReason').value
    };
    
    // Get existing appointments
    let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
    appointments.push(appointment);
    localStorage.setItem('appointments', JSON.stringify(appointments));
    
    // Close modal and refresh
    closeModal();
    displayAppointments();
    showSuccessMessage();
}

// Display appointments
function displayAppointments() {
    const container = document.getElementById('appointmentsContainer');
    const appointments = JSON.parse(localStorage.getItem('appointments')) || [];
    
    if (appointments.length === 0) {
        container.innerHTML = '<p class="empty-message">No appointments booked yet</p>';
        return;
    }
    
    container.innerHTML = '';
    appointments.forEach(apt => {
        const card = document.createElement('div');
        card.className = 'appointment-card';
        
        const appointmentDate = new Date(apt.date);
        const formattedDate = appointmentDate.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        card.innerHTML = `
            <h3>📅 Appointment with ${apt.doctorName}</h3>
            <div class="appointment-info">
                <p><strong>Patient:</strong> ${apt.patientName}</p>
                <p><strong>Email:</strong> ${apt.patientEmail}</p>
                <p><strong>Phone:</strong> ${apt.patientPhone}</p>
                <p><strong>Date:</strong> ${formattedDate}</p>
                <p><strong>Time:</strong> ${apt.time}</p>
            </div>
            <div class="appointment-reason">
                <strong>Reason for Visit:</strong><br>${apt.reason}
            </div>
            <button class="btn btn-danger" onclick="cancelAppointment(${apt.id})">Cancel Appointment</button>
        `;
        container.appendChild(card);
    });
}

// Cancel appointment
function cancelAppointment(appointmentId) {
    if (confirm('Are you sure you want to cancel this appointment?')) {
        let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
        appointments = appointments.filter(apt => apt.id !== appointmentId);
        localStorage.setItem('appointments', JSON.stringify(appointments));
        displayAppointments();
    }
}

// Set minimum date to today
function setMinDate() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('appointmentDate').min = today;
}

// Scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    section.scrollIntoView({ behavior: 'smooth' });
}

// Show success message
function showSuccessMessage() {
    alert('✅ Appointment booked successfully! You will receive a confirmation email shortly.');
}