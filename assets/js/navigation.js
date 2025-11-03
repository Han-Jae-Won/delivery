/* ============================================
   배달의기수 웹사이트 리뉴얼 - Navigation
   ============================================ */

// Current page detection and menu highlighting
function highlightCurrentPage() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        const linkPath = new URL(link.href).pathname;
        if (currentPath === linkPath || (currentPath === '/' && linkPath.includes('index.html'))) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Mobile menu toggle
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const globalNav = document.querySelector('.global-nav');

    if (!menuToggle || !globalNav) return;

    menuToggle.addEventListener('click', () => {
        globalNav.classList.toggle('active');
        menuToggle.classList.toggle('active');

        // Prevent body scroll when menu is open
        if (globalNav.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!menuToggle.contains(e.target) && !globalNav.contains(e.target)) {
            globalNav.classList.remove('active');
            menuToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Close menu when clicking on a link
    const navLinks = globalNav.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            globalNav.classList.remove('active');
            menuToggle.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// Smooth scroll to anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 72; // Fixed header height
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Header scroll behavior (add shadow on scroll)
function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 10) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

// Page transition animations
function initPageTransitions() {
    // Fade in on page load
    document.body.classList.add('fade-in');

    // Handle internal navigation links
    const internalLinks = document.querySelectorAll('a[href^="./"], a[href^="../"], a[href^="index.html"]');

    internalLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            // Skip if it's an anchor link or external
            if (href.startsWith('#') || href.startsWith('http')) return;

            e.preventDefault();
            document.body.classList.add('fade-out');

            setTimeout(() => {
                window.location.href = href;
            }, 300);
        });
    });
}

// Breadcrumb generation (optional)
function generateBreadcrumb() {
    const breadcrumbContainer = document.querySelector('.breadcrumb');
    if (!breadcrumbContainer) return;

    const path = window.location.pathname;
    const pathParts = path.split('/').filter(part => part && part !== 'index.html');

    const pageNames = {
        'dashboard': '대시보드',
        'delivery-order': '배송신청하기',
        'order-history': '이용내역확인',
        'vehicle-info': '차량정보',
        'mypage': '마이페이지',
        'settings': '설정',
        'pages': ''
    };

    let breadcrumbHTML = '<a href="../index.html">홈</a>';

    pathParts.forEach((part, index) => {
        const pageName = part.replace('.html', '');
        const displayName = pageNames[pageName] || pageName;

        if (displayName) {
            breadcrumbHTML += ' <span>/</span> ';

            if (index === pathParts.length - 1) {
                breadcrumbHTML += `<span>${displayName}</span>`;
            } else {
                breadcrumbHTML += `<a href="${part}">${displayName}</a>`;
            }
        }
    });

    breadcrumbContainer.innerHTML = breadcrumbHTML;
}

// Initialize all navigation features
function initNavigation() {
    highlightCurrentPage();
    initMobileMenu();
    initSmoothScroll();
    initHeaderScroll();
    initPageTransitions();
    generateBreadcrumb();
}

// Run on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavigation);
} else {
    initNavigation();
}

// Export functions for external use
window.navigation = {
    highlightCurrentPage,
    initMobileMenu,
    initSmoothScroll,
    initHeaderScroll
};

console.log('✅ Navigation initialized');
