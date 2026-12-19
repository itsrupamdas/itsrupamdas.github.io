// ==========================================================================
// Rupam Das - Digital Marketing Portfolio Script
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Live Local Time Widget (Bangladesh Time • UTC+6 for Global Recruiters) ---
    const clockElement = document.getElementById('live-clock');

    function updateClock() {
        if (!clockElement) return;
        const now = new Date();
        try {
            const bdTime = new Intl.DateTimeFormat('en-US', {
                timeZone: 'Asia/Dhaka',
                weekday: 'short',
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            }).format(now);
            clockElement.textContent = `BD Local Time (UTC+6): ${bdTime}`;
        } catch (err) {
            clockElement.textContent = `Local Time (UTC+6): ${now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
        }
    }

    updateClock();
    setInterval(updateClock, 15000);

    // --- 2. Active Nav Link on Scroll Spy ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav ul li a');

    if (sections.length && navLinks.length) {
        window.addEventListener('scroll', () => {
            let currentSectionId = '';
            const scrollPosition = window.scrollY + 140;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    currentSectionId = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }, { passive: true });
    }

    // --- 3. Social Media Audit Lead Form (Verified AJAX + Safe DOM + WhatsApp Fallback) ---
    const NOTIFICATION_EMAIL = 'mail.dasrupam@gmail.com';
    const auditForm = document.getElementById('social-audit-form');

    function appendSummaryLine(container, labelText, valueText) {
        const row = document.createElement('div');
        row.style.marginBottom = '4px';
        const strong = document.createElement('strong');
        strong.textContent = `${labelText}: `;
        const span = document.createElement('span');
        span.style.wordBreak = 'break-word';
        span.textContent = valueText;
        row.appendChild(strong);
        row.appendChild(span);
        container.appendChild(row);
    }

    if (auditForm) {
        auditForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const name = document.getElementById('audit-name').value.trim();
            const company = document.getElementById('audit-company') ? document.getElementById('audit-company').value.trim() : '';
            const contact = document.getElementById('audit-contact').value.trim();
            const email = document.getElementById('audit-email').value.trim();
            const page = document.getElementById('audit-page').value.trim();
            const submitBtn = document.getElementById('audit-submit-btn');
            const feedbackBox = document.getElementById('form-feedback');

            if (!name || !page || !contact || !email) return;

            if (feedbackBox) {
                feedbackBox.style.display = 'none';
                feedbackBox.className = 'form-feedback';
                feedbackBox.textContent = '';
            }

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting Request...';
            }

            const fullNameBrand = name + (company ? ` (${company})` : '');
            const chatMessage = `Hi Rupam, I requested a free social media audit.\n` +
                                `Name: ${fullNameBrand}\n` +
                                `Contact: ${contact}\n` +
                                `Email: ${email}\n` +
                                `Business Page / Web: ${page}`;
            const whatsappUrl = `https://wa.me/8801715999862?text=${encodeURIComponent(chatMessage)}`;

            let emailSent = false;
            try {
                const response = await fetch(`https://formsubmit.co/ajax/${NOTIFICATION_EMAIL}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        _subject: `New Audit Request: ${fullNameBrand}`,
                        _template: 'table',
                        _captcha: 'false',
                        'Name': fullNameBrand,
                        'Phone / WhatsApp': contact,
                        'Email Address': email,
                        'Business Social Media Page': page,
                        'Submitted At': new Date().toLocaleString()
                    })
                });
                if (response.ok) {
                    const data = await response.json().catch(() => ({}));
                    emailSent = data.success === 'true' || data.success === true || response.status === 200;
                }
            } catch (err) {
                console.warn('Audit email dispatch failed:', err);
            }

            if (!emailSent) {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Request Free Audit';
                }
                if (feedbackBox) {
                    feedbackBox.className = 'form-feedback error';
                    feedbackBox.textContent = 'Could not reach the email server right now. Please try again or ';
                    const waFallback = document.createElement('a');
                    waFallback.href = whatsappUrl;
                    waFallback.target = '_blank';
                    waFallback.rel = 'noopener noreferrer';
                    waFallback.textContent = 'send your audit request directly on WhatsApp';
                    feedbackBox.appendChild(waFallback);
                    feedbackBox.appendChild(document.createTextNode('.'));
                    feedbackBox.style.display = 'block';
                }
                return;
            }

            auditForm.style.display = 'none';

            const successCard = document.getElementById('audit-success-card');
            const successTitle = document.getElementById('success-title');
            const successSummary = document.getElementById('success-lead-summary');
            const whatsappBtn = document.getElementById('success-whatsapp-btn');
            const calendlyBtn = document.getElementById('success-calendly-btn');

            if (successTitle) {
                successTitle.textContent = `Thank You, ${name}! Your Audit Request is Received.`;
            }

            if (successSummary) {
                successSummary.textContent = '';
                appendSummaryLine(successSummary, 'Name', fullNameBrand);
                appendSummaryLine(successSummary, 'Contact', contact);
                appendSummaryLine(successSummary, 'Email', email);
                appendSummaryLine(successSummary, 'Business Page / Web', page);
            }

            if (whatsappBtn) {
                whatsappBtn.href = whatsappUrl;
            }

            if (calendlyBtn) {
                calendlyBtn.href = 'https://calendly.com/rupamdas/coffee-chat';
            }

            if (successCard) {
                successCard.style.display = 'block';
            }
        });
    }
});
