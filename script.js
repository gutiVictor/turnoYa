/* =====================================================
   TuCitas - Complete JavaScript Functionality
   ===================================================== */

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initSmoothScroll();
    initScrollAnimations();
    initTestimonialsCarousel();
    initFAQAccordion();
    initContactForm();
    initChatWidget();
    initCalculator();
    initCounterAnimation();
    initCTATracking();
});

/* ================== Theme Toggle ================== */
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('tucitas-theme') || 'light';
    
    // Apply saved theme
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeColor(savedTheme);
    
    themeToggle?.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('tucitas-theme', newTheme);
        updateThemeColor(newTheme);
        
        // Track event
        trackEvent('theme_toggle', { theme: newTheme });
    });
}

function updateThemeColor(theme) {
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
        metaTheme.setAttribute('content', theme === 'dark' ? '#0f172a' : '#2c5282');
    }
}

/* ================== Smooth Scroll ================== */
function initSmoothScroll() {
    document.documentElement.style.scrollBehavior = 'smooth';
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

/* ================== Scroll Animations ================== */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.feature, .step, .pricing-card, .faq-item, .testimonial-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

/* ================== Testimonials Carousel ================== */
function initTestimonialsCarousel() {
    const track = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    const dotsContainer = document.getElementById('testimonialDots');
    
    if (!track || !dotsContainer) return;
    
    const cards = track.querySelectorAll('.testimonial-card');
    let currentIndex = 0;
    let autoplayInterval;
    
    // Create dots
    cards.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    const dots = dotsContainer.querySelectorAll('.dot');
    
    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }
    
    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
        resetAutoplay();
    }
    
    function nextSlide() {
        currentIndex = (currentIndex + 1) % cards.length;
        updateCarousel();
    }
    
    function prevSlide() {
        currentIndex = (currentIndex - 1 + cards.length) % cards.length;
        updateCarousel();
    }
    
    function startAutoplay() {
        autoplayInterval = setInterval(nextSlide, 5000);
    }
    
    function resetAutoplay() {
        clearInterval(autoplayInterval);
        startAutoplay();
    }
    
    prevBtn?.addEventListener('click', () => {
        prevSlide();
        resetAutoplay();
    });
    
    nextBtn?.addEventListener('click', () => {
        nextSlide();
        resetAutoplay();
    });
    
    // Start autoplay
    startAutoplay();
    
    // Pause on hover
    track.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
    track.addEventListener('mouseleave', startAutoplay);
}

/* ================== FAQ Accordion ================== */
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question?.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all others
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });
            
            // Toggle current
            if (!isActive) {
                item.classList.add('active');
            }
            
            // Track event
            trackEvent('faq_click', { question: question.textContent?.trim() });
        });
    });
}

/* ================== Contact Form ================== */
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name')?.value || '';
        const email = document.getElementById('email')?.value || '';
        const phone = document.getElementById('phone')?.value || '';
        const business = document.getElementById('business')?.value || '';
        const message = document.getElementById('message')?.value || '';
        
        // Validate
        if (!name.trim() || !email.trim() || !message.trim()) {
            showNotification('Por favor completa los campos requeridos', 'error');
            return;
        }
        
        // Build WhatsApp message
        let whatsappMessage = `¡Hola! Mi nombre es *${name}*.%0A%0A`;
        if (business) whatsappMessage += `Tipo de negocio: ${business}%0A`;
        if (phone) whatsappMessage += `Teléfono: ${phone}%0A`;
        whatsappMessage += `Email: ${email}%0A%0A`;
        whatsappMessage += `Mensaje: ${message}`;
        
        // Open WhatsApp
        window.open(`https://wa.me/573218907254?text=${whatsappMessage}`, '_blank');
        
        // Track event
        trackEvent('contact_form_submit', { business_type: business });
        
        // Reset form
        form.reset();
        showNotification('¡Gracias! Te redirigimos a WhatsApp', 'success');
    });
}

/* ================== Chat Widget ================== */
function initChatWidget() {
    const chatWidget = document.getElementById('chatWidget');
    const chatToggle = document.getElementById('chatToggle');
    const chatClose = document.getElementById('chatClose');
    const chatOptions = document.querySelectorAll('.chat-option');
    
    chatToggle?.addEventListener('click', () => {
        chatWidget?.classList.toggle('active');
        const notification = chatToggle.querySelector('.chat-notification');
        if (notification) notification.style.display = 'none';
    });
    
    chatClose?.addEventListener('click', () => {
        chatWidget?.classList.remove('active');
    });
    
    chatOptions.forEach(option => {
        option.addEventListener('click', () => {
            const message = option.dataset.message || '';
            window.open(`https://wa.me/573218907254?text=${encodeURIComponent(message)}`, '_blank');
            trackEvent('chat_option_click', { message });
        });
    });
}

/* ================== Calculator ================== */
function initCalculator() {
    const slider = document.getElementById('clientsPerDay');
    const valueDisplay = document.getElementById('clientsValue');
    const hoursWeek = document.getElementById('hoursWeek');
    const hoursMonth = document.getElementById('hoursMonth');
    const moneyMonth = document.getElementById('moneyMonth');
    
    if (!slider) return;
    
    function updateCalculations() {
        const clients = parseInt(slider.value);
        
        // Display current value
        if (valueDisplay) valueDisplay.textContent = clients;
        
        // Calculate savings (5 minutes per client saved)
        const minutesSavedPerDay = clients * 5;
        const hoursSavedPerWeek = Math.round((minutesSavedPerDay * 6) / 60); // 6 work days
        const hoursSavedPerMonth = hoursSavedPerWeek * 4;
        
        // Estimate money (assuming $10,000 COP per hour)
        const moneySaved = hoursSavedPerMonth * 10000;
        
        // Update displays
        if (hoursWeek) hoursWeek.textContent = hoursSavedPerWeek;
        if (hoursMonth) hoursMonth.textContent = hoursSavedPerMonth;
        if (moneyMonth) moneyMonth.textContent = formatMoney(moneySaved);
    }
    
    slider.addEventListener('input', updateCalculations);
    updateCalculations(); // Initial calculation
}

function formatMoney(amount) {
    return '$' + amount.toLocaleString('es-CO');
}

/* ================== Counter Animation ================== */
function initCounterAnimation() {
    const counters = document.querySelectorAll('.counter');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(counter) {
    const target = parseInt(counter.dataset.target) || 0;
    const duration = 2000;
    const frameDuration = 1000 / 60;
    const totalFrames = Math.round(duration / frameDuration);
    let frame = 0;
    
    const easeOutQuad = t => t * (2 - t);
    
    const animate = () => {
        frame++;
        const progress = easeOutQuad(frame / totalFrames);
        const current = Math.round(target * progress);
        
        counter.textContent = '+' + current.toLocaleString('es-CO');
        
        if (frame < totalFrames) {
            requestAnimationFrame(animate);
        }
    };
    
    animate();
}

/* ================== CTA Tracking ================== */
function initCTATracking() {
    // Track hero CTA
    const ctaHero = document.getElementById('ctaHero');
    ctaHero?.addEventListener('click', () => {
        trackEvent('cta_click', { location: 'hero' });
    });
    
    // Track all pricing buttons
    document.querySelectorAll('.pricing-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const plan = btn.closest('.pricing-card')?.querySelector('h3')?.textContent || 'unknown';
            trackEvent('pricing_click', { plan });
        });
    });
    
    // Track floating WhatsApp
    const floatingWA = document.querySelector('.floating-whatsapp');
    floatingWA?.addEventListener('click', () => {
        trackEvent('whatsapp_float_click', {});
    });
}

/* ================== Utilities ================== */
function trackEvent(eventName, eventParams) {
    // Google Analytics 4
    if (typeof gtag === 'function') {
        gtag('event', eventName, eventParams);
    }
    
    // Console log for development
    console.log('Event:', eventName, eventParams);
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">×</button>
    `;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        padding: '1rem 2rem',
        borderRadius: '12px',
        background: type === 'success' ? '#48bb78' : type === 'error' ? '#e53e3e' : '#2c5282',
        color: 'white',
        fontWeight: '600',
        boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
        zIndex: '10000',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        animation: 'slideDown 0.3s ease'
    });
    
    notification.querySelector('button').style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        line-height: 1;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

/* ================== Lazy Loading Images ================== */
if ('loading' in HTMLImageElement.prototype) {
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        img.src = img.dataset.src || img.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    const lazyImageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                lazyImageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => lazyImageObserver.observe(img));
}