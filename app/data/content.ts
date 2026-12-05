// Kaikki sivuston tekstisisältö yhdessä paikassa.
// Tekstit on siirretty vanhasta portfoliosta (susannainkilainen.github.io/Portfolio).

export const site = {
    name: "Susanna Inkiläinen",
    role: "IT-insinööri",
    location: "Kuopio, Suomi",
    languages: "Suomi • Englanti",
    // TODO: Lisää sähköpostiosoite, niin yhteydenottolomake avaa viestin
    // suoraan sähköpostiohjelmaan. Tyhjänä lomake piilotetaan.
    email: "",
    github: "https://github.com/SusannaInkilainen",
    linkedin: "https://www.linkedin.com/in/susanna-inkil%C3%A4inen/",
};

export const hero = {
    eyebrow: "IT-insinööri • Full Stack -kehittäjä",
    title: {
        before: "Learning ",
        first: "everything",
        middle: " about ",
        second: "anything",
    },
    tagline: "Haluna päästä kehittämään, vaikuttamaan ja luomaan uutta.",
};

export const quote = "Hello world!";

export const highlights = [
    {
        title: "IT-insinööri",
        text: "Intohimoihini kuuluu uusien asioiden oppiminen ja tiedon hakeminen.",
    },
    {
        title: "Ratkaisukeskeinen",
        text: "Olen nopea työssäni, uskallan ajatella boksin ulkopuolelta ja olen valmis etsimään ratkaisuja ongelmiin.",
    },
    {
        title: "Tekoäly",
        text: "Tekköö sitä tätä ja tuota tekoälyllä, kantsii koklaa now.",
    },
];

export const about = {
    intro:
        "Valmistuin IT-insinööriksi vuonna 2024. Nautin sovellusten kehittämisestä, joissa yhdistyvät selkeä koodi, harkittu suunnittelu ja hyvä käyttökokemus.",
    education:
        "Olen aina ollut innokas oppimaan uutta. Opiskelu on ollut minulle helppoa, sekä olen motivoitunut uusista asioista. Olen aina halunnut kehittää itseäni eteenpäin ja osallistunut aktiivisesti tarjolla oleviin koulutuksiin. Sormi ei mene suuhun keittiössäkään, sillä kävin vuoden verran kokkiopintoja.",
    work:
        "Monessa pesusoikossa olen käynyt ja se on opettanut minulle paljon. En pelkää liata käsiäni, enkä pelästy teknisiä asioita tai pelkää purkaa ja kasata laitteita. Olen parhaimmillani stressaavissa tilanteissa.",
    workExtra:
        "Näiden lisäksi olen siivonnut monissa eri kohteissa, työskennellyt ravintola-alalla (baari, pikaruokala, ravintola), ollut töissä jäätelötehtaalla sekä hevospuolella.",
};

export const skillGroups = [
    {
        title: "Frontend",
        items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"],
    },
    {
        title: "Työkalut",
        items: ["Git & GitHub", "Vite", "npm", "WebStorm"],
    },
    {
        title: "XR",
        items: ["Meta Quest 3", "Kuntoutussovellukset", "XR-teknologia"],
    },
    {
        title: "Työelämätaidot",
        items: [
            "Itseohjautuva työskentely",
            "Tiedonhaku",
            "Asiakaspalvelu",
            "Konfliktien ratkaiseminen",
            "Priorisointi",
            "Aikataulutus",
        ],
    },
];

export type Project = {
    title: string;
    year: string;
    description: string;
    tags: string[];
    links?: { label: string; href: string }[];
};

export const projects: Project[] = [
    {
        title: "Kuntoutussovellus Quest 3 -laseille",
        year: "2024",
        description:
            "Savonian XR Centerin harjoittelussa kehitetty kuntoutussovellus Meta Quest 3 -virtuaalilaseille. Projektissa pääsin syventymään XR-teknologiaan ja itseohjautuvaan kehitystyöhön.",
        tags: ["XR", "Meta Quest 3", "Kuntoutus"],
    },
    {
        title: "Portfolio v2",
        year: "2026",
        description:
            "Tämä sivusto. Uudistettu portfolio, joka on rakennettu Next.js:llä ja TypeScriptillä. Animaatiot on tehty Motionilla ja tyylit Tailwind CSS:llä.",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
        links: [{ label: "Lähdekoodi", href: "https://github.com/SusannaInkilainen/portfolio2" }],
    },
    {
        title: "Portfolio v1",
        year: "2025",
        description:
            "Ensimmäinen portfolioni, joka on rakennettu Reactilla ja Vitellä. Sivusto on julkaistu GitHub Pagesissa.",
        tags: ["React", "Vite", "Tailwind CSS"],
        links: [
            { label: "Sivusto", href: "https://susannainkilainen.github.io/Portfolio/" },
            { label: "Lähdekoodi", href: "https://github.com/SusannaInkilainen/Portfolio" },
        ],
    },
    {
        title: "Savonia XR Centerin verkkosivut",
        year: "2024",
        description:
            "Osana harjoittelua päivitin Savonian XR Centerin verkkosivuja ja osallistuin Centerin päivittäiseen toimintaan.",
        tags: ["Verkkosivut", "Sisällönhallinta"],
    },
];
