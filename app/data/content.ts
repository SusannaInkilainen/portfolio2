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
        title: "Luovuus",
        text: "Luovuus kulkee mukana kaikessa tekemisessäni. Piirrän, kirjoitan ja rakennan omia projekteja, joissa koodi, kuvat ja tarinat kohtaavat.",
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
        title: "Backend & tietokannat",
        items: ["PHP", "SQL", "Tietokantasuunnittelu", "Ylläpitopaneelit"],
    },
    {
        title: "Tekoäly & agentit",
        items: [
            "Claude & Claude Code",
            "GitHub Copilot",
            "Agenttien ohjaaminen",
            "Kehotesuunnittelu",
            "Kontekstiohjeet (AGENTS.md)",
            "Tekoälyn tuotoksen tarkistus",
        ],
    },
    {
        title: "Tutkimus & data",
        items: ["MATLAB", "Lua", "D-Flow", "Reaaliaikaiset palautejärjestelmät", "Liikkeenkaappaus", "Voima-anturointi", "Liikeanalyysi", "Datan käsittely", "Data-analyysi", "Aineistonhallinta", "Biomekaniikka", "Pilottitutkimukset"],
    },
    {
        title: "Työkalut",
        items: ["Git & GitHub", "Vite", "npm", "WebStorm"],
    },
    {
        title: "XR & pelikehitys",
        items: ["Unity", "Mobiilipelit", "Meta Quest 3", "XR-teknologia", "Kuntoutussovellukset"],
    },
    {
        title: "Luovuus",
        items: ["Piirtäminen", "Kirjoittaminen", "Visuaalinen suunnittelu", "Tarinankerronta"],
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
            "Ongelmanratkaisu",
            "Projektinhallinta",
            "Nopea oppiminen",
            "Kommunikointi tiimissä",
        ],
    },
];

// Tekoälyosaamisen erittely Minä-sivulle.
export const aiSkills = {
    intro:
        "Käytän tekoälyä päivittäisenä työparina koodauksessa ja suunnittelussa. Tärkeintä ei ole pelkkä työkalu, vaan ymmärrys siitä, miten agenttia ohjataan ja miten sen jälki varmistetaan.",
    tools: [
        { name: "Claude & Claude Code", text: "Agenttipohjainen kehitys: koko ominaisuuksien toteutus, refaktorointi ja virheiden selvitys suoraan repositoriossa." },
        { name: "GitHub Copilot", text: "Koodin täydennys ja nopeat ehdotukset editorissa arjen koodaustyössä." },
    ],
    practices: [
        "Tehtävien rajaaminen ja selkeiden ohjeiden antaminen agentille",
        "Projektikohtaiset kontekstiohjeet (CLAUDE.md / AGENTS.md), jotta agentti tuntee projektin käytännöt",
        "Agentin työskentely omassa Git-haarassa ja muutosten katselmointi ennen yhdistämistä",
        "Tuotoksen varmistaminen: build, lint, tyyppitarkistus ja kuvakaappaukset",
        "Virheiden selvittäminen yhdessä agentin kanssa lokien ja virheilmoitusten pohjalta",
        "Agentin käyttöoikeuksien ja ympäristön (esim. verkkoyhteydet) hallinta",
    ],
};

export type ProjectImage = { src: string; alt: string; caption?: string };

export type Project = {
    title: string;
    year: string;
    description: string;
    tags: string[];
    links?: { label: string; href: string }[];
    // Nostoprojektin lisätiedot
    featured?: boolean;
    // "contain" näyttää kuvat kokonaan rajaamatta (esim. mobiilipelin kuvakaappaukset)
    galleryFit?: "cover" | "contain";
    subtitle?: string;
    points?: string[];
    gallery?: ProjectImage[];
    quote?: { text: string; source: string };
};

export const projects: Project[] = [
    {
        title: "Grimoir Stable",
        subtitle: "Virtuaalitalli ja sen komentokeskus",
        year: "2025–",
        featured: true,
        description:
            "Grimoir Stable on itse suunnittelemani ja toteuttamani virtuaalitalli, joka yhdistää ohjelmoinnin ja luovan tekemisen. Sivusto toimii PHP:llä ja SQL-tietokannalla, ja sen sisältö, piirrokset ja tarinat ovat omaa käsialaani.",
        points: [
            "PHP-backend ja SQL-tietokanta hevosille, sukutauluille, kilpailutuloksille ja päiväkirjoille",
            "Komentokeskus: oma ylläpitopaneeli, jolla tallin hevosia ja sisältöä hallitaan selaimessa",
            "Suodatettavat hevoslistaukset ja yksityiskohtaiset hevosprofiilit",
            "Omat piirrokset ja kuvitukset sekä kirjoitetut tarinat tallin arjesta",
            "Visuaalinen ilme ja käyttöliittymä suunniteltu alusta asti itse",
        ],
        tags: ["PHP", "SQL", "Tietokannat", "Piirtäminen", "Kirjoittaminen", "UI-suunnittelu"],
        links: [{ label: "Vieraile sivustolla", href: "https://grimoir.pullasusi.net/" }],
        gallery: [
            { src: "/images/grimoir/etusivu.jpg", alt: "Grimoir Stablen etusivu, jossa piirrettyjä hevosia vuoristomaisemassa", caption: "Etusivu ja oma kuvitus" },
            { src: "/images/grimoir/hevoset.jpg", alt: "Grimoir Stablen hevoslistaus suodattimineen", caption: "Suodatettava hevoslistaus" },
            { src: "/images/grimoir/hevosprofiili.jpg", alt: "Hevosen profiilisivu tietoineen ja laatuarvosteluineen", caption: "Hevosprofiili tietokannasta" },
            { src: "/images/grimoir/tallikirja.jpg", alt: "Tallikirja, jossa tarinoita tallin arjesta", caption: "Tallikirja ja tarinat" },
            // TODO: Lisää komentokeskuksen kuvat tänne, esim.
            // { src: "/images/grimoir/komentokeskus-1.jpg", alt: "...", caption: "Komentokeskus" },
        ],
    },
    {
        title: "Reaaliaikainen palaute polvinivelen kuormituksesta",
        subtitle: "Tutkimusteknikko · Itä-Suomen yliopisto & Pohjois-Savon hyvinvointialue",
        year: "2025–2026",
        featured: true,
        description:
            "Kehitin tutkimusprojektin tarpeisiin ohjelman, joka antaa juoksumatolla kävelevälle henkilölle reaaliaikaista palautetta polvinivelen kuormituksesta kävelyn aikana. Ohjelma toteutettiin juoksumattojärjestelmän omalla ohjelmistolla, joka tarjosi alustan datan käsittelyyn ja visualisointiin. Datankäsittely tehtiin Lua-kielellä, jonka opettelin projektia varten.",
        points: [
            "Perehtyminen mittausteknologioihin: juoksumaton voima-anturointi, liikeanalyysijärjestelmä ja niiden ohjelmistot",
            "Ihmisen liikkumisen biomekaniikan ymmärtäminen ohjelman kehitystyön pohjaksi",
            "Modulaariset Lua-datankäsittelymoduulit, jotka mahdollistavat välittömän biomekaanisen palautteen",
            "Lopputulos palvelee tutkimuksen tarpeita erinomaisesti ja ylitti alkuoletukset",
            "Tutkimusryhmän laiteosaamisen kasvattaminen tulevia tutkimusprojekteja varten",
            "Avustaminen aineistonhallinnassa, tutkimusmittauksissa, data-analyysissä ja tieteellisen julkaisun valmistelussa",
        ],
        tags: ["Lua", "D-Flow", "MATLAB", "Biomekaniikka", "Liikeanalyysi", "Reaaliaikainen data", "Tutkimus"],
        quote: {
            text: "Susanna oli nopea oppija ja pystyi nopeasti etenemään itse ohjelmiston kehitysvaiheeseen. […] ohjelmasta syntyi erinomaisesti tutkimuksen tarpeita palveleva ja lopputulos on jopa alkuoletusta parempi.",
            source: "Työtodistus, tutkimusprojektin vastuuhenkilö",
        },
    },
    {
        title: "Mobiilipeli lukuhetken rinnalla",
        subtitle: "Opinnäytetyö · Savonia-ammattikorkeakoulu",
        year: "2024",
        featured: true,
        description:
            "Opinnäytetyönä kehitin mobiilipelin, joka tukee lapsen keskittymistä ”Minun äitini”- ja ”Minun isäni”-kirjojen lukemisen aikana. Kirjat kertovat äidin tai isän masennuksesta lapsen silmin. Työ toteutettiin yhteistyössä Savon mielenterveysomaiset – FinFami ry:n kanssa. Peli tarjoaa kevyen lähestymisen vaikeaan aiheeseen viemättä liikaa huomiota kirjalta.",
        points: [
            "Unity-pelimoottorilla toteutettu sovellus, jossa neljä minipeliä: nallen etsiminen, hiekkakakkujen rakentaminen, pyykkien lajittelu ja jalkapallo",
            "Suunniteltu leikki-ikäisille (n. 5–7-vuotiaille): yksinkertaiset kontrollit ja selkeät tehtävät",
            "Visuaalisiin ikoneihin perustuva käyttöliittymä lapsille, jotka eivät vielä osaa lukea",
            "Yhtenäinen ulkoasu ja eri laitteille skaalautuva käyttöliittymä",
            "Teoriaosuudessa masennus sairautena, sen vaikutukset lapseen ja lapsen mielenterveyttä suojaavat tekijät",
        ],
        tags: ["Unity", "Mobiilipeli", "Käyttöliittymäsuunnittelu", "Saavutettavuus", "Yhteistyöprojekti"],
        links: [{ label: "Lue opinnäytetyö", href: "https://urn.fi/URN:NBN:fi:amk-2024121335407" }],
        galleryFit: "contain",
        gallery: [
            { src: "/images/opinnaytetyo/valikko.png", alt: "Pelin päävalikko, jossa neljä minipeliä kuvakkeineen", caption: "Päävalikko: neljä minipeliä" },
            { src: "/images/opinnaytetyo/etsi-nalle.png", alt: "Etsi nalle -minipeli, jossa nalle piilossa huoneessa", caption: "Etsi nalle" },
            { src: "/images/opinnaytetyo/hiekkakakut.png", alt: "Hiekkalaatikko-minipeli, jossa lapioidaan hiekkaa ämpäriin", caption: "Rakenna hiekkalinna" },
            { src: "/images/opinnaytetyo/pyykit.png", alt: "Pyykkien lajittelu oikean värisiin laatikoihin", caption: "Lajittele pyykit" },
            { src: "/images/opinnaytetyo/unity-editori.png", alt: "Nalle-objekti Unity-editorissa komponentteineen", caption: "Kehitystyötä Unity-editorissa" },
        ],
    },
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
