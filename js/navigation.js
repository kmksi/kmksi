// KMKSI Corporate Website - Navigation JavaScript

class Navigation {
    constructor() {
        this.header = document.querySelector('.header');
        this.mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
        this.mobileMenu = document.querySelector('.mobile-menu');
        this.navLinks = document.querySelectorAll('.nav-menu a');
        this.lastScrollTop = 0;
        this.scrollThreshold = 100;
        this.init();
    }

    init() {
        this.bindEvents();
        this.highlightActiveLink();
        this.initMegaMenu();
    }

    bindEvents() {
        // Mobile menu toggle
        if (this.mobileMenuToggle && this.mobileMenu) {
            this.mobileMenuToggle.addEventListener('click', () => this.toggleMobileMenu());
            
            // Close menu when clicking on links
            const mobileLinks = this.mobileMenu.querySelectorAll('a');
            mobileLinks.forEach(link => {
                link.addEventListener('click', () => this.closeMobileMenu());
            });
            
            // Close menu on escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.mobileMenu.classList.contains('active')) {
                    this.closeMobileMenu();
                }
            });
            
            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!this.mobileMenu.contains(e.target) && !this.mobileMenuToggle.contains(e.target)) {
                    this.closeMobileMenu();
                }
            });
        }
        
        // Scroll events
        window.addEventListener('scroll', () => this.handleScroll());
        
        // Resize events
        window.addEventListener('resize', () => this.handleResize());
    }

    toggleMobileMenu() {
        this.mobileMenuToggle.classList.toggle('active');
        this.mobileMenu.classList.toggle('active');
        document.body.style.overflow = this.mobileMenu.classList.contains('active') ? 'hidden' : '';
    }

    closeMobileMenu() {
        this.mobileMenuToggle.classList.remove('active');
        this.mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    handleScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add scrolled class to header
        if (scrollTop > this.scrollThreshold) {
            this.header.classList.add('scrolled');
        } else {
            this.header.classList.remove('scrolled');
        }
        
        // Hide/show header on scroll
        if (scrollTop > this.lastScrollTop && scrollTop > this.scrollThreshold) {
            this.header.style.transform = 'translateY(-100%)';
        } else {
            this.header.style.transform = 'translateY(0)';
        }
        
        this.lastScrollTop = scrollTop;
    }

    handleResize() {
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 768 && this.mobileMenu.classList.contains('active')) {
            this.closeMobileMenu();
        }
    }

    highlightActiveLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        
        this.navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                link.classList.add('active');
            }
        });
    }

    initMegaMenu() {
        const megaMenuItems = document.querySelectorAll('.mega-menu-item');
        
        megaMenuItems.forEach(item => {
            const trigger = item.querySelector('.mega-menu-trigger');
            const content = item.querySelector('.mega-menu-content');
            
            if (trigger && content) {
                item.addEventListener('mouseenter', () => {
                    content.style.opacity = '1';
                    content.style.visibility = 'visible';
                    content.style.transform = 'translateY(0)';
                });
                
                item.addEventListener('mouseleave', () => {
                    content.style.opacity = '0';
                    content.style.visibility = 'hidden';
                    content.style.transform = 'translateY(-10px)';
                });
            }
        });
    }

    scrollToSection(sectionId) {
        const section = document.querySelector(sectionId);
        if (section) {
            const headerHeight = this.header.offsetHeight;
            const targetPosition = section.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }
}

// Dropdown Menu Handler
class DropdownMenu {
    constructor() {
        this.dropdowns = document.querySelectorAll('.dropdown');
        this.init();
    }

    init() {
        this.dropdowns.forEach(dropdown => {
            const trigger = dropdown.querySelector('.dropdown-trigger');
            const menu = dropdown.querySelector('.dropdown-menu');
            
            if (trigger && menu) {
                // Desktop hover behavior
                dropdown.addEventListener('mouseenter', () => this.showMenu(menu));
                dropdown.addEventListener('mouseleave', () => this.hideMenu(menu));
                
                // Mobile tap behavior
                trigger.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.toggleMenu(menu);
                });
            }
        });
    }

    showMenu(menu) {
        menu.style.opacity = '1';
        menu.style.visibility = 'visible';
        menu.style.transform = 'translateY(0)';
    }

    hideMenu(menu) {
        menu.style.opacity = '0';
        menu.style.visibility = 'hidden';
        menu.style.transform = 'translateY(-10px)';
    }

    toggleMenu(menu) {
        const isOpen = menu.style.opacity === '1';
        if (isOpen) {
            this.hideMenu(menu);
        } else {
            this.showMenu(menu);
        }
    }
}

// Search functionality
class SearchHandler {
    constructor() {
        this.searchToggle = document.querySelector('.search-toggle');
        this.searchOverlay = document.querySelector('.search-overlay');
        this.searchInput = document.querySelector('.search-input');
        this.init();
    }

    init() {
        if (this.searchToggle && this.searchOverlay) {
            this.searchToggle.addEventListener('click', () => this.toggleSearch());
            
            // Close on escape
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.searchOverlay.classList.contains('active')) {
                    this.closeSearch();
                }
            });
            
            // Close on click outside
            document.addEventListener('click', (e) => {
                if (!this.searchOverlay.contains(e.target) && !this.searchToggle.contains(e.target)) {
                    this.closeSearch();
                }
            });
        }
    }

    toggleSearch() {
        this.searchOverlay.classList.toggle('active');
        if (this.searchOverlay.classList.contains('active')) {
            setTimeout(() => {
                if (this.searchInput) {
                    this.searchInput.focus();
                }
            }, 300);
        }
    }

    closeSearch() {
        this.searchOverlay.classList.remove('active');
    }
}

// Breadcrumb Generator
function generateBreadcrumbs() {
    const breadcrumbContainer = document.querySelector('.breadcrumb');
    if (!breadcrumbContainer) return;
    
    const path = window.location.pathname.split('/').filter(segment => segment);
    let html = '<a href="/">Home</a>';
    let url = '';
    
    path.forEach((segment, index) => {
        url += '/' + segment;
        const isLast = index === path.length - 1;
        const name = segment.replace(/-/g, ' ').replace('.html', '').replace(/\b\w/g, l => l.toUpperCase());
        
        if (isLast) {
            html += `<span>/</span><span>${name}</span>`;
        } else {
            html += `<span>/</span><a href="${url}">${name}</a>`;
        }
    });
    
    breadcrumbContainer.innerHTML = html;
}

// Initialize navigation when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Initialize main navigation
    const navigation = new Navigation();
    
    // Initialize dropdown menus
    const dropdownMenu = new DropdownMenu();
    
    // Initialize search
    const searchHandler = new SearchHandler();
    
    // Generate breadcrumbs
    generateBreadcrumbs();
    
    // Handle anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        Navigation,
        DropdownMenu,
        SearchHandler
    };
}
