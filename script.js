/* ============================================================
   YES.MY LANDING PAGE — INTERACTIONS & ANIMATIONS
   Warm palette version
   ============================================================ */

'use strict';

// ---- PROMO TICKER AUTO-HIDE --------------------------------
(function () {
    const ticker = document.getElementById('promo-ticker');
    const navbar = document.getElementById('navbar');
    let tickerVisible = true;

    window.addEventListener('scroll', function () {
        const currentScrollY = window.scrollY;

        if (currentScrollY > 60 && tickerVisible) {
            ticker.classList.remove('visible');
            navbar.classList.add('ticker-hidden');
            tickerVisible = false;
        } else if (currentScrollY < 30 && !tickerVisible) {
            ticker.classList.add('visible');
            navbar.classList.remove('ticker-hidden');
            tickerVisible = true;
        }
    }, { passive: true });
})();

// ---- NAVBAR SCROLL BEHAVIOR --------------------------------
(function () {
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, { passive: true });
})();

// ---- MOBILE NAV --------------------------------------------
(function () {
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobile-nav');
    const closeBtn = document.getElementById('mobile-nav-close');

    function openNav() {
        mobileNav.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeNav() {
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
    }

    if (hamburger) hamburger.addEventListener('click', openNav);
    if (closeBtn) closeBtn.addEventListener('click', closeNav);

    mobileNav.addEventListener('click', function (e) {
        if (e.target === mobileNav) closeNav();
    });

    mobileNav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', closeNav);
    });
})();

// ---- PARTICLE CANVAS (WARM PALETTE) -------------------------
(function () {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animFrame;
    let W, H;

    // Warm color palette for particles
    const warmColors = ['#FF0084', '#FFB5A0', '#FF8FA3', '#FFCAB1', '#FF6B6B'];

    function resize() {
        W = canvas.width = canvas.offsetWidth;
        H = canvas.height = canvas.offsetHeight;
    }

    function createParticle() {
        return {
            x: Math.random() * W,
            y: Math.random() * H,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            r: Math.random() * 2.5 + 0.5,
            alpha: Math.random() * 0.3 + 0.05,
            color: warmColors[Math.floor(Math.random() * warmColors.length)],
        };
    }

    function initParticles(n) {
        particles = [];
        for (let i = 0; i < n; i++) particles.push(createParticle());
    }

    function drawParticles() {
        ctx.clearRect(0, 0, W, H);

        particles.forEach(function (p) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.alpha;
            ctx.fill();
            ctx.globalAlpha = 1;

            p.x += p.vx;
            p.y += p.vy;

            if (p.x < -10) p.x = W + 10;
            if (p.x > W + 10) p.x = -10;
            if (p.y < -10) p.y = H + 10;
            if (p.y > H + 10) p.y = -10;
        });

        // Warm-toned connections
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 110) {
                    ctx.beginPath();
                    ctx.strokeStyle = 'rgba(255,0,132,' + (0.04 * (1 - dist / 110)) + ')';
                    ctx.lineWidth = 0.4;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }

        animFrame = requestAnimationFrame(drawParticles);
    }

    const heroObs = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
            resize();
            initParticles(45);
            drawParticles();
        } else {
            cancelAnimationFrame(animFrame);
            ctx.clearRect(0, 0, W, H);
        }
    }, { threshold: 0.1 });

    heroObs.observe(document.getElementById('hero'));

    window.addEventListener('resize', function () {
        resize();
        initParticles(45);
    }, { passive: true });
})();

// ---- SCROLL REVEAL -----------------------------------------
(function () {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px',
    });

    reveals.forEach(function (el) { observer.observe(el); });
})();

// ---- SPEED COUNTER (BROADBAND) -----------------------------
(function () {
    const speedEl = document.getElementById('speed-counter');
    if (!speedEl) return;

    let animated = false;

    function animateSpeed() {
        if (animated) return;
        animated = true;

        const target = 1000;
        const duration = 2200;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);
            speedEl.textContent = current + '+';

            if (progress < 1) requestAnimationFrame(update);
            else speedEl.textContent = '1000+';
        }

        requestAnimationFrame(update);
    }

    const obs = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) animateSpeed();
    }, { threshold: 0.5 });

    const broadband = document.getElementById('broadband');
    if (broadband) obs.observe(broadband);
})();

// ---- PLAN TOGGLE -------------------------------------------
function switchPlan(type) {
    const section = document.getElementById('plans-section');
    const postpaidBtn = document.getElementById('toggle-postpaid');
    const prepaidBtn = document.getElementById('toggle-prepaid');
    const prepaidPlans = section.querySelector('.prepaid-plans');
    const postpaidPlans = section.querySelector('.postpaid-plans');

    if (type === 'postpaid') {
        postpaidBtn.classList.add('active');
        prepaidBtn.classList.remove('active');
        postpaidPlans.style.display = 'grid';
        prepaidPlans.style.display = 'none';
    } else {
        prepaidBtn.classList.add('active');
        postpaidBtn.classList.remove('active');
        prepaidPlans.style.display = 'grid';
        postpaidPlans.style.display = 'none';
    }
}

// ---- SMOOTH SCROLL FOR ANCHOR LINKS ------------------------
(function () {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function (e) {
            const target = document.querySelector(a.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
})();

// ---- BB CARD HOVER -----------------------------------------
(function () {
    document.querySelectorAll('.bb-card').forEach(function (card) {
        card.addEventListener('mouseenter', function () {
            card.style.paddingLeft = '36px';
        });
        card.addEventListener('mouseleave', function () {
            card.style.paddingLeft = '';
        });
    });
})();

// ---- HERO PARALLAX ----------------------------------------
(function () {
    const heroGlow1 = document.querySelector('.hero-glow-1');

    window.addEventListener('scroll', function () {
        const scrollY = window.scrollY;
        if (scrollY < window.innerHeight) {
            if (heroGlow1) heroGlow1.style.transform = 'translateY(calc(-50% + ' + scrollY * -0.1 + 'px))';
        }
    }, { passive: true });
})();

// ---- DEVICE CARD TOUCH SWIPE HINT -------------------------
(function () {
    const scrollWrap = document.querySelector('.devices-scroll-wrap');
    if (!scrollWrap) return;

    setTimeout(function () {
        scrollWrap.scrollTo({ left: 60, behavior: 'smooth' });
        setTimeout(function () {
            scrollWrap.scrollTo({ left: 0, behavior: 'smooth' });
        }, 800);
    }, 1500);
})();

console.log('%c Yes.my ✨', 'background:linear-gradient(135deg,#FF0084,#FFCAB1);color:#fff;font-size:16px;font-weight:bold;padding:8px 20px;border-radius:8px;');
console.log('%c Uncap Yourself.', 'color:#FF0084;font-size:13px;');
