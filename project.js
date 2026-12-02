const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link');

function setActiveNav(pageId) {
    if (navLinks.length > 0) {
        navLinks.forEach(link => {
            const linkPage = link.getAttribute('data-page') || link.getAttribute('href').replace('#', '');
            if (linkPage === pageId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
}

// Observe section scrolling to highlight active nav link
if (pages.length > 0 && 'IntersectionObserver' in window) {
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setActiveNav(entry.target.id);
            }
        });
    }, observerOptions);

    pages.forEach(page => observer.observe(page));
}

function showContent(){
     const textA = document.getElementById('textA');
     const show = document.getElementById('show');
     if (!textA || !show) return;

     let message = textA.value.trim();
     if (message.length === 0){
         alert("Please describe the incident before submitting.");
         textA.focus();
         return;
     }

     show.textContent = "Pending report: " + message;
     textA.value = "";
}

function clearReport(){
    const textA = document.getElementById('textA');
    const show = document.getElementById('show');
    if (!textA || !show) return;

    textA.value = "";
    show.textContent = "";
    textA.focus();
}

function filterNews(category) {
    const items = document.querySelectorAll('.news-item');
    const buttons = document.querySelectorAll('.news-filter-btn');

    buttons.forEach(btn => {
        if (btn.getAttribute('onclick').includes("'" + category + "'")) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    items.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

function searchNews() {
    const searchInput = document.getElementById('newsSearchInput');
    if (!searchInput) return;
    const query = searchInput.value.toLowerCase();
    const items = document.querySelectorAll('.news-item');

    items.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(query)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

function subscribeNews(event) {
    event.preventDefault();
    const emailInput = document.getElementById('subscribeEmail');
    const statusElem = document.getElementById('subscribeStatus');
    if (!emailInput || !statusElem) return;

    const email = emailInput.value.trim();
    if (email) {
        statusElem.textContent = "Thank you! " + email + " has been subscribed to Egerton Security Alerts.";
        emailInput.value = "";
    }
}

// Security Slider JavaScript
let currentSlideIndex = 0;
let slideInterval = null;

function showSlide(index) {
    const slides = document.querySelectorAll('.security-slider .slide');
    const dots = document.querySelectorAll('.security-slider .dot');
    if (slides.length === 0) return;

    if (index >= slides.length) {
        currentSlideIndex = 0;
    } else if (index < 0) {
        currentSlideIndex = slides.length - 1;
    } else {
        currentSlideIndex = index;
    }

    slides.forEach((slide, i) => {
        if (i === currentSlideIndex) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });

    dots.forEach((dot, i) => {
        if (i === currentSlideIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function changeSlide(direction) {
    showSlide(currentSlideIndex + direction);
    resetSlideTimer();
}

function setSlide(index) {
    showSlide(index);
    resetSlideTimer();
}

function startSlideTimer() {
    stopSlideTimer();
    slideInterval = setInterval(() => {
        showSlide(currentSlideIndex + 1);
    }, 4500);
}

function stopSlideTimer() {
    if (slideInterval) {
        clearInterval(slideInterval);
        slideInterval = null;
    }
}

function resetSlideTimer() {
    startSlideTimer();
}

document.addEventListener('DOMContentLoaded', () => {
    // Scroll to initial hash if present
    if (window.location.hash) {
        const targetElement = document.querySelector(window.location.hash);
        if (targetElement) {
            setTimeout(() => {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }
    }

    // Initialize Security Slider
    const sliderContainer = document.querySelector('.security-slider');
    if (sliderContainer) {
        showSlide(0);
        startSlideTimer();

        sliderContainer.addEventListener('mouseenter', stopSlideTimer);
        sliderContainer.addEventListener('mouseleave', startSlideTimer);
    }

    const navigation = document.querySelector('.top-nav');
    const menuToggle = document.querySelector('.menu-toggle');
    const menuLabel = menuToggle ? menuToggle.querySelector('.menu-label') : null;

    if (navigation && menuToggle) {
        const setMenuOpen = (isOpen) => {
            navigation.classList.toggle('menu-open', isOpen);
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            if (menuLabel) {
                menuLabel.textContent = isOpen ? 'Close menu' : 'Menu';
            }
        };

        menuToggle.addEventListener('click', () => {
            setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
        });

        navigation.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => setMenuOpen(false));
        });

        document.addEventListener('click', (event) => {
            const isMenuOpen = menuToggle.getAttribute('aria-expanded') === 'true';
            if (isMenuOpen && !navigation.contains(event.target)) {
                setMenuOpen(false);
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
                setMenuOpen(false);
                menuToggle.focus();
            }
        });
    }

    const supportForm = document.getElementById("support-form");
    const supportStatus = document.getElementById("support-status");

    if (supportForm) {
        supportForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const name = document.getElementById("support-name").value.trim();
            const topic = document.getElementById("support-topic").value;
            if (supportStatus) {
                supportStatus.textContent =
                    "Thank you, " + name + ". Your non-emergency " + topic.toLowerCase() +
                    " request is ready for Security Department follow-up.";
            }
            supportForm.reset();
        });
    }
});
