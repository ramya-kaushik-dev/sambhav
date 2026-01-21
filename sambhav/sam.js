document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Mobile menu toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'var(--bg-card)';
                navLinks.style.padding = '20px';
                navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
            }
        });
    }

    // --- Image Carousel Logic (About Section) ---
    const imgTrack = document.querySelector('.carousel-track');
    const imgSlides = imgTrack ? Array.from(imgTrack.children) : [];
    const imgNextBtn = document.querySelector('.next-btn');
    const imgPrevBtn = document.querySelector('.prev-btn');
    const imgDotsNav = document.querySelector('.carousel-dots');
    const imgDots = imgDotsNav ? Array.from(imgDotsNav.children) : [];

    let imgIndex = 0;

    const updateImgSlide = (index) => {
        if (!imgTrack) return;
        const slideWidth = imgSlides[0].getBoundingClientRect().width;
        imgTrack.style.transform = 'translateX(-' + (slideWidth * index) + 'px)';

        if (imgDotsNav) {
            imgDots.forEach(d => d.classList.remove('active'));
            if (imgDots[index]) imgDots[index].classList.add('active');
        }
        imgIndex = index;
    };

    if (imgNextBtn && imgPrevBtn && imgTrack) {
        imgNextBtn.addEventListener('click', () => {
            let nextIndex = imgIndex + 1;
            if (nextIndex >= imgSlides.length) nextIndex = 0;
            updateImgSlide(nextIndex);
        });

        imgPrevBtn.addEventListener('click', () => {
            let prevIndex = imgIndex - 1;
            if (prevIndex < 0) prevIndex = imgSlides.length - 1;
            updateImgSlide(prevIndex);
        });

        if (imgDotsNav) {
            imgDotsNav.addEventListener('click', e => {
                const targetDot = e.target.closest('span');
                if (!targetDot) return;
                const targetIndex = imgDots.findIndex(dot => dot === targetDot);
                updateImgSlide(targetIndex);
            });
        }

        // Auto-play for Images
        setInterval(() => {
            let nextIndex = imgIndex + 1;
            if (nextIndex >= imgSlides.length) nextIndex = 0;
            updateImgSlide(nextIndex);
        }, 5000);
    }

    // --- Course Carousel Logic (3D Cylinder) ---
    const courseTrack = document.querySelector('.courses-track');
    const courseNextBtn = document.querySelector('.courses-next-btn');
    const coursePrevBtn = document.querySelector('.courses-prev-btn');
    const courseCards = document.querySelectorAll('.course-card');

    if (courseTrack && courseNextBtn && coursePrevBtn && courseCards.length > 0) {
        const numCards = courseCards.length;
        const arc = 360; // Spread over 360deg
        const theta = arc / numCards; // Angle per card
        // Calculate radius: (width / 2) / tan(theta / 2)
        // Card width is 350px.
        const cardWidth = 350;
        const radius = Math.round((cardWidth / 2) / Math.tan(Math.PI / numCards)) + 50; // +50 spacing

        let currAngle = 0;

        // Initialize positions
        courseCards.forEach((card, index) => {
            const angle = theta * index;
            // Rotate the card to face outward from center
            card.style.transform = `rotateY(${angle}deg) translateZ(${radius}px)`;
            // Ensure first card is active initially
            if (index === 0) card.classList.add('active');
        });

        const updateCarousel = () => {
            // Rotate the entire track to bring the desired card to front
            courseTrack.style.transform = `translateZ(-${radius}px) rotateY(${currAngle}deg)`;

            // Update active class based on which card is closest to front (0deg relative)
            // Normalized angle: (-currAngle) % 360
            let normalizedAngle = -currAngle % 360;
            if (normalizedAngle < 0) normalizedAngle += 360;

            const activeIndex = Math.round(normalizedAngle / theta) % numCards;

            courseCards.forEach((c, i) => {
                c.classList.remove('active');
                if (i === activeIndex) {
                    c.classList.add('active');
                }
            });
        };

        // Initial set
        updateCarousel(); // Set global transform

        courseNextBtn.addEventListener('click', () => {
            currAngle -= theta;
            updateCarousel();
        });

        coursePrevBtn.addEventListener('click', () => {
            currAngle += theta;
            updateCarousel();
        });

        // Auto rotate slowly? Optional, user didn't ask but usually nice.
        // Let's stick to manual to be safe for now, as 3D can vary.
    }

    // --- Facilities Carousel Logic ---
    const facilitiesTrack = document.querySelector('.facilities-track');
    const facilitiesNextBtn = document.querySelector('.facilities-next-btn');
    const facilitiesPrevBtn = document.querySelector('.facilities-prev-btn');

    if (facilitiesTrack && facilitiesNextBtn && facilitiesPrevBtn) {
        let facilitiesScrollAmount = 0;

        facilitiesNextBtn.addEventListener('click', () => {
            const cardWidth = facilitiesTrack.children[0].offsetWidth + 30; // 30px gap
            const maxScroll = facilitiesTrack.scrollWidth - facilitiesTrack.clientWidth;

            facilitiesScrollAmount += cardWidth;
            if (facilitiesScrollAmount > maxScroll) {
                facilitiesScrollAmount = 0;
            }
            facilitiesTrack.style.transform = `translateX(-${facilitiesScrollAmount}px)`;
        });

        facilitiesPrevBtn.addEventListener('click', () => {
            const cardWidth = facilitiesTrack.children[0].offsetWidth + 30; // 30px gap

            facilitiesScrollAmount -= cardWidth;
            if (facilitiesScrollAmount < 0) {
                const maxScroll = facilitiesTrack.scrollWidth - facilitiesTrack.clientWidth;
                facilitiesScrollAmount = maxScroll;
            }
            facilitiesTrack.style.transform = `translateX(-${facilitiesScrollAmount}px)`;
        });
    }

    // --- Company Tie-ups Carousel Logic (Center Mode) ---
    const tieupsTrack = document.querySelector('.tieups-track');
    const tieupsNextBtn = document.querySelector('.tieups-next-btn');
    const tieupsPrevBtn = document.querySelector('.tieups-prev-btn');
    const tieupCards = Array.from(document.querySelectorAll('.tieup-card'));

    if (tieupsTrack && tieupsNextBtn && tieupsPrevBtn && tieupCards.length > 0) {
        let activeIndex = 0; // Start with first card centered

        const updateTieups = () => {
            // Updated Classes
            tieupCards.forEach((card, index) => {
                if (index === activeIndex) {
                    card.classList.add('active');
                } else {
                    card.classList.remove('active');
                }
            });

            // Calculate movement to center the active card
            // We need to move the track so the active card's center matches the container's center.
            // Since we set padding: 0 50% on track, the "start" of the track is actually in the middle of the container.
            // So we just need to shift left by: sum of widths of previous cards + half of active card

            // Actually simpler:
            // track is flex centered? No, track has width max-content.
            // Let's rely on calculating offsets.
            const containerWidth = document.querySelector('.tieups-carousel-container').offsetWidth;
            const cardWidth = tieupCards[activeIndex].offsetWidth; /* The active card might be wider due to scale? No, offsetWidth reports layout width */

            // Let's assume fixed overlapping "layout" width for calculation roughly
            // Or simpler: just center the index element

            // Center of container
            const centerPoint = containerWidth / 2;

            // Distance to center of active card from start of track
            // We can get this by summing widths of previous cards (taking overlap into account)
            // But CSS margin makes this tricky in JS.
            // Alternative: use card.offsetLeft

            const activeCard = tieupCards[activeIndex];
            // Since track moves, offsetLeft is relative to track. Perfect.
            const cardCenter = activeCard.offsetLeft + (activeCard.offsetWidth / 2);

            const moveAmount = cardCenter - centerPoint;

            tieupsTrack.style.transform = `translateX(-${moveAmount}px)`;
        };

        // Initialize
        // Wait for layout to be stable or just run it
        setTimeout(() => {
            activeIndex = Math.floor(tieupCards.length / 2); // Start in middle
            updateTieups();
        }, 100);

        tieupsNextBtn.addEventListener('click', () => {
            if (activeIndex < tieupCards.length - 1) {
                activeIndex++;
                updateTieups();
            } else {
                activeIndex = 0; // Loop to start
                updateTieups();
            }
        });

        tieupsPrevBtn.addEventListener('click', () => {
            if (activeIndex > 0) {
                activeIndex--;
                updateTieups();
            } else {
                activeIndex = tieupCards.length - 1; // Loop to end
                updateTieups();
            }
        });

        window.addEventListener('resize', updateTieups);
    }


    // Optional: Add simple animation on scroll (Intersection Observer)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    const animatedElements = document.querySelectorAll('.course-card, .mv-styled-card, .impact-card, .facility-card, .tieup-card, .contact-info-box, .contact-form-box');
    animatedElements.forEach(el => {
        el.classList.add('fade-in-up');
        observer.observe(el);
    });

    // Contact Form Handling
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real app, you would send data to backend here
            alert("Message sent successfully");
            contactForm.reset();
        });
    }

    // Resize handler to reset transforms if needed
    window.addEventListener('resize', () => {
        if (imgTrack) updateImgSlide(imgIndex);
        // Reset course scroll on resize to avoid alignment issues
        if (courseTrack) {
            // scrollAmount = 0;
            // courseTrack.style.transform = `translateX(0px)`;
        }
    });

    // --- Enrollment Modal Logic ---
    const modal = document.getElementById('enrollmentModal');

    // Make functions global so inline onclick works
    window.openEnrollmentModal = function () {
        if (modal) {
            modal.style.display = 'flex';
            // Trigger reflow to enable transition
            void modal.offsetWidth;
            modal.classList.add('open');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
    };

    window.closeEnrollmentModal = function () {
        if (modal) {
            modal.classList.remove('open');
            setTimeout(() => {
                modal.style.display = 'none';
                document.body.style.overflow = '';
            }, 300); // Wait for transition
        }
    };

    // Close on outside click
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                window.closeEnrollmentModal();
            }
        });
    }

    // Handle Enrollment Form Submission
    const enrollmentForm = document.querySelector('.enrollment-form');
    if (enrollmentForm) {
        enrollmentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simulate form submission
            const btn = enrollmentForm.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            btn.innerText = 'Submitting...';
            btn.disabled = true;

            setTimeout(() => {
                alert('Thank you for your enrollment! Use this form data to populate your Google Sheet if connected.');
                enrollmentForm.reset();
                window.closeEnrollmentModal();
                btn.innerText = originalText;
                btn.disabled = false;
            }, 1000);
        });
    }
});
