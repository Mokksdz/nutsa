/**
 * NUTSA Brand Guidelines - Main JavaScript
 * =========================================
 */

(function() {
    'use strict';

    // =========================================
    // Search Data
    // =========================================
    const searchData = [
        { title: 'Identité de Marque', titleAr: 'هوية العلامة التجارية', section: '#brand', keywords: 'brand identity marque histoire mission' },
        { title: 'Logotype', titleAr: 'الشعار', section: '#logo', keywords: 'logo logotype zone exclusion déclinaisons' },
        { title: 'Couleurs', titleAr: 'الألوان', section: '#color', keywords: 'colors palette rouge vert bleu hex rgb' },
        { title: 'Typographie', titleAr: 'الخطوط', section: '#typography', keywords: 'typography fonts fredoka montserrat tajawal' },
        { title: 'Layout & Spacing', titleAr: 'التخطيط والمسافات', section: '#layout', keywords: 'layout grille spacing grid' },
        { title: 'Photographie', titleAr: 'التصوير الفوتوغرافي', section: '#photography', keywords: 'photo image style lumière' },
        { title: 'Iconographie', titleAr: 'الأيقونات', section: '#iconography', keywords: 'icons icones svg' },
        { title: 'Composants UI', titleAr: 'واجهة المستخدم', section: '#components', keywords: 'components buttons forms inputs ui' },
        { title: 'Mouvement', titleAr: 'الحركة', section: '#motion', keywords: 'motion animation transitions' },
        { title: 'Ton de Voix', titleAr: 'نبرة الصوت', section: '#voice', keywords: 'voice tone communication style' },
        { title: 'Applications', titleAr: 'التطبيقات', section: '#applications', keywords: 'applications mockups packaging' }
    ];

    // =========================================
    // Language Toggle
    // =========================================
    function toggleLanguage() {
        const html = document.documentElement;
        const currentLang = html.getAttribute('lang');
        const newLang = currentLang === 'fr' ? 'ar' : 'fr';
        html.setAttribute('lang', newLang);
        
        try {
            localStorage.setItem('nutsaLang', newLang);
        } catch (e) {
            console.warn('LocalStorage not available');
        }
        
        // Close mobile menu when switching language
        closeMobileMenu();
    }

    function loadSavedLanguage() {
        try {
            const savedLang = localStorage.getItem('nutsaLang') || 'fr';
            document.documentElement.setAttribute('lang', savedLang);
        } catch (e) {
            document.documentElement.setAttribute('lang', 'fr');
        }
    }

    // =========================================
    // Dark Mode Toggle
    // =========================================
    function toggleDarkMode() {
        const html = document.documentElement;
        html.classList.toggle('dark');
        
        try {
            localStorage.setItem('nutsaDarkMode', html.classList.contains('dark'));
        } catch (e) {
            console.warn('LocalStorage not available');
        }
        
        updateDarkModeIcon();
    }

    function loadDarkMode() {
        try {
            const isDark = localStorage.getItem('nutsaDarkMode') === 'true';
            if (isDark) {
                document.documentElement.classList.add('dark');
            }
        } catch (e) {}
        updateDarkModeIcon();
    }

    function updateDarkModeIcon() {
        const btn = document.getElementById('darkModeBtn');
        if (btn) {
            const isDark = document.documentElement.classList.contains('dark');
            btn.innerHTML = isDark ? '☀️' : '🌙';
        }
    }

    // =========================================
    // Mobile Menu
    // =========================================
    function openMobileMenu() {
        const sidebar = document.querySelector('.sidebar-nav');
        const overlay = document.querySelector('.mobile-overlay');
        const menuBtn = document.querySelector('.mobile-menu-btn');
        
        if (sidebar) sidebar.classList.add('open');
        if (overlay) overlay.classList.add('open');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
        
        document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
        const sidebar = document.querySelector('.sidebar-nav');
        const overlay = document.querySelector('.mobile-overlay');
        const menuBtn = document.querySelector('.mobile-menu-btn');
        
        if (sidebar) sidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('open');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
        
        document.body.style.overflow = '';
    }

    function toggleMobileMenu() {
        const sidebar = document.querySelector('.sidebar-nav');
        if (sidebar && sidebar.classList.contains('open')) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    }

    // =========================================
    // Scroll Animations (Intersection Observer)
    // =========================================
    function initScrollAnimations() {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Optionally unobserve after animation
                    // observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe all elements with animate-on-scroll class
        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });

        // Also observe sections for staggered animations
        document.querySelectorAll('section').forEach((section, index) => {
            section.classList.add('animate-on-scroll');
            if (index % 2 === 1) {
                section.classList.add('delay-200');
            }
            observer.observe(section);
        });
    }

    // =========================================
    // Lazy Loading Images
    // =========================================
    function initLazyLoading() {
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        
        if ('loading' in HTMLImageElement.prototype) {
            // Native lazy loading supported
            lazyImages.forEach(img => {
                img.classList.add('lazy-image');
                img.addEventListener('load', () => {
                    img.classList.add('loaded');
                });
            });
        } else {
            // Fallback with Intersection Observer
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                        }
                        img.classList.add('loaded');
                        imageObserver.unobserve(img);
                    }
                });
            });

            lazyImages.forEach(img => {
                img.classList.add('lazy-image');
                imageObserver.observe(img);
            });
        }
    }

    // =========================================
    // Smooth Scroll for Navigation Links
    // =========================================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Close mobile menu after clicking link
                    closeMobileMenu();
                    
                    // Update URL without jumping
                    history.pushState(null, null, targetId);
                }
            });
        });
    }

    // =========================================
    // Active Navigation Link Highlight
    // =========================================
    function initActiveNavHighlight() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('nav a[href^="#"]');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.remove('bg-white/60', 'text-nutsa-blue', 'shadow-sm');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('bg-white/60', 'text-nutsa-blue', 'shadow-sm');
                        }
                    });
                }
            });
        }, {
            rootMargin: '-20% 0px -80% 0px'
        });

        sections.forEach(section => observer.observe(section));
    }

    // =========================================
    // Scroll Progress Bar
    // =========================================
    function initScrollProgress() {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        document.body.prepend(progressBar);

        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrollTop / docHeight) * 100;
            progressBar.style.width = `${progress}%`;
        });
    }

    // =========================================
    // Copy to Clipboard
    // =========================================
    function copyToClipboard(text, element) {
        navigator.clipboard.writeText(text).then(() => {
            if (element) {
                element.classList.add('copied');
                setTimeout(() => element.classList.remove('copied'), 1500);
            }
        }).catch(err => {
            console.error('Failed to copy:', err);
            // Fallback
            const textarea = document.createElement('textarea');
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            if (element) {
                element.classList.add('copied');
                setTimeout(() => element.classList.remove('copied'), 1500);
            }
        });
    }

    function initCopyButtons() {
        document.querySelectorAll('.copy-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const textToCopy = this.dataset.copy || this.textContent.trim();
                copyToClipboard(textToCopy, this);
            });
        });
    }

    // =========================================
    // Search Modal
    // =========================================
    function openSearch() {
        const modal = document.getElementById('searchModal');
        if (modal) {
            modal.classList.add('open');
            const input = modal.querySelector('.search-input');
            if (input) {
                input.focus();
                input.value = '';
            }
            renderSearchResults('');
        }
    }

    function closeSearch() {
        const modal = document.getElementById('searchModal');
        if (modal) modal.classList.remove('open');
    }

    function renderSearchResults(query) {
        const resultsContainer = document.getElementById('searchResults');
        if (!resultsContainer) return;

        const lang = document.documentElement.getAttribute('lang') || 'fr';
        const q = query.toLowerCase();
        
        let results = searchData;
        if (q) {
            results = searchData.filter(item => 
                item.title.toLowerCase().includes(q) ||
                item.titleAr.includes(q) ||
                item.keywords.toLowerCase().includes(q)
            );
        }

        resultsContainer.innerHTML = results.map(item => `
            <a href="${item.section}" class="search-result-item block" onclick="closeSearch()">
                <div class="font-bold text-nutsa-blue">${lang === 'ar' ? item.titleAr : item.title}</div>
                <div class="text-sm text-gray-500">${item.section}</div>
            </a>
        `).join('');
    }

    function initSearch() {
        // Keyboard shortcut Ctrl+K or Cmd+K
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                openSearch();
            }
            if (e.key === 'Escape') {
                closeSearch();
            }
        });

        // Search input handler
        const searchInput = document.querySelector('.search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                renderSearchResults(e.target.value);
            });
        }
    }

    // =========================================
    // Print Function
    // =========================================
    function printPage() {
        window.print();
    }

    // =========================================
    // Palette Generator
    // =========================================
    function generatePalette(baseColor) {
        const colors = [
            { name: 'Primary', color: baseColor },
            { name: 'Light', color: lightenColor(baseColor, 20) },
            { name: 'Lighter', color: lightenColor(baseColor, 40) },
            { name: 'Dark', color: darkenColor(baseColor, 20) },
            { name: 'Darker', color: darkenColor(baseColor, 40) }
        ];
        
        const container = document.getElementById('generatedPalette');
        if (container) {
            container.innerHTML = colors.map(c => `
                <div class="palette-swatch copy-btn" style="background: ${c.color}" data-copy="${c.color}" title="${c.name}: ${c.color}"></div>
            `).join('');
            initCopyButtons();
        }
    }

    function lightenColor(hex, percent) {
        const num = parseInt(hex.replace('#', ''), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.min(255, (num >> 16) + amt);
        const G = Math.min(255, ((num >> 8) & 0x00FF) + amt);
        const B = Math.min(255, (num & 0x0000FF) + amt);
        return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
    }

    function darkenColor(hex, percent) {
        const num = parseInt(hex.replace('#', ''), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.max(0, (num >> 16) - amt);
        const G = Math.max(0, ((num >> 8) & 0x00FF) - amt);
        const B = Math.max(0, (num & 0x0000FF) - amt);
        return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
    }

    // =========================================
    // Initialize Everything
    // =========================================
    function init() {
        loadSavedLanguage();
        loadDarkMode();
        initScrollAnimations();
        initLazyLoading();
        initSmoothScroll();
        initActiveNavHighlight();
        initScrollProgress();
        initCopyButtons();
        initSearch();

        // Expose functions globally for onclick handlers
        window.toggleLanguage = toggleLanguage;
        window.toggleMobileMenu = toggleMobileMenu;
        window.closeMobileMenu = closeMobileMenu;
        window.toggleDarkMode = toggleDarkMode;
        window.copyToClipboard = copyToClipboard;
        window.openSearch = openSearch;
        window.closeSearch = closeSearch;
        window.printPage = printPage;
        window.generatePalette = generatePalette;
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
