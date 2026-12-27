document.getElementById('year').textContent = new Date().getFullYear();
// open a case study when its link is used
const openCase = hash => { const el = hash && document.getElementById(hash.slice(1)); if (el && el.matches('details')) el.open = true; };
document.querySelectorAll('a[href^="#case-"]').forEach(a => a.addEventListener('click', () => openCase(a.hash)));
openCase(location.hash);

const EMAIL = ""; // put your email address between the quotes

// image fallback
document.querySelectorAll('.shot img').forEach(img => {
    const fail = () => { img.parentElement.textContent = img.dataset.fallback || 'Image not available: ' + img.alt; };
    img.addEventListener('error', fail);
    if (img.complete && !img.naturalWidth) fail();
});

// project filters
document.querySelectorAll('.filters button').forEach(btn => btn.addEventListener('click', () => {
    let shown = 0;
    document.querySelectorAll('.filters button').forEach(b => b.setAttribute('aria-pressed', b === btn));
    document.querySelectorAll('.project').forEach(p => {
        p.hidden = btn.dataset.f !== 'all' && !p.dataset.cat.split(' ').includes(btn.dataset.f);
        if (!p.hidden) shown++;
    });
    document.getElementById('none').hidden = shown > 0;
}));

// show the resume link only if the PDF exists
fetch('documents/resume.pdf', { method: 'HEAD' }).then(r => {
    if (!r.ok) return;
    document.getElementById('resume').hidden = false;
    document.querySelector('.resume-note').hidden = true;
}).catch(() => {});

// contact form
if (EMAIL) document.getElementById('mail').innerHTML = `<a href="mailto:${EMAIL}">${EMAIL}</a>`;
document.getElementById('contact-form').addEventListener('submit', e => {
    e.preventDefault();
    let bad = null;
    e.target.querySelectorAll('input, textarea').forEach(f => {
        const v = f.value.trim();
        const msg = !v ? 'This field is required.' : f.id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Enter a valid email address.' : '';
        document.getElementById(f.id + '-err').textContent = msg;
        f.setAttribute('aria-invalid', !!msg);
        if (msg && !bad) bad = f;
    });
    const status = document.getElementById('status');
    if (bad) { status.textContent = 'Please correct the fields above.'; bad.focus(); return; }
    status.textContent = 'Your entries are valid, but this demo has not sent them.';
    if (EMAIL) {
        const val = id => encodeURIComponent(document.getElementById(id).value);
        status.textContent = 'Opening your email app. The message is sent only when you send it there.';
        location.href = `mailto:${EMAIL}?subject=${val('subject')}&body=${val('message')}%0A%0AFrom: ${val('name')} (${val('email')})`;
    }
});

// close mobile menu with Escape
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.querySelector('.navbar.nav-toggle')) document.getElementById('menu').click();
});

$(document).ready(function(){

    $('#menu').click(function(){
        $(this).attr('aria-expanded', !$('.navbar').hasClass('nav-toggle'));
        $(this).toggleClass('fa-times');
        $('.navbar').toggleClass('nav-toggle');
    });

    $(window).on('scroll load',function(){
        $('#menu').removeClass('fa-times');
        $('.navbar').removeClass('nav-toggle');

        if(window.scrollY > 60){
            document.querySelector('#scroll-top').classList.add('active');
        } else {
            document.querySelector('#scroll-top').classList.remove('active');
        }

        // scroll spy
        $('section').each(function(){
            let height = $(this).height();
            let offset = $(this).offset().top - 200;
            let top = $(window).scrollTop();
            let id = $(this).attr('id');

            if(top > offset && top < offset + height){
                $('.navbar ul li a').removeClass('active');
                $('.navbar').find(`[href="#${id}"]`).addClass('active');
            }
        });
    });

    // smooth scrolling
    $('a[href*="#"]').on('click', function(e){
        e.preventDefault();
        $('html, body').animate({
            scrollTop: $($(this).attr('href')).offset().top - $('header').outerHeight(),
        }, 500, 'linear');
    });
});

document.addEventListener('visibilitychange', function(){
    if(document.visibilityState === "visible"){
        document.title = "Portfolio | Musfira Asim";
    } else {
        document.title = "Come Back To Portfolio";
    }
});

// typed.js effect
var typed = new Typed(".typing-text", {
    strings: ["Data Science", "Data Analytics", "Machine Learning", "Data Visualization"],
    loop: true,
    typeSpeed: 50,
    backSpeed: 25,
    backDelay: 500,
});

// particles.js config
particlesJS('particles-js', {
    "particles": {
        "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
        "color": { "value": "#0f766e" },
        "shape": { "type": "circle", "stroke": { "width": 0, "color": "#000000" } },
        "opacity": { "value": 0.5, "random": false },
        "size": { "value": 5, "random": true },
        "line_linked": { "enable": true, "distance": 150, "color": "#000000", "opacity": 0.4, "width": 1 },
        "move": { "enable": true, "speed": 6, "direction": "none", "random": false, "straight": false, "out_mode": "out" }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": {
            "onhover": { "enable": true, "mode": "repulse" },
            "onclick": { "enable": true, "mode": "push" },
            "resize": true
        },
        "modes": {
            "repulse": { "distance": 200 },
            "push": { "particles_nb": 4 }
        }
    },
    "retina_detect": true
});

// ScrollReveal animations
const srtop = ScrollReveal({
    origin: 'top',
    distance: '80px',
    duration: 1000,
    reset: true
});

srtop.reveal('.home .content h3',  {delay: 200});
srtop.reveal('.home .content p',   {delay: 200});
srtop.reveal('.home .content .btn',{delay: 200});
srtop.reveal('.home .github',      {interval: 800});

