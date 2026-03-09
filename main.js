

// ========== Mobile Menu Toggle ==========
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ========== Highlight Active Page ==========
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-menu a').forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage) {
        link.classList.add('active');
    }
});

// ========== Smooth Scroll for Anchor Links ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== Alert for Map Buttons ==========
document.querySelectorAll('.btn-map').forEach(btn => {
    btn.addEventListener('click', () => {
        alert('📍 سيتم تفعيل خدمة الخريطة قريباً');
    });
});

// ========== إضافة: زر العودة للأعلى ==========
const createBackToTop = () => {
    // إذا كان الزر موجود مسبقاً لا نضيفه
    if (document.querySelector('.back-to-top')) return;
    
    const btn = document.createElement('button');
    btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    btn.classList.add('back-to-top');
    btn.setAttribute('aria-label', 'العودة للأعلى');
    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            btn.classList.add('show');
        } else {
            btn.classList.remove('show');
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ 
            top: 0, 
            behavior: 'smooth' 
        });
    });
};

// استدعاء الدالة بعد تحميل الصفحة
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createBackToTop);
} else {
    createBackToTop();
}

// ========== إضافة: تأثير ظهور العناصر عند التمرير ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target); // مرة واحدة فقط
        }
    });
}, observerOptions);

// العناصر التي نريد تطبيق التأثير عليها
document.querySelectorAll(
    '.room-card, .package-card, .quick-item, .contact-card, .location-card, .place-item, .price-row, .tag'
).forEach(el => {
    if (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    }
});

// ========== إضافة: معالجة أخطاء الصور ==========
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        this.src = 'https://via.placeholder.com/300x200?text=Loving+Home';
        this.alt = 'الصورة غير متوفرة';
    });
});

// ========== إضافة: تحديث سنة الحقوق تلقائياً ==========
document.querySelectorAll('.footer p').forEach(el => {
    const year = new Date().getFullYear();
    el.innerHTML = el.innerHTML.replace('2026', year);
});

// ========== إضافة: تأثير الشريط العلوي عند التمرير ==========
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(3, 105, 161, 0.95)';
            navbar.style.backdropFilter = 'blur(15px)';
            navbar.style.boxShadow = '0 10px 40px rgba(3, 105, 161, 0.4)';
        } else {
            navbar.style.background = 'rgba(3, 105, 161, 0.85)';
            navbar.style.backdropFilter = 'blur(12px)';
            navbar.style.boxShadow = '0 10px 30px rgba(3, 105, 161, 0.3)';
        }
    }
});

// ========== إضافة: منع النقر المتكرر على الأزرار ==========
let clickTimer = null;
document.querySelectorAll('.btn, .btn-shine, .btn-map').forEach(btn => {
    btn.addEventListener('click', (e) => {
        if (clickTimer) {
            e.preventDefault();
            return;
        }
        clickTimer = setTimeout(() => {
            clickTimer = null;
        }, 1000);
    });
});

// ========== إضافة: تحميل الصفحة بتأثير Fade In ==========
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';

// ========== إضافة: رسالة ترحيب في الكونسول ==========
console.log('🐾 Loving Home - موقع فندق الكلاب');
console.log('🎨 تصميم إبداعي بألوان سماوية');
console.log('🚀 تم التطوير بواسطة AI');
