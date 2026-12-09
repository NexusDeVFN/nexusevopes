/* NexusEvoPES Project · shared script (EN / ES) */
( () => {
    const $ = id => document.getElementById(id);
    let lang = "en";
    try {
        if (localStorage.getItem("nx-lang") === "es")
            lang = "es"
    } catch (e) {}
    const esc = s => String(s).replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
    // Cambia este número por tu WhatsApp real (ej. 593999999999)
    const WA = t => "https://wa.me/593900000000?text=" + encodeURIComponent(t);

    const L = {
        en: {
            home: "Home",
            patch: "Patch",
            toolkit: "Toolkit",
            updates: "Updates",
            community: "Community",
            dbid: "Database ID",
            cta: "Become a member",
            fH: "Ready for the Overhaul Edition?",
            fP: "One membership: the patch, the launcher and every update while you're active.",
            fTag: "Make your game dreams come true. A project by NexusDeV.",
            fc1: "Project",
            fJoin: "Join",
            fLegal: "© 2026 NexusEvoPES Project by NexusDeV. Fan-made, not affiliated with or endorsed by Konami or Electronic Arts. eFootball & Pro Evolution Soccer are trademarks of Konami Digital Entertainment.",
            wa: "Hi NexusDeV, I have a question about NexusEvoPES.",
            top: "Back to top",
            btn: "ES",
            btnL: "Cambiar a Español",
            open: "Open menu",
            close: "Close menu"
        },
        es: {
            home: "Inicio",
            patch: "Parche",
            toolkit: "Toolkit",
            updates: "Actualizaciones",
            community: "Comunidad",
            dbid: "Base de Datos ID",
            cta: "Hazte miembro",
            fH: "¿Listo para la Overhaul Edition?",
            fP: "Una membresía: el parche, el launcher y cada actualización mientras estés activo.",
            fTag: "Haz tus sueños de juego realidad. Un proyecto de NexusDeV.",
            fc1: "Proyecto",
            fJoin: "Unirse",
            fLegal: "© 2026 NexusEvoPES Project por NexusDeV. Hecho por fans, no afiliado ni respaldado por Konami o Electronic Arts. eFootball y Pro Evolution Soccer son marcas registradas de Konami Digital Entertainment.",
            wa: "Hola NexusDeV, tengo una consulta sobre NexusEvoPES.",
            top: "Volver arriba",
            btn: "EN",
            btnL: "Switch to English",
            open: "Abrir menú",
            close: "Cerrar menú"
        }
    };

    const renders = [];
    const rvObs = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("in"); rvObs.unobserve(e.target) }
    }), { threshold: .12 }) : null;
    const reveal = (nodes, step=80) => [...nodes].forEach( (el, i) => {
        if (!rvObs || el.classList.contains("rv")) return;
        el.classList.add("rv");
        el.style.transitionDelay = (i % 3) * step + "ms";
        rvObs.observe(el)
    });

    const tilt = card => {
        if (!card || !matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) return;
        const zone = card.closest(".stage") || card.parentElement;
        zone.addEventListener("pointermove", e => {
            const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
            card.classList.add("live");
            card.style.setProperty("--ry", ((x - .5) * 16).toFixed(2) + "deg");
            card.style.setProperty("--rx", ((.5 - y) * 12).toFixed(2) + "deg");
            card.style.setProperty("--sx", (x * 100).toFixed(1) + "%");
            card.style.setProperty("--sy", (y * 100).toFixed(1) + "%")
        });
        zone.addEventListener("pointerleave", () => {
            card.classList.remove("live");
            ["--rx", "--ry"].forEach(k => card.style.setProperty(k, "0deg"));
            card.style.setProperty("--sx", "50%"); card.style.setProperty("--sy", "50%")
        })
    };

    window.DZ = {
        get lang() { return lang },
        T: o => o == null ? "" : typeof o === "string" ? o : o[lang],
        esc, WA, reveal, tilt,
        text(d) { Object.assign(L.en, d.en); Object.assign(L.es, d.es) },
        onLang(fn) { renders.push(fn) }
    };

    const start = () => {
        const hdr = $("hdr"), mb = $("menuB");
        const apply = () => {
            const t = L[lang];
            document.documentElement.lang = lang;
            document.querySelectorAll("[data-k]").forEach(a => { if (t[a.dataset.k] != null) a.textContent = t[a.dataset.k] });
            document.querySelectorAll("[data-kh]").forEach(a => { if (t[a.dataset.kh] != null) a.innerHTML = t[a.dataset.kh] });
            document.querySelectorAll("[data-wa]").forEach(a => a.href = WA(t[a.dataset.wa] || t.wa));
            $("lang").textContent = t.btn;
            $("lang").setAttribute("aria-label", t.btnL);
            mb.setAttribute("aria-label", hdr.classList.contains("open") ? t.close : t.open);
            document.querySelectorAll(".totop").forEach(a => a.setAttribute("aria-label", t.top));
            renders.forEach(f => f())
        };
        $("lang").onclick = () => {
            lang = lang === "en" ? "es" : "en";
            try { localStorage.setItem("nx-lang", lang) } catch (e) {}
            apply()
        };
        mb.onclick = () => {
            const o = hdr.classList.toggle("open");
            mb.setAttribute("aria-expanded", o);
            apply()
        };
        $("drop").addEventListener("click", e => {
            if (e.target.closest("a")) { hdr.classList.remove("open"); mb.setAttribute("aria-expanded", false); apply() }
        });

        const here = p => p.replace(/index\.html$/, "");
        const spy = () => {
            hdr.classList.toggle("sc", scrollY > 4);
            let cur = "";
            document.querySelectorAll("main section[id],footer[id]").forEach( (s, i) => {
                if (i === 0 || s.getBoundingClientRect().top < innerHeight * .4) cur = "#" + s.id
            });
            const links = [...document.querySelectorAll(".nav a,.drop a:not(.cta)")], same = a => here(a.pathname) === here(location.pathname);
            const hit = links.some(a => same(a) && a.hash === cur);
            links.forEach(a => {
                const on = same(a) && (a.hash ? a.hash === cur : !hit);
                if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current")
            })
        };
        addEventListener("scroll", spy, { passive: true });
        apply(); spy(); reveal(document.querySelectorAll("[data-rv]"))
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
} )();
