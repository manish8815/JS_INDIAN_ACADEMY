// Navigation Drawer Toggle Functionality
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinksList = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinksList) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navLinksList.classList.toggle('active');
        });

        // Close navbar drawer when clicking on links
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                navLinksList.classList.remove('active');
            });
        });
    }

    // admissions form submission mock logic
    const contactForm = document.getElementById('enquiryForm');
    const formFeedback = document.getElementById('formFeedback');

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect Form Values
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            
            // Simple Phone validation
            if (phone.length < 10 || isNaN(phone)) {
                formFeedback.className = "form-feedback error";
                formFeedback.textContent = "Please enter a valid 10-digit mobile number.";
                formFeedback.classList.remove('hide');
                return;
            }

            // Simulate form submission callback
            formFeedback.className = "form-feedback success";
            formFeedback.textContent = `Thank you, ${name}! Your admission enquiry has been saved. Our advisor will call you within 2 hours.`;
            formFeedback.classList.remove('hide');
            
            // Reset fields
            contactForm.reset();
        });
    }
});