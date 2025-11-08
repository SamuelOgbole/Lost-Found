document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        const isOpen = menuToggle.classList.toggle('open');
        // set accessible state
        menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close mobile menu when clicking outside of it or the toggle
    document.addEventListener('click', (e) => {
        const target = e.target;
        const clickedInsideMenu = mobileMenu.contains(target);
        const clickedToggle = menuToggle.contains(target);

        if (!clickedInsideMenu && !clickedToggle) {
            mobileMenu.classList.remove('active');
            menuToggle.classList.remove('open');
        }
    });

    // Prevent clicks inside the menu from bubbling up and immediately closing it
    mobileMenu.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    // Close the mobile menu when clicking any nav link inside it and mark link as active
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // close the panel and update toggle state first
            mobileMenu.classList.remove('active');
            menuToggle.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
            // then navigate explicitly to ensure the tap always works (guards against other handlers)
            const href = link.getAttribute('href');
            if (href && href !== '#' && href.trim() !== '') {
                e.preventDefault();
                // use location.assign so history behaves normally
                window.location.assign(href);
            }
        });
    });

    // Highlight the current page link in both desktop and mobile navs
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const allNavLinks = document.querySelectorAll('.nav-desktop a, .nav-mobile a');
    allNavLinks.forEach(a => {
        // normalize href to file name only
        const href = a.getAttribute('href');
        if (!href) return;
        const linkTarget = href.split('/').pop();
        if (linkTarget === currentPath) {
            a.classList.add('active');
        } else {
            a.classList.remove('active');
        }
    });

    // Reload the page when the header logo is clicked
    const logo = document.querySelector('.logo');
    if (logo) {
        // make it obvious it's clickable
        logo.style.cursor = 'pointer';
        // navigate to homepage when clicked (works across pages)
        logo.addEventListener('click', (e) => {
            e.preventDefault && e.preventDefault();
            window.location.assign('index.html');
        });
        // make logo keyboard-accessible (Enter key)
        logo.setAttribute('tabindex', '0');
        logo.setAttribute('role', 'link');
        logo.setAttribute('aria-label', 'Go to homepage');
        logo.addEventListener('keydown', (ev) => {
            if (ev.key === 'Enter' || ev.key === ' ') {
                ev.preventDefault();
                window.location.assign('index.html');
            }
        });
    }
});