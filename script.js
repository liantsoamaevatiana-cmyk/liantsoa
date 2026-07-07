 
        // ━━━ DATA LAYER ━━━

        const navItems = [
            { label: "Accueil", href: "#accueil" },
            { label: "À propos", href: "#a-propos" },
            { label: "Compétences", href: "#competences" },
            { label: "Services", href: "#services" },
            { label: "Contact", href: "#contact" }
        ];

        const atouts = [
            { icon: "fa-solid fa-check", text: "Rigueur et précision dans le traitement des données" },
            { icon: "fa-solid fa-clock", text: "Respect des délais et fiabilité" },
            { icon: "fa-solid fa-language", text: "Bilingue français / anglais (niveau C1)" },
            { icon: "fa-solid fa-laptop", text: "Maîtrise des outils digitaux et CRM" },
            { icon: "fa-solid fa-users", text: "Pédagogie et patience dans l'enseignement" },
            { icon: "fa-solid fa-chart-line", text: "Autonomie et capacité d'adaptation" }
        ];

        const skills = [
            { name: "Saisie de données", level: 95, desc: "Rapidité, précision, organisation" },
            { name: "Traitement de données", level: 90, desc: "Excel, Google Sheets, nettoyage" },
            { name: "Enseignement français", level: 95, desc: "Grammaire, conjugaison, expression" },
            { name: "Enseignement anglais", level: 85, desc: "Conversation, grammaire, préparation exams" },
            { name: "Emailing / CRM", level: 88, desc: "Mailchimp, Brevo, campagnes, analytics" },
            { name: "Gestion de projet", level: 80, desc: "Planning, coordination, reporting" }
        ];

        const services = [
            {
                icon: "fa-solid fa-keyboard",
                title: "Saisie de données",
                desc: "Saisie rapide et précise de vos documents, formulaires, bases de données.",
                color: "#7c3aed"
            },
            {
                icon: "fa-solid fa-chart-simple",
                title: "Traitement de données",
                desc: "Nettoyage, organisation, analyse et mise en forme de vos données Excel/Sheets.",
                color: "#f59e0b"
            },
            {
                icon: "fa-solid fa-book-open",
                title: "Cours de français",
                desc: "Cours particuliers en ligne : grammaire, conjugaison, expression orale et écrite.",
                color: "#10b981"
            },
            {
                icon: "fa-solid fa-language",
                title: "Cours d'anglais",
                desc: "Anglais professionnel, conversation, préparation aux examens (TOEIC, IELTS).",
                color: "#3b82f6"
            }
        ];

        const contactInfo = [
            { icon: "fa-solid fa-envelope", label: "Email", value: "liantsoamaevatiana@gmail.com" },
            { icon: "fa-solid fa-phone", label: "Téléphone", value: "+261 38 41 064 74" },
            { icon: "fa-solid fa-location-dot", label: "Localisation", value: "Antananarivo, Madagascar" },
            { icon: "fa-solid fa-clock", label: "Disponibilité", value: "Lun - Ven / 8h - 17h" }
        ];

        const socialLinks = [
            { icon: "fa-brands fa-linkedin-in", url: "#", label: "LinkedIn" },
            { icon: "fa-brands fa-whatsapp", url: "https://wa.me/+261384106474", label: "WhatsApp" },
            { icon: "fa-brands fa-facebook-f", url: "#", label: "Facebook" },
            { icon: "fa-brands fa-upwork", url: "#", label: "Upwork" }
        ];

        // ━━━ RENDER FUNCTIONS ━━━

        function renderNav(items) {
            return items.map(i => `
                <li>
                    <a href="${i.href}" class="nav-link text-sm font-medium text-[#94a3b8] hover:text-white transition-colors" data-nav>
                        ${i.label}
                    </a>
                </li>
            `).join("");
        }

        function renderAtouts(items) {
            return items.map(a => `
                <li class="flex items-start gap-3">
                    <i class="${a.icon} text-emerald-400 mt-1 text-sm"></i>
                    <span class="text-[#cbd5e1] text-sm">${a.text}</span>
                </li>
            `).join("");
        }

        function renderSkills(items) {
            return items.map(s => `
                <div class="bg-[#1a1a2e] rounded-xl p-5 card-hover">
                    <div class="flex items-center justify-between mb-3">
                        <h3 class="font-semibold text-white">${s.name}</h3>
                        <span class="text-sm font-bold text-[#a78bfa]">${s.level}%</span>
                    </div>
                    <div class="skill-bar mb-2">
                        <div class="skill-fill" style="width: ${s.level}%"></div>
                    </div>
                    <p class="text-xs text-[#94a3b8]">${s.desc}</p>
                </div>
            `).join("");
        }

        function renderServices(items) {
            return items.map(s => `
                <div class="bg-[#1a1a2e] rounded-xl p-6 card-hover glow">
                    <div class="service-icon mb-4">
                        <i class="${s.icon}"></i>
                    </div>
                    <h3 class="text-lg font-semibold text-white mb-2">${s.title}</h3>
                    <p class="text-sm text-[#94a3b8] leading-relaxed">${s.desc}</p>
                </div>
            `).join("");
        }

        function renderContactInfo(items) {
            return items.map(c => `
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 rounded-lg bg-[#7c3aed]/15 flex items-center justify-center text-[#a78bfa] flex-shrink-0">
                        <i class="${c.icon}"></i>
                    </div>
                    <div>
                        <p class="text-xs text-[#64748b] uppercase tracking-wider">${c.label}</p>
                        <p class="text-sm text-white font-medium">${c.value}</p>
                    </div>
                </div>
            `).join("");
        }

        function renderSocial(items) {
            return items.map(s => `
                <a href="${s.url}" class="w-10 h-10 rounded-lg bg-[#7c3aed]/15 flex items-center justify-center text-[#a78bfa] hover:bg-[#7c3aed] hover:text-white transition-all" aria-label="${s.label}" data-social>
                    <i class="${s.icon}"></i>
                </a>
            `).join("");
        }

        // ━━━ MOUNT ━━━

        document.getElementById("nav-list").innerHTML = renderNav(navItems);
        document.getElementById("mobile-nav-list").innerHTML = renderNav(navItems);
        document.getElementById("atouts-list").innerHTML = renderAtouts(atouts);
        document.getElementById("skills-grid").innerHTML = renderSkills(skills);
        document.getElementById("services-grid").innerHTML = renderServices(services);
        document.getElementById("contact-info-list").innerHTML = renderContactInfo(contactInfo);
        document.getElementById("social-list").innerHTML = renderSocial(socialLinks);

        // ━━━ EVENT DELEGATION ━━━

        document.addEventListener("click", function(e) {
            // Navigation smooth scroll
            const link = e.target.closest("a[href^='#']");
            if (link) {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute("href"));
                if (target) {
                    target.scrollIntoView({ behavior: "smooth" });
                }
                // Fermer le menu mobile si ouvert
                const mobileMenu = document.getElementById("mobile-menu");
                if (mobileMenu && !mobileMenu.classList.contains("hidden")) {
                    mobileMenu.classList.add("hidden");
                }
            }
        });

        // ━━━ MOBILE MENU TOGGLE ━━━

        document.getElementById("mobile-menu-btn").addEventListener("click", function() {
            const menu = document.getElementById("mobile-menu");
            menu.classList.toggle("hidden");
            const icon = this.querySelector("i");
            if (menu.classList.contains("hidden")) {
                icon.className = "fas fa-bars";
            } else {
                icon.className = "fas fa-times";
            }
        });

        // ━━━ CONTACT FORM ━━━

        document.getElementById("contact-form").addEventListener("submit", function(e) {
            e.preventDefault();
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !message) {
                showToast("Veuillez remplir tous les champs obligatoires.", "error");
                return;
            }

            // Simuler l'envoi
            const btn = this.querySelector("button[type='submit']");
            const original = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi...';
            btn.disabled = true;

            setTimeout(function() {
                btn.innerHTML = original;
                btn.disabled = false;
                document.getElementById("name").value = "";
                document.getElementById("email").value = "";
                document.getElementById("subject").value = "";
                document.getElementById("message").value = "";
                showToast("Message envoyé avec succès ! Je vous répondrai rapidement.", "success");
            }, 1500);
        });

        // ━━━ TOAST ━━━

        function showToast(msg, type) {
            const toast = document.getElementById("toast");
            const toastMsg = document.getElementById("toast-message");
            toastMsg.textContent = msg;
            if (type === "error") {
                toast.style.background = "#991b1b";
            } else {
                toast.style.background = "#166534";
            }
            toast.classList.add("show");
            setTimeout(function() {
                toast.classList.remove("show");
            }, 4000);
        }

        // ━━━ ANIMATION AU SCROLL POUR LES SKILLS ━━━

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bars = entry.target.querySelectorAll(".skill-fill");
                    bars.forEach(bar => {
                        const w = bar.style.width;
                        bar.style.width = "0";
                        setTimeout(function() {
                            bar.style.width = w;
                        }, 200);
                    });
                }
            });
        }, { threshold: 0.3 });

        const skillsGrid = document.getElementById("skills-grid");
        if (skillsGrid) observer.observe(skillsGrid);

        // ━━━ LOGO CLICK ━━━
        document.getElementById("logo-link").addEventListener("click", function(e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
        });

        console.log("✨ Portfolio LIANTSOA Maevatiana Rebekà chargé avec succès !");
    