document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.querySelector('.carousel-container');

    if (!carousel) return;

    const track = carousel.querySelector('.carousel-track');
    // Select buttons within the first wrapper
    const wrapper = document.querySelector('.carousel-wrapper');
    const nextBtn = wrapper.querySelector('.next-btn');
    const prevBtn = wrapper.querySelector('.prev-btn');
    const cards = track.querySelectorAll('.course-card');
    
    let currentIndex = 0;
    const totalCards = cards.length;
    // Basic responsive check: 1 card on mobile, 4 on larger screens
    let visibleCards = window.innerWidth <= 768 ? 1 : 4; 
    let cardWidth = 100 / visibleCards; 

    // Auto-slide setting
    const autoSlideInterval = 5000; // 5 seconds
    let autoSlideTimer;

    // Set initial position
    updateCarousel();
    startAutoSlide();

    nextBtn.addEventListener('click', () => {
        moveNext();
        resetAutoSlide();
    });

    prevBtn.addEventListener('click', () => {
        movePrev();
        resetAutoSlide();
    });

    function moveNext() {
        if (currentIndex < totalCards - visibleCards) {
            currentIndex++;
        } else {
            currentIndex = 0; // Loop back to start
        }
        updateCarousel();
    }

    function movePrev() {
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            // Loop to the correct end position
            currentIndex = totalCards - visibleCards; 
        }
        updateCarousel();
    }

    function updateCarousel() {
        const translateX = -(currentIndex * cardWidth); 
        track.style.transform = `translateX(${translateX}%)`;
    }

    function startAutoSlide() {
        autoSlideTimer = setInterval(() => {
            moveNext();
        }, autoSlideInterval);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideTimer);
        startAutoSlide();
    }
    
    // Update responsive values on resize
    window.addEventListener('resize', () => {
        const newVisibleCards = window.innerWidth <= 768 ? 1 : 4;
        if (newVisibleCards !== visibleCards) {
            visibleCards = newVisibleCards;
            cardWidth = 100 / visibleCards;
            // Reset index to avoid out of bounds
            currentIndex = 0;
            updateCarousel();
        }
    });

    // --- MODAL FUNCTIONALITY ---
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImg");
    const captionText = document.getElementById("caption");
    const closeBtn = document.getElementsByClassName("close")[0];
    const viewMoreBtns = document.querySelectorAll('.btn-course');

    viewMoreBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            const card = e.target.closest('.course-card');
            const img = card.querySelector('.course-image');
            // Get full title text
            const h2 = card.querySelector('h2').innerText;
            const h3 = card.querySelector('h3').innerText;
            
            modal.style.display = "block";
            modalImg.src = img.src;
            captionText.innerHTML = `${h2} ${h3}`;
            
            // Pause slider
            clearInterval(autoSlideTimer);
        });
    });

    closeBtn.onclick = function() {
        modal.style.display = "none";
        startAutoSlide(); // Resume slider
    }

    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
            startAutoSlide();
        }
    }
});
