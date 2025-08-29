// Enhanced JavaScript for DRD Website

// DOM Elements
const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('#nav-menu');
const contactForm = document.querySelector('#contactForm');
const header = document.querySelector('.site-header');

// Mobile Navigation Toggle
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    
    // Animate hamburger to X
    const bars = toggle.querySelectorAll('.bar');
    if (isOpen) {
      bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      bars[1].style.opacity = '0';
      bars[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
      bars[0].style.transform = 'none';
      bars[1].style.opacity = '1';
      bars[2].style.transform = 'none';
    }
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      const bars = toggle.querySelectorAll('.bar');
      bars[0].style.transform = 'none';
      bars[1].style.opacity = '1';
      bars[2].style.transform = 'none';
    }
  });
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;
    
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      
      // Close mobile menu
      if (menu && menu.classList.contains('open')) {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        const bars = toggle.querySelectorAll('.bar');
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
      }

      // Smooth scroll to target
      const headerHeight = header.offsetHeight;
      const targetPosition = target.offsetTop - headerHeight - 20;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Header Scroll Effect
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  // Add/remove scrolled class for styling
  if (scrollTop > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  // Hide/show header on scroll (optional)
  if (scrollTop > lastScrollTop && scrollTop > 200) {
    header.style.transform = 'translateY(-100%)';
  } else {
    header.style.transform = 'translateY(0)';
  }
  
  lastScrollTop = scrollTop;
});

// Scroll Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      
      // Add staggered animation for cards
      if (entry.target.classList.contains('cards')) {
        const cards = entry.target.querySelectorAll('.service-card');
        cards.forEach((card, index) => {
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, index * 200);
        });
      }
      
      // Add staggered animation for testimonials grid (legacy)
      if (entry.target.classList.contains('testimonials-grid')) {
        const testimonials = entry.target.querySelectorAll('.testimonial-card');
        testimonials.forEach((testimonial, index) => {
          setTimeout(() => {
            testimonial.style.opacity = '1';
            testimonial.style.transform = 'translateY(0)';
          }, index * 200);
        });
      }
      
      // Add staggered animation for gallery
      if (entry.target.classList.contains('gallery-grid')) {
        const items = entry.target.querySelectorAll('.gallery-item');
        items.forEach((item, index) => {
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, index * 100);
        });
      }
    }
  });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('.section-header, .cards, .testimonials-grid, .gallery-grid, .about-content, .career-content, .contact-content');
  
  animatedElements.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
  
  // Initialize service cards with opacity 0
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
  });
  
  // Initialize testimonial cards (legacy)
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  testimonialCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
  });
  
  // Initialize gallery items
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'scale(0.8)';
    item.style.transition = 'all 0.6s ease';
  });
});

// Contact Form Handling
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<span class="loading"></span> Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual form handling)
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Show success message
      showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
      contactForm.reset();
      
    } catch (error) {
      showNotification('Failed to send message. Please try again.', 'error');
    } finally {
      // Reset button
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }
  });
}

// Notification System
function showNotification(message, type = 'info') {
  // Remove existing notifications
  const existingNotifications = document.querySelectorAll('.notification');
  existingNotifications.forEach(notification => notification.remove());
  
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
      <span>${message}</span>
      <button class="notification-close">&times;</button>
    </div>
  `;
  
  // Add styles
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#7c5cff'};
    color: white;
    padding: 16px 20px;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    z-index: 10000;
    transform: translateX(400px);
    transition: transform 0.3s ease;
    max-width: 400px;
  `;
  
  // Add to page
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 100);
  
  // Close button functionality
  const closeBtn = notification.querySelector('.notification-close');
  closeBtn.addEventListener('click', () => {
    notification.style.transform = 'translateX(400px)';
    setTimeout(() => notification.remove(), 300);
  });
  
  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.transform = 'translateX(400px)';
      setTimeout(() => notification.remove(), 300);
    }
  }, 5000);
}

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector('.hero');
  const heroBg = document.querySelector('.hero-bg');
  
  if (hero && heroBg) {
    const rate = scrolled * -0.5;
    heroBg.style.transform = `translateY(${rate}px)`;
  }
});

// Counter Animation for Stats
function animateCounters() {
  const counters = document.querySelectorAll('.stat h3');
  
  counters.forEach(counter => {
    const target = parseInt(counter.textContent);
    const increment = target / 100;
    let current = 0;
    
    const updateCounter = () => {
      if (current < target) {
        current += increment;
        counter.textContent = Math.ceil(current) + '+';
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target + '+';
      }
    };
    
    updateCounter();
  });
}

// Trigger counter animation when about section is visible
const aboutSection = document.querySelector('#about');
if (aboutSection) {
  const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        aboutObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  aboutObserver.observe(aboutSection);
}

// Typing Effect for Hero Title
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.textContent = '';
  
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  
  type();
}

// Initialize typing effect when page loads
document.addEventListener('DOMContentLoaded', () => {
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    const originalText = heroTitle.textContent;
    typeWriter(heroTitle, originalText, 50);
  }
});

// Hover Effects for Service Cards
document.addEventListener('DOMContentLoaded', () => {
  const serviceCards = document.querySelectorAll('.service-card');
  
  serviceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) scale(1)';
    });
  });
});

// Gallery Lightbox Effect (Placeholder)
document.addEventListener('DOMContentLoaded', () => {
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      // Add click effect
      item.style.transform = 'scale(0.95)';
      setTimeout(() => {
        item.style.transform = 'scale(1)';
      }, 150);
      
      // Here you could implement a lightbox or modal
      showNotification('Gallery feature coming soon!', 'info');
    });
  });
});

// Smooth reveal animation for sections
function revealOnScroll() {
  const sections = document.querySelectorAll('.section');
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const windowHeight = window.innerHeight;
    const scrollTop = window.pageYOffset;
    
    if (scrollTop + windowHeight > sectionTop + 100) {
      section.style.opacity = '1';
      section.style.transform = 'translateY(0)';
    }
  });
}

// Initialize section animations
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.section');
  
  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'all 0.8s ease';
  });
  
  // Trigger on scroll
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Initial check
});

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
}

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(() => {
  // Scroll-based animations and effects
}, 16)); // ~60fps

// Add CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
  .notification-content {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  
  .notification-close {
    background: none;
    border: none;
    color: white;
    font-size: 20px;
    cursor: pointer;
    margin-left: auto;
    padding: 0;
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    transition: background 0.3s ease;
  }
  
  .notification-close:hover {
    background: rgba(255,255,255,0.2);
  }
  
  .notification i {
    font-size: 18px;
  }
`;

document.head.appendChild(notificationStyles);

// ========================
// Knowledge Support Carousel
// ========================
const JSON_CANDIDATES = ['testimonials.json', 'testimonail.json'];
const TRACK = document.getElementById('knowledgeSupportTrack');
const VIEWPORT = document.getElementById('knowledgeSupportViewport');
let autoplayInterval = null;
let isPaused = false;
let currentOffset = 0; // translateX value
const SLIDE_GAP = 24; // must match CSS gap
let totalTrackWidth = 0;

async function loadKnowledgeSupport() {
  if (!TRACK || !VIEWPORT) return;
  let data = null;
  let lastError = null;
  for (const url of JSON_CANDIDATES) {
    try {
      const response = await fetch(url, { cache: 'no-cache' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      data = await response.json();
      break;
    } catch (e) {
      lastError = e;
    }
  }
  if (!data) {
    console.error('Failed to load knowledge support JSON:', lastError);
    showNotification('Unable to load knowledge support data. If opened as a file, run a local server.', 'error');
    return;
  }
  try {
    renderKnowledgeSupport(data);
    setupCarouselInteractions();
    startAutoplay();
    window.addEventListener('resize', recalcTrackWidth);
  } catch (e) {
    console.error('Failed to render knowledge support:', e);
  }
}

function normalizeImagePath(path) {
  if (!path) return '';
  if (path.includes('/')) return path; // already a path
  return `assets/images/testimonials/${path}`;
}

function renderKnowledgeSupport(items) {
  // Clear existing
  TRACK.innerHTML = '';
  
  // Create slides
  items.forEach(item => {
    const slide = document.createElement('div');
    slide.className = 'testimonial-slide';
    const imgSrc = normalizeImagePath(item.image);
    slide.innerHTML = `
      <div class="testimonial-avatar">
        <img src="${imgSrc}" alt="${item.name}">
      </div>
      <div class="testimonial-caption">
        <h4 class="testimonial-name">${item.name || ''}</h4>
        <p class="testimonial-meta">${item.qualification || ''}${item.experience ? ` • ${item.experience}` : ''}</p>
        ${item.quote ? `<p class="testimonial-quote">“${item.quote}”</p>` : ''}
      </div>
    `;
    TRACK.appendChild(slide);
  });
  
  // Clone first few slides to create infinite loop illusion
  const slides = Array.from(TRACK.children);
  const cloneCount = Math.min(slides.length, 4);
  for (let i = 0; i < cloneCount; i++) {
    TRACK.appendChild(slides[i].cloneNode(true));
  }

  // Initialize positions
  currentOffset = 0;
  TRACK.style.transform = `translateX(${currentOffset}px)`;
  recalcTrackWidth();
}

function recalcTrackWidth() {
  // Compute total width of track content
  const slideEls = TRACK.querySelectorAll('.testimonial-slide');
  totalTrackWidth = 0;
  slideEls.forEach((el, idx) => {
    const width = el.getBoundingClientRect().width;
    totalTrackWidth += width;
    if (idx < slideEls.length - 1) totalTrackWidth += SLIDE_GAP;
  });
}

function startAutoplay() {
  stopAutoplay();
  autoplayInterval = setInterval(() => {
    if (isPaused) return;
    stepCarousel();
  }, 16); // ~60fps smooth movement
}

function stopAutoplay() {
  if (autoplayInterval) clearInterval(autoplayInterval);
  autoplayInterval = null;
}

function stepCarousel() {
  // Move left so slides appear to travel right
  currentOffset -= 0.6; // speed in px per tick
  const halfWidth = totalTrackWidth / 2; // consider original + clones
  if (Math.abs(currentOffset) > halfWidth) {
    currentOffset = 0;
  }
  TRACK.style.transform = `translateX(${currentOffset}px)`;
}

function setupCarouselInteractions() {
  // Pause/resume on hover anywhere over viewport or slides
  VIEWPORT.addEventListener('mouseenter', () => { isPaused = true; });
  VIEWPORT.addEventListener('mouseleave', () => { isPaused = false; });

  // Also handle keyboard accessibility to pause when focusing
  VIEWPORT.addEventListener('focusin', () => { isPaused = true; });
  VIEWPORT.addEventListener('focusout', () => { isPaused = false; });
}

// Load knowledge support on DOM ready
document.addEventListener('DOMContentLoaded', loadKnowledgeSupport);

// ========================
// Gallery Carousel
// ========================
const GALLERY_DIRS = ['assets/images/gallery/', 'assets/gallery/'];
const GALLERY_VIEWPORT = document.getElementById('galleryViewport');
const GALLERY_TRACK = document.getElementById('galleryTrack');
let galleryInterval = null;
let galleryPaused = false;
let galleryOffset = 0;
let galleryTrackWidth = 0;
const GALLERY_GAP = 16; // must match CSS gap

function buildGalleryCandidateList() {
  const candidates = [];
  GALLERY_DIRS.forEach(dir => {
    for (let i = 1; i <= 60; i++) {
      candidates.push(`${dir}${i}.jpg`);
    }
  });
  return candidates;
}

function preload(src) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve({ ok: true, src });
    img.onerror = () => resolve({ ok: false, src });
    img.src = src + `?v=${Date.now()}`; // bust cache during dev
  });
}

async function discoverGalleryFiles() {
  const candidates = buildGalleryCandidateList();
  const results = await Promise.all(candidates.map(preload));
  const valid = results.filter(r => r.ok).map(r => r.src.split('?')[0]);
  return Array.from(new Set(valid));
}

async function loadGallery() {
  if (!GALLERY_TRACK || !GALLERY_VIEWPORT) return;
  try {
    const files = await discoverGalleryFiles();
    if (!files.length) {
      showNotification('No gallery images found. Ensure files exist as 1.jpg, 2.jpg... in assets/images/gallery/ or assets/gallery/.', 'error');
      return;
    }
    renderGallery(files);
    setupGalleryInteractions();
    startGalleryAutoplay();
    window.addEventListener('resize', recalcGalleryTrackWidth);
  } catch (e) {
    console.error('Failed to load gallery:', e);
  }
}

function renderGallery(files) {
  GALLERY_TRACK.innerHTML = '';
  files.forEach(src => {
    const slide = document.createElement('div');
    slide.className = 'gallery-slide';
    slide.innerHTML = `
      <div class="gallery-media">
        <img src="${src}" alt="Gallery image">
      </div>
    `;
    const img = slide.querySelector('img');
    img.addEventListener('error', () => slide.remove());
    GALLERY_TRACK.appendChild(slide);
  });

  const slides = Array.from(GALLERY_TRACK.children);
  const cloneCount = Math.min(slides.length, 6);
  for (let i = 0; i < cloneCount; i++) {
    GALLERY_TRACK.appendChild(slides[i].cloneNode(true));
  }

  galleryOffset = 0;
  GALLERY_TRACK.style.transform = `translateX(${galleryOffset}px)`;
  recalcGalleryTrackWidth();
}

function recalcGalleryTrackWidth() {
  const slideEls = GALLERY_TRACK.querySelectorAll('.gallery-slide');
  galleryTrackWidth = 0;
  slideEls.forEach((el, idx) => {
    const width = el.getBoundingClientRect().width;
    galleryTrackWidth += width;
    if (idx < slideEls.length - 1) galleryTrackWidth += GALLERY_GAP;
  });
}

function startGalleryAutoplay() {
  stopGalleryAutoplay();
  galleryInterval = setInterval(() => {
    if (galleryPaused) return;
    stepGallery();
  }, 16);
}

function stopGalleryAutoplay() {
  if (galleryInterval) clearInterval(galleryInterval);
  galleryInterval = null;
}

function stepGallery() {
  galleryOffset -= 0.7; // speed in px per tick
  const halfWidth = galleryTrackWidth / 2;
  if (Math.abs(galleryOffset) > halfWidth) {
    galleryOffset = 0;
  }
  GALLERY_TRACK.style.transform = `translateX(${galleryOffset}px)`;
}

function setupGalleryInteractions() {
  GALLERY_VIEWPORT.addEventListener('mouseenter', () => { galleryPaused = true; });
  GALLERY_VIEWPORT.addEventListener('mouseleave', () => { galleryPaused = false; });
  GALLERY_VIEWPORT.addEventListener('focusin', () => { galleryPaused = true; });
  GALLERY_VIEWPORT.addEventListener('focusout', () => { galleryPaused = false; });
}

// Kick off gallery load along with knowledge support
 document.addEventListener('DOMContentLoaded', () => {
  loadGallery();
});

// Initialize all functionality when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  console.log('DRD Website Enhanced JavaScript Loaded Successfully!');
});

// Export functions for potential external use
window.DRDWebsite = {
  showNotification,
  animateCounters,
  typeWriter
};


