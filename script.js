// Versi yang lebih simple dan reliable
(function() {
    'use strict';
    
    // Tunggu hingga DOM selesai loading
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSlider);
    } else {
        initSlider();
    }
    
    function initSlider() {
        console.log('Initializing slider...');
        
        // Get elements dengan multiple cara
        const sliders = document.querySelectorAll('.slider');
        const dotsContainer = document.querySelector('.dots-container');
        const nextBtn = document.querySelector('button.next') || document.querySelector('.nav.next');
        const prevBtn = document.querySelector('button.prev') || document.querySelector('.nav.prev');
        const sliderContainer = document.querySelector('.slider-container');
        
        // Validasi elements
        if (!sliders.length || !dotsContainer || !nextBtn || !prevBtn) {
            console.error('Required elements not found:', {
                sliders: sliders.length,
                dotsContainer: !!dotsContainer,
                nextBtn: !!nextBtn,
                prevBtn: !!prevBtn
            });
            return;
        }
        
        let currentIndex = 0;
        let autoPlayTimer = null;
        
        // Show specific slide
        function showSlide(index) {
            // Remove active from all
            sliders.forEach(slide => slide.classList.remove('active'));
            document.querySelectorAll('.dot').forEach(dot => dot.classList.remove('active'));
            
            // Add active to current
            if (sliders[index]) {
                sliders[index].classList.add('active');
            }
            
            const dots = document.querySelectorAll('.dot');
            if (dots[index]) {
                dots[index].classList.add('active');
            }
            
            console.log('Showing slide:', index);
        }
        
        // Next slide
        function nextSlide() {
            currentIndex = (currentIndex + 1) % sliders.length;
            showSlide(currentIndex);
        }
        
        // Previous slide
        function prevSlide() {
            currentIndex = (currentIndex - 1 + sliders.length) % sliders.length;
            showSlide(currentIndex);
        }
        
        // Auto play
        function startAutoPlay() {
            stopAutoPlay();
            autoPlayTimer = setInterval(() => {
                nextSlide();
                console.log('Auto play: next slide');
            }, 4000);
            console.log('Auto play started');
        }
        
        function stopAutoPlay() {
            if (autoPlayTimer) {
                clearInterval(autoPlayTimer);
                autoPlayTimer = null;
                console.log('Auto play stopped');
            }
        }
        
        // Create dots
        function createDots() {
            dotsContainer.innerHTML = '';
            sliders.forEach((_, index) => {
                const dot = document.createElement('span');
                dot.className = 'dot';
                dot.addEventListener('click', () => {
                    currentIndex = index;
                    showSlide(currentIndex);
                    startAutoPlay(); // Restart autoplay
                });
                dotsContainer.appendChild(dot);
            });
        }
        
        // Event listeners
        nextBtn.onclick = function() {
            console.log('Next button clicked');
            nextSlide();
            startAutoPlay();
        };
        
        prevBtn.onclick = function() {
            console.log('Prev button clicked');
            prevSlide();
            startAutoPlay();
        };
        
        // Mouse hover
        if (sliderContainer) {
            sliderContainer.onmouseenter = stopAutoPlay;
            sliderContainer.onmouseleave = startAutoPlay;
        }
        
        // Keyboard
        document.onkeydown = function(e) {
            if (e.key === 'ArrowRight') {
                nextSlide();
                startAutoPlay();
            } else if (e.key === 'ArrowLeft') {
                prevSlide();
                startAutoPlay();
            }
        };
        
        // Initialize
        createDots();
        showSlide(0);
        startAutoPlay();
        
        console.log('Slider initialized successfully!');
        console.log('Total slides:', sliders.length);
        
        // Manual test after 2 seconds
        setTimeout(() => {
            console.log('Testing next slide...');
            nextSlide();
        }, 2000);
    }
})();