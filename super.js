// Theme Toggle
function toggleTheme() {
  const body = document.body;
  const themeToggle = document.getElementById('themeToggle');

  body.classList.toggle('dark-mode');

  if (body.classList.contains('dark-mode')) {
    themeToggle.textContent = '☀️';
  } else {
    themeToggle.textContent = '🌙';
  }
}

// Mobile menu toggle
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  navLinks.classList.toggle('active');
}

// Appointment form submission
function handleSubmit(e) {
  e.preventDefault();

  const formData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    service: document.getElementById('service').value,
    date: document.getElementById('date').value,
    time: document.getElementById('time').value,
    notes: document.getElementById('notes').value
  };

  console.log('Appointment Data:', formData);

  // Show success message
  document.getElementById('successMessage').classList.add('show');

  // Reset form
  document.getElementById('appointmentForm').reset();

  // Hide success message after 5 seconds
  setTimeout(() => {
    document.getElementById('successMessage').classList.remove('show');
  }, 5000);

  // Scroll to top of form
  document.getElementById('appointment').scrollIntoView({ behavior: 'smooth' });
}

// Testimonials
const testimonials = [
  {
    text: "The best dental experience I've ever had! The team was so professional, caring and made me feel comfortable. Thanks GlowDent, I finally love my smile!",
    author: "Brenda",
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
  },
  {
    text: "Outstanding service from start to finish. The staff made me feel at ease and the results exceeded my expectations. Highly recommend!",
    author: "Michael",
    rating: "5.0",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
  },
  {
    text: "I was nervous about my dental work, but the team at GlowDent was amazing. They explained everything and made sure I was comfortable throughout.",
    author: "Sarah",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop"
  }
];

let currentTestimonial = 0;

function updateTestimonial() {
  const testimonial = testimonials[currentTestimonial];
  document.getElementById('testimonialText').textContent = `— ${testimonial.text}`;
  document.getElementById('testimonialAuthor').textContent = testimonial.author;
  document.getElementById('testimonialRating').textContent = testimonial.rating;
  document.getElementById('testimonialImage').src = testimonial.image;
  document.getElementById('currentSlide').textContent = String(currentTestimonial + 1).padStart(2, '0');
}

function nextTestimonial() {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  updateTestimonial();
}

function prevTestimonial() {
  currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
  updateTestimonial();
}

// Set minimum date for appointment (today)
const today = new Date().toISOString().split('T')[0];
document.getElementById('date').setAttribute('min', today);

