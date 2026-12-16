
export interface TimelineEvent {
    id: number;
    year: string;
    title: string;
    description: string;
    learning: string;
    type: "education" | "work";
    meta?: string;
}
export const timelineData: TimelineEvent[] = [
    {
        id: 9,
        title: 'Tutkimusteknikko, Itä-Suomen yliopisto',
        year: '01/2026 - 06/2026',
        meta: 'Kuopio · Kokoaikainen · Paikan päällä',
        description:
            'Projektityö. Kävelyn biomekaniikkaa reaaliajassa analysoivan ja sen avulla palautetta antavan sovelluksen jatkokehitys. Sovelluksen käyttöönotto ja perehdyttäminen tutkimustoiminnassa, pilottitutkimuksen toteuttaminen sekä datan käsittely. Muissa tutkimustoimissa avustaminen.',
        learning: 'MATLAB, Lua, Datan käsittely, Perehdyttäminen',
        type: "work",
    },
    {
        id: 10,
        title: 'Software Developer, Pohjois-Savon hyvinvointialue',
        year: '10/2025 - 12/2025',
        meta: 'Kuopio · Kokoaikainen · Paikan päällä',
        description:
            'Kehitin modulaarisen reaaliaikaisen palautejärjestelmän liikkeenkaappaus- ja maareaktiovoima-analyysiin. Toteutin Lua-pohjaisia datankäsittelymoduuleja, jotka mahdollistavat välittömän biomekaanisen palautteen.',
        learning: 'Lua, D-Flow, Reaaliaikaiset järjestelmät, Liikkeenkaappaus',
        type: "work",
    },
    {
        id: 1,
        title: 'Harjoittelu, Savonian XR Center',
        year: '2024, 5kk',
        description:
            'Savonian XR Centerillä harjoitteluuni kuului Centerin päivittäiseen toimintaan osallistuminen, verkkosivujen päivitys, sekä kuntoutussovelluksen kehittäminen Quest3 -virtuaalilaseille',
        learning: 'Itseohjautuva työskentely, tiedonhaku, xr-teknologia',
        type: "work",
    },
    {
        id: 2,
        title: 'Kahviteknikko, Jobmeal',
        year: '2022, 4kk (kesätyö)',
        description:
            'JobMeal tarjosi minulle mahdollisuuden päästä tutustumaan kahviteknikon maailmaan. Huolsin ja täytin asiakaskohteissa kahvikoneita.',
        learning: 'Itsenäinen työskentely, päivän aikatauluttaminen, loogisen ajattelun kehittyminen',
        type: "work",
    },
    {
        id: 3,
        title: 'Myyntineuvottelija, PrimeSales oy',
        year: '08/2019 - 08/2021',
        description:
            'Vastuullani oli palvelujen lisämyynti omille asiakkaille. Työskentelin osittain etänä.',
        learning: 'Asiakaspalvelu, konfliktien ratkaiseminen',
        type: "work",
    },
    {
        id: 4,
        title: 'Siivooja, Coor Service Oy',
        year: '05/2018 - 08/2019',
        description:
            'Kohteinani oli toimistoja, koulutiloja sekä tehdasta. Hallitsen peruspesut.',
        learning: 'Nopeuden ja tehokkuuden yhdistäminen, asioiden priorisointi',
        type: "work",
    },
    {
        id: 5,
        title: 'Tietotekniikan insinööri, Savonia',
        year: '2021-2024',
        description: 'Painotuksena ohjelmistotekniikka, sekä suoritin maisteripolun opintoja. Opinnäytetyönä toteutin Unity-mobiilipelin, joka tukee lasta vanhemman masennuksesta kertovien kirjojen lukuhetkellä.',
        learning: "",
        type: "education",
    },
    {
        id: 6,
        title: 'Baaritarjoilija, Koulutuskuntayhtymä Tavastia',
        year: '2014',
        description:
            'Baaritarjoilijan koulutus',
        learning: "",
        type: "education",
    },
    {
        id: 7,
        title: 'Datanomi, Koulutuskeskus Tavastia',
        year: '2011-2014',
        description:
            'Tietojenkäsittelyn perustutkinto',
        learning: "",
        type: "education",
    },
    {
        id: 8,
        title: 'Peruskoulu',
        year: '2001-2010',
        description:
            'Alakoulu, sekä yläkoulu.',
        learning: "",
        type: "education",
    },
]
