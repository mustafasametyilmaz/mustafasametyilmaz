document.addEventListener('DOMContentLoaded', () => {
    
    // 1. ÖZEL İMLEÇ (Custom Cursor)
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', e => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // 2. GELİŞMİŞ DAKTİLO EFEKTİ (Typewriter)
    const typewriterElement = document.getElementById("typewriter");
    const phrases = [
        "SÜREKLİ İYİLEŞTİRME VE TEKNİK MÜKEMMELİYET.",
        "PLC & OTOMASYON ÇÖZÜMLERİ.",
        "ENDÜSTRİYEL VERİ İZLEME VE ANALİZ.",
        "KAIZEN FELSEFESİ İLE VERİMLİLİK."
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typeSpeed = 2000;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }
    type();

    // 3. NAVBAR SCROLL EFEKTİ
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = "rgba(0, 0, 0, 0.95)";
            nav.style.padding = "15px 50px";
        } else {
            nav.style.background = "rgba(0, 0, 0, 0.9)";
            nav.style.padding = "30px 50px";
        }
    });

    // 4. SCROLL REVEAL (Kaydırdıkça Belirme)
    const revealElements = document.querySelectorAll('.section-container, .m-project-card, .phi-box, .skill-category');
    
    const revealOnScroll = () => {
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            if (elementTop < windowHeight - 100) {
                el.classList.add('reveal-active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // 5. FORM GÖNDERME
    const contactForm = document.querySelector('.minimal-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Mesajınız iletildi, Mustafa Samet Yılmaz en kısa sürede sizinle iletişime geçecek.");
            contactForm.reset();
        });
    }
});