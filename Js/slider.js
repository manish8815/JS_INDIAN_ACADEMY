// Hero Background Slider Loop
document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    let currentSlideIndex = 0;
    let slideTimer;

    // Guard Clause to prevent crash if element not present on current page
    if (slides.length === 0) return;

    function showSlide(index) {
        // Remove active class from all
        slides.forEach(slide => slide.classList.remove('active'));
        
        // Boundaries checks
        if (index >= slides.length) currentSlideIndex = 0;
        else if (index < 0) currentSlideIndex = slides.length - 1;
        else currentSlideIndex = index;

        slides[currentSlideIndex].classList.add('active');
    }

    function handleNextSlide() {
        showSlide(currentSlideIndex + 1);
        resetTimer();
    }

    function handlePrevSlide() {
        showSlide(currentSlideIndex - 1);
        resetTimer();
    }

    function startTimer() {
        slideTimer = setInterval(handleNextSlide, 6000); // Transitions slide every 6 seconds
    }

    function resetTimer() {
        clearInterval(slideTimer);
        startTimer();
    }

    // Attach Action Listeners
    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', handleNextSlide);
        prevBtn.addEventListener('click', handlePrevSlide);
    }

    // Start Slider loop
    startTimer();
});