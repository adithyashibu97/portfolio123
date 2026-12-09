/* ==========================================================================
   ADITHYA. — Interactive Portfolio Script
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Data (Editable Sample Content)
     ------------------------------------------------------------------------ */
  const SKILLS = [
    { icon: 'H5', name: 'HTML5', desc: 'Semantic markup, accessible document structure, and modern web standards.' },
    { icon: 'C3', name: 'CSS3', desc: 'Responsive layouts, Flexbox, Grid, glassmorphism, and fluid animations.' },
    { icon: 'JS', name: 'JavaScript', desc: 'Interactive DOM logic, ES6+ patterns, and asynchronous API integration.' },
    { icon: 'Re', name: 'React', desc: 'Component-driven UI architecture, hooks, and stateful web applications.' },
    { icon: 'TW', name: 'Tailwind CSS', desc: 'Utility-first styling for rapid, consistent, and responsive interfaces.' },
    { icon: 'Gt', name: 'Git', desc: 'Version control, branching workflows, and clean commit history.' },
    { icon: 'GH', name: 'GitHub', desc: 'Code hosting, collaboration, and open-source project management.' },
    { icon: 'VS', name: 'VS Code', desc: 'Primary code editor with extensions, debugging, and productivity workflows.' }
  ];

  const PROJECTS = [
    {
      title: 'Personal Portfolio Website',
      desc: 'Modern responsive portfolio featuring editorial typography, smooth scroll reveals, and interactive 3D visuals.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      category: 'web',
      gradient: 'linear-gradient(135deg, #0f172a 0%, #2997ff 100%)',
      featured: true
    },
    {
      title: 'Weather Dashboard',
      desc: 'Clean weather information interface with location search, forecast cards, and API integration.',
      tags: ['React', 'API Integration'],
      category: 'react',
      gradient: 'linear-gradient(135deg, #0c4a6e 0%, #00e5ff 100%)'
    },
    {
      title: 'Task Management App',
      desc: 'Productivity and task tracking interface with status filters, priorities, and local persistence.',
      tags: ['React', 'Tailwind CSS'],
      category: 'react',
      gradient: 'linear-gradient(135deg, #1e1b4b 0%, #3b82f6 100%)'
    },
    {
      title: 'E-Commerce UI',
      desc: 'Modern shopping interface with product cards, category browsing, and cart drawer concept.',
      tags: ['React', 'CSS'],
      category: 'react',
      gradient: 'linear-gradient(135deg, #172554 0%, #06b6d4 100%)'
    },
    {
      title: 'Music Player UI',
      desc: 'Interactive music player interface with playback controls, progress bar, and sleek glassmorphism.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      category: 'ui',
      gradient: 'linear-gradient(135deg, #09090b 0%, #2563eb 100%)'
    },
    {
      title: 'Calculator App',
      desc: 'Minimal calculator application with keyboard support and clean, responsive button grid.',
      tags: ['JavaScript', 'CSS'],
      category: 'ui',
      gradient: 'linear-gradient(135deg, #111827 0%, #0ea5e9 100%)'
    },
    {
      title: 'Travel Landing Page',
      desc: 'Visually engaging travel website concept with destination highlights and smooth transitions.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      category: 'web',
      gradient: 'linear-gradient(135deg, #082f49 0%, #38bdf8 100%)'
    },
    {
      title: 'Modern Dashboard',
      desc: 'Responsive analytics dashboard layout with metric cards, clean charts, and dark/light support.',
      tags: ['React', 'Tailwind CSS'],
      category: 'ui',
      gradient: 'linear-gradient(135deg, #0f172a 0%, #1d4ed8 100%)'
    }
  ];

  const JOURNEY = [
    { stage: 'Stage 01 (Sample)', title: 'Started exploring web development', desc: 'Discovered how websites work and got curious about building things for the web.' },
    { stage: 'Stage 02 (Sample)', title: 'Learned HTML and CSS', desc: 'Built foundational page structures, responsive layouts, and visual styling.' },
    { stage: 'Stage 03 (Sample)', title: 'Started experimenting with JavaScript', desc: 'Added interactivity, DOM manipulation, and dynamic behavior to web pages.' },
    { stage: 'Stage 04 (Sample)', title: 'Discovered React', desc: 'Began learning component-based architecture, props, state, and modern UI patterns.' },
    { stage: 'Stage 05 (Sample)', title: 'Explored Tailwind CSS', desc: 'Adopted utility-first styling to craft clean, consistent interfaces faster.' },
    { stage: 'Current (Sample)', title: 'Building projects & improving skills', desc: 'Continuously experimenting, refining design details, and learning frontend engineering.' }
  ];

  /* ------------------------------------------------------------------------
     2. Loader & Copyright Year
     ------------------------------------------------------------------------ */
  window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
      setTimeout(() => loader.classList.add('hidden'), 350);
    }
  });

  const yearEl = document.getElementById('copyright-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------------
     3. Theme Switcher (LocalStorage + System Preference)
     ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');

  function getInitialTheme() {
    const saved = localStorage.getItem('adithya-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('adithya-theme', theme);
  }

  applyTheme(getInitialTheme());

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  /* ------------------------------------------------------------------------
     4. Mobile Navigation & Active Link Highlighting
     ------------------------------------------------------------------------ */
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
      });
    });
  }

  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 140;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach((l) => {
          l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { passive: true });

  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     5. Render Skills, Projects & Journey
     ------------------------------------------------------------------------ */
  const skillsGrid = document.getElementById('skills-grid');
  if (skillsGrid) {
    skillsGrid.innerHTML = SKILLS.map((skill) => `
      <article class="skill-card glass-card reveal">
        <div class="skill-icon" aria-hidden="true">${skill.icon}</div>
        <h3 class="skill-name">${skill.name}</h3>
        <p class="skill-desc">${skill.desc}</p>
      </article>
    `).join('');
  }

  const projectsGrid = document.getElementById('projects-grid');
  function renderProjects(filter = 'all') {
    if (!projectsGrid) return;
    const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

    projectsGrid.innerHTML = filtered.map((project, idx) => `
      <article class="project-card glass-card ${project.featured && filter === 'all' && idx === 0 ? 'featured' : ''}">
        <div class="project-thumb">
          <div class="project-thumb-art" style="background: ${project.gradient};">
            <span>${project.title}</span>
          </div>
          <span class="sample-badge">Sample Concept</span>
        </div>
        <div class="project-body">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.desc}</p>
          <div class="project-tags">
            ${project.tags.map((t) => `<span class="project-tag">${t}</span>`).join('')}
          </div>
          <div class="project-actions">
            <a href="#projects" class="btn btn-primary" data-sample-action="preview">View Project</a>
            <a href="#projects" class="btn btn-glass" data-sample-action="github">GitHub</a>
          </div>
        </div>
      </article>
    `).join('');
  }

  renderProjects('all');

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderProjects(btn.dataset.filter);
    });
  });

  const timelineEl = document.getElementById('timeline');
  if (timelineEl) {
    timelineEl.innerHTML = JOURNEY.map((item) => `
      <div class="timeline-item glass-card reveal">
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="timeline-stage">${item.stage}</div>
        <h3 class="timeline-title">${item.title}</h3>
        <p class="timeline-desc">${item.desc}</p>
      </div>
    `).join('');
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* ------------------------------------------------------------------------
     7. Contact Form Validation (Honest Feedback — No Fake Backend)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();
      const feedback = document.getElementById('form-feedback');

      const errors = {
        name: name.length < 2 ? 'Please enter your name (at least 2 characters).' : '',
        email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Please enter a valid email address.' : '',
        subject: subject.length < 3 ? 'Please enter a subject.' : '',
        message: message.length < 10 ? 'Please enter a message (at least 10 characters).' : ''
      };

      Object.keys(errors).forEach((key) => {
        const errEl = document.getElementById(`error-${key}`);
        if (errEl) errEl.textContent = errors[key];
      });

      const hasErrors = Object.values(errors).some(Boolean);
      if (hasErrors) {
        feedback.className = 'form-feedback error';
        feedback.textContent = 'Please fix the highlighted fields before submitting.';
        return;
      }

      feedback.className = 'form-feedback info';
      feedback.textContent = 'Form validated! Note: No backend or email service is connected yet, so this message was not sent.';
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     8. Three.js 3D Hero & Creative Lab (Lazy + Reduced-Motion Safe)
     ------------------------------------------------------------------------ */
  function initHero3D() {
    const container = document.getElementById('hero-3d-container');
    if (!container || typeof THREE === 'undefined' || prefersReducedMotion) return;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const fallback = document.querySelector('.hero-visual-fallback');
    if (fallback) fallback.style.display = 'none';

    const geo = new THREE.IcosahedronGeometry(1.35, 1);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x2997ff,
      metalness: 0.35,
      roughness: 0.2,
      wireframe: true
    });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    const ringGeo = new THREE.TorusGeometry(2.0, 0.025, 16, 80);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.65 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 3;
    scene.add(ring);

    const light1 = new THREE.PointLight(0x2997ff, 2, 20);
    light1.position.set(4, 4, 4);
    scene.add(light1);

    const light2 = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(light2);

    let mouseX = 0;
    let mouseY = 0;
    window.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.6;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.6;
    }, { passive: true });

    function animate() {
      requestAnimationFrame(animate);
      mesh.rotation.y += 0.005;
      mesh.rotation.x += 0.003;
      ring.rotation.z -= 0.004;
      mesh.position.x += (mouseX - mesh.position.x) * 0.05;
      mesh.position.y += (-mouseY - mesh.position.y) * 0.05;
      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
  }

  function initLab3D() {
    const container = document.getElementById('lab-3d-container');
    if (!container || typeof THREE === 'undefined' || prefersReducedMotion) return;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 340;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 4.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    let mode = 0;
    const geometries = [
      new THREE.TorusKnotGeometry(1, 0.3, 96, 16),
      new THREE.OctahedronGeometry(1.35, 1),
      new THREE.DodecahedronGeometry(1.3, 0)
    ];

    const material = new THREE.MeshStandardMaterial({
      color: 0x2997ff,
      emissive: 0x003366,
      metalness: 0.5,
      roughness: 0.25,
      wireframe: true
    });

    const labMesh = new THREE.Mesh(geometries[0], material);
    scene.add(labMesh);

    const pointLight = new THREE.PointLight(0x00e5ff, 2.2, 20);
    pointLight.position.set(3, 3, 4);
    scene.add(pointLight);
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));

    const modeBtn = document.getElementById('lab-mode-btn');
    if (modeBtn) {
      modeBtn.addEventListener('click', () => {
        mode = (mode + 1) % geometries.length;
        labMesh.geometry = geometries[mode];
      });
    }

    let pulse = 1;
    const pulseBtn = document.getElementById('lab-pulse-btn');
    if (pulseBtn) {
      pulseBtn.addEventListener('click', () => {
        pulse = 1.35;
      });
    }

    function animateLab() {
      requestAnimationFrame(animateLab);
      labMesh.rotation.y += 0.008;
      labMesh.rotation.x += 0.004;
      pulse += (1 - pulse) * 0.06;
      labMesh.scale.set(pulse, pulse, pulse);
      renderer.render(scene, camera);
    }
    animateLab();
  }

  window.addEventListener('load', () => {
    initHero3D();
    const labEl = document.getElementById('lab');
    if (labEl && 'IntersectionObserver' in window) {
      const labObs = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          initLab3D();
          labObs.disconnect();
        }
      }, { threshold: 0.1 });
      labObs.observe(labEl);
    } else {
      initLab3D();
    }
  });
})();
