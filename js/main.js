document.addEventListener("DOMContentLoaded", () => {
  // Ensure config is loaded
  const data = window.PORTFOLIO_CONFIG;
  if (!data) {
    console.error("Portfolio data configuration (config.js) not found.");
    return;
  }

  // --- INITIALIZE PORTFOLIO ELEMENTS ---
  initTheme();
  renderHero(data.profile);
  renderAbout(data.profile, data.education);
  renderSkills(data.skills);
  renderProjects(data.projects);
  renderCertifications(data.certifications);
  renderVolunteering(data.volunteering);
  renderContactAndReferences(data.profile, data.references);
  
  // --- LISTENERS & ANIMATIONS ---
  setupMobileMenu();
  setupProjectsFilter();
  setupScrollReveal();
  initParticleBackground();
  setupContactForm();
  setupCustomCursor();
  setupScrollProgress();
  initInteractiveBubbles();
});

// --- THEME STATE MANAGEMENT ---
function initTheme() {
  const themeToggle = document.getElementById("theme-toggle");
  const currentTheme = localStorage.getItem("theme") || "dark";
  
  document.documentElement.setAttribute("data-theme", currentTheme);
  updateThemeIcon(currentTheme);

  themeToggle.addEventListener("click", () => {
    let theme = document.documentElement.getAttribute("data-theme");
    let newTheme = theme === "dark" ? "light" : "dark";
    
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateThemeIcon(newTheme);
    
    // Refresh canvas colors if active
    if (window.resizeCanvas) {
      window.resizeCanvas();
    }
  });
}

function updateThemeIcon(theme) {
  const icon = document.querySelector("#theme-toggle i");
  if (icon) {
    icon.className = theme === "light" ? "fas fa-moon" : "fas fa-sun";
  }
}

// --- RENDER HERO SECTION ---
function renderHero(profile) {
  // Populate static fields
  document.getElementById("hero-name").textContent = profile.name;
  
  const heroDescEl = document.getElementById("hero-desc");
  if (heroDescEl) {
    heroDescEl.textContent = profile.heroDesc;
  }
  
  const profileImg = document.getElementById("hero-profile-img");
  if (profileImg && profile.profileImage) {
    profileImg.src = profile.profileImage;
  }
  
  // Typing Effect
  const typingSpan = document.querySelector(".hero-typing span");
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  
  function type() {
    const currentWord = profile.subtitles[wordIndex];
    if (isDeleting) {
      typingSpan.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingSpan.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }
    
    let typeSpeed = isDeleting ? 40 : 80;
    
    if (!isDeleting && charIndex === currentWord.length) {
      typeSpeed = 2000; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % profile.subtitles.length;
      typeSpeed = 500; // Pause before typing next word
    }
    
    setTimeout(type, typeSpeed);
  }
  
  if (typingSpan && profile.subtitles.length > 0) {
    type();
  }

  // Populate Hero Cover Contact Links (LinkedIn and Gmail)
  const heroCoverContact = document.getElementById("hero-cover-contact");
  if (heroCoverContact) {
    heroCoverContact.innerHTML = `
      <a href="${profile.linkedin}" target="_blank" class="hero-cover-link" aria-label="LinkedIn Profile">
        <i class="fab fa-linkedin"></i>
        <span>LinkedIn</span>
      </a>
      <a href="mailto:${profile.email}" class="hero-cover-link" aria-label="Email Address">
        <i class="fas fa-envelope"></i>
        <span>${profile.email}</span>
      </a>
    `;
  }
}

// --- RENDER ABOUT & EDUCATION ---
function renderAbout(profile, education) {
  document.getElementById("about-text").textContent = profile.aboutText;
  
  // Populate stats values (can be customized further)
  document.getElementById("stat-projects").textContent = `${window.PORTFOLIO_CONFIG.projects.length}+`;
  document.getElementById("stat-certs").textContent = `${window.PORTFOLIO_CONFIG.certifications.length}`;
  document.getElementById("stat-experience").textContent = "3+"; // Volunteering roles count
  
  const eduContainer = document.getElementById("education-timeline");
  eduContainer.innerHTML = education.map(edu => {
    const logoHtml = edu.logo ? `<img class="timeline-logo" src="${edu.logo}" alt="${edu.institution}">` : '';
    return `
      <div class="timeline-item reveal">
        <div class="timeline-date">${edu.period}</div>
        <div class="timeline-header">
          ${logoHtml}
          <div class="timeline-header-text">
            <h3 class="timeline-title">${edu.degree}</h3>
            <div class="timeline-inst">${edu.institution}</div>
          </div>
        </div>
        <p class="timeline-desc">${edu.description}</p>
      </div>
    `;
  }).join("");
}

// --- RENDER SKILLS ---
function renderSkills(skillsData) {
  const categories = [
    { id: "skills-languages", list: skillsData.languages },
    { id: "skills-tools", list: skillsData.tools },
    { id: "skills-domains", list: skillsData.domains }
  ];
  
  categories.forEach(cat => {
    const el = document.getElementById(cat.id);
    if (el) {
      el.innerHTML = cat.list.map(skill => `
        <span class="skill-tag">${skill}</span>
      `).join("");
    }
  });
}

// --- RENDER PROJECTS ---
function renderProjects(projects) {
  const container = document.getElementById("projects-container");
  if (!container) return;
  
  container.innerHTML = projects.map(proj => {
    const techTags = proj.tech.map(t => `<span class="tech-tag">${t}</span>`).join("");
    return `
      <div class="project-card glass-card reveal" data-category="${proj.category}">
        <div class="project-img-wrapper">
          <img class="project-img" src="${proj.image}" alt="${proj.title}" onerror="this.src='https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60'">
        </div>
        <div class="project-content">
          <div class="project-tech">${techTags}</div>
          <h3 class="project-title">${proj.title}</h3>
          <p class="project-desc">${proj.desc}</p>
          <div class="project-links">
            <a href="#" class="project-link"><i class="fab fa-github"></i> Source</a>
            <a href="#" class="project-link"><i class="fas fa-external-link-alt"></i> Demo</a>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// --- RENDER CERTIFICATIONS ---
function renderCertifications(certs) {
  const container = document.getElementById("certifications-container");
  if (!container) return;
  
  container.innerHTML = certs.map(cert => `
    <div class="cert-card glass-card reveal">
      <div class="cert-icon">
        <i class="fas fa-certificate"></i>
      </div>
      <h3 class="cert-title">${cert.title}</h3>
      <div class="cert-issuer">${cert.issuer}</div>
      <p class="cert-desc">${cert.desc}</p>
    </div>
  `).join("");
}

// --- RENDER VOLUNTEERING ---
function renderVolunteering(volunteering) {
  const container = document.getElementById("volunteering-container");
  if (!container) return;
  
  container.innerHTML = volunteering.map(vol => `
    <div class="volunteer-card glass-card reveal">
      <div class="volunteer-badge">
        <i class="fas fa-users"></i>
      </div>
      <div class="volunteer-details">
        <h3>${vol.role}</h3>
        <div class="volunteer-org">${vol.organization}</div>
        <p class="volunteer-desc">${vol.desc}</p>
      </div>
    </div>
  `).join("");
}

// --- RENDER CONTACT & REFERENCES ---
function renderContactAndReferences(profile, references) {
  const emailEl = document.getElementById("contact-email");
  if (emailEl) emailEl.textContent = profile.email;
  
  const emailLinkEl = document.getElementById("contact-email-link");
  if (emailLinkEl) emailLinkEl.href = `mailto:${profile.email}`;
  
  const phoneEl = document.getElementById("contact-phone");
  if (phoneEl) phoneEl.textContent = profile.phone;
  
  const phoneLinkEl = document.getElementById("contact-phone-link");
  if (phoneLinkEl) phoneLinkEl.href = `tel:${profile.phone.replace(/\s+/g, "")}`;
  
  const addressEl = document.getElementById("contact-address");
  if (addressEl) addressEl.textContent = profile.address;
  
  // Footer Social links
  const footerLinkedin = document.getElementById("footer-linkedin");
  if (footerLinkedin) footerLinkedin.href = profile.linkedin;
  const footerEmail = document.getElementById("footer-email");
  if (footerEmail) footerEmail.href = `mailto:${profile.email}`;
  
  // Reference Cards
  const refContainer = document.getElementById("references-container");
  if (refContainer) {
    refContainer.innerHTML = references.map(ref => `
      <div class="reference-card glass-card reveal">
        <div class="ref-header">Academic Reference</div>
        <div class="ref-name">${ref.name}</div>
        <div class="ref-title">${ref.title}, ${ref.department}</div>
        <div class="ref-title">${ref.institution}</div>
        <div class="ref-contact">
          <div><i class="fas fa-envelope"></i> <a href="mailto:${ref.email}">${ref.email}</a></div>
          <div><i class="fas fa-phone"></i> ${ref.phone}</div>
        </div>
      </div>
    `).join("");
  }
}

// --- PROJECTS FILTER LOGIC ---
function setupProjectsFilter() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // Toggle Active button
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const filterValue = btn.getAttribute("data-filter");
      
      cards.forEach(card => {
        const category = card.getAttribute("data-category");
        if (filterValue === "all") {
          card.style.display = "flex";
        } else if (category.includes(filterValue)) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

// --- MOBILE MENU ---
function setupMobileMenu() {
  const menuBtn = document.getElementById("mobile-menu-toggle");
  const navLinks = document.getElementById("nav-menu");
  
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("mobile-active");
      const icon = menuBtn.querySelector("i");
      if (icon) {
        icon.className = navLinks.classList.contains("mobile-active") ? "fas fa-times" : "fas fa-bars";
      }
    });

    // Close menu when links are clicked
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("mobile-active");
        const icon = menuBtn.querySelector("i");
        if (icon) icon.className = "fas fa-bars";
      });
    });
  }
}

// --- SCROLL REVEAL ANIMATION ---
function setupScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        // Keep observing or unobserve if we want it to animate only once:
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });
  
  reveals.forEach(rev => observer.observe(rev));

  // Active Link Highlighter on Scroll
  const sections = document.querySelectorAll("section");
  const navItems = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(sec => {
      const sectionTop = sec.offsetTop;
      const sectionHeight = sec.clientHeight;
      if (pageYOffset >= (sectionTop - 200)) {
        current = sec.getAttribute("id");
      }
    });

    navItems.forEach(item => {
      item.classList.remove("active");
      if (item.getAttribute("href").substring(1) === current) {
        item.classList.add("active");
      }
    });
  });
}

// --- DYNAMIC INTERACTIVE PARTICLE BACKGROUND ---
function initParticleBackground() {
  const canvas = document.getElementById("particle-canvas");
  if (!canvas) return;
  
  const ctx = canvas.getContext("2d");
  let particles = [];
  let mouse = { x: null, y: null, radius: 150 };
  
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
  });
  
  window.addEventListener("mouseout", () => {
    mouse.x = null;
    mouse.y = null;
  });

  window.resizeCanvas = function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
  };
  
  window.addEventListener("resize", window.resizeCanvas);
  window.resizeCanvas();

  class Particle {
    constructor(x, y, dirX, dirY, size, color) {
      this.x = x;
      this.y = y;
      this.dirX = dirX;
      this.dirY = dirY;
      this.size = size;
      this.color = color;
    }
    
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
    
    update() {
      // Boundary collision check
      if (this.x > canvas.width || this.x < 0) {
        this.dirX = -this.dirX;
      }
      if (this.y > canvas.height || this.y < 0) {
        this.dirY = -this.dirY;
      }
      
      // Mouse interaction
      let dx = mouse.x - this.x;
      let dy = mouse.y - this.y;
      let dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist < mouse.radius) {
        if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
          this.x += 2;
        }
        if (mouse.x > this.x && this.x > this.size * 10) {
          this.x -= 2;
        }
        if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
          this.y += 2;
        }
        if (mouse.y > this.y && this.y > this.size * 10) {
          this.y -= 2;
        }
      }
      
      this.x += this.dirX;
      this.y += this.dirY;
      this.draw();
    }
  }

  function initParticles() {
    particles = [];
    let numParticles = (canvas.width * canvas.height) / 14000;
    numParticles = Math.min(Math.max(numParticles, 30), 100); // Bounds check
    
    // Resolve dynamic colors based on theme
    const theme = document.documentElement.getAttribute("data-theme");
    const color = theme === "light" ? "rgba(108, 53, 222, 0.2)" : "rgba(124, 58, 237, 0.25)";
    
    for (let i = 0; i < numParticles; i++) {
      let size = (Math.random() * 2) + 1;
      let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
      let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
      let dirX = (Math.random() * 1) - 0.5;
      let dirY = (Math.random() * 1) - 0.5;
      
      particles.push(new Particle(x, y, dirX, dirY, size, color));
    }
  }

  function connect() {
    let opacity = 1;
    const theme = document.documentElement.getAttribute("data-theme");
    const r = theme === "light" ? 108 : 124;
    const g = theme === "light" ? 53 : 58;
    const b = theme === "light" ? 222 : 237;

    for (let a = 0; a < particles.length; a++) {
      for (let bIndex = a; bIndex < particles.length; bIndex++) {
        let dist = ((particles[a].x - particles[bIndex].x) * (particles[a].x - particles[bIndex].x))
                 + ((particles[a].y - particles[bIndex].y) * (particles[a].y - particles[bIndex].y));
        
        // Connect dots within threshold
        if (dist < (canvas.width / 9) * (canvas.height / 9)) {
          opacity = 1 - (dist / 15000);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${opacity * 0.15})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[bIndex].x, particles[bIndex].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
    }
    connect();
    requestAnimationFrame(animate);
  }

  animate();
}

// --- CONTACT FORM HANDLING ---
function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const name = document.getElementById("form-name").value.trim();
    const email = document.getElementById("form-email").value.trim();
    const subject = document.getElementById("form-subject").value.trim();
    const message = document.getElementById("form-message").value.trim();
    
    if (!name || !email || !message) {
      alert("Please fill in all required fields (Name, Email, Message).");
      return;
    }
    
    // Simulate successful submission (could easily be bound to Web3Forms/Formspree API)
    const btn = form.querySelector("button[type='submit']");
    const originalText = btn.innerHTML;
    
    btn.disabled = true;
    btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Sending...`;
    
    setTimeout(() => {
      btn.innerHTML = `<i class="fas fa-check"></i> Sent Successfully!`;
      btn.style.background = "linear-gradient(135deg, #2ecc71, #27ae60)";
      form.reset();
      
      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = originalText;
        btn.style.background = ""; // Restore original gradient
      }, 3000);
    }, 1500);
  });
}

// --- CUSTOM TRAILING CURSOR ---
function setupCustomCursor() {
  const dot = document.querySelector(".custom-cursor-dot");
  const outline = document.querySelector(".custom-cursor-outline");
  
  if (!dot || !outline) return;

  let mouseX = 0, mouseY = 0;
  let dotX = 0, dotY = 0;
  let outlineX = 0, outlineY = 0;
  
  const dotSpeed = 1; // Instant
  const outlineSpeed = 0.15; // Slow lag

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    dot.style.opacity = "1";
    outline.style.opacity = "1";
  });

  window.addEventListener("mouseleave", () => {
    dot.style.opacity = "0";
    outline.style.opacity = "0";
  });

  function animateCursor() {
    dotX += (mouseX - dotX) * dotSpeed;
    dotY += (mouseY - dotY) * dotSpeed;
    
    outlineX += (mouseX - outlineX) * outlineSpeed;
    outlineY += (mouseY - outlineY) * outlineSpeed;

    dot.style.left = `${dotX}px`;
    dot.style.top = `${dotY}px`;
    outline.style.left = `${outlineX}px`;
    outline.style.top = `${outlineY}px`;

    requestAnimationFrame(animateCursor);
  }

  animateCursor();

  // Add hover class on all interactive elements (dynamic delegation)
  document.addEventListener("mouseover", (e) => {
    const target = e.target.closest("a, button, .btn, .project-card, .filter-btn, .skill-tag, .theme-toggle-btn");
    if (target) {
      outline.classList.add("cursor-hover");
    }
  });
  
  document.addEventListener("mouseout", (e) => {
    const target = e.target.closest("a, button, .btn, .project-card, .filter-btn, .skill-tag, .theme-toggle-btn");
    if (target) {
      outline.classList.remove("cursor-hover");
    }
  });
}

// --- SCROLL PROGRESS INDICATOR ---
function setupScrollProgress() {
  const progressBar = document.getElementById("scroll-progress");
  if (!progressBar) return;

  window.addEventListener("scroll", () => {
    const windowScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (windowScroll / height) * 100;
    progressBar.style.width = scrolled + "%";
  });
}

// --- INTERACTIVE BUBBLE GENERATOR ---
function initInteractiveBubbles() {
  const container = document.body;
  
  // Click listener spawns a burst of 4-6 bubbles
  window.addEventListener("click", (e) => {
    // Avoid spawning bubbles when clicking navigation or form elements directly
    if (e.target.closest("header, input, textarea, button, .btn")) return;
    
    const count = Math.floor(Math.random() * 3) + 4;
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        createBubble(e.clientX, e.clientY);
      }, i * 60); // subtle cascading spawn delay
    }
  });

  // Subtle mouse movement trail (throttled to avoid rendering overhead)
  let lastSpawn = 0;
  window.addEventListener("mousemove", (e) => {
    const now = Date.now();
    if (now - lastSpawn > 180) { // limit bubble generation rate
      // 25% chance to spawn on move to keep it elegant and balanced
      if (Math.random() < 0.25) {
        createBubble(e.clientX, e.clientY);
        lastSpawn = now;
      }
    }
  });

  function createBubble(x, y) {
    const bubble = document.createElement("span");
    bubble.className = "interactive-bubble";
    
    // Random size between 12px and 38px
    const size = Math.random() * 26 + 12;
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    
    // Center it on spawn coordinates
    bubble.style.left = `${x - size / 2}px`;
    bubble.style.top = `${y - size / 2}px`;
    
    // Drift width (negative/positive offset) and rising distance
    const driftX = (Math.random() - 0.5) * 100;
    const riseY = -(Math.random() * 180 + 120);
    
    bubble.style.setProperty("--drift-x", `${driftX}px`);
    bubble.style.setProperty("--rise-y", `${riseY}px`);
    
    container.appendChild(bubble);
    
    // Garbage collect elements once animation finishes (1.5s)
    setTimeout(() => {
      bubble.remove();
    }, 1500);
  }
}
