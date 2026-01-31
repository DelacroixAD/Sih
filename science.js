document.addEventListener('DOMContentLoaded', () => {
    const initialHero = document.getElementById('initialHeroImage');
    const startButton = document.getElementById('startAdventureButton');
    const animatedHero = document.getElementById('animatedHero');

    // This function handles the fade out and smooth scroll
    const startAdventure = () => {
        initialHero.style.opacity = '0';
        initialHero.style.pointerEvents = 'none'; // Make it unclickable

        // Smooth scroll to the next section after the fade transition
        initialHero.addEventListener('transitionend', () => {
            animatedHero.scrollIntoView({ behavior: 'smooth' });
        }, { once: true }); // The { once: true } ensures this listener runs only once
    };

    // Event listener for the "START YOUR ADVENTURE" button
    startButton.addEventListener('click', startAdventure);

    // Carousel functionality
    const track = document.querySelector('.carousel-track');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const cards = document.querySelectorAll('.game-card');
    
    let currentIndex = 0;
    const cardsToShow = 2; // Show 2 cards at a time
    const cardWidth = 300; // card width + gap
    const maxIndex = Math.max(0, cards.length - cardsToShow);

    function updateCarousel() {
        const offset = -currentIndex * cardWidth;
        track.style.transform = `translateX(${offset}px)`;
    }

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateCarousel();
        }
    });

    // Slow and subtle fade effect while scrolling
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const fadeEnd = 800;  // fade spreads over 800px scroll
        let opacity = 1 - scrollY / fadeEnd;
        if (opacity < 0.7) opacity = 0.7; // don't fade more than 30%
        initialHero.style.opacity = opacity;
    });
});