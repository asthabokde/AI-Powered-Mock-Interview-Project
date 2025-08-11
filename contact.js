// Simple form validation and feedback for Contact Us page

document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('.contact-form');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Basic validation
    if (!name || !email || !message) {
      alert('Please fill in all required fields.');
      return;
    }

    // You can add AJAX here to send data to a server if needed

    // Show success message and reset form
    alert('Thank you for contacting us! We have received your message.');
    form.reset();
  });
});