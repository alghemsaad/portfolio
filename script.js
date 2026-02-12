const cursor = document.getElementById('cursor');
const trail = document.getElementById('cursorTrail');
let mouseX = 0, mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX - 6 + 'px';
    cursor.style.top = mouseY - 6 + 'px';
    setTimeout(() => {
        trail.style.left = mouseX - 16 + 'px';
        trail.style.top = mouseY - 16 + 'px';
    }, 80);
});

document.querySelectorAll('a, button, .skill-category, .stat-card, .lang-card').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.style.transform = 'scale(2.5)');
    el.addEventListener('mouseleave', () => cursor.style.transform = 'scale(1)');
});

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 0.1 + 's';
    observer.observe(el);
});

// Contact form
const submitBtn = document.getElementById('cf-submit');
const statusEl  = document.getElementById('cf-status');

function showStatus(type, msg) {
    statusEl.className = 'form-status ' + type;
    statusEl.textContent = msg;
    setTimeout(() => { statusEl.style.display = 'none'; statusEl.className = 'form-status'; }, 5000);
}

submitBtn && submitBtn.addEventListener('click', () => {
    const name    = document.getElementById('cf-name').value.trim();
    const email   = document.getElementById('cf-email').value.trim();
    const subject = document.getElementById('cf-subject').value.trim();
    const message = document.getElementById('cf-message').value.trim();
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name)                return showStatus('error', '\u26a0 Please enter your name.');
    if (!emailRx.test(email)) return showStatus('error', '\u26a0 Please enter a valid email address.');
    if (!message)             return showStatus('error', '\u26a0 Please write a message.');

    const sub  = encodeURIComponent(subject || 'Portfolio contact from ' + name);
    const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
    window.location.href = 'mailto:alghem.saad.dev@gmail.com?subject=' + sub + '&body=' + body;

    showStatus('success', '\u2713 Opening your email client\u2026 message ready to send!');
    document.getElementById('cf-name').value    = '';
    document.getElementById('cf-email').value   = '';
    document.getElementById('cf-subject').value = '';
    document.getElementById('cf-message').value = '';
});

// Cursor scale on form inputs
document.querySelectorAll('.form-input, .form-textarea, .btn-submit').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.style.transform = 'scale(2.5)');
    el.addEventListener('mouseleave', () => cursor.style.transform = 'scale(1)');
});