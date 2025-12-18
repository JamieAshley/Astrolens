const starsContainer = document.getElementById("stars");
const COUNT = 200;

for (let i = 0; i < COUNT; i++) {
    const s = document.createElement("div");
    s.classList.add("star");
    s.style.top = Math.random() * 100 + "%";
    s.style.left = Math.random() * 100 + "%";
    s.style.animationDelay = Math.random() * 2 + "s";
    s.style.animationDuration = (1.2 + Math.random() * 2) + "s";
    starsContainer.appendChild(s);
}

const panel = document.getElementById("panel");

setTimeout(() => {
    panel.classList.add("show");
}, 100);

setTimeout(() => {
    panel.classList.add("hide");
}, 3500);

const hero = document.getElementById("hero");

setTimeout(() => {
    document.body.style.overflowY = "auto";
    hero.classList.add("visible");
}, 4000);

const heroContent = document.querySelectorAll('.topbar, .hero-text, .solar-system');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    hero.style.backgroundPositionY = `${scrollY * 0.5}px`;

    const opacity = 1 - Math.min(scrollY / (window.innerHeight * 0.6), 1);
    heroContent.forEach(el => {
        el.style.opacity = opacity;
    });
});

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

function setActiveLink() {
    let current = '';
    const scrollPosition = window.scrollY + window.innerHeight / 3;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {

        navLinks.forEach(l => l.classList.remove('active'));
        
        this.classList.add('active');
    });
});

window.addEventListener('scroll', setActiveLink);

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
  entry.target.classList.add('is-visible');
} else {
  entry.target.classList.remove('is-visible');
}
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

const planetRows = document.querySelectorAll('.planet-row');
const planetsSection = document.getElementById('all-planets');

window.addEventListener('scroll', () => {

    if (!planetsSection) return;

    const sectionTop = planetsSection.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    planetRows.forEach((row, index) => {
        const triggerPoint = windowHeight - (index * 150);

        if (sectionTop < triggerPoint) {
            
            let progress = (sectionTop - (windowHeight / 2) + (index * 100)) / 10;
            
            if (progress < 0) progress = 0;
 
            let translateX = -Math.max(0, progress * 5); 

            let offset = Math.max(0, (sectionTop - windowHeight + 400 + (index * 200)));
      
            row.style.transform = `translateX(-${offset * 0.5}px)`;
            row.style.opacity = Math.min(1, 1 - (offset / 500));
        }
    });
});

const planetCards = document.querySelectorAll('.planet-card');
const planetFullBg = document.getElementById('planetFullBg');

planetCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        const imgSrc = card.getAttribute('data-img');
        

        planetFullBg.style.backgroundImage = `url('${imgSrc}')`;
        planetFullBg.classList.add('active');
        

    });

    card.addEventListener('mouseleave', () => {

        planetFullBg.classList.remove('active');
        
    });
});
const stackContainer = document.getElementById('phenomenaStack');
const pCards = document.querySelectorAll('.phenom-card');
const READ_TIME = 5000; 

function launchPhenomena() {
    pCards.forEach((card, i) => {
        setTimeout(() => {
            card.classList.add('active');

            if (i === pCards.length - 1) {
                setTimeout(() => {
                    stackContainer.classList.add('staircase');
                }, READ_TIME);
            }
        }, i * READ_TIME); 
    });
}

const phenoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            launchPhenomena();
            phenoObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.6 });

phenoObserver.observe(document.getElementById('phenomenes'));

const collageContainer = document.getElementById('discoveryCollage');
const discoveryImages = document.querySelectorAll('.discovery-image');
const discoveryTitle = document.getElementById('discoveryTitle');
const discoveryText = document.getElementById('discoveryText');

discoveryImages.forEach(image => {
    image.addEventListener('click', function() {
 
        collageContainer.classList.add('has-active');

        discoveryImages.forEach(img => img.classList.remove('active'));
      
        this.classList.add('active');

        const newTitle = this.dataset.title;
        const newText = this.dataset.text;

        discoveryTitle.style.opacity = 0;
        discoveryText.style.opacity = 0;
        
        setTimeout(() => {
            discoveryTitle.textContent = newTitle;
            discoveryText.textContent = newText;
            discoveryTitle.style.opacity = 1;
            discoveryText.style.opacity = 1;
        }, 300); 
    });
});
const eventsSection = document.getElementById('actualites-futur');
const conclusionSection = document.getElementById('conclusion');

const genericObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
        } else {
            entry.target.classList.remove('is-visible'); 
        }
    });
}, { threshold: 0.3 }); 

if (eventsSection) genericObserver.observe(eventsSection);
if (conclusionSection) genericObserver.observe(conclusionSection);