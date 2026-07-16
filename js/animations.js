// KMKSI Corporate Website - Animations JavaScript

// Particle Animation System
class ParticleAnimation {
    constructor(container, options = {}) {
        this.container = container;
        this.options = {
            particleCount: options.particleCount || 50,
            particleSize: options.particleSize || 5,
            colors: options.colors || ['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.5)'],
            speed: options.speed || 1,
            ...options
        };
        this.particles = [];
        this.animationId = null;
    }

    init() {
        for (let i = 0; i < this.options.particleCount; i++) {
            this.createParticle();
        }
        this.animate();
    }

    createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${this.options.particleSize}px;
            height: ${this.options.particleSize}px;
            background: ${this.options.colors[Math.floor(Math.random() * this.options.colors.length)]};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            bottom: -20px;
            opacity: 0;
        `;
        this.container.appendChild(particle);
        
        this.particles.push({
            element: particle,
            x: Math.random() * 100,
            y: 0,
            speedY: Math.random() * this.options.speed + 0.5,
            speedX: (Math.random() - 0.5) * this.options.speed * 0.5,
            opacity: 0,
            size: Math.random() * this.options.particleSize + 2
        });
    }

    animate() {
        this.particles.forEach(p => {
            p.y -= p.speedY;
            p.x += p.speedX;
            p.opacity = Math.min(p.opacity + 0.02, 1);
            
            if (p.y < -100) {
                p.y = 100;
                p.x = Math.random() * 100;
                p.opacity = 0;
            }
            
            p.element.style.transform = `translate(${p.x}px, ${-p.y}vh)`;
            p.element.style.opacity = p.opacity;
        });
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }

    stop() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }
}

// Morphing Background
class MorphingBackground {
    constructor(element) {
        this.element = element;
        this.points = [];
        this.numPoints = 6;
        this.init();
    }

    init() {
        for (let i = 0; i < this.numPoints; i++) {
            this.points.push({
                x: Math.random() * 100,
                y: Math.random() * 100
            });
        }
        this.animate();
    }

    animate() {
        this.points.forEach(point => {
            point.x += (Math.random() - 0.5) * 2;
            point.y += (Math.random() - 0.5) * 2;
            
            point.x = Math.max(0, Math.min(100, point.x));
            point.y = Math.max(0, Math.min(100, point.y));
        });
        
        const path = this.generatePath();
        this.element.style.background = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='${path}' fill='rgba(255,255,255,0.1)'/%3E%3C/svg%3E")`;
        this.element.style.backgroundSize = 'cover';
        
        requestAnimationFrame(() => this.animate());
    }

    generatePath() {
        let path = `M ${this.points[0].x} ${this.points[0].y}`;
        
        for (let i = 0; i < this.points.length; i++) {
            const p0 = this.points[i];
            const p1 = this.points[(i + 1) % this.points.length];
            const cpX = (p0.x + p1.x) / 2;
            const cpY = (p0.y + p1.y) / 2;
            path += ` Q ${p0.x} ${p0.y} ${cpX} ${cpY}`;
        }
        
        return path + ' Z';
    }
}

// Text Reveal Animation
function initTextReveal() {
    const textElements = document.querySelectorAll('.reveal-text');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const text = entry.target.textContent;
                entry.target.textContent = '';
                entry.target.style.opacity = 1;
                
                let i = 0;
                const interval = setInterval(() => {
                    if (i < text.length) {
                        entry.target.textContent += text.charAt(i);
                        i++;
                    } else {
                        clearInterval(interval);
                    }
                }, 50);
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    textElements.forEach(el => observer.observe(el));
}

// Stagger Animation
function initStaggerAnimation() {
    const staggerContainers = document.querySelectorAll('.stagger-container');
    
    staggerContainers.forEach(container => {
        const items = container.children;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    Array.from(items).forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add('stagger-item', 'active');
                        }, index * 100);
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        observer.observe(container);
    });
}

// Magnetic Button Effect
function initMagneticButtons() {
    const magneticButtons = document.querySelectorAll('.magnetic-button');
    
    magneticButtons.forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            button.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translate(0, 0)';
        });
    });
}

// Scroll Progress Indicator
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// Tilt Effect
function initTiltEffect() {
    const tiltElements = document.querySelectorAll('.tilt-effect');
    
    tiltElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });
}

// Ripple Effect
function initRippleEffect() {
    const rippleElements = document.querySelectorAll('.ripple-effect');
    
    rippleElements.forEach(element => {
        element.addEventListener('click', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            element.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// Typewriter Effect
class Typewriter {
    constructor(element, options = {}) {
        this.element = element;
        this.text = element.textContent;
        this.speed = options.speed || 50;
        this.delay = options.delay || 0;
        this.cursor = options.cursor || true;
        this.loop = options.loop || false;
        this.loopDelay = options.loopDelay || 2000;
        this.index = 0;
    }

    start() {
        this.element.textContent = '';
        
        setTimeout(() => {
            this.type();
        }, this.delay);
    }

    type() {
        if (this.index < this.text.length) {
            this.element.textContent += this.text.charAt(this.index);
            this.index++;
            setTimeout(() => this.type(), this.speed);
        } else if (this.loop) {
            setTimeout(() => {
                this.index = 0;
                this.element.textContent = '';
                this.type();
            }, this.loopDelay);
        }
    }
}

// Counter with Suffix
class AnimatedCounter {
    constructor(element, options = {}) {
        this.element = element;
        this.target = parseInt(element.getAttribute('data-target'));
        this.suffix = options.suffix || '';
        this.prefix = options.prefix || '';
        this.duration = options.duration || 2000;
        this.step = null;
        this.current = 0;
    }

    start() {
        this.step = this.target / (this.duration / 16);
        
        const timer = setInterval(() => {
            this.current += this.step;
            
            if (this.current >= this.target) {
                this.element.textContent = this.prefix + this.target + this.suffix;
                clearInterval(timer);
            } else {
                this.element.textContent = this.prefix + Math.floor(this.current) + this.suffix;
            }
        }, 16);
    }
}

// Initialize all animations
document.addEventListener('DOMContentLoaded', function() {
    // Initialize particle animation if container exists
    const particleContainer = document.querySelector('.particles-container');
    if (particleContainer) {
        const particleAnim = new ParticleAnimation(particleContainer);
        particleAnim.init();
    }
    
    // Initialize morphing background
    const morphBg = document.querySelector('.morph-background');
    if (morphBg) {
        const morph = new MorphingBackground(morphBg);
    }
    
    // Initialize other animations
    initTextReveal();
    initStaggerAnimation();
    initMagneticButtons();
    initScrollProgress();
    initTiltEffect();
    initRippleEffect();
    
    // Initialize typewriters
    const typewriters = document.querySelectorAll('.typewriter');
    typewriters.forEach(el => {
        const tw = new Typewriter(el, {
            speed: 50,
            delay: 500,
            loop: true
        });
        tw.start();
    });
    
    // Initialize animated counters
    const counters = document.querySelectorAll('.animated-counter');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = new AnimatedCounter(entry.target);
                counter.start();
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => counterObserver.observe(counter));
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ParticleAnimation,
        MorphingBackground,
        Typewriter,
        AnimatedCounter
    };
}
