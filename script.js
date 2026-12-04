// ================= LENIS SMOOTH SCROLL =================
const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smooth: true });
function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);
gsap.registerPlugin(ScrollTrigger);
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => { lenis.raf(time * 1000); });
gsap.ticker.lagSmoothing(0);

const scrollLinks = document.querySelectorAll('.scroll-link');
scrollLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        if(targetId === '#') {
            lenis.scrollTo(0, { duration: 3.5, easing: (t) => 1 - Math.pow(1 - t, 4) }); 
        } else {
            const targetElement = document.querySelector(targetId);
            if(targetElement) { lenis.scrollTo(targetElement, { duration: 3.5, easing: (t) => 1 - Math.pow(1 - t, 4) }); }
        }
    });
});

// ================= PRELOADER (ÍCONE YD CENTRAL -> YANDEV EMPURRANDO PARA ESQUERDA -> GRELHA) =================
const preloader = document.getElementById('preloader');
const preloaderGrid = document.getElementById('preloader-grid');

if (preloader && preloaderGrid) {
    lenis.stop();
    document.body.style.overflow = 'hidden';

    const cols = window.innerWidth <= 900 ? 10 : 16;
    const rows = 2;
    const totalTiles = cols * rows;
    const tileWidth = `calc(${100 / cols}% + 1px)`;

    for (let i = 0; i < totalTiles; i++) {
        const tile = document.createElement('div');
        tile.classList.add('preloader-tile');
        tile.style.width = tileWidth;
        preloaderGrid.appendChild(tile);
    }

    const tiles = preloaderGrid.querySelectorAll('.preloader-tile');
    const logoEl = document.getElementById('preloader-logo');
    const nameMask = document.getElementById('preloader-name-mask');
    const wordEl = preloader.querySelector('.preloader-word');
    const letters = preloader.querySelectorAll('.preloader-letter');

    gsap.set(logoEl, { scale: 0.75, opacity: 0 });
    gsap.set(nameMask, { width: 0 });
    gsap.set(letters, { x: 24, opacity: 0 });

    const tlPreloader = gsap.timeline({
        onComplete: () => {
            preloader.style.display = 'none';
            document.body.style.overflow = '';
            lenis.start();
            ScrollTrigger.refresh();
        }
    });

    tlPreloader
        .to(logoEl, {
            scale: 1,
            opacity: 1,
            duration: 0.55,
            ease: "back.out(1.6)",
            delay: 0.15
        })
        .to(nameMask, {
            width: () => wordEl.scrollWidth,
            duration: 0.85,
            ease: "power3.inOut"
        }, "+=0.25")
        .to(letters, {
            x: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.045,
            ease: "power3.out"
        }, "<+=0.15")
        .to([logoEl, wordEl], {
            yPercent: 120,
            opacity: 0,
            duration: 0.45,
            ease: "power3.in"
        }, "+=0.6")
        .to(tiles, {
            scaleY: 0,
            duration: 0.75,
            stagger: {
                grid: [rows, cols],
                from: "start",
                axis: "x",
                amount: 0.5
            },
            ease: "power3.inOut"
        }, "-=0.1");
}

// ================= HAMBURGER E MENU MOBILE =================
const hamburger = document.getElementById('hamburger');
const menuIcon = document.getElementById('menu-icon');
const navMenu = document.getElementById('nav-menu');
const navLinksArr = document.querySelectorAll('.nav-links a');

hamburger.addEventListener('click', () => {
    menuIcon.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    if (navMenu.classList.contains('active')) {
        lenis.stop(); 
    } else {
        lenis.start();
    }
});

navLinksArr.forEach(link => {
    link.addEventListener('click', () => {
        menuIcon.classList.remove('active');
        navMenu.classList.remove('active');
        lenis.start();
    });
});

// ================= ANIMATION: HERO EDITORIAL COM PIN E SCROLL =================
const tlEditorial = gsap.timeline({
    scrollTrigger: {
        trigger: "#hero-editorial",
        start: "top top",
        end: "+=300%",
        pin: true,     
        scrub: 1       
    }
});

tlEditorial.from(".hero-center-img img", { 
        scale: 1.1, 
        filter: "grayscale(100%) brightness(0.5)", 
        duration: 1 
    })
    .from(".hero-left-col", { 
        opacity: 0, 
        y: 30, 
        duration: 0.6 
    }, 0);

gsap.set(".hero-menu-item", { opacity: 1, visibility: 'visible', x: 0 });

// ================= ANIMATION: SOBRE MIM MODERNISTA =================
gsap.set(".img-col", { yPercent: 100 });
gsap.set(".sobre-text-content", { y: 150, opacity: 0 }); 
gsap.set(".sobre-extra-photo", { yPercent: 100 }); 

gsap.set(".img-col-2 img", { objectPosition: "85% center" });
gsap.set(".img-col-3 img", { objectPosition: "75% center" });
gsap.set(".sobre-photo-layer:nth-child(2)", { objectPosition: "85% center" });
gsap.set(".sobre-extra-photo", { objectPosition: "85% center" });

// ================= GERADOR DO MAPA DE LENTE CURVA PARA PROJETOS =================
function initLensDisplacementMap() {
    const feImg = document.getElementById('lens-disp-img');
    if (!feImg) return;

    const w = 128;
    const h = 128;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    const imgData = ctx.createImageData(w, h);
    const data = imgData.data;

    for (let y = 0; y < h; y++) {
        const ny = (y / (h - 1)) * 2 - 1;
        const arch = 1 - ny * ny;
        for (let x = 0; x < w; x++) {
            const nx = (x / (w - 1)) * 2 - 1;
            const dx = -nx * arch * 0.55;
            const dy = -ny * (1 - nx * nx) * 0.15;

            const r = Math.max(0, Math.min(255, Math.round(128 + dx * 127)));
            const g = Math.max(0, Math.min(255, Math.round(128 + dy * 127)));
            const idx = (y * w + x) * 4;
            data[idx] = r;
            data[idx + 1] = g;
            data[idx + 2] = 128;
            data[idx + 3] = 255;
        }
    }

    ctx.putImageData(imgData, 0, 0);
    feImg.setAttribute('href', canvas.toDataURL());
}
initLensDisplacementMap();

let mm = gsap.matchMedia();

// ================= CONFIGURAÇÃO RESPONSIVA (PC) =================
mm.add("(min-width: 901px)", () => {
    
    const tlSobrePC = gsap.timeline({
        scrollTrigger: {
            trigger: "#sobre-modern-pin",
            start: "top top",
            end: "+=450%", 
            pin: true,
            scrub: 1
        }
    });

    tlSobrePC.to(".img-col", { yPercent: 0, duration: 1, stagger: 0.15, ease: "power3.out" })
             .to(".img-col-1, .img-col-2", { left: "66.666vw", duration: 1.5, ease: "power3.inOut" }, "+=0.2")
             .to(".sobre-text-content", { y: 0, opacity: 1, duration: 1, ease: "power3.out" }, "-=0.5")
             .to(".sobre-extra-photo", { 
                 yPercent: 0, 
                 stagger: 1, 
                 duration: 1.5, 
                 ease: "power2.inOut",
                 onStart: () => {
                     gsap.to(".sobre-extra-photo", { 
                         objectPosition: "85% center", 
                         duration: 0.5 
                     });
                 }
             }, "+=0.2");

    gsap.fromTo(".timeline-progress", 
        { height: "0%" }, 
        {
            scrollTrigger: { trigger: ".timeline", start: "top center", end: "bottom center", scrub: 1 }, 
            height: "100%", 
            ease: "none"
        }
    );

    const timelineItems = gsap.utils.toArray('.timeline-item');
    timelineItems.forEach((item, index) => {
        const content = item.querySelector('.timeline-content');
        const dot = item.querySelector('.timeline-dot');
        let xOffset = index % 2 === 0 ? -50 : 50; 

        gsap.fromTo(content, 
            { opacity: 0, x: xOffset }, 
            { scrollTrigger: { trigger: item, start: "top center", toggleActions: "play none none reverse" }, opacity: 1, x: 0, duration: 0.8, ease: "power2.out" }
        );
        
        gsap.fromTo(dot, 
            { opacity: 0, scale: 0 }, 
            { 
                scrollTrigger: { trigger: item, start: "top center", toggleActions: "play none none reverse" }, 
                opacity: 1, 
                scale: 1, 
                duration: 0.5, 
                ease: "back.out(1.7)" 
            }
        );
    });

    // ================= ANIMAÇÃO DE PROJETOS EDITORIAL + TÍTULO/DESCRIÇÃO/BOTÕES DINÂMICOS (PC) =================
    const projectsTrack = document.getElementById('projects-track');
    const projectsViewport = document.getElementById('projects-viewport');
    const projectItems = gsap.utils.toArray('#projects-track .project-item');
    const indexItems = gsap.utils.toArray('.project-index-item');
    const counterEl = document.getElementById('projects-active-counter');
    const dispMap = document.getElementById('lens-disp-map');

    const headerBlock = document.querySelector('.projects-header-block');
    const dynTag = document.getElementById('dynamic-project-tag');
    const dynTitle = document.getElementById('dynamic-project-title');
    const dynDesc = document.getElementById('dynamic-project-desc');
    const dynGit = document.getElementById('dynamic-project-git');
    const dynSite = document.getElementById('dynamic-project-site');

    let currentActiveIndex = -1;

    if (projectsTrack && projectsViewport && projectItems.length > 0) {
        const getMaxScroll = () => Math.max(0, projectsTrack.scrollHeight - projectsViewport.clientHeight);
        const lensState = { scale: 0 };

        function updateActiveProject(progress) {
            const activeIdx = Math.min(
                projectItems.length - 1,
                Math.max(0, Math.round(progress * (projectItems.length - 1)))
            );

            if (activeIdx === currentActiveIndex) return;
            currentActiveIndex = activeIdx;

            const activeCard = projectItems[activeIdx];

            projectItems.forEach((item, idx) => {
                item.classList.toggle('is-active', idx === activeIdx);
            });

            indexItems.forEach((item, idx) => {
                item.classList.toggle('active', idx === activeIdx);
            });

            if (counterEl) {
                const num = (activeIdx + 1).toString().padStart(2, '0');
                const total = projectItems.length.toString().padStart(2, '0');
                counterEl.textContent = `${num} / ${total}`;
            }

            if (activeCard && headerBlock) {
                const newTag = activeCard.getAttribute('data-tag') || '';
                const newTitle = activeCard.getAttribute('data-title') || '';
                const newDesc = activeCard.getAttribute('data-desc') || '';
                const newGit = activeCard.getAttribute('data-github') || 'https://github.com/yanrochadev-blip';
                const newSite = activeCard.getAttribute('data-link') || '';

                gsap.to(headerBlock, {
                    opacity: 0,
                    y: 10,
                    duration: 0.16,
                    ease: "power2.in",
                    onComplete: () => {
                        if (dynTag) dynTag.textContent = newTag;
                        if (dynTitle) dynTitle.textContent = newTitle;
                        if (dynDesc) dynDesc.textContent = newDesc;
                        if (dynGit) dynGit.href = newGit;
                        if (dynSite) {
                            if (newSite) {
                                dynSite.href = newSite;
                                dynSite.style.display = 'inline-flex';
                            } else {
                                dynSite.style.display = 'none';
                            }
                        }

                        gsap.to(headerBlock, {
                            opacity: 1,
                            y: 0,
                            duration: 0.28,
                            ease: "power2.out"
                        });
                    }
                });
            }
        }

        const stProjects = ScrollTrigger.create({
            trigger: "#projetos",
            start: "top top",
            end: () => `+=${projectItems.length * 380}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            animation: gsap.to(projectsTrack, {
                y: () => -getMaxScroll(),
                ease: "none"
            }),
            onUpdate: (self) => {
                updateActiveProject(self.progress);

                const velocity = Math.abs(self.getVelocity());
                const targetScale = Math.min(72, velocity * 0.032);

                gsap.to(lensState, {
                    scale: targetScale,
                    duration: 0.35,
                    ease: "power2.out",
                    overwrite: true,
                    onUpdate: () => {
                        if (dispMap) {
                            dispMap.setAttribute('scale', lensState.scale.toFixed(1));
                        }
                    }
                });
            }
        });

        indexItems.forEach((item, idx) => {
            item.addEventListener('click', () => {
                const progress = idx / (projectItems.length - 1);
                const targetScroll = stProjects.start + (stProjects.end - stProjects.start) * progress;
                lenis.scrollTo(targetScroll, { duration: 1.2 });
            });
        });

        updateActiveProject(0);
    }
});

// ================= CONFIGURAÇÃO RESPONSIVA (MOBILE) =================
mm.add("(max-width: 900px)", () => {
    
    ScrollTrigger.create({
        trigger: "#sobre-modern-pin",
        start: "top 80%",
        onEnter: () => {
            gsap.to(".img-col-1", { yPercent: 0, duration: 1.2, ease: "power4.out" });
            gsap.to(".sobre-text-content", { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" });
            
            gsap.to(".sobre-photo-layer", { 
                objectPosition: "85% center", 
                duration: 0.5 
            });
        }
    });

    const tlSobreMob = gsap.timeline({
        scrollTrigger: {
            trigger: "#sobre-modern-pin",
            start: "top top",
            end: "+=400%", 
            pin: true,
            scrub: 1
        }
    });
    
    tlSobreMob.to(".sobre-text-wrapper", { opacity: 0, duration: 0.8, ease: "power2.inOut" }, "start")
              .to(".img-col-1", { opacity: 1, duration: 0.8, ease: "power2.inOut" }, "start")
              .to(".sobre-extra-photo", { 
                  yPercent: 0, 
                  stagger: 1.5, 
                  duration: 1.5, 
                  ease: "power2.inOut",
                  onStart: () => {
                      gsap.to(".sobre-extra-photo", { 
                          objectPosition: "85% center", 
                          duration: 0.5 
                      });
                  }
              }, "start+=0.4");

    gsap.fromTo(".timeline-progress", 
        { height: "0%" },
        {
            scrollTrigger: { trigger: ".timeline", start: "top 75%", end: "bottom 75%", scrub: 1 }, 
            height: "100%", 
            ease: "none"
        }
    );

    const timelineItems = gsap.utils.toArray('.timeline-item');
    timelineItems.forEach((item) => {
        const content = item.querySelector('.timeline-content');
        const dot = item.querySelector('.timeline-dot');

        gsap.fromTo(content, 
            { opacity: 0, x: 50 }, 
            { scrollTrigger: { trigger: item, start: "top 75%", toggleActions: "play none none reverse" }, opacity: 1, x: 0, duration: 0.8, ease: "power2.out" }
        );
        
        gsap.fromTo(dot, 
            { opacity: 0, scale: 0 }, 
            { 
                scrollTrigger: { trigger: item, start: "top 75%", toggleActions: "play none none reverse" }, 
                opacity: 1, 
                scale: 1, 
                duration: 0.5, 
                ease: "back.out(1.7)" 
            }
        );
    });

    // ================= PROJETOS MOBILE (PIN + 1 POR VEZ SUBINDO DE BAIXO PARA CIMA) =================
    const mobileProjectItems = gsap.utils.toArray('#projects-track .project-item');
    const headerBlockMob = document.querySelector('.projects-header-block');
    const dynTagMob = document.getElementById('dynamic-project-tag');
    const dynTitleMob = document.getElementById('dynamic-project-title');
    const dynDescMob = document.getElementById('dynamic-project-desc');
    const dynGitMob = document.getElementById('dynamic-project-git');
    const dynSiteMob = document.getElementById('dynamic-project-site');

    let activeMobileIdx = -1;

    function updateMobileProjectInfo(idx) {
        if (idx === activeMobileIdx || !mobileProjectItems[idx]) return;
        activeMobileIdx = idx;

        const card = mobileProjectItems[idx];
        mobileProjectItems.forEach((item, i) => {
            item.classList.toggle('is-active', i === idx);
        });

        const newTag = card.getAttribute('data-tag') || '';
        const newTitle = card.getAttribute('data-title') || '';
        const newDesc = card.getAttribute('data-desc') || '';
        const newGit = card.getAttribute('data-github') || 'https://github.com/yanrochadev-blip';
        const newSite = card.getAttribute('data-link') || '';

        if (headerBlockMob) {
            gsap.to(headerBlockMob, {
                opacity: 0,
                y: 8,
                duration: 0.14,
                ease: "power2.in",
                onComplete: () => {
                    if (dynTagMob) dynTagMob.textContent = newTag;
                    if (dynTitleMob) dynTitleMob.textContent = newTitle;
                    if (dynDescMob) dynDescMob.textContent = newDesc;
                    if (dynGitMob) dynGitMob.href = newGit;
                    if (dynSiteMob) {
                        if (newSite) {
                            dynSiteMob.href = newSite;
                            dynSiteMob.style.display = 'inline-flex';
                        } else {
                            dynSiteMob.style.display = 'none';
                        }
                    }

                    gsap.to(headerBlockMob, {
                        opacity: 1,
                        y: 0,
                        duration: 0.24,
                        ease: "power2.out"
                    });
                }
            });
        }
    }

    if (mobileProjectItems.length > 0) {
        mobileProjectItems.forEach((item, idx) => {
            gsap.set(item, {
                yPercent: idx === 0 ? 0 : 100,
                zIndex: idx + 1
            });
        });

        updateMobileProjectInfo(0);

        const tlProjectsMob = gsap.timeline({
            scrollTrigger: {
                trigger: "#projetos",
                start: "top top",
                end: () => `+=${mobileProjectItems.length * 420}`,
                pin: true,
                scrub: 0.6,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                    const idx = Math.min(
                        mobileProjectItems.length - 1,
                        Math.max(0, Math.round(self.progress * (mobileProjectItems.length - 1)))
                    );
                    updateMobileProjectInfo(idx);
                }
            }
        });

        for (let i = 1; i < mobileProjectItems.length; i++) {
            tlProjectsMob.to(mobileProjectItems[i], {
                yPercent: 0,
                duration: 1,
                ease: "none"
            });
        }
    }
});

// ================= ANIMATION: REVEAL GERAL =================
const revealElements = gsap.utils.toArray('.reveal');
revealElements.forEach((elem) => {
    gsap.fromTo(elem, 
        { y: 24, opacity: 0 },
        { scrollTrigger: { trigger: elem, start: "top 88%", toggleActions: "play none none reverse" }, y: 0, opacity: 1, duration: 0.75, ease: "power2.out" }
    );
});

// ================= TRANSIÇÃO GRADUAL DE FUNDO: TRAJETÓRIA (PRETO) -> PROJETOS (BRANCO) =================
const tlThemeTransition = gsap.timeline({
    scrollTrigger: {
        trigger: "#trajetoria",
        start: "55% center",
        end: "bottom 15%",
        scrub: 1
    }
});

tlThemeTransition
    // Clareia o fundo do body, da Trajetória e da seção Projetos simultaneamente
    .to(["body", "#trajetoria", ".projects-editorial-section"], {
        backgroundColor: "#f7f7f7",
        ease: "none"
    }, 0)
    // Inverte os textos da Trajetória de branco para preto
    .to("#trajetoria .section-title, #trajetoria .text-highlight, #trajetoria .timeline-content h3, #trajetoria .timeline-content strong", {
        color: "#0a0a0a",
        ease: "none"
    }, 0)
    .to("#trajetoria .timeline-content p", {
        color: "#444444",
        ease: "none"
    }, 0)
    // Inverte a linha de progresso de BRANCA para PRETA conforme o fundo clareia
    .to("#trajetoria .timeline-progress", {
        backgroundColor: "#0a0a0a",
        boxShadow: "0 0 0 rgba(0, 0, 0, 0)",
        ease: "none"
    }, 0)
    // Inverte os pontos (bolinhas) da linha do tempo de BRANCO para PRETO
    .to("#trajetoria .timeline-dot", {
        backgroundColor: "#0a0a0a",
        borderColor: "#0a0a0a",
        boxShadow: "0 0 0 rgba(0, 0, 0, 0)",
        ease: "none"
    }, 0)
    // Revela suavemente o conteúdo da seção Projetos junto com a chegada do branco
    .fromTo("#projetos .projects-editorial-wrapper",
        { opacity: 0.15, y: 35 },
        { opacity: 1, y: 0, ease: "none" },
        0.25
    );

// ================= IMAGE MODAL & REDIRECIONAMENTO DE PROJETOS =================
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");
const modalCaption = document.getElementById("modalCaption");
const modalClose = document.querySelector(".modal-close");

function openModal(src, caption) {
    modalImg.src = src;
    modalCaption.textContent = caption || '';
    modal.classList.add("show");
    lenis.stop();
}

function closeModal() {
    modal.classList.remove("show");
    lenis.start();
}

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("show")) {
        closeModal();
    }
});

document.querySelectorAll(".project-item").forEach(item => {
    item.addEventListener("click", () => {
        const link = item.getAttribute("data-link");
        const imgSrc = item.querySelector("img").src;
        const caption = item.getAttribute("data-title") || '';
        
        if (link) {
            window.open(link, "_blank");
        } else {
            openModal(imgSrc, caption);
        }
    });
});

// ================= EFEITO 3D TILT NOS CARDS DE HABILIDADE =================
const tiltCards = document.querySelectorAll('.skill-card');

tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; 
        const y = e.clientY - rect.top;  
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -4; 
        const rotateY = ((x - centerX) / centerX) * 4;
        
        card.style.transform = `perspective(1000px) translateY(-2px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseenter', () => {
        card.style.transition = 'box-shadow 0.4s ease'; 
    });

    card.addEventListener('mouseleave', () => {
        card.style.transition = 'transform 0.5s ease, box-shadow 0.5s ease';
        
        if(card.classList.contains('highlight')) {
            card.style.transform = 'rotate(-3deg)';
        } else {
            card.style.transform = 'translateY(0) rotateX(0) rotateY(0)'; 
        }
    });
});