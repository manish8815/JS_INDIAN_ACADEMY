// Dynamic Incrementing Count-up Statistics
document.addEventListener('DOMContentLoaded', () => {
    const statElements = document.querySelectorAll('.stat-number');
    
    if (statElements.length === 0) return;

    // Intersection observer triggers count animation only when in active viewport
    const statsSectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target); // Runs animation only once
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        statsSectionObserver.observe(statsSection);
    }

    function animateCounters() {
        statElements.forEach(counter => {
            const updateCount = () => {
                const targetValue = parseInt(counter.getAttribute('data-target'), 10);
                const currentValue = parseInt(counter.innerText, 10);
                
                // Fine-tune speed coefficient based on target size
                const stepIncrement = Math.ceil(targetValue / 100);

                if (currentValue < targetValue) {
                    const nextValue = currentValue + stepIncrement;
                    counter.innerText = nextValue > targetValue ? targetValue + "+" : nextValue;
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = targetValue + "+";
                }
            };
            updateCount();
        });
    }
});