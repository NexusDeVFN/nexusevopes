/* NexusEvoPES Project · Toolkit Apps (EN / ES) */
( () => {
    const TOOLS = [{
        id: "face-converter",
        n: "Face Converter",
        tint: "225,120,105",
        v: "v1.5.1",
        rel: 1,
        p: { en: "US$55", es: "US$55" },
        tag: { en: "New faces, the old skeleton.", es: "Nuevas caras, el esqueleto clásico." },
        d: { en: "Converts eFootball and FC 27 faces, ready to drop into your game.", es: "Convierte faces de eFootball y FC 27, listas para instalar en tu juego." },
        f: [
            [{ en: "Single, batch or project", es: "Individual, por lotes o proyecto" }, { en: "Convert one face, a whole folder, or keep a project per team.", es: "Convierte una face, una carpeta completa o guarda un proyecto por equipo." }],
            [{ en: "3D face preview", es: "Vista previa 3D" }, { en: "Rotate, move and zoom every face before it goes into the game.", es: "Rota, mueve y haz zoom en cada face antes de exportarla al juego." }],
            [{ en: "Build CPK", es: "Generar CPK" }, { en: "A project builds straight into a CPK, ready to load.", es: "El proyecto se compila directamente en un CPK listo para cargar." }]
        ]
    }, {
        id: "database-editor",
        n: "Database Editor",
        tint: "80,135,230",
        v: "v1.1.0",
        tag: { en: "One app, the whole database.", es: "Una app, toda la base de datos." },
        d: { en: "Players, teams, competitions, even text in 18 languages.", es: "Jugadores, equipos, competiciones y textos en 18 idiomas." },
        f: [
            [{ en: "Every part of the database", es: "Toda la base de datos" }, { en: "Players, teams, coaches, competitions and stadiums.", es: "Jugadores, equipos, entrenadores, competiciones y estadios." }],
            [{ en: "Transfers and bulk edit", es: "Fichajes y edición masiva" }, { en: "Move players, duplicate them, or change many at once.", es: "Mueve jugadores, duplícalos o edita varios a la vez." }]
        ]
    }, {
        id: "audio-editor",
        n: "Audio Editor",
        tint: "150,105,230",
        v: "v0.1.0",
        tag: { en: "Stadium sound, your version.", es: "El sonido del estadio, a tu manera." },
        d: { en: "Commentary, callnames, chants and walk-out music.", es: "Comentarios, callnames, cánticos y música de salida." },
        f: [
            [{ en: "Callname builder", es: "Creador de Callnames" }, { en: "Give new players their own spoken names.", es: "Asigna nombres hablados personalizados a nuevos jugadores." }],
            [{ en: "Chants & walk-out music", es: "Cánticos y música" }, { en: "Crowd chants and stadium atmosphere in one app.", es: "Cánticos de hinchada y ambiente de estadio en una sola app." }]
        ]
    }, {
        id: "cpk-manager",
        n: "CPK Manager",
        tint: "70,175,215",
        v: "v2.0",
        tag: { en: "Unpack and build CPKs.", es: "Desempaqueta y construye CPKs." },
        d: { en: "Works with the official schema, no re-extracting.", es: "Trabaja con el esquema oficial, sin re-extraer innecesariamente." },
        f: [
            [{ en: "Explore like folders", es: "Explora como carpetas" }, { en: "Open a CPK and browse it as a folder tree, with image previews.", es: "Abre un CPK y navégalo como árbol de carpetas con vista previa." }],
            [{ en: "Protection & Locks", es: "Protección y cifrado" }, { en: "Built-in archive protection and licensing compatibility.", es: "Compatible con bloqueo y protección de archivos CPK." }]
        ]
    }, {
        id: "hud-editor",
        n: "HUD Editor",
        tint: "215,95,165",
        v: "v0.1.0",
        tag: { en: "Redesign the menus visually.", es: "Rediseña los menús visualmente." },
        d: { en: "Menus, video backgrounds and HUD in one CPK.", es: "Menús, fondos de video y marcador HUD en un solo CPK." },
        f: [
            [{ en: "Visual menu editor", es: "Editor visual de menús" }, { en: "Header, tiles, ribbons and screens, laid out the way you see them.", es: "Cabeceras, mosaicos y pantallas tal como se ven en el juego." }],
            [{ en: "Export or install", es: "Exportar o instalar" }, { en: "Export a CPK, or install it to the game in one click.", es: "Exporta un CPK o instálalo en el juego con un clic." }]
        ]
    }];

    const TX = {
        all: { en: "All", es: "Todos" },
        rel: { en: "Released", es: "Disponible" },
        soon: { en: "Coming soon", es: "Próximamente" },
        lic: { en: "Personal licence", es: "Licencia personal" },
        buy: { en: "Buy now", es: "Comprar ahora" },
        ask: { en: "Ask about the release", es: "Consultar lanzamiento" },
        more: { en: "See the app", es: "Ver aplicación" },
        none: { en: "No apps here yet.", es: "Aún no hay aplicaciones aquí." },
        buyMsg: { en: "Hi NexusDeV, I would like to buy ", es: "Hola NexusDeV, me gustaría adquirir " },
        askMsg: { en: "Hi NexusDeV, when will this be released: ", es: "Hola NexusDeV, ¿cuándo saldrá esta herramienta?: " }
    };

    const art = (t, cls="") => {
        const m = `-webkit-mask-image:url(assets/img/tools/logo/${t.id}.svg);mask-image:url(assets/img/tools/logo/${t.id}.svg)`;
        return `<div class="tart ${cls}" style="--tint:${t.tint}" aria-hidden="true"><span class="tapp"><i style="${m}"></i></span></div>`
    };

    window.DZT = { TOOLS, TX, art };
} )();
