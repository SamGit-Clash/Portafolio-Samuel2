/* =====================================================
   PORTAFOLIO ESTUDIANTIL - SAMUEL EMILIO LARA
   JavaScript puro (sin frameworks adicionales).
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       ELEMENTOS DEL DOCUMENTO
    ====================================== */

    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    const themeToggleText = document.getElementById("themeToggleText");
    const themeColorMeta = document.getElementById("themeColorMeta");

    const contactForm = document.getElementById("contactForm");
    const navbarCollapse = document.getElementById("navbarContenido");

    const prefersDarkScheme = window.matchMedia(
        "(prefers-color-scheme: dark)"
    );

    /* =====================================
       CONFIGURACIÓN DEL MODO OSCURO
    ====================================== */

    let hasSavedTheme = false;
    let savedTheme = null;

    /*
       Leer la preferencia guardada.
       Se protege el acceso por si el navegador
       bloquea localStorage.
    */

    try {

        savedTheme = localStorage.getItem("portfolio-theme");

    } catch (error) {

        console.warn(
            "No fue posible leer la preferencia de tema:",
            error
        );

    }

    hasSavedTheme =
        savedTheme === "dark" ||
        savedTheme === "light";

    /*
       Función para aplicar el tema.
    */

    function applyTheme(theme) {

        const isDark = theme === "dark";

        document.body.classList.toggle("dark", isDark);

        /*
           Cambiar icono del botón.
        */

        if (themeIcon) {

            themeIcon.classList.toggle("fa-sun", isDark);
            themeIcon.classList.toggle("fa-moon", !isDark);

        }

        /*
           Actualizar texto accesible.
        */

        const actionText = isDark
            ? "Activar modo claro"
            : "Activar modo oscuro";

        if (themeToggle) {

            themeToggle.setAttribute("aria-label", actionText);
            themeToggle.setAttribute("title", actionText);

            themeToggle.setAttribute(
                "aria-pressed",
                String(isDark)
            );

        }

        if (themeToggleText) {

            themeToggleText.textContent = actionText;

        }

        /*
           Cambiar el color de la barra
           del navegador según el tema.
        */

        if (themeColorMeta) {

            themeColorMeta.setAttribute(
                "content",
                isDark ? "#343a40" : "#8a4356"
            );

        }

    }

    /*
       Determinar el tema inicial.

       Prioridad:
       1. Preferencia guardada.
       2. Preferencia del sistema.
       3. Modo claro como alternativa.
    */

    applyTheme(
        hasSavedTheme
            ? savedTheme
            : (prefersDarkScheme.matches ? "dark" : "light")
    );

    /*
       Botón para alternar entre temas.
    */

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            const nextTheme =
                document.body.classList.contains("dark")
                    ? "light"
                    : "dark";

            applyTheme(nextTheme);

            /*
               Guardar la preferencia del usuario.
            */

            try {

                localStorage.setItem(
                    "portfolio-theme",
                    nextTheme
                );

                hasSavedTheme = true;

            } catch (error) {

                console.warn(
                    "No fue posible guardar la preferencia de tema:",
                    error
                );

            }

        });

    }

    /*
       Detectar cambios en el tema del sistema.
       Solo se aplica automáticamente cuando
       el usuario no ha elegido un tema manual.
    */

    function handleSystemThemeChange(event) {

        if (!hasSavedTheme) {

            applyTheme(event.matches ? "dark" : "light");

        }

    }

    if (typeof prefersDarkScheme.addEventListener === "function") {

        prefersDarkScheme.addEventListener(
            "change",
            handleSystemThemeChange
        );

    } else if (typeof prefersDarkScheme.addListener === "function") {

        // Compatibilidad con navegadores antiguos.

        prefersDarkScheme.addListener(
            handleSystemThemeChange
        );

    }

    /* =====================================
       DESPLAZAMIENTO SUAVE
    ====================================== */

    document.querySelectorAll('a[href^="#"]').forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const targetElement = document.querySelector(targetId);

            if (!targetElement) {
                return;
            }

            event.preventDefault();

            /*
               Desplazamiento suave.
               Respeta las preferencias de accesibilidad.
            */

            targetElement.scrollIntoView({

                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "auto" : "smooth",

                block: "start"

            });

            /*
               Cerrar el menú en dispositivos móviles.
            */

            if (
                navbarCollapse &&
                navbarCollapse.classList.contains("show") &&
                window.bootstrap &&
                window.bootstrap.Collapse
            ) {

                window.bootstrap.Collapse
                    .getOrCreateInstance(navbarCollapse)
                    .hide();

            }

        });

    });

    /* =====================================
       FORMULARIO DE CONTACTO
    ====================================== */

    if (contactForm) {

        contactForm.addEventListener("submit", (event) => {

            /*
               Evitar que la página se recargue.
            */

            event.preventDefault();

            /*
               Activar validación de Bootstrap.
            */

            contactForm.classList.add("was-validated");

            /*
               Comprobar los campos obligatorios.
            */

            if (!contactForm.checkValidity()) {

                contactForm.reportValidity();

                const firstInvalid =
                    contactForm.querySelector(":invalid");

                if (firstInvalid) {
                    firstInvalid.focus();
                }

                return;

            }

            /*
               Simulación del envío.
               No se transmite información a un servidor.
            */

            window.alert("¡Mensaje enviado! 📧");

            /*
               Limpiar el formulario.
            */

            contactForm.reset();

            contactForm.classList.remove("was-validated");

        });

    }

    /* =====================================
       NAVEGACIÓN ACTIVA
    ====================================== */

    const sections = document.querySelectorAll(
        "main > header[id], main > section[id]"
    );

    const navigationLinks = document.querySelectorAll(
        ".navbar .nav-link"
    );

    /*
       Detectar qué sección está visible.
    */

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (!entry.isIntersecting) {
                        return;
                    }

                    const currentHash = `#${entry.target.id}`;

                    navigationLinks.forEach((link) => {

                        const isCurrent =
                            link.getAttribute("href") === currentHash;

                        link.classList.toggle(
                            "active",
                            isCurrent
                        );

                        if (isCurrent) {

                            link.setAttribute(
                                "aria-current",
                                "page"
                            );

                        } else {

                            link.removeAttribute("aria-current");

                        }

                    });

                });

            },

            {
                root: null,
                rootMargin: "-28% 0px -62% 0px",
                threshold: 0
            }

        );

        sections.forEach((section) => {

            sectionObserver.observe(section);

        });

    }

    /* =====================================
       MENSAJE DE INICIALIZACIÓN
    ====================================== */

    console.info(
        "Portafolio estudiantil de Samuel Emilio Lara listo. 🚀"
    );

});