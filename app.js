document.addEventListener("DOMContentLoaded", () => {

    const body = document.body;

    const studentData = {
        "tarun": {
            name: "Tarun Sharma",
            subjects: {
                "Math": 95,
                "English": 92,
                "Computer": 98,
                "Physics": 94,
                "Chemistry": 93
            },
            certificates: [
                { icon: "🔬", title: "Science Wizard", subtitle: "National Science Olympiad Certificate" },
                { icon: "💻", title: "Code Wizard", subtitle: "Inter-School Coding Competition Winner" }
            ],
            password: "tarun"
        },
        "ayaan": {
            name: "Ayaan",
            subjects: {
                "Math": 96,
                "English": 91,
                "Computer": 97,
                "Physics": 95,
                "Chemistry": 94
            },
            certificates: [
                { icon: "📐", title: "Math Genius", subtitle: "Mathematics Excellence Award" },
                { icon: "🧠", title: "Quiz Master", subtitle: "State Level Quiz Competition Runner-up" }
            ],
            password: "ayaan"
        },
        "nishika": {
            name: "Nishika",
            subjects: {
                "Math": 94,
                "English": 93,
                "Computer": 96,
                "Physics": 92,
                "Chemistry": 95
            },
            certificates: [
                { icon: "🌟", title: "Best Student", subtitle: "Best Student Award" },
                { icon: "🗣️", title: "Debate Pro", subtitle: "National Level Debate Competition Winner" }
            ],
            password: "nishika"
        }
    };

    // Theme Switcher Logic
    const themeButtons = document.querySelectorAll(".theme-btn");
    themeButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Update active state
            themeButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            // Get selected theme
            const theme = btn.getAttribute("data-theme");

            // Apply new theme class, while keeping data-page intact
            body.className = theme;
        });
    });

    // View Navigation Logic
    const views = document.querySelectorAll(".view-section");
    const navLinks = document.querySelectorAll("nav a");
    const navTriggers = document.querySelectorAll(".nav-trigger"); // Buttons that act as nav links
    const loginForm = document.getElementById("login-form");

    // Helper to switch views
    function navigateTo(viewId) {
        // Hide all views
        views.forEach(v => {
            v.classList.remove("active");
            v.classList.add("hidden");
        });

        // Show target view
        const target = document.getElementById(viewId);
        if (target) {
            target.classList.remove("hidden");
            target.classList.add("active");
        }

        // Update body data-page to change background image
        const pageName = viewId.replace("view-", "");
        body.setAttribute("data-page", pageName);

        if (viewId === "view-dashboard") {
            // Reset book overlay
            const bookOverlay = document.getElementById("magic-book-overlay");
            const dashboardContent = document.getElementById("dashboard-content");
            const passkeyInput = document.getElementById("book-passkey");
            const unlockError = document.getElementById("unlock-error");
            
            if (bookOverlay && dashboardContent) {
                bookOverlay.classList.remove("hidden", "anime-unlock-burst");
                dashboardContent.classList.add("hidden");
                dashboardContent.classList.remove("anime-fade-in");
                if(passkeyInput) passkeyInput.value = "";
                if(unlockError) unlockError.style.display = "none";
            }
            
            // Note: Bar fills will be triggered AFTER the book is unlocked now
        } else {
            const barFills = document.querySelectorAll(".bar-fill");
            barFills.forEach(bar => {
                bar.style.width = "0%";
            });
        }
    }

    // Attach click events to nav links
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            if (link.getAttribute("data-target")) {
                e.preventDefault();
                const targetId = link.getAttribute("data-target");
                navigateTo(targetId);
            }
        });
    });

    // Attach click events to back buttons / logout
    navTriggers.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = btn.getAttribute("data-target");
            navigateTo(targetId);
        });
    });

    // Form Submission
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const studentClass = document.getElementById("studentClass").value;
            const studentName = document.getElementById("studentName").value;
            const parentName = document.getElementById("parentName").value;

            const nameEl = document.getElementById("display-student-name");
            const classEl = document.getElementById("display-class");
            const parentEl = document.getElementById("display-parent");

            if (nameEl) nameEl.textContent = studentName;
            if (classEl) classEl.textContent = studentClass;
            if (parentEl) parentEl.textContent = parentName;

            // Switch to dashboard
            navigateTo("view-dashboard");
            window.scrollTo(0, 0);
        });
    }

    // Magical Book Unlock Logic
    const unlockForm = document.getElementById("unlock-book-form");
    const passkeyInput = document.getElementById("book-passkey");
    const magicBookOverlay = document.getElementById("magic-book-overlay");
    const dashboardContent = document.getElementById("dashboard-content");
    const unlockError = document.getElementById("unlock-error");
    const magicAudio = document.getElementById("magic-audio");
    const quoteEl = document.getElementById("motivational-quote");

    const quotes = [
        "Believe in yourself! Your magic is limitless.",
        "Even if you fail, you must keep moving forward!",
        "A true hero always finds a way.",
        "Your power level is over 9000 today!",
        "Stand up and show the world your true strength.",
        "Surpass your limits. Plus Ultra!",
        "A dropout will beat a genius through hard work."
    ];

    if (unlockForm) {
        unlockForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const inputKey = passkeyInput.value.toLowerCase().trim();
            const matchedStudent = Object.values(studentData).find(s => s.password === inputKey);

            if (matchedStudent) {
                unlockError.style.display = "none";
                
                // Update the student name on the dashboard
                const nameEl = document.getElementById("display-student-name");
                if (nameEl) nameEl.textContent = matchedStudent.name;

                // Update Stats
                const chartContainer = document.querySelector(".chart-container");
                if (chartContainer) {
                    chartContainer.innerHTML = "";
                    for (const [subject, score] of Object.entries(matchedStudent.subjects)) {
                        chartContainer.innerHTML += `
                            <div class="skill-bar"><span class="skill-name">${subject}</span>
                                <div class="bar-bg">
                                    <div class="bar-fill" style="width: 0%" data-target="${score}%"></div>
                                </div><span class="skill-value">${score}%</span>
                            </div>
                        `;
                    }
                }

                // Update Certificates
                const certArea = document.getElementById("certificates-scroll-area");
                if (certArea) {
                    certArea.innerHTML = "";
                    matchedStudent.certificates.forEach(cert => {
                        certArea.innerHTML += `
                            <div class="cert-item">
                                <div style="font-size: 5rem; margin-bottom: 1rem; filter: drop-shadow(0 10px 10px rgba(0,0,0,0.5));">${cert.icon}</div>
                                <h4 style="font-size: 2rem; color: #ffbe98; margin-bottom: 0.5rem; font-weight: 900;">${cert.title}</h4>
                                <p style="font-size: 1.2rem; opacity: 0.9;">${cert.subtitle}</p>
                            </div>
                        `;
                    });
                }
                
                // Play programmatic sound effects (Web Audio API)
                const AudioContext = window.AudioContext || window.webkitAudioContext;
                if (AudioContext) {
                    const ctx = new AudioContext();
                    
                    // 1. Magic Chime
                    for (let i = 0; i < 6; i++) {
                        setTimeout(() => {
                            if (ctx.state === 'suspended') ctx.resume();
                            const osc = ctx.createOscillator();
                            const gain = ctx.createGain();
                            osc.connect(gain);
                            gain.connect(ctx.destination);
                            osc.type = "sine";
                            osc.frequency.setValueAtTime(800 + (i * 200), ctx.currentTime);
                            gain.gain.setValueAtTime(0.15, ctx.currentTime);
                            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
                            osc.start(ctx.currentTime);
                            osc.stop(ctx.currentTime + 0.5);
                        }, i * 80);
                    }

                    // 2. Boom / Thud
                    setTimeout(() => {
                        const osc = ctx.createOscillator();
                        const gain = ctx.createGain();
                        osc.connect(gain);
                        gain.connect(ctx.destination);
                        osc.type = "sine";
                        osc.frequency.setValueAtTime(150, ctx.currentTime);
                        osc.frequency.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
                        gain.gain.setValueAtTime(0.5, ctx.currentTime);
                        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
                        osc.start(ctx.currentTime);
                        osc.stop(ctx.currentTime + 0.5);
                    }, 400);

                    // 3. Happy Success Fanfare
                    setTimeout(() => {
                        const notes = [
                            { freq: 523.25, time: 0, dur: 0.15 },    // C5
                            { freq: 659.25, time: 0.15, dur: 0.15 }, // E5
                            { freq: 783.99, time: 0.30, dur: 0.15 }, // G5
                            { freq: 1046.50, time: 0.45, dur: 0.4 }  // C6
                        ];
                        notes.forEach(note => {
                            const osc = ctx.createOscillator();
                            const gain = ctx.createGain();
                            osc.connect(gain);
                            gain.connect(ctx.destination);
                            osc.type = "triangle";
                            osc.frequency.value = note.freq;
                            gain.gain.setValueAtTime(0, ctx.currentTime + note.time);
                            gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + note.time + 0.05);
                            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + note.time + note.dur - 0.01);
                            osc.start(ctx.currentTime + note.time);
                            osc.stop(ctx.currentTime + note.time + note.dur);
                        });
                    }, 2200);
                }

                // Anime burst animation on the book
                magicBookOverlay.classList.add("anime-unlock-burst");

                // Generate Floating Kanji
                const runes = ["力", "魔", "光", "解", "封", "真", "覚", "醒", "魂", "炎", "雷", "天"];
                const runesContainer = document.getElementById("floating-runes-container");
                if (runesContainer) {
                    runesContainer.innerHTML = '';
                    for (let i = 0; i < 20; i++) {
                        setTimeout(() => {
                            const rune = document.createElement("div");
                            rune.className = "floating-rune";
                            rune.textContent = runes[Math.floor(Math.random() * runes.length)];
                            
                            // Random positioning near the center
                            const bookWrapper = document.getElementById("anime-book-ui");
                            if(bookWrapper) {
                                const rect = bookWrapper.getBoundingClientRect();
                                const overlayRect = magicBookOverlay.getBoundingClientRect();
                                
                                const centerX = (rect.left - overlayRect.left) + (rect.width / 2);
                                const centerY = (rect.top - overlayRect.top) + (rect.height / 2);
                                
                                const offsetX = (Math.random() - 0.5) * 350;
                                const offsetY = (Math.random() - 0.5) * 250;
                                
                                rune.style.left = `${centerX + offsetX}px`;
                                rune.style.top = `${centerY + offsetY}px`;
                                
                                runesContainer.appendChild(rune);
                            }
                        }, i * 60); // Stagger generation for machine-gun rune effect
                    }
                }

                // Set a random quote
                quoteEl.textContent = `"${quotes[Math.floor(Math.random() * quotes.length)]}"`;

                // Show the dashboard with an epic reveal after the burst
                setTimeout(() => {
                    magicBookOverlay.classList.add("hidden");
                    dashboardContent.classList.remove("hidden");
                    dashboardContent.classList.add("anime-fade-in");
                    
                    // Trigger the bar fills since they are now visible
                    const barFills = document.querySelectorAll(".bar-fill");
                    barFills.forEach(bar => {
                        bar.style.width = bar.getAttribute("data-target");
                    });

                    if(runesContainer) runesContainer.innerHTML = ''; // Cleanup
                }, 2200); // Wait 2.2s for the full anime 3D sequence to finish

            } else {
                unlockError.style.display = "block";
                passkeyInput.value = "";
                passkeyInput.classList.add("shake-animation");
                setTimeout(() => passkeyInput.classList.remove("shake-animation"), 400);
            }
        });
    }

    // Modal logic
    const tourModal = document.getElementById("tour-modal");
    const closeTour = document.getElementById("close-tour");
    const tourVideo = document.getElementById("tour-video");
    const tourBtn = document.getElementById("tour-btn");
    const tourAudio = document.getElementById("tour-audio");

    if (tourVideo && tourAudio) {
        tourVideo.addEventListener("play", () => tourAudio.play().catch(e => { }));
        tourVideo.addEventListener("pause", () => tourAudio.pause());
        tourVideo.addEventListener("seeked", () => {
            if (!isNaN(tourAudio.duration) && tourAudio.duration > 0) {
                tourAudio.currentTime = tourVideo.currentTime % tourAudio.duration;
            }
        });
    }

    if (tourBtn && tourModal) {
        tourBtn.addEventListener("click", () => {
            tourModal.classList.add("show");
            if (tourVideo) {
                tourVideo.currentTime = 0;
                tourVideo.play(); // Triggers audio.play() automatically via the listener above
            }
        });

        closeTour.addEventListener("click", () => {
            tourModal.classList.remove("show");
            if (tourVideo) {
                tourVideo.pause(); // Triggers audio.pause() automatically via the listener above
            }
        });
    }

    // Vault UI Logic
    const certSeal = document.getElementById("certificate-seal");
    const smokeContainer = document.getElementById("smoke-container");
    const certViewer = document.getElementById("certificates-viewer");
    const scrollArea = document.getElementById("certificates-scroll-area");
    const certUpBtn = document.getElementById("cert-up-btn");
    const certDownBtn = document.getElementById("cert-down-btn");

    if (certSeal) {
        certSeal.addEventListener("click", () => {
            // Trigger smoke
            for(let i=0; i<30; i++) {
                const smoke = document.createElement("div");
                smoke.className = "cloud-particle";
                const angle = Math.random() * Math.PI * 2;
                const distance = 100 + Math.random() * 200;
                smoke.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
                smoke.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
                smoke.style.left = "50%";
                smoke.style.top = "50%";
                smokeContainer.appendChild(smoke);
            }
            
            // Seal sound & Engaging VFX
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) {
                const ctx = new AudioContext();
                
                // Helper for sounds
                const createOsc = (type, freq, time, duration, startVol) => {
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.type = type;
                    osc.frequency.setValueAtTime(freq, ctx.currentTime + time);
                    gain.gain.setValueAtTime(startVol, ctx.currentTime + time);
                    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + time + duration);
                    osc.start(ctx.currentTime + time);
                    osc.stop(ctx.currentTime + time + duration);
                };

                // Sparkle burst
                for(let j=0; j<8; j++) {
                    createOsc("sine", 800 + Math.random()*800, j*0.05, 0.4, 0.1);
                }
                
                // Heavy Boom
                createOsc("square", 150, 0, 0.8, 0.2);
                createOsc("sine", 60, 0, 1.2, 0.4);

                // Triumphant Fanfare
                setTimeout(() => {
                    const fanfare = [
                        { f: 523.25, t: 0, d: 0.2 },     // C5
                        { f: 523.25, t: 0.2, d: 0.2 },   // C5
                        { f: 523.25, t: 0.4, d: 0.2 },   // C5
                        { f: 659.25, t: 0.6, d: 0.4 },   // E5
                        { f: 587.33, t: 1.0, d: 0.2 },   // D5
                        { f: 783.99, t: 1.2, d: 0.6 }    // G5
                    ];
                    fanfare.forEach(note => {
                        createOsc("triangle", note.f, note.t, note.d, 0.2);
                        createOsc("sine", note.f, note.t, note.d, 0.2);
                    });
                }, 400);
            }

            // Visual Screen Shake & Flash
            const container = document.querySelector('.certificates-section');
            if (container) {
                container.classList.add("shake-animation");
                setTimeout(() => container.classList.remove("shake-animation"), 400);
            }

            const flashLayer = document.createElement("div");
            flashLayer.style.position = "fixed";
            flashLayer.style.inset = "0";
            flashLayer.style.background = "white";
            flashLayer.style.zIndex = "9999";
            flashLayer.style.opacity = "0.7";
            flashLayer.style.pointerEvents = "none";
            flashLayer.style.transition = "opacity 0.8s ease-out";
            document.body.appendChild(flashLayer);
            
            setTimeout(() => {
                flashLayer.style.opacity = "0";
                setTimeout(() => flashLayer.remove(), 800);
            }, 50);

            certSeal.style.display = "none";
            
            setTimeout(() => {
                certViewer.classList.remove("hidden");
                certViewer.classList.add("anime-fade-in");
            }, 600);
        });

        if (certUpBtn && certDownBtn && scrollArea) {
            certUpBtn.addEventListener("click", () => {
                scrollArea.scrollBy({ top: -350, behavior: 'smooth' });
            });
            certDownBtn.addEventListener("click", () => {
                scrollArea.scrollBy({ top: 350, behavior: 'smooth' });
            });
            
            // Hide scrollbar cleanly for dynamic container
            scrollArea.style.scrollbarWidth = "none";
            scrollArea.style.msOverflowStyle = "none";
        }
    }

    // Interactive 3D Card Tilt Effect
    const tiltCards = document.querySelectorAll(".glass-card, .card-unit, .feature-widget");
    tiltCards.forEach(card => {
        // Enable 3d transform for child elements optionally, but keep it on card for now
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Limit rotation to 8 degrees
            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            card.style.transition = "none"; // Instant follow while moving
        });
        
        card.addEventListener("mouseleave", () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            card.style.transition = "transform 0.5s ease-out"; // Smooth settling
        });

        card.addEventListener("mouseenter", () => {
            card.style.transition = "transform 0.1s ease-out";
        });
    });

    // Scroll Reveal Animation Logic
    const revealElements = document.querySelectorAll(".glass-card, .gallery-grid img, .hero-text-area, .event-list li");
    
    // Add initial reveal class
    revealElements.forEach(el => el.classList.add("reveal"));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal-active");
            } else {
                entry.target.classList.remove("reveal-active");
            }
        });
    }, {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Welcome Pop-up Logic
    const welcomeModal = document.getElementById("welcome-modal");
    const closeWelcomeBtn = document.getElementById("close-welcome-btn");

    if (welcomeModal && closeWelcomeBtn) {
        closeWelcomeBtn.addEventListener("click", () => {
            welcomeModal.classList.add("fade-out");
            const welcomeContent = welcomeModal.querySelector(".welcome-content");
            if (welcomeContent) welcomeContent.classList.add("fade-out");
            
            setTimeout(() => {
                welcomeModal.style.display = "none";
            }, 500);
        });
    }

});
