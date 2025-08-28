// Highlight active navigation link on click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function() {
        document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// Simple contact form handler
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert("Thank you for your request! We'll contact you soon.");
    this.reset();
});