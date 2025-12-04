// ===================================
// MOLECULAR ANIMATION BACKGROUND
// ===================================

(function initMolecularAnimation() {
    const container = document.getElementById('molecular-field');
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 0, 80);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    const dir = new THREE.DirectionalLight(0xffffff, 0.4);
    dir.position.set(20, 20, 50);
    scene.add(ambient, dir);

    const NODE_COUNT = 140;
    const RADIUS = 55;
    const PULSE_SPEED = 0.008;

    // Geometry for nodes (atoms)
    const nodeGeometry = new THREE.SphereGeometry(0.8, 16, 16);
    const nodeMaterial = new THREE.MeshStandardMaterial({
        color: 0xff0000, // red nodes
        metalness: 0.3,
        roughness: 0.4,
        emissive: 0x330000,
        emissiveIntensity: 0.5
    });

    const nodes = [];
    for (let i = 0; i < NODE_COUNT; i++) {
        const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
        node.position.set(
            (Math.random() * 2 - 1) * RADIUS,
            (Math.random() * 2 - 1) * RADIUS * 0.7,
            (Math.random() * 2 - 1) * RADIUS * 0.5
        );
        node.userData.velocity = new THREE.Vector3(
            (Math.random() - 0.5) * 0.05,
            (Math.random() - 0.5) * 0.05,
            (Math.random() - 0.5) * 0.05
        );
        scene.add(node);
        nodes.push(node);
    }

    // Link lines (bonds)
    const maxLinks = NODE_COUNT * 8;
    const linkPositions = new Float32Array(maxLinks * 2 * 3);
    const linkColors = new Float32Array(maxLinks * 2 * 3);

    const linkGeometry = new THREE.BufferGeometry();
    linkGeometry.setAttribute("position", new THREE.BufferAttribute(linkPositions, 3).setUsage(THREE.DynamicDrawUsage));
    linkGeometry.setAttribute("color", new THREE.BufferAttribute(linkColors, 3).setUsage(THREE.DynamicDrawUsage));

    // Bonds are black
    const linkMaterial = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true });
    const links = new THREE.LineSegments(linkGeometry, linkMaterial);
    scene.add(links);

    let linkCount = 0;

    // Mouse interaction
    let mouse = new THREE.Vector2(9999, 9999);
    let mouse3D = new THREE.Vector3(9999, 9999, 9999);

    container.addEventListener('pointermove', e => {
        const rect = container.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        const v = new THREE.Vector3(mouse.x, mouse.y, 0.5).unproject(camera);
        mouse3D.copy(v);
    });

    // Animation loop
    function animate() {
        requestAnimationFrame(animate);

        linkCount = 0;

        // Move nodes with organic floating
        nodes.forEach((node, i) => {
            const v = node.userData.velocity;
            node.position.add(v);

            // Soft boundaries
            if (node.position.length() > RADIUS) {
                node.position.multiplyScalar(0.96);
                v.multiplyScalar(-0.6);
            }

            // Pulsing effect
            node.scale.setScalar(1 + Math.sin((Date.now() * PULSE_SPEED) + (i * 0.2)) * 0.15);

            // Mouse repulsion
            const dx = node.position.x - mouse3D.x;
            const dy = node.position.y - mouse3D.y;
            const dz = node.position.z - mouse3D.z;
            const distSq = dx * dx + dy * dy + dz * dz;

            if (distSq < 400) {
                const force = 6 / (distSq + 5);
                node.position.x += dx * force;
                node.position.y += dy * force;
                node.position.z += dz * force;
            }
        });

        // Build molecular bonds
        for (let i = 0; i < NODE_COUNT; i++) {
            for (let j = i + 1; j < NODE_COUNT; j++) {
                const a = nodes[i].position;
                const b = nodes[j].position;
                const d = a.distanceTo(b);

                // Create a bond when two nodes are close enough
                if (d < 12 && linkCount < maxLinks) {
                    const p = linkCount * 2 * 3;

                    // Set positions for the two endpoints
                    linkPositions[p] = a.x;
                    linkPositions[p + 1] = a.y;
                    linkPositions[p + 2] = a.z;
                    linkPositions[p + 3] = b.x;
                    linkPositions[p + 4] = b.y;
                    linkPositions[p + 5] = b.z;

                    // Bonds: solid black
                    for (let k = 0; k < 2; k++) {
                        linkColors[p + k * 3] = 0.0;
                        linkColors[p + k * 3 + 1] = 0.0;
                        linkColors[p + k * 3 + 2] = 0.0;
                    }

                    linkCount++;
                }
            }
        }

        // Update buffer attributes
        linkGeometry.attributes.position.needsUpdate = true;
        linkGeometry.attributes.color.needsUpdate = true;
        linkGeometry.setDrawRange(0, linkCount * 2);

        // Subtle scene rotation
        scene.rotation.y += 0.0015;

        renderer.render(scene, camera);
    }

    // Start animation
    animate();

    // Handle resize
    window.addEventListener('resize', () => {
        const w = container.clientWidth;
        const h = container.clientHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
    });
})();

// ===================================
// SMOOTH SCROLLING & NAVIGATION
// ===================================

// Add scrolled class to navbar on scroll
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// Update active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNavLink() {
    const scrollPosition = window.pageYOffset + 150;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// Smooth scroll for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const fadeInElements = document.querySelectorAll('.research-card, .timeline-item, .skill-category');

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(20px)';
            entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);

            fadeInObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

fadeInElements.forEach(element => {
    fadeInObserver.observe(element);
});

// ===================================
// HERO SECTION ANIMATIONS
// ===================================

window.addEventListener('load', () => {
    const heroGreeting = document.querySelector('.hero-greeting');
    const heroTitle = document.querySelector('.hero-title');
    const heroButtons = document.querySelector('.hero-buttons');
    const heroImage = document.querySelector('.hero-image img');

    // Letter-by-letter animation for name
    if (heroGreeting) {
        const text = heroGreeting.textContent;
        heroGreeting.textContent = '';
        heroGreeting.classList.add('letter-animation');

        // Wrap each character in a span
        text.split('').forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char;
            span.style.animationDelay = `${index * 0.05}s`;
            heroGreeting.appendChild(span);
        });
    }

    if (heroTitle) {
        heroTitle.style.opacity = '0';
        heroTitle.style.transform = 'translateY(20px)';

        setTimeout(() => {
            heroTitle.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 1500);
    }

    if (heroButtons) {
        heroButtons.style.opacity = '0';
        heroButtons.style.transform = 'translateY(20px)';

        setTimeout(() => {
            heroButtons.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            heroButtons.style.opacity = '1';
            heroButtons.style.transform = 'translateY(0)';
        }, 1800);
    }

    if (heroImage) {
        heroImage.style.opacity = '0';
        heroImage.style.transform = 'scale(0.95)';

        setTimeout(() => {
            heroImage.style.transition = 'opacity 1s ease, transform 1s ease';
            heroImage.style.opacity = '1';
            heroImage.style.transform = 'scale(1)';
        }, 300);
    }
});

// ===================================
// UTILITY FUNCTIONS
// ===================================

// Debounce function for performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll events if needed
const debouncedScroll = debounce(() => {
    updateActiveNavLink();
}, 10);

window.addEventListener('scroll', debouncedScroll);

// ===================================
// SCROLL ANIMATIONS FOR SECTIONS
// ===================================

const scrollAnimateElements = document.querySelectorAll('.scroll-animate');

const scrollAnimateObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

scrollAnimateElements.forEach(element => {
    scrollAnimateObserver.observe(element);
});

// ===================================
// BACK TO TOP BUTTON
// ===================================

const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('visible');
    } else {
        backToTopButton.classList.remove('visible');
    }
});

if (backToTopButton) {
    backToTopButton.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
