/**
 * FEMIDEC - JavaScript Principal
 * Femmes Enfants Migrations et Développement Communautaire
 */

document.addEventListener('DOMContentLoaded', function() {
    // ========================================
    // Chargement des composants Header et Footer
    // ========================================
    
    async function loadComponent(elementId, componentPath) {
        const element = document.getElementById(elementId);
        if (element) {
            try {
                const response = await fetch(componentPath);
                if (response.ok) {
                    const html = await response.text();
                    element.innerHTML = html;
                    
                    // Réinitialiser les événements après chargement
                    if (elementId === 'header-placeholder') {
                        initMobileMenu();
                        highlightCurrentPage();
                    }
                }
            } catch (error) {
                console.log('Chargement local, composants intégrés');
            }
        }
    }

    // Charger les composants
    loadComponent('header-placeholder', 'components/header.html');
    loadComponent('footer-placeholder', 'components/footer.html');

    // ========================================
    // Menu Mobile
    // ========================================
    
    function initMobileMenu() {
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', function() {
                mobileMenu.classList.toggle('active');
                const icon = mobileMenuBtn.querySelector('i');
                if (mobileMenu.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });

            // Fermer le menu lors du clic en dehors
            document.addEventListener('click', function(e) {
                if (!mobileMenuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
                    mobileMenu.classList.remove('active');
                    const icon = mobileMenuBtn.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        }
    }

    // Initialiser immédiatement si les éléments existent déjà
    initMobileMenu();

    // ========================================
    // Highlight de la page actuelle
    // ========================================
    
    function highlightCurrentPage() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link, .dropdown-item, .sidebar-nav a');
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage) {
                link.classList.add('active');
                link.style.color = 'var(--primary-600)';
            }
        });
    }

    highlightCurrentPage();

    // ========================================
    // Animation au défilement
    // ========================================
    
    function scrollReveal() {
        const elements = document.querySelectorAll('.scroll-reveal');
        
        elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            if (rect.top < windowHeight - 100) {
                el.classList.add('revealed');
            }
        });
    }

    window.addEventListener('scroll', scrollReveal);
    scrollReveal(); // Exécuter une fois au chargement

    // ========================================
    // Header sticky avec effet
    // ========================================
    
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (header) {
            if (window.scrollY > 100) {
                header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
            } else {
                header.style.boxShadow = '0 4px 6px -1px rgb(0 0 0 / 0.1)';
            }
        }
        lastScrollY = window.scrollY;
    });

    // ========================================
    // Smooth scroll pour les ancres
    // ========================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ========================================
    // Formulaire de contact
    // ========================================
    
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les données du formulaire
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Simulation d'envoi (à remplacer par une vraie API)
            console.log('Données du formulaire:', data);
            
            // Message de succès
            alert('Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.');
            contactForm.reset();
        });
    }

    // ========================================
    // Animation des compteurs
    // ========================================
    
    function animateCounters() {
        const counters = document.querySelectorAll('.counter');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            
            updateCounter();
        });
    }

    // Observer pour déclencher l'animation des compteurs
    const counterSection = document.querySelector('.counters-section');
    if (counterSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(counterSection);
    }

    // ========================================
    // Galerie d'images (lightbox basique)
    // ========================================
    
    const galleryImages = document.querySelectorAll('.gallery-image');
    galleryImages.forEach(img => {
        img.addEventListener('click', function() {
            const src = this.getAttribute('src') || this.getAttribute('data-src');
            if (src && !src.includes('placeholder')) {
                // Créer lightbox
                const lightbox = document.createElement('div');
                lightbox.className = 'lightbox';
                lightbox.innerHTML = `
                    <div class="lightbox-content">
                        <button class="lightbox-close">&times;</button>
                        <img src="${src}" alt="Image agrandie">
                    </div>
                `;
                lightbox.style.cssText = `
                    position: fixed;
                    inset: 0;
                    background: rgba(0,0,0,0.9);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 9999;
                    cursor: pointer;
                `;
                
                document.body.appendChild(lightbox);
                document.body.style.overflow = 'hidden';
                
                lightbox.addEventListener('click', function() {
                    this.remove();
                    document.body.style.overflow = '';
                });
            }
        });
    });

    // ========================================
    // Préchargement des images
    // ========================================
    
    function preloadImages() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    preloadImages();
});
