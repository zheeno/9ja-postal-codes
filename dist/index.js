"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  findLocationByPostcode: () => findLocationByPostcode,
  getLgaByPostcode: () => getLgaByPostcode,
  getLgasByState: () => getLgasByState,
  getStateByPostcode: () => getStateByPostcode,
  getStates: () => getStates,
  getStreetsByLga: () => getStreetsByLga,
  getStreetsByState: () => getStreetsByState
});
module.exports = __toCommonJS(index_exports);

// nigeria_postal_codes.json
var nigeria_postal_codes_default = [
  {
    state: "Abuja",
    lga: "Abaji",
    postal_codes: [
      "905101"
    ],
    streets: [
      "Agyana",
      "Bago",
      "Bandagi",
      "Dapala",
      "Ebagi",
      "Gbogbogo",
      "Kebba",
      "Manderegi",
      "Nah. Tosho",
      "Nahalati Sabo",
      "Nuku",
      "Panagana",
      "Rimba",
      "Uboshenu",
      "Yawule"
    ]
  },
  {
    state: "Abuja",
    lga: "Abaji",
    postal_codes: [
      "905102"
    ],
    streets: [
      "Kutara",
      "Kwago",
      "Kwakwa",
      "Kyawu",
      "Lafia Yaba",
      "Managi",
      "Nadichi",
      "Nagun",
      "Nassarawa",
      "Nowog",
      "Nyembo",
      "Pako Base",
      "Panagu",
      "Pandaji",
      "Pankuru",
      "Panpari",
      "Piowe",
      "Sabongida",
      "Sarowo-Abdu",
      "Selifulyu",
      "Shadad",
      "Soitan",
      "Takpeshi",
      "Talpa",
      "Tanaga",
      "Wapa",
      "Yelwa",
      "Yelwa Gawu",
      "Zuwa",
      "Abuja",
      "Adagba",
      "Afo",
      "Akori",
      "Alampa",
      "Allu",
      "Ayaba",
      "Bari-Bezi",
      "Bazi-Bezi",
      "Busga",
      "Chakun",
      "Chundugo",
      "Dabbare",
      "Dara",
      "Dewu",
      "Domi",
      "Dum",
      "Ekki",
      "Fakon Tando",
      "Gadabiri",
      "Gari",
      "Gasakba",
      "Gasukpa",
      "Gawu",
      "Gawun",
      "Gidan Maisaye",
      "Gurdi",
      "Guruza",
      "Gwanda",
      "Gwona",
      "Jamigbe",
      "Kafako",
      "Kpace",
      "Kularida"
    ]
  },
  {
    state: "Abuja",
    lga: "Bwari",
    postal_codes: [
      "901101"
    ],
    streets: [
      "Apugye",
      "Barago",
      "Baran Rafi",
      "Barangoni",
      "Barapa",
      "Bazango Bwari",
      "Bunko",
      "Byazhi",
      "Chikale",
      "Dankoru",
      "Dauda",
      "Donabayi",
      "Duba",
      "Dutse Alhaji",
      "Gaba",
      "Galuwyi",
      "Gidan Babachi",
      "Gidan Baushe",
      "Gidan Pawa",
      "Gudupe",
      "Gutpo",
      "Igu",
      "Jigo",
      "Kaima",
      "Karaku",
      "Karawa",
      "Kasaru",
      "Katampe",
      "Kawadashi",
      "Kawu",
      "Kikumi",
      "Kimtaru",
      "Kogo",
      "Kubwa",
      "Kuchibuyi",
      "Kuduru",
      "Kurumin Daudu",
      "Kute",
      "Kwabwure",
      "Panda",
      "Panunuki",
      "Paspa",
      "Payi",
      "Piko",
      "Rugan S/Fulani",
      "Ruriji",
      "Sabon Gari",
      "Sagwari",
      "Shere",
      "Simape",
      "Sumpe",
      "T/Danzaria",
      "T/Manu",
      "Tokulo",
      "Tudun Wada",
      "Tunga Bijimi",
      "Tunga-Adoka",
      "Tungan Sarkin",
      "Ushafa",
      "Yaba",
      "Yajida",
      "Yaupe",
      "Yayidna",
      "Zango",
      "Zuma"
    ]
  },
  {
    state: "Abuja",
    lga: "Gwaywalada",
    postal_codes: [
      "902101"
    ],
    streets: [
      "Agota",
      "Akwayi",
      "Akyakyata",
      "Alu wamo",
      "Anguwar Hausawa",
      "Anguwar Sarki",
      "Atopi",
      "Auguwar-Madaki",
      "Bargada Bassa",
      "Basan Zuba",
      "Bassa",
      "Biyu",
      "Boka",
      "Chaboda",
      "Chitumu",
      "Chzako",
      "Dabagayi",
      "Dada",
      "Dada Gongo",
      "Dadabiri",
      "Damin Kara",
      "Dawaki",
      "Didan Tujura",
      "Diko",
      "Dikwa Gwari",
      "Dikwa Kotwa",
      "Dobi",
      "Doni",
      "Doruwa",
      "Eabodo",
      "Garin Godoso",
      "Gbadolo",
      "Gerin Angulu",
      "Gidan Ango",
      "Gidan Bala",
      "Gidan Dandu",
      "Gidan Gade",
      "Gidan Golo",
      "Gidan Yaro",
      "Goi",
      "Goi Sabo",
      "Gongo",
      "Gulupe",
      "Gurebare",
      "Gurfa Gongo",
      "Gurfata",
      "Gurfata Sabo",
      "Gwako",
      "Gwale",
      "Gwari",
      "Gwaywalada",
      "Gyabiri",
      "Hanagada Abdu",
      "Hanagada Bassa",
      "Ibbo",
      "Ibwa",
      "Ibwa Sarki",
      "Ikwa",
      "Isom Bassa",
      "Isom Fulani",
      "Jalita Gongo",
      "Jigodo I",
      "Jiwape",
      "Kaburufi",
      "Kace Bassa",
      "Kace Sabo",
      "Kace Sarki",
      "Kaida Bassa",
      "Kaida Gwari",
      "Kaida Sabo",
      "Kalangu",
      "Kasanki",
      "Kpatawuro",
      "Kutabwche",
      "Kutunku",
      "Kuturpe",
      "Kwalikuzi",
      "Lafiya",
      "Ledi",
      "Ledi Sabo",
      "Madaki Abuche",
      "Maikaraya",
      "Maje Bassa",
      "Maje Tsoho",
      "Makama",
      "Momo Sabo",
      "Pabeyi",
      "Pagada",
      "Pagena I",
      "Paiken Korce",
      "Paiko",
      "Pajana II",
      "Pako",
      "Paso Gwari",
      "Pass Kutawa",
      "Patte",
      "Rafin Zurfi",
      "Rain Zurfi",
      "S/Ganuwa",
      "Sabo",
      "Saboda",
      "Sabon Gari",
      "Shaga I",
      "Shaga II",
      "Shajantara",
      "Shanagu",
      "Shara Bassa",
      "Shibo",
      "Shibo Bassa",
      "Shida",
      "Shidhida",
      "Shinge",
      "Soko",
      "Tsagban Siji",
      "Tsaunia Kura",
      "Tsudna",
      "Tundun Wada",
      "Tung Tsauni",
      "Tunga Makeri",
      "Tungan Adamu",
      "Tungan Auta",
      "Tungan D. Kolo",
      "Tungan Giwa",
      "Tungan Jika",
      "Tungan Kakaki",
      "Tungan Ladan",
      "Tungan M. Hassan",
      "Tungan Maikasuwa",
      "Tungan Pada",
      "Tungan S. Pada",
      "Tungan Salihu",
      "Tungan Tsauni",
      "Ung Gade",
      "Ung. Bassa",
      "Ung. Gwari",
      "Wagu Wase-Gyan",
      "Wuma",
      "Wumi",
      "Wurumbi",
      "Wuye-Wuye",
      "Yaluan Ibwa",
      "Yemipe",
      "Zuba"
    ]
  },
  {
    state: "Abuja",
    lga: "Kuje",
    postal_codes: [
      "903101"
    ],
    streets: [
      "Damwa",
      "Achmbi",
      "Aduga",
      "Agwai",
      "Atsauna",
      "Baban Kurmi",
      "Bamishi",
      "Banayi II",
      "Barayi Pada",
      "Bugako",
      "Buzunkure",
      "Chegasu",
      "Chibiri",
      "Chida",
      "Chukuku",
      "Dafara",
      "Damakusa",
      "Damangata",
      "Dibe Pada",
      "Dibepe",
      "Dubia",
      "Dudagwari Yamma",
      "Dude",
      "Duma",
      "Duriya",
      "Fafere Tsolo",
      "Gadoro Pada",
      "Gafere Sabo",
      "Ganagu Sabo",
      "Ganaju Sabo",
      "Gando",
      "Gashe",
      "Gaube",
      "Gawu",
      "Gbebasa",
      "Genge-Pada",
      "Gidan Jatau",
      "Gidan-Bawa",
      "Gidid Gwari",
      "Gidigwai II",
      "Ginagu Gwari",
      "Gonge",
      "Gumayi",
      "Gunagu Gwari",
      "Gunfufu",
      "Gwadaji",
      "Gwape II",
      "Gwari",
      "Gwau-Kurmi",
      "Gyawu",
      "Iye",
      "Jaida II",
      "Jeli",
      "Jigwa Isoho",
      "Jigwa Sabo",
      "Kabi",
      "Kabikasa",
      "Kahodahanmu",
      "Kamo G.",
      "Kanzo",
      "Kapa",
      "Kasada",
      "Kashemolo",
      "Kiyi",
      "Kiyi Basa",
      "Kiyi Ganara",
      "Kiyizhi",
      "Ksayarda Hausa",
      "Ksayarda Sabo",
      "Kuja Pada",
      "Kusaki",
      "Kutada",
      "Kutunibo",
      "Kutuop",
      "Kwaku",
      "Lafiya",
      "Lafiya Gwari",
      "Lamiga",
      "Lanto",
      "Madatta",
      "Maugi",
      "Mogada",
      "Nufawa",
      "Padahi",
      "Paggi",
      "Pami",
      "Pasali",
      "Peki",
      "Pima",
      "Rubokya",
      "S/Gwari Genge",
      "Sabon Gwaria",
      "Sauka",
      "Shaji",
      "Sketuko",
      "Takwa Gwari",
      "Takwa Hausawa",
      "Tuage",
      "Tude",
      "Tukpeki",
      "Tukuba I",
      "Tukuba II",
      "Tunbwa",
      "Uge",
      "Ungwar Galadime",
      "Wumi",
      "Yalwa",
      "Yamma",
      "Yanga",
      "Zangon Kara",
      "Zilu"
    ]
  },
  {
    state: "Abuja",
    lga: "Kuje",
    postal_codes: [
      "903102"
    ],
    streets: [
      "Adegbe",
      "Affa",
      "Ahinza",
      "Attako",
      "Bida",
      "Buga",
      "Darika",
      "Dnago",
      "Gabiya",
      "Gidan Bawa",
      "Gombe",
      "Gova",
      "Gudun Karya",
      "Gwagwada",
      "Gyana",
      "Huni-Gade",
      "Huni-Gwari",
      "Kujekwa",
      "Kule",
      "Kutunbwa",
      "Mabamade",
      "Munu",
      "Odun Bisa",
      "Odun Kasa",
      "Perri",
      "Rubatu",
      "Rubbochi",
      "Rugese",
      "Sabe",
      "Sungba",
      "Tika",
      "Tuturutu",
      "Ukya",
      "Ungwar-Madaki",
      "Ure",
      "Yaba",
      "Yewusa",
      "Zagabutu",
      "Zoge",
      "Zokutu"
    ]
  },
  {
    state: "Abuja",
    lga: "Kwali",
    postal_codes: [
      "904108"
    ],
    streets: [
      "Daganaruwa Bassa",
      "Damakusa Gwari",
      "Daniwayo",
      "Eke",
      "Gomani",
      "Gorgbe",
      "Gulo",
      "Gwaji",
      "Gwan auta",
      "Huton",
      "Janruwa",
      "Kona Mada",
      "Kpessili",
      "Kukka",
      "Kukka Bushe",
      "Kundu Lele",
      "Kunguni",
      "Maikwari",
      "Mumun",
      "Nboni",
      "Nzakpara",
      "Padama",
      "Puka",
      "Pukafa",
      "Rarra",
      "Riwaza",
      "Sabo Gari Gurara",
      "Sadaba",
      "Sharra",
      "T. Sarki",
      "Takuro Mallan",
      "Tekpesse",
      "Tudu Wada Mangu",
      "2 Tudu",
      "Ahuwye",
      "Akapo",
      "Angun Tunga",
      "Angun Wakili",
      "Angun Woji Woji",
      "Ashara",
      "Bassoni",
      "Bodolo",
      "Chekanci"
    ]
  },
  {
    state: "Abuja",
    lga: "Kwali",
    postal_codes: [
      "904102"
    ],
    streets: [
      "Azaya",
      "Dafa",
      "Dafa SaboDaji",
      "Galo",
      "Gugwa",
      "Kangon Adamu",
      "Kpewuye",
      "Kye",
      "Puka",
      "Tungan Galadima",
      "Tungan Gani",
      "Tungan Guli",
      "Tungan Tofa"
    ]
  },
  {
    state: "Abuja",
    lga: "Kwali",
    postal_codes: [
      "904107"
    ],
    streets: [
      "Anini",
      "Elle",
      "Gidan Duniya",
      "Gidan Makaniki",
      "Gumbo",
      "Kamadi",
      "Kwaita Hausa",
      "Lukoda",
      "Piri",
      "Shepikati",
      "Tusun Fulani",
      "Tutubwa"
    ]
  },
  {
    state: "Abuja",
    lga: "Kwali",
    postal_codes: [
      "904104"
    ],
    streets: [
      "Chukuku",
      "Kilankwa I",
      "Kilankwa II",
      "Petti",
      "Sheda Galadima",
      "Sheda Sarki"
    ]
  },
  {
    state: "Abuja",
    lga: "Kwali",
    postal_codes: [
      "904105"
    ],
    streets: [
      "Bonugo",
      "Dafara",
      "Ebo",
      "Farakuti",
      "Farakuti I",
      "Farakuti II",
      "Fulani",
      "Kigbe",
      "Koda",
      "Kwaida Tsoho",
      "Kwaita Sabo",
      "Kwali",
      "Lambata",
      "Leda",
      "Police Barracks",
      "Rugan Mal. Idris",
      "Rugan Rabo",
      "Sarki",
      "Yambabu"
    ]
  },
  {
    state: "Abuja",
    lga: "Kwali",
    postal_codes: [
      "904101"
    ],
    streets: [
      "Bako",
      "Bobota",
      "Ceceyi",
      "Dabi",
      "Kuti Chichi",
      "Leleyi",
      "Leleyi Bassa",
      "Pai Fulani",
      "Pai Gwari",
      "Tatu",
      "Tukurwa"
    ]
  },
  {
    state: "Abuja",
    lga: "Kwali",
    postal_codes: [
      "904109"
    ],
    streets: [
      "(Ubosharu)",
      "Anguwar Baushe",
      "Awawa",
      "Azarachi",
      "Bukpe",
      "Chida",
      "Dangara",
      "Dapa",
      "Gadabiyu",
      "Kibuyi",
      "Sa",
      "Sabon Gari",
      "Ubo Saidu",
      "Wako",
      "Yewuti"
    ]
  },
  {
    state: "Abuja",
    lga: "Kwali",
    postal_codes: [
      "904103"
    ],
    streets: [
      "Adadu 1",
      "Adadu 11",
      "Bwoto",
      "Daka",
      "Ijah Dabuta",
      "Ijah Sarki",
      "Koroki",
      "Kuyi",
      "Nitse",
      "Sukuku",
      "Tampe",
      "Yangoji"
    ]
  },
  {
    state: "Abuja",
    lga: "Kwali",
    postal_codes: [
      "904106"
    ],
    streets: [
      "Ebo",
      "Kigbe",
      "Yebu"
    ]
  },
  {
    state: "Benue",
    lga: "Agatu",
    postal_codes: [
      "972108"
    ],
    streets: [
      "Ichogolugwu-Ogwule-"
    ]
  },
  {
    state: "Benue",
    lga: "Logo",
    postal_codes: [
      "980102"
    ],
    streets: [
      "Imande-Mbakange"
    ]
  },
  {
    state: "Benue",
    lga: "Logo",
    postal_codes: [
      "980104"
    ],
    streets: [
      "Imande Mbashonov",
      "Ityogbenda Udende"
    ]
  },
  {
    state: "Benue",
    lga: "Makurdi",
    postal_codes: [
      "970212"
    ],
    streets: [
      "Adeka St.",
      "Ajigba St.",
      "Ajila St.",
      "Barracks Rd.",
      "Gungur",
      "Kanji",
      "Keffi",
      "Lafiya Rail Line St.",
      "Lafia Rd.",
      "Mechanic Village Rd.",
      "Mission Ward",
      "Tsar",
      "Tse-Mkar St.",
      "Udei St.",
      "Ugba"
    ]
  },
  {
    state: "Benue",
    lga: "Makurdi",
    postal_codes: [
      "972261"
    ],
    streets: [
      "Adeoka St.",
      "Ighama St.",
      "Jos St.",
      "Oji St.",
      "Otukpo St.",
      "Rice Mill Rd.",
      "Haja",
      "Ahmadu Bello Way",
      "Alh.Rasaki Ave",
      "Bank of the Norh",
      "Enugu Rd",
      "Goat Market",
      "Ichama St",
      "Inyi St",
      "Jos St",
      "New Garase",
      "Ochalufe",
      "Ochekwu St",
      "Ochobo St",
      "Otukpo St",
      "Ugbokolo St"
    ]
  },
  {
    state: "Benue",
    lga: "Makurdi",
    postal_codes: [
      "972281"
    ],
    streets: [
      "Enugu Rd.",
      "Federal Housing Rd."
    ]
  },
  {
    state: "Benue",
    lga: "Makurdi",
    postal_codes: [
      "970211"
    ],
    streets: [
      "Ali Akilu Rd.",
      "Ahmadu Bello Way",
      "Bank Rd.",
      "Barracks Rd.",
      "Hospital Rd.",
      "Kashim Ibrahim St.",
      "Plaza Rd.",
      "Lagos St.",
      "Rice Mill Rd.",
      "Akpo Ade St.",
      "Alagbata St.",
      "Asa Rd.",
      "Federal Rd.",
      "G. R. A. Rd.",
      "Obaganya Rd.",
      "Otobu St.",
      "Ring Rd.",
      "St. Annes Rd.",
      "Ugbaba Cr."
    ]
  },
  {
    state: "Benue",
    lga: "Makurdi",
    postal_codes: [
      "972221"
    ],
    streets: [
      "Federal Rd.",
      "Hospital Rd.",
      "Obaganya Rd."
    ]
  },
  {
    state: "Benue",
    lga: "Makurdi",
    postal_codes: [
      "970221"
    ],
    streets: [
      "Aliade St.",
      "Assembly Village St.",
      "Calabar St.",
      "Ichama",
      "Inikpi",
      "Joe Akahan St.",
      "Katsina-Ala St.",
      "Ogbomosho St.",
      "Okpoga St.",
      "Otukpo Rd.",
      "Railway Bye Pass",
      "Secretariat Rd.",
      "Ushongo St.",
      "Vandekya St."
    ]
  },
  {
    state: "Benue",
    lga: "Makurdi",
    postal_codes: [
      "970251"
    ],
    streets: [
      "Agatu St.",
      "Ajala St.",
      "Ajo St.",
      "Awoku St.",
      "Jona Jang St."
    ]
  },
  {
    state: "Benue",
    lga: "Makurdi",
    postal_codes: [
      "972211"
    ],
    streets: [
      "Aba Ln.",
      "Abuja St.",
      "Akpa St.",
      "Alayi St.",
      "Ameh St.",
      "Augustine St.",
      "Benue St.",
      "Edumoga St.",
      "El Dunia St.",
      "Emenyeyi St.",
      "Federal Housing Rd.",
      "Federal Rd.",
      "Fellowship Rd.",
      "Ibadan St.",
      "Ida St.",
      "Igedde St.",
      "J.C. Obande St.",
      "Jamaica St.",
      "Jericho Rd.",
      "Kingstone Ave",
      "Lagos St.",
      "New Market Rd.",
      "Okenyi St.",
      "Okokoro St.",
      "Okoroko Rd.",
      "Olade Rd.",
      "Otia Rd. B",
      "Otia Rd. D",
      "Otia Roads D.",
      "Sokoto Rd.",
      "Sunday Duilo St.",
      "Uru Rd.",
      "Adoka St",
      "Ahmadu Bello Way",
      "Unity Bank",
      "Ichama St",
      "Jos St",
      "L.G. Seceratries",
      "Oba St",
      "Ochidom",
      "Oji St",
      "Salem Hospital",
      "Udoibo Rd"
    ]
  },
  {
    state: "Benue",
    lga: "Makurdi",
    postal_codes: [
      "972251"
    ],
    streets: [
      "Holiness Ave",
      "Idoma Tech Company",
      "Oyagebged St",
      "Rice Mill",
      "Agbo St.",
      "Echeno St.",
      "Obagaji St.",
      "Ofutu St.",
      "Ojira Rd.",
      "Okpjko Rd.",
      "Opega St.",
      "Owukpa St.",
      "Rice Mill Rd.",
      "Agbo St"
    ]
  },
  {
    state: "Benue",
    lga: "Makurdi",
    postal_codes: [
      "970213"
    ],
    streets: [
      "School of Basic Studies"
    ]
  },
  {
    state: "Benue",
    lga: "Makurdi",
    postal_codes: [
      "970231"
    ],
    streets: [
      "G.T.C. Rd.",
      "Ogiri- Oko St.",
      "Owerri St.",
      "Zaria Way"
    ]
  },
  {
    state: "Benue",
    lga: "Makurdi",
    postal_codes: [
      "970261"
    ],
    streets: [
      "Abuja St.",
      "Akure St.",
      "Ali-Akilu",
      "Ankpa Ward Rd.",
      "Ayanbga St.",
      "Bauchi St.",
      "Beach Rd.",
      "Benue Cr.",
      "Cathedral Rd.",
      "Clerk Ward",
      "College Cr.",
      "Egume St.",
      "Ejime St.",
      "Enugu St.",
      "Fire Brigade Headquarters",
      "Gombe St.",
      "Ibadan St.",
      "Igbo St.",
      "Imane St.",
      "Kaduna St.",
      "Kano St.",
      "Lagos",
      "Madiko St.",
      "Maiduguri St.",
      "Masallachi Rd.",
      "Ministry of Works",
      "Niger Cr.",
      "Oju St.",
      "Onu Ln.",
      "Onyegede St.",
      "Owo Ln.",
      "Port-Harcourt St.",
      "Sankara St.",
      "Sokoto St.",
      "Tor Donga St.",
      "Yandev St.",
      "Yobe S St.",
      "Zakibian St."
    ]
  },
  {
    state: "Benue",
    lga: "Makurdi",
    postal_codes: [
      "970222"
    ],
    streets: [
      "Awe St.",
      "First Ave.",
      "Forth Ave.",
      "Gboko Rd.",
      "Hospital Way",
      "Kashim Ibrahim St.",
      "Keffi St.",
      "Lobi Quarters",
      "Makeri Zakpe",
      "Nassarawa St.",
      "New Bridge Rd.",
      "New Uturkpo Rd.",
      "Ogiri Oko St.",
      "Onitsha Rd.",
      "Otukpo Rd.",
      "Owerri St.",
      "Peter Achimegu St.",
      "School L Ln.",
      "Second Ave.",
      "Shagamu St.",
      "Third Ave.",
      "Toshi Cl.",
      "Ulayi St.",
      "Wukari",
      "Zion"
    ]
  },
  {
    state: "Benue",
    lga: "Takar",
    postal_codes: [
      "981112"
    ],
    streets: [
      "Kukwa (Mba-Adumbe)"
    ]
  },
  {
    state: "Kogi",
    lga: "Adavi",
    postal_codes: [
      "264103"
    ],
    streets: [
      "Abagiri",
      "Adabi",
      "Adabunoze",
      "Adademe",
      "Adonukoko",
      "Adu",
      "Akobobe",
      "Aku",
      "Anyoke",
      "Anyoke Enyomo",
      "Atami",
      "Ateba",
      "Eba",
      "Ebenitutu",
      "Ebogogo",
      "Edegu",
      "Ege",
      "Elika-Ohuzeyin",
      "Etuta",
      "Idaboniyero",
      "Idakura",
      "Idare Karaworo",
      "Idato",
      "Idatochi",
      "Idkoyivo",
      "Igira",
      "Inagoncho",
      "Inechs",
      "Inumopa",
      "Ipaka Uvete",
      "Irepeni",
      "Iresuhua",
      "Irewagere",
      "Ireyietune",
      "Iriku-Obege",
      "Iriku-Ochakoro",
      "Irikura",
      "Irivoba",
      "Irivuyami",
      "Iruuochionami",
      "Karaworo",
      "Nagazi-Uvere",
      "Ngazi-Eba",
      "Obomobomi",
      "Ogaminama",
      "Ohuaguva",
      "Ojobara",
      "Okua Obanyi",
      "Okunchi",
      "Okuroko",
      "Omu",
      "Oniyeka",
      "Osara",
      "Oshoma",
      "Osisi",
      "Osuoza",
      "Ovakida",
      "Ozikutu",
      "Ozurui",
      "Ubogi",
      "Uboroko",
      "Uhucheba",
      "Uhuodo",
      "Umuakoro",
      "Uro",
      "Utoro",
      "Zariagi",
      "Zongo",
      "Zongodaji"
    ]
  },
  {
    state: "Kogi",
    lga: "Ajaokuta",
    postal_codes: [
      "263106"
    ],
    streets: [
      "Adogu",
      "Ajaokuta",
      "Anogi",
      "Badoke",
      "Bagana",
      "Bataga",
      "Egede",
      "Gaduma",
      "Ganaja",
      "Garegu",
      "Ichmwa",
      "Idibo",
      "Idire",
      "Inara",
      "Kporoko",
      "Obangede",
      "Ochebanyi",
      "Ochimile",
      "Odenu",
      "Odire",
      "Ogare",
      "Ogirigiri",
      "Ogodo",
      "Ogunmagu",
      "Ohunene",
      "Onado",
      "Onyekumi",
      "Oruge",
      "Owuni",
      "Patesi",
      "Shagana",
      "Ukpaja",
      "Ukpki",
      "Unesi",
      "Abedu",
      "Abodudu",
      "Achimopa",
      "Adege",
      "Adegu"
    ]
  },
  {
    state: "Kogi",
    lga: "Ajaokuta",
    postal_codes: [
      "263104"
    ],
    streets: [
      "Ademe",
      "Agarugu",
      "Ajagu",
      "Apanke",
      "Ebiya",
      "Epiri",
      "Iriku Agiga",
      "Iyasa",
      "Ohuns",
      "Okhebanyi",
      "Ubatoto",
      "Ubegiri"
    ]
  },
  {
    state: "Kogi",
    lga: "Ajaokuta",
    postal_codes: [
      "263105"
    ],
    streets: [
      "Achagana",
      "Adogo",
      "Egayin",
      "Iloshi"
    ]
  },
  {
    state: "Kogi",
    lga: "Ankpa",
    postal_codes: [
      "270101"
    ],
    streets: [
      "Abache",
      "Abo",
      "Acherane",
      "Adde",
      "Aguma",
      "Aka",
      "Akwu",
      "Ankpa",
      "Atuma",
      "Biraidu",
      "Ebakpoti",
      "Ede",
      "Efiwo",
      "Egbeche",
      "Ejegbo",
      "Ejinya-Abakpa",
      "Ejinya-Efoje",
      "Emanyi",
      "Emedo",
      "Emekutu",
      "Emere",
      "Enale",
      "Enekpoli",
      "Igbahala",
      "Igocha",
      "Ikanekpo",
      "Ikebe",
      "Imane",
      "Lagos-Ochi",
      "Ochi-Ofago",
      "Ochinobi",
      "Oda",
      "Ofagele",
      "Ofanwa",
      "Ogaji",
      "Ogbagede",
      "Ogbaloto",
      "Ogbopiala",
      "Ogodo",
      "Ojapata",
      "Ojede",
      "Ojelanyi",
      "Ojogobi",
      "Ojokodo",
      "Ojuwo I",
      "Ojuwo II",
      "Okatikpe",
      "Okeke-Ohia",
      "Okenyi",
      "Okolo",
      "Omogu",
      "Otoaikuru",
      "Ubele",
      "Uboji",
      "Ubokpo",
      "Uferene"
    ]
  },
  {
    state: "Kogi",
    lga: "Ankpa",
    postal_codes: [
      "270103"
    ],
    streets: [
      "Acharane",
      "Achele",
      "Afogamgam",
      "Agbeneba",
      "Agwumagwu",
      "Ajiata",
      "Ajitata-Ofobobo",
      "Akpanaji",
      "Alade-Ika-Efofe",
      "Alufele",
      "Alume",
      "Aluro-Ogbowa",
      "Awulu",
      "Efiga-Ofangba",
      "Efu-Ichala",
      "Egboje",
      "Emabu",
      "Enabo",
      "Enegbebe",
      "Enjema",
      "Eti-Aor",
      "Gota",
      "Gwoche",
      "Ika",
      "Ika-Ajeigbo",
      "Ilori",
      "Imanejo",
      "Inye",
      "Lokoja",
      "Lokoja No 1",
      "Lokoja No 11",
      "Ocha-Agala",
      "Ochekwu-Agojeju",
      "Odagba",
      "Ode-Etor",
      "Odobi",
      "Odokpono",
      "Oforda Okolo",
      "Ofugo",
      "Ogbdobono",
      "Ogboyaga",
      "Ogedeagekpe",
      "Ogo-Ekpo",
      "Ojakpala",
      "Ojate-Ejiga",
      "Ojeke",
      "Ojiuwo",
      "Ojo-Ekpeje",
      "Oju-Odele",
      "Oju-Odeli",
      "Okobo",
      "Okpiko",
      "Olufofo",
      "Ukpolobia"
    ]
  },
  {
    state: "Kogi",
    lga: "Ankpa",
    postal_codes: [
      "270102"
    ],
    streets: [
      "Agbodo",
      "Ajobe",
      "Akatanpia",
      "Akunu",
      "Awo-Agwugwuda",
      "Awo-Akpali",
      "Awo-Anekpa",
      "Awo-Etikwo",
      "Awo-Garage",
      "Awo-Ojuwo",
      "Bagele",
      "Enjem",
      "Eteda-Okaba",
      "Icheke",
      "Iyologu",
      "Obaka",
      "Odagba",
      "Odogomu",
      "Ofa-Anu",
      "Ofokume",
      "Ogbagbala",
      "Ojeje",
      "Ojoku",
      "Ojuwo",
      "Okwo-Idoko",
      "Utala"
    ]
  },
  {
    state: "Kogi",
    lga: "Bassa",
    postal_codes: [
      "272109"
    ],
    streets: [
      "Kpari-Gumi",
      "Kpokpo",
      "Ogbazanyi",
      "Ogbenka",
      "Ogbonka",
      "Okanga",
      "Onyebu",
      "Ozugbo",
      "Zegu",
      "Zube",
      "Amara",
      "Antara",
      "Ibiroko",
      "Ibozogi",
      "Kpari"
    ]
  },
  {
    state: "Kogi",
    lga: "Bassa",
    postal_codes: [
      "272105"
    ],
    streets: [
      "Akakana"
    ]
  },
  {
    state: "Kogi",
    lga: "Bassa",
    postal_codes: [
      "272106"
    ],
    streets: [
      "Akakana",
      "Akishamishi",
      "Akpaku",
      "Ayede",
      "Benebi",
      "Butu",
      "Changudu",
      "Duru",
      "Ebeje",
      "Edigoshi",
      "Gbudugbudu",
      "Gobiji",
      "Idare-Jegwere",
      "Imora",
      "Inigu-Tamarhi",
      "Inigwu-Romo",
      "Irigu-Omono",
      "Iyede",
      "Jegwere-Odule",
      "Kipi",
      "Kpeper-Buba",
      "Kpepere",
      "Maza",
      "Nyimo",
      "Paperi",
      "Rioume",
      "Usaman",
      "Zavkama"
    ]
  },
  {
    state: "Kogi",
    lga: "Bassa",
    postal_codes: [
      "272111"
    ],
    streets: [
      "Awana",
      "Biyitwa",
      "Daji",
      "Gagba",
      "Gbero",
      "Karikwo",
      "Kpanche",
      "Orekwo",
      "Uzhibu-Jimaza"
    ]
  },
  {
    state: "Kogi",
    lga: "Dekina",
    postal_codes: [
      "272103"
    ],
    streets: [
      "Abocho",
      "Achigili",
      "Adiele",
      "Adoji",
      "Adoma",
      "Adum",
      "Agada",
      "Agbajo",
      "Agidibai",
      "Agojeju",
      "Ahojori",
      "Aje-Kelega",
      "Ajebido",
      "Ajegwuna",
      "Ajieru",
      "Ajijeina",
      "Ajochidi",
      "Ajogwoni",
      "Ajomachi",
      "Ajonu-Ota",
      "Akpameta",
      "Akpobi",
      "Angwa",
      "Araba",
      "Atenokpe",
      "Ayanka",
      "Efikelegwu",
      "Egbile-Ugani",
      "Egomeha",
      "Elika",
      "Emewe",
      "Emewe-Efopa",
      "Gbokoluba",
      "Ibolo",
      "Igbadim",
      "Kefi",
      "Lokp",
      "Ogbogbo",
      "Ojogba",
      "Ojukpo",
      "Okwolo",
      "Opada",
      "Uchaikpele"
    ]
  },
  {
    state: "Kogi",
    lga: "Dekina",
    postal_codes: [
      "272101"
    ],
    streets: [
      "Adoloko",
      "Adum",
      "Agbada",
      "Agbeji",
      "Agojeju",
      "Ajada",
      "Ajediomku",
      "Ajiolo",
      "Ajuchaja",
      "Akpelu",
      "Akure",
      "Alioko",
      "Aliolo",
      "Anama",
      "Asbado",
      "Ate-Uge",
      "Dekina",
      "Ebeje",
      "Egudi",
      "Eturekpe",
      "Ireko",
      "Itaima",
      "Iyale",
      "Jeri",
      "Ochele",
      "Odolu",
      "Odu",
      "Odu Okpakili",
      "Odu-Ofomu",
      "Odu-Ogboyaga",
      "Oduate",
      "Ofomu",
      "Ofugo",
      "Ofujiji",
      "Ogaloto",
      "Ogene-Enigu",
      "Ojiakala",
      "Ojuakala",
      "Ojuapata",
      "Ojuwo",
      "Okete",
      "Okpakili",
      "Okpeyegede",
      "Ologba",
      "Onukpo",
      "Songhai",
      "Tandoma",
      "Ugbabo",
      "Uje",
      "Ulaja"
    ]
  },
  {
    state: "Kogi",
    lga: "Dekina",
    postal_codes: [
      "272102"
    ],
    streets: [
      "Abejukolo",
      "Acharu",
      "Adumu",
      "Agala",
      "Agbeji",
      "Ajagum",
      "Ajugwumu",
      "Alade",
      "Aligi-Ado",
      "Ameka",
      "Ayangba",
      "Chikoro",
      "Egbole",
      "Egume",
      "Elubi",
      "Iga",
      "Ijoji",
      "Itama",
      "Lafia",
      "Lakwi",
      "Ochaja",
      "Ochaji",
      "Ofakaga",
      "Ofalikpa",
      "Ofanwa",
      "Ofawuna",
      "Ofejiji",
      "Ofiugo",
      "Ogbogodo",
      "Ojapata",
      "Ojikpadala",
      "Ojuwo",
      "Okura-Lafia",
      "Okura-Sawmi II",
      "Okure-Egume",
      "Ola",
      "Olaji",
      "Olowa",
      "Onichaigo",
      "Onugba",
      "Owolowo",
      "Sanioko",
      "Tuani-Oko"
    ]
  },
  {
    state: "Kogi",
    lga: "Ibaji",
    postal_codes: [
      "271105"
    ],
    streets: [
      "Adgwu",
      "Ajankoje",
      "Ajitata",
      "Ajmukoje",
      "Akene",
      "Akinia",
      "Akpalobe",
      "Akpanya",
      "Akpiola",
      "Akura",
      "Alakwa",
      "Alogwu",
      "Amabo",
      "Ani-Ocha",
      "Aniocha II",
      "Arrugo",
      "Aya",
      "Echango",
      "Echeno",
      "Efe",
      "Ejule",
      "Ete",
      "Ibaji",
      "Ibaoko",
      "Ika",
      "Ikenye",
      "Ikola",
      "Ikpogwu",
      "Ikpoloko",
      "Inene",
      "Iteti",
      "Iyano",
      "Nokwa",
      "Obale",
      "Obele",
      "Odakupu",
      "Odeke",
      "Odomomo",
      "Ofanwa",
      "Ofronla",
      "Ogbagwu",
      "Ogwu",
      "Ojila",
      "Ojueja",
      "Okapanaji",
      "Okwuonoko",
      "Olla",
      "Oluknodu",
      "Onuabo",
      "Onyedega",
      "Orofuanefe",
      "Ugbugbo",
      "Ugwata",
      "Ujeh",
      "Unale"
    ]
  },
  {
    state: "Kogi",
    lga: "Kabba",
    postal_codes: [
      "261101"
    ],
    streets: [
      "Aiyede Igunse",
      "Adesuwa",
      "Aiyedun",
      "Ayangan",
      "Ebeleko",
      "Egbeda",
      "Egunse",
      "Idde",
      "Iyan",
      "Kabba",
      "Kakun",
      "Obele",
      "Odo-Bata",
      "Ogbagbe",
      "Ohekiti",
      "Oke-Bata",
      "Okedayo",
      "Otun"
    ]
  },
  {
    state: "Kogi",
    lga: "Kogi",
    postal_codes: [
      "260105"
    ],
    streets: [
      "Abuse Bassa",
      "Achabo",
      "Acheni",
      "Adaba",
      "Adabode",
      "Adagima",
      "Adama",
      "Adamuro-Bassa",
      "Adanya",
      "Adigi-Gwari",
      "Adiho",
      "Adinjere",
      "Adohu",
      "Adoki",
      "Afanya Bassa",
      "Afoto Giwa",
      "Agaboshi Gwari",
      "Agaga",
      "Agbarionya",
      "Agyara",
      "Ahoko",
      "Aiyara-Gbanagana",
      "Ajanagu",
      "Ajita Bassa",
      "Akabu",
      "Akabu-Anuuya",
      "Akori Bassa",
      "Akpabi",
      "Akpaku",
      "Akpara",
      "Akpasu",
      "Akpo",
      "Akpogu",
      "Akpori Bassa",
      "Akyara Bassa",
      "Alagba",
      "Allah",
      "Amoko",
      "Anegbaki",
      "Aniura",
      "Apashi",
      "Araaba Arakpo",
      "Arawe",
      "Aseni",
      "Ashishi",
      "Ataki",
      "Balu Akure",
      "Bassa",
      "Behu",
      "Bibiroko",
      "Bigitita Bassa",
      "Birigo Bassa",
      "Bishiwo",
      "Bitizuba Bassa",
      "Bori-Bassa",
      "Chakaruku",
      "Chigbeche Bisa",
      "Chikara",
      "Dagbogua",
      "Dangare",
      "Deneku-Bassa",
      "Dillo Ashina",
      "Dillo-Bassa",
      "Dogbo",
      "Duduku-Bassa",
      "Dugbeji",
      "Ebeje",
      "Ebimikpo",
      "Edeha",
      "Ekpegi",
      "Ekpurka",
      "Enyikabu",
      "Ereyi",
      "Eshikabu",
      "Eshikaku",
      "Ete",
      "Fereke",
      "Gabo Nyenyi",
      "Gainabi",
      "Ganagedo",
      "Gbagede",
      "Gbange",
      "Gbarada Bassa",
      "Gbarake Bassa",
      "Gbaramu-Bassa",
      "Gbendu",
      "Gbodege",
      "Gbodogo",
      "Gbogboro",
      "Gbogu-Bassa",
      "Gbugbudu",
      "Geba Bassa",
      "Gegu-Beki",
      "Ginirnya",
      "Gitata",
      "Gozaki",
      "Gujuro-Afuta",
      "Gumbo",
      "Guraro Bukwai",
      "Ibbe Gwari",
      "Idu Igbira",
      "Iganuma",
      "Igbogo Bassa",
      "Igeneku Bassa",
      "Ikumo",
      "Irada",
      "Iraki",
      "Irako",
      "Ironodu",
      "Izene",
      "Kaibe",
      "Kallo",
      "Karagba",
      "Karitata",
      "Kasuwa",
      "Kekere",
      "Kime Bassa",
      "Kitikpomi-Bassa",
      "Kokoshi",
      "Koton-Karfe",
      "Kpabkanki Bassa",
      "Kpakpara Gakiya",
      "Kpakpazi",
      "Kpariku",
      "Kpataku",
      "Kpokpplobi Bassa",
      "Ktakariku-Gwari",
      "Kwakwa Goro",
      "Kwelu",
      "Kworaki",
      "Kyanu Bassa",
      "Lapai Bassa",
      "Lasaniya",
      "Logoji Gogo",
      "Madalla Gwari",
      "Maiwa bassa",
      "Makeru",
      "Makpa",
      "Makpa Aubiriki",
      "Mangoro Bassa",
      "Manko Bassa",
      "Merere Bassa",
      "Mozu-Ete",
      "Napoko",
      "Narawanti",
      "Noge",
      "Nohi Gwari",
      "Numai",
      "Nyaba",
      "Obaye Ubbo",
      "Obobo",
      "Odake",
      "Odama",
      "Odanyi Igbira",
      "Odda",
      "Odugba",
      "Ofoko",
      "Ogase",
      "Ohimigusa",
      "Ohimozi Bassa",
      "Ohokanga",
      "Ohwehuru Bassa",
      "Ohwehuru Nupe",
      "Oji",
      "Okele",
      "Okofi",
      "Okpaka",
      "Okparake",
      "Okporudu Okppzogi",
      "Oleyangana Igbira",
      "Omani",
      "Omoke",
      "Onbu",
      "Onzo",
      "Orehi",
      "Osakpa-Igbira",
      "Osoku-Agbira",
      "Osppridu",
      "Osuku",
      "Ozagi",
      "Ozahi",
      "Ozugbe",
      "Pand Gbara",
      "Poku",
      "Rambo Bassa",
      "Regbeta",
      "Rekabeba Bassa",
      "Riyiya Ganagana",
      "Robomi",
      "Rokpokpo-Gufaci",
      "Sabo-Gwari",
      "Samariga",
      "Sansanyi",
      "Sanunariyaa",
      "Sasiri Bassa",
      "Senseni",
      "Seregyanama Bassa",
      "Shagaya",
      "Shedema",
      "Shiden Bassa",
      "Shikaku",
      "Shimbabeji-Bassa",
      "Sulumanyi Bassa",
      "Taluwa Gwari",
      "Tanabu",
      "Tawari",
      "Tazenyi Igbira",
      "Tege",
      "Tenege",
      "Tototo Bassa",
      "Toyi Gufaci",
      "Tundun Wada",
      "Tungan anamu",
      "Tusa Bassa",
      "Ubbe Bassa",
      "Ugwe",
      "Uhana",
      "Ukwo",
      "Umanyare",
      "Unwari",
      "Usodomi",
      "Uwa",
      "Werewere",
      "Yelwa",
      "Yinakoro Bassa",
      "Zagana",
      "Zarumai"
    ]
  },
  {
    state: "Kogi",
    lga: "Lokoja",
    postal_codes: [
      "260103"
    ],
    streets: [
      "Abezumwa",
      "Apata",
      "Arah",
      "Ashe",
      "Budon",
      "Buge",
      "Doji",
      "Eddo",
      "Ere",
      "Kompale",
      "Nambata",
      "Old Budon",
      "Taji Bakin",
      "Taji Chado",
      "Taji Gberuko",
      "Taji Kaji",
      "Taraba",
      "Tungangiwa"
    ]
  },
  {
    state: "Kogi",
    lga: "Lokoja",
    postal_codes: [
      "260104"
    ],
    streets: [
      "Abugi",
      "Agini",
      "Angbapu",
      "Arakpo",
      "Awumi",
      "Bagi",
      "Balagun",
      "Batake",
      "Bataku",
      "Bughi",
      "Dekugi",
      "Eban",
      "Eban Kaci",
      "Ebo",
      "Egba",
      "Eggan",
      "Ekan",
      "Elagi",
      "Fikara",
      "Gbaci",
      "Gbebu",
      "Gbedumagi",
      "Giri",
      "Gugurugi",
      "Gunji-Twa-Aki",
      "Gwachi",
      "Igban",
      "Kapu",
      "Kayinlo",
      "Kinami",
      "Koci",
      "Kpaji",
      "Kpapa",
      "Kpoku",
      "Kugbagi",
      "Kumi",
      "Kupa",
      "Lagan",
      "Lantsara",
      "Lusuta",
      "Majogun",
      "Mami",
      "Migegi",
      "Mikugi",
      "Miza",
      "Mobo",
      "Rambayi",
      "Sampi",
      "Sunawa",
      "Vaji",
      "Yaro",
      "Yekaraji",
      "Yinkara"
    ]
  },
  {
    state: "Kogi",
    lga: "Lokoja",
    postal_codes: [
      "260101"
    ],
    streets: [
      "Adankolo",
      "Ahubana",
      "Lokon-Goma",
      "Meme-Bridge",
      "Sarkin-Noma"
    ]
  },
  {
    state: "Kogi",
    lga: "Lokoja",
    postal_codes: [
      "260102"
    ],
    streets: [
      "Choko-Choko",
      "Ehinkin",
      "Emda",
      "Emu",
      "Felele",
      "Gbaude",
      "Gbogbaribo",
      "Ibaru",
      "Idoshe",
      "Igbolu",
      "Igbonla Odo",
      "Igiahako",
      "Ihiji",
      "Ihin",
      "Iwa",
      "Jakura",
      "Jamata",
      "Jiffo",
      "Karara",
      "Kugbani",
      "Kuroko",
      "Lolo",
      "Mawo",
      "Obajana",
      "Odogbagba",
      "Odohin",
      "Odonun",
      "Oduka",
      "Ogbagbon",
      "Ogbongboro",
      "Ogoti",
      "Ojoba",
      "Okegba",
      "Okeremi",
      "Oko Tare",
      "Okomba",
      "Okpabu",
      "Okpeko",
      "Oku Ale",
      "Omuwa",
      "Osasara",
      "Osewuru",
      "Osoho",
      "Otada",
      "Otube",
      "Otuga",
      "Oyo",
      "Tajimi",
      "Tunga",
      "Wara",
      "Yashi Keya",
      "Ynaduwa",
      "Adogbe",
      "Agbodo",
      "Agboja",
      "Akorilo",
      "Akpami Oba",
      "Akpangbe",
      "Akpata",
      "Akpayan",
      "Aledu",
      "Ayinoke",
      "Banda"
    ]
  },
  {
    state: "Kogi",
    lga: "Ofu",
    postal_codes: [
      "271107"
    ],
    streets: [
      "Gwalawo",
      "IGALA-"
    ]
  },
  {
    state: "Kogi",
    lga: "Ofu",
    postal_codes: [
      "271109"
    ],
    streets: [
      "Adebu",
      "Adumu",
      "Adumuje",
      "Agbenema",
      "Agula",
      "Ajango",
      "Ajegwu",
      "Ajo",
      "Akunuba",
      "Allo",
      "Arokpa",
      "Ataneguma",
      "Egbala",
      "Egonicha",
      "Emicheje",
      "Eyele",
      "Eyele II",
      "Ichapia",
      "Itobe",
      "Ofegede",
      "Ofoke",
      "Ofoyi",
      "Ogboyaga",
      "Ojimaji",
      "Ojoma",
      "Okogba",
      "Okokenyi",
      "Olokudu",
      "Opitechia",
      "Otebu",
      "Ubewo",
      "Ugbedu",
      "Ukpo",
      "Utagidi"
    ]
  },
  {
    state: "Kogi",
    lga: "Ofu",
    postal_codes: [
      "271108"
    ],
    streets: [
      "Abejukolo",
      "Agojeju",
      "Agugu",
      "Akopo",
      "Akpopo",
      "Alahha",
      "Alaji",
      "Alla",
      "Alloma",
      "Alobi",
      "Alodo",
      "Alojura",
      "Aloko",
      "Aloma",
      "Amuna",
      "Aneke",
      "Boko",
      "Efaku",
      "Egbagbenebe",
      "Egube",
      "Ejukulu",
      "Ejule",
      "Erewa",
      "Iboko",
      "Igalaogwa",
      "Ijabe",
      "Imagba",
      "Inekpe",
      "Laia-Ogugu",
      "Lokoja",
      "Obedomagu",
      "Ochadamu",
      "Ochadegbe",
      "Ofante Omojo",
      "Ofanti-Ojone",
      "Offabo",
      "Ofogu",
      "Ogbagebe",
      "Ogbulu",
      "Ogene-Zaria",
      "Ogonicha",
      "Ojo",
      "Ojuwo",
      "Okagu",
      "Okele",
      "Okotete",
      "Okpadodo",
      "Okura",
      "Okura-Ogwalala",
      "Omodeda",
      "Onicha-Igo",
      "Ugbamaka",
      "Ugbokonoko",
      "Uleja"
    ]
  },
  {
    state: "Kogi",
    lga: "Ofu",
    postal_codes: [
      "271106"
    ],
    streets: [
      "Obubu",
      "Ochadam",
      "Ofakaga",
      "Ofanwa",
      "Ofejiji",
      "Ofokapi",
      "Ofolijiawa",
      "Ofolikpa",
      "Oforachi",
      "Ogbagbo",
      "Ogegume",
      "Ojedegbe",
      "Ojigba",
      "Ojodu",
      "Ojuwo",
      "Ojuwo-Omachi",
      "Ojuwolo",
      "Okabo",
      "Okpa",
      "Okpe",
      "Okpotume",
      "Olichekpe",
      "Olofu",
      "Olukudu",
      "Owalla",
      "Ude",
      "Ugbabo",
      "Ugwolawo",
      "Umoni",
      "Adikahane",
      "Ahi",
      "Aja-Kechi",
      "Ajoda",
      "Akpagidigbo",
      "Akpameta",
      "Akpodo",
      "Alijobo",
      "Aloji",
      "Ayeye",
      "Ebuyaji",
      "Idoma",
      "Igaojo",
      "Igebije",
      "Ijogo",
      "Ikagbo",
      "Ikalaba",
      "Ikpalaka",
      "Kukumaji",
      "Memerebo",
      "Obagada",
      "Obagwu"
    ]
  },
  {
    state: "Kogi",
    lga: "Ogori / Magongo",
    postal_codes: [
      "263103"
    ],
    streets: [
      "Afuku",
      "Aiyeromi",
      "Akonoboro",
      "Amuguru",
      "Apata",
      "Arawu",
      "Arere",
      "Ayetoro",
      "Efan",
      "Eke",
      "Eku",
      "Eku Daudu",
      "Eku Oba",
      "Emayin",
      "Eni",
      "Eni-Odan",
      "Ibee",
      "Ichede",
      "Iken",
      "Ileteju",
      "Mangongo",
      "Obatigben",
      "Obinoyin",
      "Ogbekete",
      "Ogburu",
      "Ogori",
      "Ojubedi",
      "Okesi",
      "Oku",
      "Omoda",
      "Onumeba",
      "Opakeru",
      "Oshegbenene",
      "Oshobane",
      "Osobolo Oturu",
      "Oyinowo",
      "Udadegun",
      "Ude",
      "Ugbundun",
      "Ugudun",
      "Ugugu"
    ]
  },
  {
    state: "Kogi",
    lga: "Okehi",
    postal_codes: [
      "264101"
    ],
    streets: [
      "Abobo",
      "Aboze",
      "Aguro",
      "Ahosochi",
      "Akovito",
      "Aku",
      "Apipa",
      "Asango",
      "Atami",
      "Ebankoro",
      "Ebikaturu",
      "Eborere",
      "Ege-Omavi",
      "Eika Camp 1&2",
      "Eika-Adagu",
      "Eika-Ehi",
      "Eika-Sdagu",
      "Enyiosiretu",
      "Eyika-Eba",
      "Idajatu",
      "Idokere",
      "Ikaturu",
      "Imanu",
      "Inawe",
      "Inochine",
      "Inokoro",
      "Ireapana",
      "Irekovi",
      "Iremariku",
      "Irewagere",
      "Irikuochakoko",
      "Irusuegeze",
      "Isuwen",
      "Itakpe",
      "Itakpe Camp Kogi Poly.",
      "Obangede",
      "Obiete",
      "Obonibom",
      "Ogogoro",
      "Ohizenyi",
      "Ohori",
      "Ohuepe",
      "Ohuoze",
      "Okaito",
      "Okaito Central",
      "Okovito",
      "Okuhapa-Eba",
      "Okuhapa-Uvete",
      "Okuhapa-Uveto",
      "Okunya",
      "Omavi",
      "Oro/Osara Dam",
      "Osade",
      "Osara 1&2",
      "Osiro Okechi",
      "Osiro-Okehi",
      "Otaneire",
      "Otokiti Village",
      "Otokoro",
      "Otutu-Are",
      "Ozare",
      "Ozietune",
      "Ozinete",
      "Trekovi",
      "Ubepe",
      "Uboro",
      "Uboro-Eda",
      "Uhuepa",
      "Uhuoze",
      "Uro",
      "Usungwe",
      "Utoro",
      "Zangodaji",
      "Zariagi"
    ]
  },
  {
    state: "Kogi",
    lga: "Okehi",
    postal_codes: [
      "264102"
    ],
    streets: [
      "Udioyivo",
      "Ugba",
      "Uhwa",
      "Ukako",
      "Ukowa",
      "Umenezi",
      "Uto Ruku",
      "Utobobo",
      "Adedoyika",
      "Ahogede",
      "Akene",
      "Apamba",
      "Arawa",
      "Ebako",
      "Ebako Uvete",
      "Ebokechi",
      "Ebozohu",
      "Engwuhehe",
      "Enyahevu",
      "Epaka",
      "Ewuru",
      "Ichameba",
      "Ichamete",
      "Ichenya",
      "Ichoko",
      "Idarere",
      "Ideziadobe",
      "Idieziakuta",
      "Idihiete",
      "Idohazi",
      "Ihuadu",
      "Ijiwu",
      "Ikinato",
      "Ikuehi",
      "Inareba",
      "Inaruvete",
      "Inata",
      "Inuji",
      "Irikuta",
      "Irivo",
      "Irivogo",
      "Irivusechi",
      "Itakata",
      "Itutueba",
      "Obeiba",
      "Oboroke Eba",
      "Oboroke-Uvete",
      "Obuburu",
      "Odaire",
      "Odosi",
      "Ogbeigba",
      "Ogidi New Layout",
      "Ohueta Eba",
      "Ohuete Uvete",
      "Okahachi",
      "Okunya",
      "Onyamina",
      "Opopocho",
      "Oride",
      "Oride Uvete",
      "Oruwhene",
      "Osikoyi",
      "Osikoyi Eba",
      "Otutueba",
      "Ozuvete"
    ]
  },
  {
    state: "Kogi",
    lga: "Okene",
    postal_codes: [
      "263101"
    ],
    streets: [
      "Acheze",
      "Adegu",
      "Agama",
      "Agasa",
      "Agimi",
      "Bariki",
      "Denku",
      "Emene",
      "Ide",
      "Idoji",
      "Inanup",
      "Inoziomi",
      "Inpyidara",
      "Irewagere",
      "Obassa",
      "Ochebanyi",
      "Ogud",
      "Ohiama",
      "Ohukede",
      "Oka",
      "Okene",
      "Okengwen",
      "Okuhepochi",
      "Olu Odumi Otutu",
      "Onyukoko",
      "Orasie chinchi",
      "Orietosu",
      "Orijah",
      "Owere",
      "Udi-Arehu",
      "Udiegba",
      "Upege",
      "Upogoro"
    ]
  },
  {
    state: "Kogi",
    lga: "Okene",
    postal_codes: [
      "263102"
    ],
    streets: [
      "Abuga",
      "Agere",
      "Agewa",
      "Ere",
      "Obehira-Egba",
      "Obenira-Bete",
      "Odenku",
      "Ozuja",
      "Ukpororo"
    ]
  },
  {
    state: "Kogi",
    lga: "Olamaboro",
    postal_codes: [
      "270108"
    ],
    streets: [
      "Abo",
      "Achipu",
      "Adamu-Uabo",
      "Afa Owobe",
      "Afenegoma",
      "Agaliga",
      "Ajitata",
      "Akpoli",
      "Akpoloko",
      "Alawu",
      "Amobia",
      "Amoke",
      "Barracks",
      "Ebuloko",
      "Ede",
      "Efachipu",
      "Efafo",
      "Efagbo",
      "Efaigele",
      "Efakpa",
      "Efekpe",
      "Efiwo",
      "Efofe",
      "Efoko",
      "Efoko-Igo",
      "Epunobi",
      "Epunoko",
      "Erode II",
      "Eroke I",
      "Etafo",
      "Eteke",
      "Etutekpe",
      "Idekpa",
      "Igabije",
      "Ikankweme",
      "Ikpechi",
      "Imani",
      "Inele",
      "Inwa",
      "Iwilli",
      "Iyodo",
      "Mabenyi",
      "Ododa",
      "Oforo",
      "Ofudu",
      "Ogalobe",
      "Ogbodo",
      "Ogili",
      "Ojakpama",
      "Ojamagba Gbuduku",
      "Ojamayigbachu",
      "Ojamidoko-Ele",
      "Ojoche",
      "Ojodochai",
      "Ojoko",
      "Ojuwo",
      "Okolododo",
      "Okunene",
      "Omelewu",
      "Onogbo",
      "Orinago",
      "Ugbonoko",
      "Uloko",
      "Umgwa",
      "Utoje"
    ]
  },
  {
    state: "Kogi",
    lga: "Olamaboro",
    postal_codes: [
      "270109"
    ],
    streets: [
      "Ofante Adum",
      "Ofante Cetre",
      "Ofode-Adum",
      "Ogbafu-Ileke",
      "Ogbodo-Adum",
      "Ogene",
      "Ogugu",
      "Okegbi",
      "Oko-Edi",
      "Orinono-Ogugu",
      "Unyi",
      "Unyi-Emodu",
      "Unyi-Ogene",
      "Achagbe-Adum",
      "Adum-Afo",
      "Adupi-Afo",
      "Alokpo-Ikem",
      "Aludu",
      "Alugu-Emonoja",
      "Amaka",
      "Anyigba-Ogugu",
      "Ega-Orinono",
      "Ejule-Ofante",
      "Ekelekwu",
      "Emagaba No 1",
      "Emagaba No 2",
      "Emaka-Ofante",
      "Emakpe",
      "Emakpe-Uchola",
      "Emenega-Achadu",
      "Emonoji",
      "Emonyokwu",
      "Ikeke/Emagaba",
      "Ikekwu Emanoji",
      "Ikem",
      "Ileke",
      "Ofante"
    ]
  },
  {
    state: "Kogi",
    lga: "Olamaboro",
    postal_codes: [
      "270107"
    ],
    streets: [
      "Abaeche-Iga",
      "Adamaku",
      "Ade",
      "Adumu",
      "Adumu Iga",
      "Agala",
      "Agbaduma",
      "Ago",
      "Agwodaba",
      "Ajikabu",
      "Akpagidigbo",
      "Akpakpa",
      "Alekwo",
      "Alukwo",
      "Amakpa",
      "Atenegoma",
      "Awodo",
      "Eboyi",
      "Efe-Oro",
      "Efekpe Ekpeyeno",
      "Efofe",
      "Efuofofo",
      "Enabo",
      "Eti-Ede-Ugaru",
      "Etiukwukoh",
      "Etutekpe",
      "Ibana",
      "Ibeli Ade",
      "Ichechele",
      "Iga-Eti Ukwo",
      "Iga-Ikeje",
      "Iga-Ocheba",
      "Iga-Ojuwo",
      "Iga-Ugbamaka",
      "Igoti",
      "Inale-Etieke",
      "Inele-Ugo",
      "Ite",
      "Obele",
      "Odeifo",
      "Odobu",
      "Ofenwa",
      "Offa",
      "Ofobobo-Okpo",
      "Ofogo",
      "Ogbagede",
      "Ogbe",
      "Ogboyaga",
      "Ogene-Iga",
      "Ogodo",
      "Ojamakogwu",
      "Ojamapaimn",
      "Ojamonogwu",
      "Ojuwo-Ochekwu",
      "Okpe",
      "Okpo",
      "Onugba",
      "Opu",
      "Otakpa",
      "Otakwuihi",
      "Otuapa",
      "Owosho",
      "Ubalu",
      "Uefodo",
      "Ugbogbo-Iga",
      "Ugbologidi",
      "Ugojo"
    ]
  },
  {
    state: "Kogi",
    lga: "Omala",
    postal_codes: [
      "270105"
    ],
    streets: [
      "Abejukolo",
      "Ado",
      "Adoka",
      "Agbenema-Ife",
      "Agojeju-Odo",
      "Ajaja",
      "Ajibu",
      "Ajiyolo",
      "Akpacha",
      "Bagaji-Odfo",
      "Bagana",
      "Braidu",
      "Bukami",
      "Drisu-Village",
      "Ebiradu",
      "Echa",
      "Efiwo",
      "Ibado",
      "Iga",
      "Igaliwo",
      "Ihiame",
      "Ijali",
      "Ikeffi",
      "Ikpoba",
      "Iyade",
      "Jago",
      "Kaduna Ife",
      "Lato",
      "Majenuwe",
      "Obakume Aloko",
      "Obakume-Ojadebo",
      "Odamagu",
      "Odmukpor",
      "Odogba",
      "Ofejiji",
      "Ogadibo",
      "Ogba",
      "Ojadaga",
      "Ojadama-Ojadoma",
      "Ojaidu",
      "Ojaja",
      "Ojaji",
      "Ojawulu",
      "Ojedibo",
      "Ojejima",
      "Ojema",
      "Ojenebi",
      "Ojichekpa",
      "Ojogori",
      "Ojokpachi",
      "Ojomakoji",
      "Ojuwo",
      "Okpatala",
      "Oliya",
      "Omagede",
      "Opanda"
    ]
  },
  {
    state: "Kogi",
    lga: "Omala",
    postal_codes: [
      "270106"
    ],
    streets: [
      "Agbada",
      "Andemaja",
      "Efe",
      "Icheke-Odili",
      "Icheke-Ojego",
      "Icheke-Ojekewe",
      "Icheke-Ojocholi",
      "Icheke-Ojokpachi",
      "Ichela-Ogeme",
      "Ijoba",
      "Ogbonha",
      "Ogugudu",
      "Ojademi",
      "Ojochema",
      "Ojodoma",
      "Oko-Akwu",
      "Okwiko",
      "Okwugba",
      "Olechu",
      "Olokwu",
      "Oti"
    ]
  },
  {
    state: "Kogi",
    lga: "Omala",
    postal_codes: [
      "270104"
    ],
    streets: [
      "Abuja-Igaco",
      "Abuja-Ogodu",
      "Akpaha",
      "Allah",
      "Arku",
      "Atokuja",
      "Efekpe",
      "Igodo",
      "Ogodu",
      "Ojeh",
      "Ojiaji",
      "Okaba",
      "Oliya",
      "Olla"
    ]
  },
  {
    state: "Kogi",
    lga: "Yagba East",
    postal_codes: [
      "262101"
    ],
    streets: [
      "Amuro",
      "Iddo",
      "Idofin",
      "Ijowa",
      "Ilafin",
      "Irunda",
      "Isanlu-Itedo",
      "Isanlu-Makutu",
      "Isanlu-Mopa",
      "Iye",
      "Lofin",
      "Odogbe"
    ]
  },
  {
    state: "Kogi",
    lga: "Yagba East",
    postal_codes: [
      "262102"
    ],
    streets: [
      "Agi",
      "Aginmi-Isale",
      "Aginmi-Oke",
      "Aiyede",
      "Aiyegunde-Oke",
      "Aiyegunle-Okeagi",
      "Alu",
      "Ejuku",
      "Ife-Olukotun",
      "Igbagun",
      "Igbo-Ero",
      "Ilai",
      "Imela",
      "Isao",
      "Jege",
      "Odo-Amu",
      "Ogbon",
      "Ohun",
      "Okeagi",
      "Oranre",
      "Ponyan",
      "Takete-Isao"
    ]
  },
  {
    state: "Kogi",
    lga: "Yagba West",
    postal_codes: [
      "262103"
    ],
    streets: [
      "Akaka",
      "Assia",
      "Egbe",
      "Ejiba",
      "Iddo",
      "Igbaraku",
      "Isanlu Esa",
      "Iyemerin",
      "Odo-Ara",
      "Odo-Ere",
      "Odo-Eri",
      "Odosin",
      "Ogbe",
      "Ogga",
      "Oke-Ere",
      "Okoloke",
      "Okoto",
      "Okunran",
      "Omi"
    ]
  },
  {
    state: "Kwara",
    lga: "Asa",
    postal_codes: [
      "240104"
    ],
    streets: [
      "Abayawa",
      "Abeokuta",
      "Abidi Ore",
      "Abio",
      "Abokede",
      "Abote Alfa",
      "Aboto Afon",
      "Aboto Alfa",
      "Aboto-Oja",
      "Aboyi Ode",
      "Aboyi Olokole",
      "Abuyabirin",
      "Abuyanrin Abasi",
      "Abuyanrin Afa",
      "Adabata",
      "Adinimole",
      "Afeyi",
      "Afeyin",
      "Afon",
      "Agboyi",
      "Agboyi Alagbade",
      "Agboyi Eleja",
      "Agboyi Idiope",
      "Ago-Oja",
      "Agoro",
      "Aho Alabe",
      "Aiekale (Odo-Ode)",
      "Airport",
      "Aiyede",
      "Aiyekale",
      "Aiyekale Olola",
      "Aiyetoro",
      "Ajagun",
      "Ajagunsi",
      "Ajara",
      "Ajegunle",
      "Ajelanwa",
      "Ajila",
      "Akara Kajola",
      "Akumadu",
      "Akumaju",
      "Alabata",
      "Aladere",
      "Aladere Alayo",
      "Alagbede",
      "Alagbon",
      "Alaja-Adigun",
      "Alapako Iju",
      "Alata",
      "Alatan",
      "Alawon",
      "Aleniboro",
      "Aleyo",
      "Aloba",
      "Alopako Etile",
      "Apa",
      "Apata",
      "Apata Aje",
      "Arogun",
      "Arowosaiye",
      "Arunde",
      "Asorope",
      "Awimose",
      "Bayi",
      "Bello Irra",
      "Budo Aagun",
      "Budo Abasi",
      "Budo Abogonbo",
      "Budo Abogun",
      "Budo Afa Ajadi",
      "Budo Aiku",
      "Budo Ajibade",
      "Budo Alagbe",
      "Budo Alagi",
      "Budo Alase",
      "Budo Alfa",
      "Budo Alfa Ajadi",
      "Budo Aro",
      "Budo Awero",
      "Budo Egba",
      "Budo Esin",
      "Budo Giwa",
      "Budo Igboto",
      "Budo Ilorin",
      "Budo Kankan",
      "Budo Koko",
      "Budo Lanro",
      "Budo Layemo",
      "Budo Nla",
      "Budo Ogun",
      "Budo Ojoku",
      "Budo Ojuku",
      "Budo Oke",
      "Budo Orogun",
      "Budo Oru",
      "Budo Owode",
      "Budo Sakam",
      "Dadi Gaa",
      "Dadi Ite",
      "Egbejila",
      "Egbon",
      "Egbon Tomori Lasoju",
      "Eiyenkorin",
      "Elega",
      "Eleke",
      "Eleko",
      "Elemula",
      "Elepo",
      "Elewure",
      "Eleyele",
      "Eri-Oke",
      "Eru-Oba",
      "Eruobodo",
      "Faa Afon",
      "Faa Aleyo",
      "Faa Sambe",
      "Falokun",
      "Foke",
      "Foko",
      "Fufu",
      "Gaa Apa",
      "Gaa Badanwaki",
      "Gaa Igboroko",
      "Gaa Imam Isale",
      "Gaa Imam Oke",
      "Gaa Kudu",
      "Gaa Mamudu",
      "Gaa Oba",
      "Gaa Sule",
      "Galadimon",
      "Gambaro",
      "Gbagba",
      "Gbaja",
      "Gbale Asun",
      "Gbego",
      "Gbiyeye",
      "Gbobi Araro",
      "Idi Egun",
      "Idi-Agbon",
      "Idi-Emi",
      "Iganna",
      "Igbaunda",
      "Igberi",
      "Igberi Oko",
      "Igbo Aran",
      "Igbo Ede",
      "Igbo Kurange",
      "Igbo Oja",
      "Igboho",
      "Igbole",
      "Igbon Igbin",
      "Igboro-Oke",
      "Igboroko Beye Aram",
      "Igboroko-Isale",
      "Ikeso",
      "Ila",
      "Ila Ija",
      "Ilaji Garuba",
      "Ipetu",
      "Ipetu Nla",
      "Irede",
      "Ita Alamu",
      "Iwonte",
      "Jaju Gbagede",
      "Joro",
      "Joromo",
      "Kajola",
      "Kanlao",
      "Kawu",
      "Kongu",
      "Koroke",
      "Laduba",
      "Lanle",
      "Lasoju",
      "Majire",
      "Majodi",
      "Mejiro",
      "Mogaji",
      "Mojodi",
      "Momo",
      "Monjaodi",
      "Mosadi Olorun",
      "Obata",
      "Obate",
      "Odo Aho",
      "Odo ta",
      "Odo-Ode",
      "Odo-Omo",
      "Odore",
      "Ofin Anda",
      "Ogare",
      "Ogbiri Gidi",
      "Ogbondoroko",
      "Ogele",
      "Ogodo",
      "Ogunlore",
      "Oguntoyinbo",
      "Oke Afon",
      "Okeso",
      "Okete",
      "Oko Erin",
      "Olofe",
      "Ologbo",
      "Oloka",
      "Olokiti",
      "Oloko Nla",
      "Olokoto",
      "Olokoto Eleye",
      "Olola",
      "Ololore",
      "Olomoda",
      "Oloro",
      "Olorunda",
      "Olowo Abe",
      "Olowo Oko",
      "Olulade",
      "Olupe",
      "Olusi",
      "Omi Doyin",
      "Omole",
      "Oni Fufu",
      "Onibo",
      "Oniboyin",
      "Onigbo",
      "Oniguguru",
      "Onipanpe",
      "Onirin",
      "Oniyere",
      "Onyangi",
      "Ooromo",
      "Opakusa",
      "Opette",
      "Oriho",
      "Osere",
      "Osin",
      "Osin Agaka",
      "Osin Alagbako",
      "Osin Aremu",
      "Osin Atapa",
      "Osin Budo Are",
      "Osin Budo Idi Emi",
      "Osin Budo Kawu",
      "Osin Budo Oba",
      "Osin Olokoto",
      "Otte",
      "Otte Egba",
      "Otte-Oko",
      "Owode",
      "Owode-Pampo",
      "Pampo",
      "Pandoro",
      "Rago",
      "Raufu",
      "Reke",
      "Sama",
      "Samoh",
      "Sap",
      "Sapati Ile",
      "Sapati Oko",
      "Saw Mill Odokun",
      "Senga",
      "Sholu",
      "Sokoto",
      "Sun",
      "Suta",
      "Takoro",
      "Tapo",
      "Temidire",
      "Yakoyo",
      "Yiddo"
    ]
  },
  {
    state: "Kwara",
    lga: "Asa",
    postal_codes: [
      "240106"
    ],
    streets: [
      "Abiowa",
      "Adi Gbongbo",
      "Agbolu-Oke",
      "Agbona",
      "Alapa",
      "Alapa Cetre",
      "Alapata",
      "Aminu",
      "Awe",
      "Ayegunle",
      "Boduwu",
      "Budo Abemi Seni",
      "Budo Adan",
      "Budo Adari",
      "Budo Adedeji",
      "Budo Adejo-Are",
      "Budo Adeko",
      "Budo Adeogun",
      "Budo Adijale",
      "Budo Adio",
      "Budo Adisatu",
      "Budo Afon",
      "Budo Agbedagbin",
      "Budo Agbolu",
      "Budo Agbona Keke",
      "Budo Agbonna",
      "Budo Agoke",
      "Budo Agor",
      "Budo Ahoro",
      "Budo Ajaere",
      "Budo Ajanaku",
      "Budo Aje Gunle",
      "Budo Ajelanwa",
      "Budo Ajeleye",
      "Budo Ajemogba",
      "Budo Ajimasin",
      "Budo Akeru Ojaya",
      "Budo Akodudu",
      "Budo Akokoyo",
      "Budo Alaba",
      "Budo Aladere",
      "Budo Alagbede",
      "Budo Alagogo",
      "Budo Alagua",
      "Budo Alagunga",
      "Budo Alaje",
      "Budo Alakawa",
      "Budo Alake",
      "Budo Alakuko",
      "Budo Alapa Koro",
      "Budo Alapansanpa",
      "Budo Alapasanpa",
      "Budo Alapete",
      "Budo Alaro",
      "Budo Alasso",
      "Budo Alate",
      "Budo Alawodi",
      "Budo Alayidan",
      "Budo Aloba",
      "Budo Aloro Aladie",
      "Budo Alu-Bello",
      "Budo Alu-Kupola",
      "Budo Alu-Salawu",
      "Budo Alufa Onire",
      "Budo Alugbejo",
      "Budo Amalegbe",
      "Budo Apakoko",
      "Budo Apata",
      "Budo Apere",
      "Budo Apoya",
      "Budo Aragba",
      "Budo Arake",
      "Budo Araro",
      "Budo Are",
      "Budo Aro",
      "Budo Asa",
      "Budo Asare Ola",
      "Budo Aseseru",
      "Budo Ashi Omani",
      "Budo Asogba",
      "Budo Asunara",
      "Budo Atiku",
      "Budo Atu",
      "Budo Awenla",
      "Budo Ayansan",
      "Budo Aye",
      "Budo Ayekale Aho",
      "Budo Ayekale Elere",
      "Budo Baba Aloke",
      "Budo Baba Egbe",
      "Budo Baba Kere",
      "Budo Bababudo",
      "Budo Bale Agbe",
      "Budo Banni",
      "Budo Banni Elegusi",
      "Budo Bina",
      "Budo Bokose",
      "Budo Busamu",
      "Budo Dana Ogun",
      "Budo Debi-Ola",
      "Budo Ekewu",
      "Budo Elebenla",
      "Budo Elega",
      "Budo Elegusi",
      "Budo Elehoro",
      "Budo Elehu",
      "Budo Eleku",
      "Budo Elepo",
      "Budo Eleran",
      "Budo Elere",
      "Budo Elero",
      "Budo Elewure",
      "Budo Elewure Yahaya",
      "Budo Enkule",
      "Budo Esa Nla",
      "Budo Faa Jiwa Olodo",
      "Budo Faje",
      "Budo Gaa Mayan",
      "Budo Gbajuma",
      "Budo Gboroko",
      "Budo Gere",
      "Budo Goronje",
      "Budo Gunbunmi",
      "Budo Hanafi",
      "Budo Idakureku",
      "Budo Idi Agbede",
      "Budo Idi Ose-Olomu",
      "Budo Idi-Ose-Ogboru",
      "Budo Idiapa",
      "Budo Idiapa-Ode",
      "Budo Idiya",
      "Budo Igbo Alakun",
      "Budo Igbo-Efon",
      "Budo Igbonna Keke",
      "Budo Igbonna Nla",
      "Budo Igboroko Keke",
      "Budo Ijara",
      "Budo Ikere",
      "Budo Ikugbagbe",
      "Budo Ireke-Igbo-Ayin",
      "Budo Iya Budo Iyana",
      "Budo Iya-Yan",
      "Budo Iyana Igbeti",
      "Budo Iyana Lakuko",
      "Budo Jania",
      "Budo Jawe",
      "Budo Jenkunnu",
      "Budo Jeunkunnu",
      "Budo Jimo",
      "Budo Juwa Olowo",
      "Budo Kandoro Aleru",
      "Budo Kangu",
      "Budo Kodokodo",
      "Budo Kolofo",
      "Budo Kondoro Elere",
      "Budo Kondoro Orioko",
      "Budo Kondoro Yusuf",
      "Budo Kosigi",
      "Budo Koto",
      "Budo Kunbi-Arare",
      "Budo Kupola",
      "Budo Labinta",
      "Budo Labintan",
      "Budo Ladajude",
      "Budo Ladani",
      "Budo Laodu",
      "Budo Larewaju",
      "Budo Layeri",
      "Budo Maliki",
      "Budo Nadala",
      "Budo Nasiru",
      "Budo Obada",
      "Budo Obanisua",
      "Budo Obate",
      "Budo Obate I",
      "Budo Obate II",
      "Budo Ode Giwa",
      "Budo Odoru",
      "Budo Odosun",
      "Budo Odunjo",
      "Budo Ogunbo",
      "Budo Ogundeji",
      "Budo Ogunlomo",
      "Budo Ogunniyi",
      "Budo Ojaya",
      "Budo Ojugbede",
      "Budo Okepete",
      "Budo Okoh",
      "Budo Okon",
      "Budo Okubiyi",
      "Budo Okuta Pete",
      "Budo Olobe",
      "Budo Olodo",
      "Budo Ologede",
      "Budo Ologiri",
      "Budo Ologun",
      "Budo Ologuro",
      "Budo Olojaka",
      "Budo Olope",
      "Budo Olori Alangua",
      "Budo Oloronbo",
      "Budo Olose-Meji",
      "Budo Olowo",
      "Budo Olowo Abata",
      "Budo Oloyede",
      "Budo Olupo",
      "Budo Onigbingbo .A",
      "Budo Onigbo",
      "Budo Onikangu",
      "Budo Onikasan",
      "Budo Onikoko",
      "Budo Onilaru",
      "Budo Onile Aropa",
      "Budo Onipako",
      "Budo Onire",
      "Budo Onire Buhari",
      "Budo Oniso",
      "Budo Oniyeye",
      "Budo Onle Aro",
      "Budo Onopako",
      "Budo Opepete Bada",
      "Budo Operepete Oni",
      "Budo Ormare",
      "Budo Osagbolu",
      "Budo Otta",
      "Budo Owode",
      "Budo Owode Adikutu",
      "Budo Oyaya Araro",
      "Budo Passa",
      "Budo Ponpola",
      "Budo Rasaki",
      "Budo Retere",
      "Budo Saaku Goje",
      "Budo Seseru",
      "Budo Sosoki",
      "Budo Takan Ile",
      "Budo Tapa",
      "Budo Tiro",
      "Budo Umaru Arare",
      "Budo Werijo",
      "Budo Yede",
      "Budo Yede Atanda",
      "Budo Yeye Olobi",
      "Daji",
      "Diyepe",
      "Elebue",
      "Elewure Yahaya",
      "Gaa Adio",
      "Gaa Adunjo",
      "Gaa Aho",
      "Gaa Alagangan",
      "Gaa Alagba",
      "Gaa Alapata",
      "Gaa Alawiye",
      "Gaa Aree",
      "Gaa Ashi Omani",
      "Gaa Ashi Pele",
      "Gaa Asi Kondoro Larin",
      "Gaa Asunkinkin",
      "Gaa Ayu",
      "Gaa Baako",
      "Gaa Banni",
      "Gaa Dana Ogun",
      "Gaa Elepo",
      "Gaa Fatta",
      "Gaa Goronje",
      "Gaa Idakureku",
      "Gaa Idiose",
      "Gaa Igbonla",
      "Gaa Ijana",
      "Gaa Ile Kofo",
      "Gaa Jowuro",
      "Gaa Kolofo",
      "Gaa Labintan Audu",
      "Gaa Lalu-Oke",
      "Gaa Lamba",
      "Gaa Lambe",
      "Gaa Ogundede",
      "Gaa Olalekan",
      "Gaa Olloh",
      "Gaa Olorunbo",
      "Gaa Olumoh",
      "Gaa Onikeke",
      "Gaa Onipako",
      "Gaa Onire",
      "Gaa Oniyan",
      "Gaa Oniyangi",
      "Gaa Otun Ago",
      "Gaa Paku",
      "Gaa Ponpola",
      "Gaa Sabi Adamu",
      "Gaa Sanni Olose",
      "Gaa Turawa",
      "Gungunmi",
      "Igbonna Keke",
      "Isale",
      "Lanba",
      "Niyamo",
      "Onire",
      "Sosoko",
      "Yowere"
    ]
  },
  {
    state: "Kwara",
    lga: "Asa",
    postal_codes: [
      "240105"
    ],
    streets: [
      "Adafila",
      "Afon",
      "Agu",
      "Aiyede",
      "Aiyegun Ballah",
      "Akopiri",
      "Akute",
      "Akuyun",
      "Alaba",
      "Alagbede",
      "Alugbede",
      "Apata",
      "Apo",
      "Babadudu",
      "Ballah",
      "Budo Abanisina",
      "Budo Abogun",
      "Budo Abuyanrin",
      "Budo Adabata",
      "Budo Adinimole",
      "Budo Agba",
      "Budo Agbege",
      "Budo Age Iju",
      "Budo Agunbelewe",
      "Budo Aiyede",
      "Budo Aiyekale",
      "Budo Aiyekirin",
      "Budo Ajape",
      "Budo Ajegunle Alafe",
      "Budo Ajokode",
      "Budo Ajugba Owu",
      "Budo Ajuwon",
      "Budo Akogbin",
      "Budo Alagbede",
      "Budo Alagogo",
      "Budo Alaka Pupa",
      "Budo Alapa",
      "Budo Alaparo",
      "Budo Alate",
      "Budo Alhaji",
      "Budo Aloba",
      "Budo Alodo",
      "Budo Alogun",
      "Budo Amugba",
      "Budo Apa-Okagi",
      "Budo Aparo",
      "Budo Apere",
      "Budo Araromi",
      "Budo Aribi",
      "Budo Arologun",
      "Budo Aroye",
      "Budo Aroyunjo",
      "Budo Asa Dab",
      "Budo Atere",
      "Budo Atu",
      "Budo Awero",
      "Budo Ba-Akefa",
      "Budo Baba Alaso Opo",
      "Budo Baba Ayinde",
      "Budo Baba-Ikudu",
      "Budo Badiko",
      "Budo Bale",
      "Budo Balogun Isale",
      "Budo Berikofo",
      "Budo Budo Awero",
      "Budo Daudu",
      "Budo Efue",
      "Budo Efue Isale",
      "Budo Elejenla",
      "Budo Eleran",
      "Budo Elere",
      "Budo Elesin",
      "Budo Elete",
      "Budo Elewure",
      "Budo Fakoyi",
      "Budo Gaa Amadu",
      "Budo Gaa Wara",
      "Budo Gambari",
      "Budo Gbakan",
      "Budo Gbena Akanbi",
      "Budo Gbogun",
      "Budo Gerewu",
      "Budo Idisin",
      "Budo Igbonala",
      "Budo Igbonna Oke",
      "Budo Iho Aminu",
      "Budo Iho Yufus",
      "Budo Ijesha",
      "Budo Imalefe Alafia",
      "Budo Inda",
      "Budo Isale Awe",
      "Budo Iyan",
      "Budo Iyanda Ogbena",
      "Budo Iyanwole",
      "Budo Jagun",
      "Budo Jombo",
      "Budo Kajere",
      "Budo Kanmihun",
      "Budo Keredolu",
      "Budo Konipa",
      "Budo Kuo-Amadu",
      "Budo Laomi",
      "Budo Lasoju",
      "Budo Madi",
      "Budo Makotun",
      "Budo Obafe Rufai",
      "Budo Ogbena Kadiri",
      "Budo Ogbin",
      "Budo Ogidi",
      "Budo Ogundele",
      "Budo Oju Taiye",
      "Budo Oke Aye",
      "Budo Olodo Ogbena",
      "Budo Oloja",
      "Budo Olorunda",
      "Budo Olowo Elekan",
      "Budo Olugbo",
      "Budo Orogbangba",
      "Budo Osekutana",
      "Budo Otte-rere",
      "Budo Oyanlu",
      "Budo Pampo",
      "Budo Popo",
      "Budo Sara",
      "Budo Sokoto",
      "Budo Tanbo",
      "Budo Tanliko",
      "Budo Tatta",
      "Budo Temidire",
      "Budo Temidire Uban",
      "Budo Tope",
      "Budo Tuntun",
      "Budo Wara",
      "Budo Wodina",
      "BudoTafa-Tafa",
      "BudoYakajo",
      "BudoYanma",
      "Butubutu",
      "Dongari",
      "Edo Are",
      "Elere",
      "Eleyele",
      "Elo-Ekiwe",
      "Epupu",
      "Etile",
      "Faje",
      "Gaa Aiyede",
      "Gaa Jombo",
      "Gbadu",
      "Gbokedu",
      "Idibo",
      "Igbo-Onlu",
      "Isara",
      "Iyan Wole",
      "Kagode",
      "Mokotun",
      "Ogidi",
      "Ojala",
      "Oluwale",
      "Owode",
      "Owude Oja",
      "Saka",
      "Tapa",
      "Temidire"
    ]
  },
  {
    state: "Kwara",
    lga: "Baruten/Kaiama",
    postal_codes: [
      "242105"
    ],
    streets: [
      "Bioweite",
      "Didi Umaru Buran",
      "Gbezei Buran",
      "Gomme Likita",
      "Gwanara",
      "Hannda Woma Buran",
      "Haruna Buran",
      "Hassan Bandawaki",
      "Hassan Buran",
      "Hussaminin Buran",
      "Ibrahim Woma Buran",
      "Ibrahim Wukuji",
      "Ibrahim Zamari",
      "Idiris Bako Buran",
      "Idisin Buran",
      "Idisu Buran",
      "Igbogi",
      "Igbori Buran",
      "Iya Egbe Buran",
      "Kaina",
      "Kemanji",
      "Kuhiaro",
      "Magaji",
      "Mahuta",
      "Maigida",
      "Mohammedu Buran",
      "Monna Buran",
      "Moshe",
      "Moshe Bio Sgebe",
      "Sabi Loru Buran",
      "Sabi Manga Buran",
      "Sabi Suya Buran",
      "Sabi Uwa Be",
      "Sabi Woke Buran",
      "Saidu Buran",
      "Sakin Samar Buran",
      "Sale Buran",
      "Sarilic Be",
      "Sebo",
      "Shirigwaria",
      "Sidi Gaku Buran",
      "Sorere",
      "Sulaima Buran",
      "Sule Buran",
      "Sumaji",
      "Sumazi Gamp",
      "Taimako",
      "Taru Absesare Buran",
      "Tenedy",
      "Tenten",
      "Teri Bura",
      "Teshe",
      "Teshe Nahu",
      "Tori Gandu",
      "Tungan Aboki",
      "Tungan Ademu",
      "Tungan Alh. Baduku",
      "Tungan Alh. Ilorin",
      "Tungan Alh. Wote",
      "Tungan Alh. Yusuf",
      "Tungan Alha",
      "Tungan Ango Bata",
      "Tungan Audu",
      "Tungan Bana-za",
      "Tungan Basadito",
      "Tungan Bature",
      "Tungan Bawa",
      "Tungan Bazaki",
      "Tungan Kendegi",
      "Tungan Kotomotoki",
      "Tungan Mai Dawa",
      "Tungan Maisamari",
      "Tungan Mallam Gado",
      "Tungan Mallam Jiki",
      "Tungan Mallam-Mamudu",
      "Tungan Manga Buran",
      "Tungan Marsamari Yekunu",
      "Tungan Musa Dekara",
      "Tungan Ojo",
      "Tungan Okpe Oli",
      "Tungan Sabi",
      "Tungan Sabi Baba",
      "Tungan Sabi Samaru",
      "Tungan Saidu",
      "Tungan Salihu",
      "Tungan Samari",
      "Tungan Samari Biokana",
      "Tungan Sami",
      "Tungan Sanni Gbensibe",
      "Tungan Saraki Fulani",
      "Tungan Sare",
      "Tungan Sebo",
      "Tungan Swaki",
      "Tungan Tofakisabi",
      "Tungan Umaru",
      "Tungan Usman Babade",
      "Tungan Wakili",
      "Tungan Wanzan",
      "Tungan Ware",
      "Tungan Weru Tori",
      "Tungan Yakubu",
      "Tungan Yaru Maiyaki",
      "Tungan Yusuf Bata",
      "Tungan Zaria",
      "Tungari Alh. Bioweite",
      "Tunwa Buran",
      "Yakpe Buran",
      "Yamitoro",
      "Yara Be",
      "Yaru Tangagedo",
      "Yawoji",
      "Yekena",
      "Yekunu",
      "Yen Wuro",
      "Yimoh Buran",
      "Yusufu Bata",
      "Zakari Buran",
      "Zeber ma Buran",
      "Zekana Buran",
      "Ziaah",
      "Zoo Pasi Buran",
      "Zume Buran"
    ]
  },
  {
    state: "Kwara",
    lga: "Baruten/Kaiama",
    postal_codes: [
      "242103"
    ],
    streets: [
      "Agbara Guru",
      "Alaya Village",
      "Augeradebu",
      "Bello Fulani",
      "Boro Sonma",
      "Budo Abini",
      "Budo Abiri",
      "Budo Agbede",
      "Budo Bio Majde",
      "Budo Magagi Biode",
      "Budo Otu",
      "Budo Wara",
      "Bukaru",
      "Fulani",
      "Gbedebere",
      "Godeberi",
      "Gukenbu",
      "Ilesha",
      "Kosomomo",
      "Ruga",
      "Shinawu",
      "Shindaruwa",
      "Singu",
      "Subalo",
      "Subayo",
      "Tabetabere",
      "Timgan Ada Bedo",
      "Timgan Alh Abdullahi",
      "Tunbuya",
      "Tung Adam Summonu",
      "Tung Alh Mudi",
      "Tungan Addu",
      "Tungan Al. Alu",
      "Tungan Alh Mudi",
      "Tungan Arijo",
      "Tungan Atiki Jumbo",
      "Tungan Ban Guda",
      "Tungan Banruga",
      "Tungan Barandi",
      "Tungan Bari Guda",
      "Tungan Bari Jimoh",
      "Tungan Da-Bedo",
      "Tungan Damu Tjoko",
      "Tungan Jobi",
      "Tungan Umaru",
      "Tungan Yoma Falani"
    ]
  },
  {
    state: "Kwara",
    lga: "Baruten/Kaiama",
    postal_codes: [
      "242101"
    ],
    streets: [
      "Adena",
      "Bamisila",
      "Bani",
      "Batabi",
      "Biovanubo",
      "Bunikani",
      "Frenaba",
      "Garba Ghanga",
      "Gati",
      "Gberia",
      "Gwanabe",
      "Gwareguri",
      "Gwaria",
      "Jekuna",
      "Kageji",
      "Kaiama Unhuibar Saki",
      "Kaima",
      "Kanikoro",
      "Karonji",
      "Kemeji",
      "Kerokun",
      "Kimodo",
      "Kinkini",
      "Kuliji",
      "Madugu Barn",
      "Madugu Boko",
      "Magai",
      "Magaji",
      "Magi Konko",
      "Mai Gemi",
      "Mai Saje",
      "Maidarra Buran",
      "Maidugu Buran",
      "Makeri Buran",
      "Mallam Ango Buran",
      "Mallam Sani Buran",
      "Mamman Buran",
      "Manar Buran",
      "Miji Buran",
      "Mohammed Fari",
      "Moshi",
      "Mukuzi",
      "Musa Baniya",
      "Musa Dabarrai",
      "Ogbagba",
      "Ogbomosho",
      "Ogunniyi",
      "Oko o",
      "Oleri",
      "Oloba",
      "Olokotintin",
      "Olomo Oba",
      "Olowo",
      "Olupo",
      "Olupo Olomopupa",
      "Olupo Yobeyo",
      "Onipako",
      "Onipako Wele Wehe",
      "Onkorolabe Labe",
      "Onpede",
      "Osejene",
      "Ossa",
      "Oyo Buran",
      "Panaje",
      "Patekuku",
      "Patekutu Jejuna",
      "Popo",
      "Tungan Mohammed",
      "Wajiba",
      "Wazibe",
      "Wele Wele",
      "Wenra",
      "Wondo",
      "Woro",
      "Woro Makata",
      "Woro Makoto",
      "Woru Baba be",
      "Woru Oil Buran",
      "Yamani",
      "Yebera",
      "Yera",
      "Zanje"
    ]
  },
  {
    state: "Kwara",
    lga: "Baruten/Kaiama",
    postal_codes: [
      "242104"
    ],
    streets: [
      "Abata Abu",
      "Abdu Magajibe",
      "Abgake",
      "Aboki-Buran",
      "Abu Buran",
      "Abu Narigbe",
      "Adara",
      "Adehe",
      "Adepe",
      "Adpe",
      "Agberejeh",
      "Ageri",
      "Agwara",
      "Ahamadu-Gene-Buran",
      "Ahe",
      "Ajibe",
      "Ajitunire",
      "Akaha Bayo",
      "Akowa Dogo Buran",
      "Alaba",
      "Alaeta Buran",
      "Alagbede",
      "Alagogo",
      "Alajara",
      "Alakuwa",
      "Alate",
      "Alejata Buran",
      "Alenge",
      "Alerge",
      "Alfa Tarmako",
      "Alh. Amiku",
      "Alh. Ayo",
      "Alh. Gofo-Gbesaji",
      "Alh. Koromotoki",
      "Alh. Ramanu",
      "Alh. Salimonu",
      "Alh. Woru Yamile",
      "Ali",
      "Ali Noma",
      "Aliyu Buran",
      "Amane",
      "Ambali",
      "Anmadu-Gurma-Buran",
      "Anoane",
      "Aremu-Kosigi",
      "Ayegoro",
      "Ba-Gene Buran",
      "Baare Buran",
      "Baba Ibeji",
      "Baba Ilerini",
      "Baba Yowa Buran",
      "Babodonuro",
      "Bah Sabi-Be",
      "Banaguri",
      "Bani",
      "Bani Bani-Gure",
      "Bani Sule",
      "Baniyan-Buran",
      "Banpa",
      "Bashira",
      "Bashurum Buran",
      "Bejira",
      "Beni Kekere Buran",
      "Benu Buran",
      "Bera",
      "Binuwa",
      "Bio Tawo Buran",
      "Bio-Nide-Buran",
      "Biruwolu",
      "Bo",
      "Boko",
      "Boko Nukuyi Buran",
      "Bokonobe",
      "Bonuwolu",
      "Boria",
      "Buba-Buran",
      "Buba-Oloke",
      "Budo Oja",
      "Budo Oki",
      "Budo Ore",
      "Budo Samba",
      "Bunsuru",
      "Bushirikpaara",
      "Chanyo-Buran",
      "Dogo Buran",
      "Egi Oke",
      "Eleku",
      "Elepo",
      "Erinsobare",
      "Essa",
      "Essa-Oke",
      "Gaddamina-Buran",
      "Galo",
      "Galso Buran",
      "Gamdu Buran",
      "Garba-Buran",
      "Gatebe",
      "Gaudamina-Buran",
      "Gbazai Buran",
      "Gbenisi Taku Burab",
      "Ge-Fh-Buran",
      "Ghoro",
      "Gidan Magajia",
      "Gidan-Kanterma",
      "Giwa Buran",
      "Godo-Godo",
      "Gogo",
      "Goma Buran",
      "Gunu Buran",
      "Gunu Sabi-Buran",
      "Gurman Buran",
      "Gwanagiji",
      "Gwaria",
      "Gwaria-Waziri",
      "Hikyan",
      "Jipima",
      "Kafiyan-Buran",
      "Kajin Buran",
      "Kanbi Are",
      "Karagbonkna (2nd)",
      "Karagbonna",
      "Karami Buran",
      "Kasabu",
      "Kasimu Roko Buran",
      "Kausla",
      "Kekena-Buran",
      "Kenu",
      "Kimado Buran",
      "Kipaslu Buran",
      "Kokorogi",
      "Komala",
      "Konto Buran",
      "Koronji Buran",
      "Koto Be",
      "Kpassli-be Buran",
      "Kubinla",
      "Kwaruru",
      "Laki-Buran",
      "Lalare Buran",
      "Lidan Ku Buran",
      "Likita Buran",
      "Lilata Buran",
      "Magbo",
      "Mago",
      "Magwo Daji",
      "Manu",
      "Nikipkeru",
      "Okuta",
      "Ororo Tudu",
      "Pagirin Gajere",
      "Passetullu",
      "Raguru",
      "Rofia",
      "Rugan Toru-Kparu",
      "Rumu",
      "Shambo",
      "Sheyen",
      "Shindaruwa",
      "Shiya",
      "Surub",
      "Suteku",
      "Taga Bako-Dokaku",
      "Tanile",
      "Tenbonu",
      "Teu",
      "Tungan Adda",
      "Tungan Adena",
      "Tungan Ajiya",
      "Tungan Baushe",
      "Tungan Bis Gasu",
      "Tungan Bori",
      "Tungan Dinu",
      "Tungan Kuruma",
      "Tungan Lafina",
      "Tungan Shika",
      "Tungan Sunotaka",
      "Tungan-Kade",
      "Umaru Bawa Buran",
      "Ushatau",
      "Usman Fulani",
      "Usman Jodi",
      "Usman-dada-Buran",
      "Usman-Sanibe",
      "Utula",
      "Venra",
      "Voberah",
      "Wayo",
      "Wobi",
      "Woro",
      "Woromakoto",
      "Woru-Daru",
      "Yamboyan",
      "Zamelo"
    ]
  },
  {
    state: "Kwara",
    lga: "Baruten/Kaiama",
    postal_codes: [
      "242102"
    ],
    streets: [
      "Abegerreru",
      "Abion Kparu",
      "Alafi Yaru-Share",
      "Alafiyaru",
      "Alafujaru",
      "Alh Garba Kparu",
      "Alh. Gene",
      "Alh. Mamman",
      "Alu Kparu",
      "Anasanikiru",
      "Angeraodebu",
      "Barukataran Kparu",
      "Bashira",
      "Bassa",
      "Benu",
      "Bereguru",
      "Beru",
      "Bisakwera",
      "Bokaguru",
      "Boni Kanank Kparu",
      "Boriya",
      "Boru",
      "Bulakuko",
      "Bushi Kparu",
      "Bushiru Mare S.",
      "Buyen",
      "Cado (Alafiayanu)",
      "Cah-Moro",
      "Chikanda",
      "Chikandu",
      "Cure",
      "Dagoman Karu",
      "Dakasi",
      "Denu Darun Kparu",
      "Diki gamin Kparu",
      "Doganri",
      "Doo Neru",
      "Dunga",
      "Ekenete",
      "Fere Koru",
      "Gah-Awaye",
      "Gando Sund Dede",
      "Gando Sunnon",
      "Ganidu Sumun Kparu",
      "Ganmin Kparu",
      "Garto Kparu",
      "Gbani",
      "Gbe Burabu",
      "Gberabosina",
      "Gendow Senon Kpaku",
      "Geruku Dero Kparu",
      "Gobijowa Kparu",
      "Gobin Kparu",
      "Goruki Garba Kparu",
      "Gudin Kparu",
      "Gure",
      "Guru Kende",
      "Gwane",
      "Gwasoro",
      "Gweewokure",
      "Ibrahim Kparu",
      "Issa Dunbun Kparu",
      "Jenworun Kparu",
      "Jondin Kparu",
      "Kadirin Kparu",
      "Kangbe",
      "Kaoje",
      "Kaounji",
      "Keneugbe",
      "Kenu",
      "Kenu Booku",
      "Kobi Cure",
      "Kobunifu",
      "Kosubosu",
      "Kpabardike",
      "Kparu",
      "Kparuru Gururu",
      "Kparuru Kparu",
      "Kperu Ganik Adam",
      "Kpeyen Kparu",
      "Kwariya-Daaku",
      "Kwaru",
      "Kwaruru",
      "Kwaruru Kworu",
      "Kworu Babanna",
      "Liman Kparu",
      "Makarakpo",
      "Mamman Kparu",
      "Mammandun Kparu",
      "Mara Kparu",
      "Maresumun Kparu",
      "Masun Kparu",
      "Matarun Kparu",
      "Mikikperu",
      "Moral",
      "Mori Guru",
      "Moshi",
      "Moshi Guru",
      "Nasheu Kparu",
      "Nwasero",
      "Oli",
      "Owelle",
      "Pomlo",
      "Sabi Jooden Kparu",
      "Sabi Swaru",
      "Sabo",
      "Saina Toko",
      "Saitun Kparu",
      "Samangen Kparu",
      "Saminin Kparu",
      "San Bion Kparu",
      "Sanisosan Kparu",
      "Sanni Gonadin Kparu",
      "Sekerite",
      "Senugbe",
      "Serkin Fulani Kparu",
      "Shanganun Kparu",
      "Share-Sabo",
      "Shionin-Kparu",
      "Shiya Village",
      "Shru Galasani",
      "Shysinu Kparu",
      "Sinaguru",
      "Sinatokoru",
      "Sinu",
      "Skugbe",
      "Sobutu Gwette",
      "Sonni Aworoi Kparu",
      "Sunsi",
      "Tewure",
      "Tongoru",
      "Tubiriku Guru",
      "Tuka",
      "Tunde",
      "Ugomoe",
      "Umaru Makirin",
      "Washard",
      "Weriguru",
      "Wobero",
      "Woodara",
      "Woru Borun Kparu",
      "Wulran Kparu",
      "Yaaro Guru",
      "Yanri",
      "Yantan Kparu",
      "Yashikira",
      "Yashiru",
      "Yisi Guru",
      "Yobereku",
      "Yonbon Kparu",
      "Yonwonrun Bio",
      "Yonworuni Kparu"
    ]
  },
  {
    state: "Kwara",
    lga: "Ekiti",
    postal_codes: [
      "252105"
    ],
    streets: [
      "Ejiju",
      "Eruku",
      "Isapa",
      "Isapa-Titun",
      "Koro",
      "Obbo-Ile",
      "Ora",
      "Ora-Aiyegbaju"
    ]
  },
  {
    state: "Kwara",
    lga: "Ekiti",
    postal_codes: [
      "252104"
    ],
    streets: [
      "Ajuba",
      "Araromi-Opin",
      "Are-Opin",
      "Ejiku",
      "Epe-Opin",
      "Etan",
      "Ibare",
      "Idera-Opin",
      "Ikerin-Opin",
      "Isale-Opin",
      "Isolo-Opin",
      "Obo-Opin",
      "Oke-Opin",
      "Osi-Opin",
      "Owafun-Opin"
    ]
  },
  {
    state: "Kwara",
    lga: "Ifelodun",
    postal_codes: [
      "241109"
    ],
    streets: [
      "Abayan",
      "Abayawo",
      "Abayowo Yemidire",
      "Adegbite",
      "Adegun",
      "Adigun Alangua",
      "Adigun-Adeleke",
      "Adigun-Bale",
      "Agba Olowo",
      "Agbada Temidire",
      "Agbeku",
      "Agbeyangi",
      "Agunjin",
      "Ailefe",
      "Aireke",
      "Aiyekale",
      "Ajagunle Temidire",
      "Ajegna Temidire",
      "Ajegunle",
      "Ajilete",
      "Ajoko Temidire",
      "Alade",
      "Amori Wande Temidire",
      "Araromi Isele Lapele",
      "Araromi Oja",
      "Araromi Oke",
      "Arifowomo",
      "Arowo",
      "Ayante",
      "Balogun",
      "Bolorunduro",
      "Budo Alli",
      "Deseni",
      "Ekudaji",
      "Ekudaji Oke",
      "Esiuniyi Temidire",
      "Gaa Agbeku Araro",
      "Gaa Opelade",
      "Gaa Wande",
      "Gbotoko",
      "Idi-Igba",
      "Igbafe",
      "Isiaka",
      "Ita Olowo",
      "Itapa-Dowo",
      "Kajola",
      "Lapele",
      "Layemi",
      "Magbon",
      "Monasara",
      "Ode-Ologbo Temidire",
      "Ojutaiye Temidire",
      "Okangi",
      "Oke Odo",
      "Olayinka",
      "Olufayo",
      "Opelade",
      "Ora",
      "Ore",
      "Owode Temidire",
      "Patako",
      "Sanni Koro",
      "Tapa",
      "Temidire",
      "Wande"
    ]
  },
  {
    state: "Kwara",
    lga: "Ifelodun",
    postal_codes: [
      "241112"
    ],
    streets: [
      "Abudu",
      "Akata Eleko",
      "Akata Gado",
      "Alakuko",
      "Alamilaya",
      "Amoyo",
      "Elerinjare",
      "Falokun",
      "Gaa Abikoro",
      "Gaa Alakuko",
      "Gaa Butubutu",
      "Gaa Elerinjare",
      "Gaa Ganmo",
      "Gaa Gata",
      "Gaa Kisi",
      "Gamo",
      "Gbagede Isale",
      "Gbagede Oke",
      "Idofin",
      "Ipo-Eri",
      "Jimba-Oja",
      "Kabba Dogari",
      "Kabba Kajola",
      "Kabba Owode",
      "Kaoju",
      "Oke-Iya",
      "Oke-Ogba",
      "Oko-Okuta"
    ]
  },
  {
    state: "Kwara",
    lga: "Ifelodun",
    postal_codes: [
      "241110"
    ],
    streets: [
      "Aaran",
      "Adanla",
      "Afori",
      "Agbeku",
      "Ago",
      "Aguada",
      "Aikere",
      "Aiyekale",
      "Aiyekojo",
      "Aiyeretatun",
      "Ajegunle",
      "Aji Oja",
      "Ajilowo",
      "Ajoko",
      "Akoba",
      "Aladodo",
      "Alarto Ilupeju",
      "Alasoro Alatan",
      "Alatan",
      "Alo",
      "Aloko",
      "Amule",
      "Apakere",
      "Aperu",
      "Araromi-Ogbe",
      "Atori",
      "Awewe",
      "Ayiga",
      "Balogun Oja",
      "Bayero",
      "Bere",
      "Bolorunduro",
      "Budo Ada",
      "Budo Ajiba",
      "Budo Ajuba",
      "Budo Akin",
      "Budo Alayo",
      "Budo-Edun",
      "Dala Ilupeju",
      "Duro Seto",
      "Duroseto Rentile",
      "Elejola",
      "Farase",
      "Gaa Adanla",
      "Gaa Agboran",
      "Gaa Alagbede",
      "Gaa Alhaji",
      "Gaa Alo",
      "Gaa Atiran",
      "Gaa Audu",
      "Gaa Balogun",
      "Gaa Bayer",
      "Gaa Giwa Onilu",
      "Gaa Goga",
      "Gaa Ibare",
      "Gaa Idera",
      "Gaa Idiapa",
      "Gaa Kadiri",
      "Gaa Mosudo",
      "Gaa Offarase",
      "Gaa Ogbe",
      "Gaa Ogele",
      "Gaa Ogunbaka",
      "Gaa Onijo",
      "Gaa Oroku",
      "Gbokole",
      "Gwa",
      "Idera",
      "Idiapa",
      "Idiapa Idiya",
      "Igbaja",
      "Ignanu",
      "Ijekele",
      "Ilupeju",
      "Jobi",
      "Kajola",
      "Kajola II",
      "Kehinde Kajola III",
      "Kunmi",
      "Laokun Araromi",
      "Layioke",
      "Mosunkanne",
      "Obadara",
      "Obate",
      "Obate Modudu",
      "Obin",
      "Odamadi",
      "Odunnada Ilupeju",
      "Offarase",
      "Ogba",
      "Ogbe",
      "Ogele",
      "Ogunniyi",
      "Ojekale",
      "Oke-Ode-Yee",
      "Okegbo",
      "Okenijo",
      "Okotorubo",
      "Oloko",
      "Olorunshogo",
      "Onigbe",
      "Onijo",
      "Opanda",
      "Ore",
      "Oroki",
      "Osin",
      "Owobe",
      "Owode",
      "Palade",
      "Saliu Gaa Adamu",
      "Sanda",
      "Sokoto Gbo",
      "Tonyobolo",
      "Yaru"
    ]
  },
  {
    state: "Kwara",
    lga: "Ifelodun",
    postal_codes: [
      "241108"
    ],
    streets: [
      "Afin",
      "Aga",
      "Aiyereke",
      "Alabe",
      "Amodu Olo",
      "Awere",
      "Aya",
      "Babanla",
      "Baiyero",
      "Bolorunduro",
      "Budo Are",
      "Budo Idowu",
      "Gaa Alabe",
      "Gaa Idera",
      "Gaa Ikosin",
      "Gammu",
      "Gbotoko",
      "Idera",
      "Idiya",
      "Idoba",
      "Ikosin",
      "Kajola",
      "Layemi",
      "Okeoyan",
      "Okin",
      "Oko",
      "Olorualeke",
      "Oreke",
      "Oreke-Okegbo",
      "Orekeoke",
      "Owa Onire",
      "Owode",
      "Owode Offaro"
    ]
  },
  {
    state: "Kwara",
    lga: "Ifelodun",
    postal_codes: [
      "241107"
    ],
    streets: [
      "Adebu",
      "Adetutu",
      "Adetutu Igbo Agbon",
      "Agbee",
      "Agbee Owotoki",
      "Agbelero 11",
      "Agbetero 1",
      "Aiyetoro",
      "Aiyetoro Agegunle",
      "Ajia",
      "Alade",
      "Alagbe Oja",
      "Alasodudu",
      "Alawo-Yonba",
      "Aleb Asanlu",
      "Amudun",
      "Arola Idris",
      "Arola Sadiku",
      "Asipa",
      "Asipade",
      "Asungbade",
      "Atipo",
      "Atola",
      "Awewe",
      "Bada",
      "Balogun",
      "Bankole",
      "Biji",
      "Bofaje",
      "Buban-Ka",
      "Budo Alagbede",
      "Budu-Efsu",
      "Dabu",
      "Dabu Idris",
      "Dabu Oroki",
      "Dabu-Ojutaiye",
      "Dikko",
      "Ekotuntun",
      "Elesinmeta",
      "Eleyele",
      "Eri-Alhaji",
      "Famole",
      "Gaa \u2013 Jihom",
      "Gaa Abudu Asifade",
      "Gaa Jimoh",
      "Gaa Momoda-Elesin Gege",
      "Gaa Musa",
      "Gaa Oke-Ode",
      "Gaa Omu-Are",
      "Gaa Seriki Shagbe",
      "Gaa- Alabe Aiyetoro",
      "Gaa-Alabe",
      "Gaa-Alawo",
      "Gaa-Asungbale",
      "Gaa-Audu",
      "Gaa-Bankole",
      "Gaa-Bello",
      "Gaa-Budo Seu",
      "Gaa-Eleyele 1",
      "Gaa-Eleyele 11",
      "Gaa-Gege",
      "Gaa-Igbo Agbon 1",
      "Gaa-Igbo Agbon 11",
      "Gaa-Judi Adetutu",
      "Gaa-Jumbo-Ologomowode",
      "Giloagi",
      "Igbo Elemi",
      "Keke Aje",
      "Labaka",
      "Labaka-Idera",
      "Labaka-Oju",
      "Obada",
      "Ogboyo",
      "Ogunbayo",
      "Ojukaiye",
      "Okanle",
      "Oke-Ode",
      "Okuta-Oko",
      "Ologoma",
      "Ologorun",
      "Olorunlagba",
      "Oloruntele",
      "Oloruntola",
      "Olowo",
      "Olufayo",
      "Omi Aro",
      "Onigbongbo",
      "Oniminsun",
      "Owode",
      "Pidan",
      "Sagbe",
      "Sagbe Ogede"
    ]
  },
  {
    state: "Kwara",
    lga: "Ifelodun",
    postal_codes: [
      "241111"
    ],
    streets: [
      "Agbo-Koko",
      "Ahoro",
      "Aiyekale",
      "Aladia",
      "Alufa",
      "Amberi",
      "Amodu Asungbolu",
      "Apata Kajola",
      "Arugbo",
      "Atanda",
      "Basanyin",
      "Bayagan Ile",
      "Eleyele",
      "Fajeroni",
      "Gaa Idera",
      "Gaa Oke Omu",
      "Gaa Sulu",
      "Gaa- Okenla",
      "Gaa-Indisa",
      "Gaa-Oja",
      "Igberi",
      "Igbo-Efon",
      "Igbo-Owu",
      "Irapa",
      "Koko",
      "Koloko",
      "Layaju",
      "Nda Aliu",
      "Obaloyan",
      "Okanle",
      "Oke-Ode",
      "Olukotun",
      "Omupo",
      "Oyawajo"
    ]
  },
  {
    state: "Kwara",
    lga: "Ifelodun",
    postal_codes: [
      "241113"
    ],
    streets: [
      "Ahun",
      "Ajegunle",
      "Arin Ago",
      "Ayetoro",
      "Irabon",
      "Oganyin",
      "Oke-Ayin",
      "Oke-Daba",
      "Oke-Owa",
      "Omugo",
      "Oro Ago",
      "Oyate"
    ]
  },
  {
    state: "Kwara",
    lga: "Ifelodun",
    postal_codes: [
      "241106"
    ],
    streets: [
      "Aderonme",
      "Adio",
      "Agberiako",
      "Aho",
      "Aiyekale",
      "Ajeoripa",
      "Ajibola",
      "Ajikanje-Apata Aje",
      "Alegongo 1",
      "Alegongo-Temidire",
      "Alera",
      "Araromi",
      "Arobye",
      "Arogunyo",
      "Arola",
      "Babanlomo",
      "Bata Kajola",
      "Budo Alufa Oyi",
      "Budo Inalowo",
      "Budo Umoru",
      "Budo-Danyan",
      "Budo-Idishin",
      "Budo-Sabo",
      "Budo-Sosun",
      "Dankoju",
      "Eyeforoji",
      "Faje 1",
      "Faje 11",
      "Gaa Mudi",
      "Gaa Seriki",
      "Gaa-Aiko",
      "Gaa-Alera",
      "Gaa-Elejeri",
      "Gaa-Fulani",
      "Gaa-Idiose",
      "Gaa-Jekeje",
      "Gaa-Mogaji",
      "Gaa-Momo",
      "Gaa-Mudi",
      "Gaa-Okelesu",
      "Gaa-Shayo",
      "Igblowowa",
      "Iyana",
      "Managoro",
      "Mosafejo",
      "Pako",
      "Pangbe",
      "Pasinka",
      "Sangotayo",
      "Sekun 1",
      "Sekun 11",
      "Sharagi",
      "Shayo"
    ]
  },
  {
    state: "Kwara",
    lga: "Ilorin South",
    postal_codes: [
      "240103"
    ],
    streets: [
      "Oke Ogun",
      "Agbabiaka",
      "Aiyekale",
      "Akanbi",
      "Apa-Ola",
      "Emere",
      "Ere-Omo",
      "Fate",
      "Fufu",
      "Igbona",
      "Illota",
      "Joromo",
      "Joromo-Oyun",
      "Labala",
      "Mogaji",
      "Nasudo",
      "Omode",
      "Onikanga",
      "Opolo",
      "Tanke",
      "Tongolo"
    ]
  },
  {
    state: "Kwara",
    lga: "Ilorin South",
    postal_codes: [
      "240101"
    ],
    streets: [
      "Adewole",
      "Airport",
      "Are",
      "Baba Isale",
      "Baboko",
      "Badari",
      "Balogun Ajikabi",
      "Balogun Alanamu",
      "Balogun Fulani",
      "Budo Oba",
      "Budo-Ago",
      "Egbejila",
      "Galadima",
      "Ibagun",
      "Idera",
      "Kawu",
      "Magaji Ngari",
      "Obere",
      "Odo-Ota",
      "Odota",
      "Ogidi",
      "Ojuekun",
      "Okaka",
      "Oke Ogun",
      "Oko-Erin",
      "Oloje",
      "Olomoda",
      "Osere",
      "Sobi-Rock",
      "Temidire",
      "Ubadawaki",
      "Wara",
      "Zango",
      "Zarumi"
    ]
  },
  {
    state: "Kwara",
    lga: "Ilorin South",
    postal_codes: [
      "240102"
    ],
    streets: [
      "Abanra",
      "Abonde",
      "Abudu",
      "Ada Nda",
      "Adobasin",
      "Agbeyangi",
      "Ajelende",
      "Ajimasin",
      "Alade",
      "Alalubosa",
      "Apado",
      "Apata Yakubu",
      "Atere",
      "Ayekale",
      "Ayetoro",
      "Badi",
      "Baiyero",
      "Budo Abagbe",
      "Budo Abanra",
      "Budo Abeli",
      "Budo Adanda",
      "Budo Adelu",
      "Budo Afehin Sanbata",
      "Budo Afeyin",
      "Budo Agara",
      "Budo Agbengende",
      "Budo Agboge",
      "Budo Aigoro",
      "Budo Ajaponna",
      "Budo Ajeyin",
      "Budo Ajiponmi",
      "Budo Ajo Ko",
      "Budo Akinde",
      "Budo Akiwo",
      "Budo Akobale",
      "Budo Alagbe",
      "Budo Alakolaro",
      "Budo Alalubosa",
      "Budo Alase",
      "Budo Alasebo",
      "Budo Ali",
      "Budo Alokolaro",
      "Budo Alufa",
      "Budo Apa Ole",
      "Budo Apekun",
      "Budo Aranmonu",
      "Budo Araro",
      "Budo Are",
      "Budo Aregun",
      "Budo Aribi",
      "Budo Asunlope",
      "Budo Atanpa",
      "Budo Atapa",
      "Budo Ateko",
      "Budo Atenge",
      "Budo Atingiri",
      "Budo Atiran",
      "Budo Ayekale",
      "Budo Baba Taiye",
      "Budo Babatunde",
      "Budo Bada",
      "Budo Bada Owe",
      "Budo Bolorunduro",
      "Budo Bolorunshoro",
      "Budo Bubu Kere Aje",
      "Budo Dangiwa",
      "Budo Doguna",
      "Budo Elekan",
      "Budo Elesimete",
      "Budo Eleyode",
      "Budo Eri Oke",
      "Budo Faje",
      "Budo Famole",
      "Budo Fulani",
      "Budo Gaa Gande",
      "Budo Gaa Jowuro",
      "Budo Gaa Suallah",
      "Budo Gangan",
      "Budo Gbadamu",
      "Budo Gori",
      "Budo Idi Ogun",
      "Budo Idi Ose",
      "Budo Idi-Ori",
      "Budo Idigba",
      "Budo Idikanga",
      "Budo Igbo Orun",
      "Budo Ilaga",
      "Budo Ile Tuntun",
      "Budo Isamu",
      "Budo Jagbo",
      "Budo Jolasun",
      "Budo Kawu",
      "Budo Kelebe",
      "Budo Labe",
      "Budo Lossa",
      "Budo Magaji",
      "Budo Maternity",
      "Budo Megun",
      "Budo Oba",
      "Budo Odunbaku",
      "Budo Odunre",
      "Budo Ogunronbi",
      "Budo Oh Ologun",
      "Budo Ojutaye",
      "Budo Okaka",
      "Budo Oke",
      "Budo Oke Imale",
      "Budo Oke Odo",
      "Budo Oke-Ode",
      "Budo Oku",
      "Budo Ologi",
      "Budo Olokuta",
      "Budo Ololekan",
      "Budo Oloro",
      "Budo Olororo",
      "Budo Olukolu",
      "Budo Omo Mere Oja",
      "Budo Omoda",
      "Budo Onidanla",
      "Budo Onigba",
      "Budo Otefan",
      "Budo Oyekan",
      "Budo Oyo",
      "Budo Pakobo",
      "Budo Ruga Omo",
      "Budo Sabo",
      "Budo Sanu",
      "Budo Sentu",
      "Budo Songote",
      "Budo Sunbare",
      "Budo Tapa Odobo",
      "Budo Tapa Onilu",
      "Budo Toto",
      "Budo Woowode",
      "Budo Yanganmu",
      "Dalemo",
      "Idiape",
      "Ile Apa",
      "Ilota",
      "Ilota Bada",
      "Iponrin",
      "Isale Osin",
      "Jabi",
      "Kere Aje",
      "Kure",
      "Lajiki",
      "Lajolo",
      "Marafa",
      "Mere",
      "Oke-Ose",
      "Onikoko",
      "Onimomo",
      "Oromi",
      "Oshin",
      "Oyo",
      "Panada",
      "Pepele",
      "Woru"
    ]
  },
  {
    state: "Kwara",
    lga: "Ilorin East",
    postal_codes: [
      "240103"
    ],
    streets: [
      "Oke Ogun",
      "Agbabiaka",
      "Aiyekale",
      "Akanbi",
      "Apa-Ola",
      "Emere",
      "Ere-Omo",
      "Fate",
      "Fufu",
      "Igbona",
      "Illota",
      "Joromo",
      "Joromo-Oyun",
      "Labala",
      "Mogaji",
      "Nasudo",
      "Omode",
      "Onikanga",
      "Opolo",
      "Tanke",
      "Tongolo"
    ]
  },
  {
    state: "Kwara",
    lga: "Ilorin East",
    postal_codes: [
      "240101"
    ],
    streets: [
      "Adewole",
      "Airport",
      "Are",
      "Baba Isale",
      "Baboko",
      "Badari",
      "Balogun Ajikabi",
      "Balogun Alanamu",
      "Balogun Fulani",
      "Budo Oba",
      "Budo-Ago",
      "Egbejila",
      "Galadima",
      "Ibagun",
      "Idera",
      "Kawu",
      "Magaji Ngari",
      "Obere",
      "Odo-Ota",
      "Odota",
      "Ogidi",
      "Ojuekun",
      "Okaka",
      "Oke Ogun",
      "Oko-Erin",
      "Oloje",
      "Olomoda",
      "Osere",
      "Sobi-Rock",
      "Temidire",
      "Ubadawaki",
      "Wara",
      "Zango",
      "Zarumi"
    ]
  },
  {
    state: "Kwara",
    lga: "Ilorin East",
    postal_codes: [
      "240102"
    ],
    streets: [
      "Abanra",
      "Abonde",
      "Abudu",
      "Ada Nda",
      "Adobasin",
      "Agbeyangi",
      "Ajelende",
      "Ajimasin",
      "Alade",
      "Alalubosa",
      "Apado",
      "Apata Yakubu",
      "Atere",
      "Ayekale",
      "Ayetoro",
      "Badi",
      "Baiyero",
      "Budo Abagbe",
      "Budo Abanra",
      "Budo Abeli",
      "Budo Adanda",
      "Budo Adelu",
      "Budo Afehin Sanbata",
      "Budo Afeyin",
      "Budo Agara",
      "Budo Agbengende",
      "Budo Agboge",
      "Budo Aigoro",
      "Budo Ajaponna",
      "Budo Ajeyin",
      "Budo Ajiponmi",
      "Budo Ajo Ko",
      "Budo Akinde",
      "Budo Akiwo",
      "Budo Akobale",
      "Budo Alagbe",
      "Budo Alakolaro",
      "Budo Alalubosa",
      "Budo Alase",
      "Budo Alasebo",
      "Budo Ali",
      "Budo Alokolaro",
      "Budo Alufa",
      "Budo Apa Ole",
      "Budo Apekun",
      "Budo Aranmonu",
      "Budo Araro",
      "Budo Are",
      "Budo Aregun",
      "Budo Aribi",
      "Budo Asunlope",
      "Budo Atanpa",
      "Budo Atapa",
      "Budo Ateko",
      "Budo Atenge",
      "Budo Atingiri",
      "Budo Atiran",
      "Budo Ayekale",
      "Budo Baba Taiye",
      "Budo Babatunde",
      "Budo Bada",
      "Budo Bada Owe",
      "Budo Bolorunduro",
      "Budo Bolorunshoro",
      "Budo Bubu Kere Aje",
      "Budo Dangiwa",
      "Budo Doguna",
      "Budo Elekan",
      "Budo Elesimete",
      "Budo Eleyode",
      "Budo Eri Oke",
      "Budo Faje",
      "Budo Famole",
      "Budo Fulani",
      "Budo Gaa Gande",
      "Budo Gaa Jowuro",
      "Budo Gaa Suallah",
      "Budo Gangan",
      "Budo Gbadamu",
      "Budo Gori",
      "Budo Idi Ogun",
      "Budo Idi Ose",
      "Budo Idi-Ori",
      "Budo Idigba",
      "Budo Idikanga",
      "Budo Igbo Orun",
      "Budo Ilaga",
      "Budo Ile Tuntun",
      "Budo Isamu",
      "Budo Jagbo",
      "Budo Jolasun",
      "Budo Kawu",
      "Budo Kelebe",
      "Budo Labe",
      "Budo Lossa",
      "Budo Magaji",
      "Budo Maternity",
      "Budo Megun",
      "Budo Oba",
      "Budo Odunbaku",
      "Budo Odunre",
      "Budo Ogunronbi",
      "Budo Oh Ologun",
      "Budo Ojutaye",
      "Budo Okaka",
      "Budo Oke",
      "Budo Oke Imale",
      "Budo Oke Odo",
      "Budo Oke-Ode",
      "Budo Oku",
      "Budo Ologi",
      "Budo Olokuta",
      "Budo Ololekan",
      "Budo Oloro",
      "Budo Olororo",
      "Budo Olukolu",
      "Budo Omo Mere Oja",
      "Budo Omoda",
      "Budo Onidanla",
      "Budo Onigba",
      "Budo Otefan",
      "Budo Oyekan",
      "Budo Oyo",
      "Budo Pakobo",
      "Budo Ruga Omo",
      "Budo Sabo",
      "Budo Sanu",
      "Budo Sentu",
      "Budo Songote",
      "Budo Sunbare",
      "Budo Tapa Odobo",
      "Budo Tapa Onilu",
      "Budo Toto",
      "Budo Woowode",
      "Budo Yanganmu",
      "Dalemo",
      "Idiape",
      "Ile Apa",
      "Ilota",
      "Ilota Bada",
      "Iponrin",
      "Isale Osin",
      "Jabi",
      "Kere Aje",
      "Kure",
      "Lajiki",
      "Lajolo",
      "Marafa",
      "Mere",
      "Oke-Ose",
      "Onikoko",
      "Onimomo",
      "Oromi",
      "Oshin",
      "Oyo",
      "Panada",
      "Pepele",
      "Woru"
    ]
  },
  {
    state: "Kwara",
    lga: "Irepodun",
    postal_codes: [
      "251103"
    ],
    streets: [
      "Aba Ilorin",
      "Aba Rasaki",
      "Adigun",
      "Afelele",
      "Agbamu",
      "Agbonda",
      "Ago",
      "Ago Inisa",
      "Ago Osilo",
      "Ago Panu",
      "Ago-Offa",
      "Ajase-Ipo",
      "Ajegunle",
      "Ajengbe",
      "Ajooko",
      "Amberi",
      "Apata Kajola",
      "Araromi Ajase",
      "Aworo",
      "Ayobiamo",
      "Bayanga",
      "Buari",
      "Dugbe",
      "Egi-Oyopo",
      "Egudu",
      "Elega",
      "Eleyoka",
      "Eyeba",
      "Falukun",
      "Igbonla",
      "Ilala",
      "Mamudu",
      "Okeya",
      "Omido",
      "Onila",
      "Owoyale",
      "Oyanle",
      "Oyate",
      "Sanmora"
    ]
  },
  {
    state: "Kwara",
    lga: "Irepodun",
    postal_codes: [
      "251102"
    ],
    streets: [
      "Agbele",
      "Esie",
      "Ijan"
    ]
  },
  {
    state: "Kwara",
    lga: "Irepodun",
    postal_codes: [
      "251101"
    ],
    streets: [
      "Ado-Agbo",
      "Aran-Orin",
      "Arandun",
      "Budo- Aran",
      "Elehin Olodo",
      "Ipetu Igbomina",
      "Oke Igbala",
      "Olomi",
      "Oloruntele",
      "Olowonijere",
      "Omirinrin",
      "Omuaran",
      "Orore",
      "Owode"
    ]
  },
  {
    state: "Kwara",
    lga: "Irepodun",
    postal_codes: [
      "251104"
    ],
    streets: [
      "Abata",
      "Abode Oro",
      "Afin-Oro",
      "Agbaola Oro",
      "Idi-Oro",
      "Iludun Oro",
      "Ojomu Oro",
      "Oke-Ola Oro",
      "Okerimi Oro",
      "Olorunsogo",
      "Oro"
    ]
  },
  {
    state: "Kwara",
    lga: "Isin",
    postal_codes: [
      "251105"
    ],
    streets: [
      "Abata Oke",
      "Adigun",
      "Ajegunle",
      "Alla",
      "Budo Manasara",
      "Budo-Igbira",
      "Edidi",
      "Eleyin",
      "Igbesi",
      "Ijara-Isin",
      "Iji",
      "Iklo",
      "Isanlu Isin",
      "Iwo",
      "Kajola",
      "Kudu-Owode",
      "Oba",
      "Odo-Eku",
      "Odo-Ore",
      "Oke-Aba",
      "Oke-Onigibin",
      "Oke-Oyi",
      "Opanda",
      "Opega",
      "Owa Onire",
      "Owu Isin",
      "Pamo",
      "Sabaja"
    ]
  },
  {
    state: "Kwara",
    lga: "Isin",
    postal_codes: [
      "251106"
    ],
    streets: [
      "nisan",
      "Oko",
      "Olla"
    ]
  },
  {
    state: "Kwara",
    lga: "Moro",
    postal_codes: [
      "241102"
    ],
    streets: [
      "Aaro",
      "Abaoki",
      "Abike",
      "Abogunrin",
      "Adebiyi",
      "Afoda",
      "Afunkinkin",
      "Agbaa",
      "Agbakale",
      "Agbaki-Eji",
      "Agbakun",
      "Agbewe",
      "Agogo",
      "Aiyede",
      "Aiyetoro",
      "Ajeteri",
      "Ajuba",
      "Akunu",
      "Akuo",
      "Alaba",
      "Aladie",
      "Alagban",
      "Alagbara",
      "Alagbeja",
      "Alakuko",
      "Alaran",
      "Alasa",
      "Amu",
      "Apata",
      "Ariori",
      "Ariya",
      "Aro/Akuo",
      "Atawin",
      "Ati",
      "Atiku",
      "Ayede",
      "Babadudu",
      "Bale",
      "Bante Owo",
      "Bielesin",
      "Budo",
      "Budo Agbe",
      "Budo Oke",
      "Budo-Abu",
      "Budo-Are",
      "Dada",
      "Daya",
      "Egberioma",
      "Ejidogemi",
      "Ejidongari",
      "Eleja",
      "Elelu",
      "Eleni",
      "Elere",
      "Elesin Nla",
      "Ero",
      "Faje",
      "Fanto",
      "Fayabale",
      "Gaa Aginbso",
      "Gaa Dare",
      "Gaa Jodama",
      "Gado",
      "Gambo",
      "Gbanbalako",
      "Gboro",
      "Idi-Ose",
      "Igbira",
      "Igbo-Emu",
      "Igboemu",
      "Ige",
      "Iju-Owa",
      "Ilu-Fenwa",
      "Ita Giwa",
      "Ita-Alade",
      "Jafe",
      "Jodoma",
      "Jokolu",
      "Koleke",
      "Labaje",
      "Lagbaja",
      "Laigbe",
      "Lamudebo",
      "Matanmi",
      "Odentan",
      "Odentan-Ile",
      "Odentan-Olulu",
      "Odun-Ade",
      "Ogunbo",
      "Ogunbo-Akamu",
      "Oguntulu",
      "Okanla",
      "Okoko",
      "Okuta-Ogun",
      "Okutala",
      "Oladolo",
      "Olaya",
      "Olokiti",
      "Onigbera",
      "Onile-Aro",
      "Owu-Dudu",
      "Rofese",
      "Saja",
      "Sami",
      "Sheji",
      "Sunmela"
    ]
  },
  {
    state: "Kwara",
    lga: "Moro",
    postal_codes: [
      "241101"
    ],
    streets: [
      "Adio",
      "Afari-Ogun",
      "Agbeka",
      "Aiyelekan",
      "Aiyetoro",
      "Alufa-Ojerere",
      "Apata Oko",
      "Arere",
      "Arola",
      "Awesu",
      "Awokunle",
      "Bako",
      "Bi-Elesin",
      "Biala",
      "Biribiri",
      "Bode-Saadu",
      "Budo Gaa",
      "Budo Kawu",
      "Budo Oloye",
      "Budo-Ayan",
      "Budo-Oba",
      "Buka",
      "Dalemo",
      "Daudu",
      "Elelu",
      "Elemaso",
      "Fala",
      "Fangan",
      "Fayabale",
      "Fulani",
      "Gambe Alagbede",
      "Ganbe",
      "Gata",
      "Gbudugu",
      "Idiapa",
      "Idowu",
      "Irobo",
      "Isakara",
      "Iyare",
      "Jebba",
      "Kabba",
      "Koronwon",
      "Korowa",
      "Ladabu",
      "Lamigan",
      "Lanwa",
      "Lasaki",
      "Maya",
      "Obate",
      "Ogunbo",
      "Oke-Aje",
      "Okemi",
      "Ologun",
      "Oloye",
      "Olukowi",
      "Omoda",
      "Oni Pako",
      "Onibembe",
      "Orogun",
      "Pawo",
      "Shaki",
      "Sulu",
      "Were",
      "Yesele"
    ]
  },
  {
    state: "Kwara",
    lga: "Moro",
    postal_codes: [
      "241104"
    ],
    streets: [
      "Abe-Igba",
      "Abe-Ope",
      "Abeelu",
      "Abeokuta",
      "Abo",
      "Abuyanrin",
      "Adanduro",
      "Adejinmi",
      "Adetinmi",
      "Agar",
      "Agbaku",
      "Agga",
      "Ago",
      "Agobarade",
      "Agosoja",
      "Ahere",
      "Ajagbe",
      "Ajagunle",
      "Ajanaku",
      "Ajelanwa",
      "Akata",
      "Aladie",
      "Alagogo",
      "Alakasu",
      "Alapo",
      "Alaro",
      "Alaya",
      "Alere",
      "Aluga",
      "Amao",
      "Aoodu",
      "Asalapa",
      "Asipa",
      "Baba Tapa",
      "Batamu",
      "Bube",
      "Bulamu",
      "Busamu",
      "Dafari",
      "Elebenla",
      "Eleburu",
      "Elefere",
      "Elepo Agbaku",
      "Epo",
      "Gaa Abiyo",
      "Gaa Adejinmi",
      "Gaa Aiyekale",
      "Gaa Ajagbe",
      "Gaa Alakasa",
      "Gaa Alapo",
      "Gaa Asipa",
      "Gaa Bube",
      "Gaa Bulo Alfa",
      "Gaa Igbo-Onisu",
      "Gaa Jehun Kunnu",
      "Gaa Kekere Ekun",
      "Gaa Larama",
      "Gaa Logun",
      "Gaa Malete",
      "Gaa Oyedele",
      "Gaa Panbo",
      "Gaa Seko",
      "Gbugudu",
      "Ida-Isaa",
      "Idiagano",
      "Idiape",
      "Igbo-Onishin",
      "Igbo-Riku",
      "Ihoo",
      "Jehunkunnu",
      "Jododo",
      "Karibuje",
      "Kawu",
      "Kekere Ekun",
      "Kogbala",
      "Kondondo",
      "Lamula",
      "Logun",
      "Malete",
      "Marafa",
      "Obalaja",
      "Obale",
      "Oboku",
      "Ogala",
      "Ogungbe",
      "Ojutaye",
      "Okete",
      "Okoru",
      "Olo Runshola",
      "Olobi",
      "Olodan",
      "Oloko",
      "Oloungbona",
      "Olowo",
      "Olowu-Remi",
      "Omoni Araro",
      "Omoni Etile",
      "Onidoyin",
      "Onigba",
      "Oniko",
      "Onikoko",
      "Onilende",
      "Onilu",
      "Opanda",
      "Owode",
      "Paku",
      "Panbo",
      "Panpo",
      "Poupoju",
      "Tegbesun"
    ]
  },
  {
    state: "Kwara",
    lga: "Moro",
    postal_codes: [
      "241103"
    ],
    streets: [
      "Abamba",
      "Abati",
      "Abilude",
      "Abiodun",
      "Aboya",
      "Abuala",
      "Abudala",
      "Abuyanrin",
      "Adama",
      "Adio",
      "Adunmode",
      "Agba",
      "Agbede I",
      "Agbede II",
      "Agbogun",
      "Ago",
      "Aiyekale",
      "Aiyetoro",
      "Ajangbala",
      "Ajegunle",
      "Ajegunle Kondo I",
      "Ajegunle Kondo II",
      "Ajia",
      "Ajia Paunma",
      "Akuo",
      "Alagba",
      "Alagbede",
      "Alasan",
      "Ale-Ara",
      "Amandu",
      "Amukoko",
      "Aoddu",
      "Apata Oko",
      "Apata-Obalade",
      "Apoya Owode",
      "Apoya-Oja",
      "Ara",
      "Araro",
      "Araromi",
      "Ariori",
      "Aro",
      "Arodo",
      "Asomu",
      "Asorede",
      "Asunara",
      "Atipo",
      "Ayakio",
      "Ayehun",
      "Ayonde",
      "Balapa",
      "Budo Alfa",
      "Budo Are",
      "Budo Edun",
      "Budo Epo",
      "Budo Gatta",
      "Budo Hassan",
      "Budo Iletintun",
      "Budo Isale",
      "Budo Kawu",
      "Budo Obe",
      "Budo Oke",
      "Budo Ona",
      "Budo Orobo",
      "Budo Owode",
      "Diko",
      "Dio",
      "Dogo",
      "Ebudale",
      "Eleko Yangan",
      "Elemere Isale",
      "Elemere-Oke",
      "Elesin Nla",
      "Esinlakin",
      "Gaa Abeya",
      "Gaa Abilude",
      "Gaa Keremi",
      "Gaa Ogun Tolu",
      "Gaambari",
      "Gboroko",
      "Gee-Kari",
      "Gesinde",
      "Gidaje",
      "Gori-Aja",
      "Idi-Apa",
      "Idiapa",
      "Idigba",
      "Ikusanu",
      "Iya-Aro",
      "Iyalasinyan",
      "Jokolu",
      "Kasumu",
      "Kiribi",
      "Kuro",
      "Laro",
      "Latemi",
      "Liala",
      "Luma",
      "Magaji Gambari",
      "Maleke",
      "Mama",
      "Managji",
      "Manasara",
      "Masankore",
      "Megun",
      "Mele",
      "Mumumi",
      "Obada",
      "Obamisunwa",
      "Ogala",
      "Ogbagba",
      "Ogboman",
      "Ogojo",
      "Ogongo",
      "Ogun Eduin",
      "Ogunekan",
      "Oguntolu",
      "Ojulogbo",
      "Ojutaye",
      "Okanla",
      "Oke Apan",
      "Oke-Odo",
      "Okutala",
      "Olobi",
      "Oloni",
      "Oloru I",
      "Oloru II",
      "Oloya",
      "Olugbiya",
      "Omolegbe",
      "Onibamu",
      "Onigari",
      "Onigba",
      "Onisapa",
      "Ore",
      "Osalakin",
      "Owode I",
      "Owode II",
      "Pakunma",
      "Rapameji",
      "Saka",
      "Sara",
      "Shao",
      "Shao-Ile",
      "Tafidi",
      "Tepatan",
      "Wari",
      "Womi-Ayaki",
      "Yeregi",
      "Yowere"
    ]
  },
  {
    state: "Kwara",
    lga: "Moro",
    postal_codes: [
      "241105"
    ],
    streets: [
      "Abami",
      "Abani",
      "Abere-Ijo",
      "Adara",
      "Adeku",
      "Adukesi",
      "Agbaku",
      "Agbede",
      "Agbele",
      "Agede",
      "Ago Ontolotolo",
      "Agogoja",
      "Ajegunle",
      "Ajisaye",
      "Ajuba",
      "Akapo",
      "Akata",
      "Akata Elelu",
      "Akata Kojere",
      "Akilotan",
      "Akiri Manu",
      "Alaba",
      "Alagangan",
      "Alagbo",
      "Alagogo",
      "Alagogo-Weru",
      "Alaje Alajo",
      "Alaka",
      "Alakara",
      "Alakuko",
      "Alama",
      "Alapa Sanpa",
      "Alapo",
      "Alarara Alaje",
      "Alate",
      "Alateko",
      "Alawuyan",
      "Alaya",
      "Alega",
      "Amma",
      "Anifowose",
      "Aniya",
      "Apata",
      "Apo",
      "Aro",
      "Arobadi",
      "Asawure",
      "Asogba",
      "Asunnara",
      "Awuyan",
      "Ayifo",
      "Ayigoro",
      "Baba Tapa",
      "Babaloke",
      "Bacita Junction",
      "Bagbenu",
      "Baki",
      "Balogun",
      "Barama",
      "Beli",
      "Biala",
      "Binukonu",
      "Bosamo Akeremi",
      "Budo Alafa",
      "Budo Ale Banda",
      "Budo Eko",
      "Budo Loke",
      "Budo Ode",
      "Budo Ojo Amari",
      "Budo Ojude",
      "Budo Oki",
      "Budo Ole",
      "Budo-Ode",
      "Busamu",
      "Dagoji",
      "Daji",
      "Deseni",
      "Egboelemi",
      "Ejin",
      "Elebekan",
      "Elebu",
      "Elega",
      "Elegun",
      "Eleja Raji",
      "Elejola",
      "Elere",
      "Elesin Nla",
      "Elewure",
      "Eniadunma",
      "Ewuji",
      "Gaa Agbaku",
      "Gaa Alhaji Bamo",
      "Gaa Alogbo",
      "Gaa Apo",
      "Gaa Barama",
      "Gaa Eletu",
      "Gaa Gboroko",
      "Gaa Igbo Elemi",
      "Gaa Jouro",
      "Gaa Jowuro",
      "Gaa Kanike",
      "Gaa Lawoyin",
      "Gaa Olopele",
      "Gaa Osinginmi",
      "Gaa Tepadu",
      "Gaa Worunkure",
      "Gareji",
      "Gbada",
      "Giwa Olowo",
      "Gudu",
      "Gunniyan",
      "Ibagun",
      "Idi Apa",
      "Igbo-Elemi",
      "Igboede",
      "Igboroko",
      "Inawole",
      "Isale-Oja",
      "Ita Yanmuyanmu",
      "Iyanakere",
      "Jokolu",
      "Jokoro",
      "Jopoko",
      "Kibo-Alufa",
      "Kulende",
      "Kunmi",
      "Ladoyin",
      "Lahila",
      "Lanle Gidado",
      "Lanwa Ojo",
      "Laonu",
      "Magaji",
      "Manlare",
      "Mari",
      "Megidaju",
      "Meri-Oja",
      "Miraya",
      "Odonigi",
      "Ogan",
      "Oke Awuyan",
      "Oke Dare",
      "Oke Olori",
      "Oke-Bode",
      "Oke-Itta",
      "Okiarenu",
      "Olege",
      "Olodan",
      "Olododo",
      "Ologbojo",
      "Olokotintin",
      "Olopan",
      "Olopan Olori",
      "Olopanfo",
      "Olopele",
      "Olori",
      "Olorisogi",
      "Olorogbo",
      "Olorunlana",
      "Olose",
      "Olowo Bale",
      "Olowo Hanman",
      "Olowo Kareem",
      "Olowode",
      "Oloworu",
      "Omidaro",
      "Onigba",
      "Onigbese",
      "Onikoko",
      "Onile-Aro",
      "Onilu",
      "Oniparo",
      "Onipede",
      "Onisun",
      "Onisunju",
      "Oniwa",
      "Ori-Oke Yahaya",
      "Orioke",
      "Orogungan",
      "Osinginmi",
      "Oteleko",
      "Paiye",
      "Paku",
      "Popola",
      "Salako",
      "Sangote",
      "Sipata",
      "Somape",
      "Taru",
      "Temidire Olupo"
    ]
  },
  {
    state: "Kwara",
    lga: "Offa",
    postal_codes: [
      "250101"
    ],
    streets: [
      "Adeleke",
      "Ago Daniel",
      "Ago Gbada",
      "Ago Ilobu",
      "Ago Isola",
      "Ago Maleki",
      "Ago Mogaji",
      "Ago Offa",
      "Ahogbada",
      "Ajegunle",
      "Ajelanwa",
      "Ajoko",
      "Alabanle",
      "Alabere",
      "Alagi",
      "Alao",
      "Alase",
      "Alaya",
      "Alayin",
      "Alayin Aleyin",
      "Alebale",
      "Aleniboro",
      "Apara",
      "Aperin",
      "Asaoye",
      "Asapate",
      "Asipa",
      "Awesu",
      "Awoniyi",
      "Ayekale",
      "Ayeni",
      "Bale Oke Aro",
      "Bolorunduro",
      "Buraimoh",
      "Ekesin Funfun",
      "Eleeku",
      "Erin-Osun",
      "Erinle",
      "Faje",
      "Falokun Jogun",
      "Falokun Owode",
      "Fibike",
      "Gaa Momodu",
      "Galiadi",
      "Ganmo Oko",
      "Gbosura",
      "Gudugba",
      "Igbaweere",
      "Igbo Idun",
      "Igbo Ilofa",
      "Ila Market Station",
      "Ilasa",
      "Ilemona",
      "Inaja Alaro",
      "Inaja Maliki",
      "Ira",
      "Kere Aje",
      "Offa"
    ]
  },
  {
    state: "Kwara",
    lga: "Oke-Ero",
    postal_codes: [
      "252102"
    ],
    streets: [
      "Ayedun",
      "Eken",
      "Erinmope",
      "Ilale",
      "Imoji"
    ]
  },
  {
    state: "Kwara",
    lga: "Oke-Ero",
    postal_codes: [
      "252103"
    ],
    streets: [
      "Idofin Odo-Ashe",
      "Idofin-Aiyekale",
      "Idofin-Eyinafo",
      "Idofin-Igbana",
      "Idofin-Odo-Afo",
      "Idofin-Odoaga"
    ]
  },
  {
    state: "Kwara",
    lga: "Oke-Ero",
    postal_codes: [
      "252101"
    ],
    streets: [
      "Ilofa",
      "Odo-Owa"
    ]
  },
  {
    state: "Kwara",
    lga: "Oyun",
    postal_codes: [
      "250102"
    ],
    streets: [
      "Afijagbade",
      "Agara",
      "Agbamu",
      "Agbo Maja",
      "Ago Balomi",
      "Ago Offa",
      "Ago Olomaba",
      "Aho Igbada",
      "Aje Boki",
      "Ajebandele",
      "Ajekunle",
      "Ajoko",
      "Alaya",
      "Alentbaro",
      "Anaja Moliki",
      "Aponpa",
      "Araromi",
      "Asaoye",
      "Asipa",
      "Asopata",
      "Ayobiamo",
      "Bakini",
      "Belore",
      "Bude Peke",
      "Dake",
      "Dalemo",
      "Ejedilogun",
      "Eleku",
      "Elesin Funfu",
      "Erin-Ile",
      "Fibike",
      "Fufu",
      "Gbolowuduro",
      "Idi Osa",
      "Igberi Ogun",
      "Igberi Osa",
      "Igbo-Alu",
      "Igbona",
      "Igosun",
      "Ile Mogun",
      "Ilemona",
      "Inaja Alaro",
      "Ipe",
      "Ira",
      "Jingini",
      "Kajola",
      "Kamumu",
      "Kolo",
      "Laniyan",
      "Mandol",
      "Odo Ogun",
      "Odowo",
      "Oginte",
      "Ojutaiye",
      "Okelede",
      "Okeogun",
      "Ologuro",
      "Olomi",
      "Olomitaka",
      "Onisapa",
      "Osere",
      "Owode",
      "Parioro",
      "Ramonu",
      "Romode",
      "Sakongba",
      "Somoda",
      "Tabi Olowo",
      "Togun"
    ]
  },
  {
    state: "Kwara",
    lga: "Oyun",
    postal_codes: [
      "250103"
    ],
    streets: [
      "Adeleke",
      "Agbamu",
      "Ago Aminu",
      "Ago Fulani Jimoh",
      "Ago Offa",
      "Apata Aje",
      "Aperun",
      "Awoniyi",
      "Ayeni",
      "Bamo-Oko",
      "Budo",
      "Eleeku",
      "Elemo Ogun",
      "Falokun",
      "Foje",
      "Gamo",
      "Giiji",
      "Goro",
      "Gudugbo",
      "Igagbo",
      "Igbodun",
      "Igbotele",
      "Igosun",
      "Ijagbo",
      "Ikotun",
      "Ilota",
      "Ipee",
      "Iwoye",
      "Iyeke",
      "Kere Ige",
      "Labisi",
      "Laro",
      "Mosunkare",
      "Ogakunrin",
      "Ogunde",
      "Ojoku",
      "Oke-Ari",
      "Oke-Lala",
      "Oke-Oye"
    ]
  },
  {
    state: "Kwara",
    lga: "Pategi",
    postal_codes: [
      "243106"
    ],
    streets: [
      "Babogi",
      "Bide",
      "Dagbalode",
      "Dkatsa",
      "Dode",
      "Duro",
      "Ebu",
      "Eka-Cheja",
      "Etchiwada",
      "Etsuvum Emiworogi",
      "Etusuyum",
      "Ezhigike",
      "Fei",
      "Fuma",
      "Gakpan",
      "Gbafa",
      "Gbagufa",
      "Gheti",
      "Gubgi",
      "Guluki",
      "Kajita",
      "Koji",
      "Kokingu",
      "Kokoparagi",
      "Koripkin",
      "Koro",
      "Kpada",
      "Kpatagba",
      "Kusegi",
      "Kusoti",
      "Latagi",
      "Lubaman",
      "Ma Agi",
      "Maba",
      "Mamba",
      "Mandzigakwa",
      "Mashan",
      "Matotun",
      "Mongi",
      "Mosin",
      "Nimbe",
      "Okusogi",
      "Pati",
      "Reshe",
      "Rokan Kuse",
      "Rokan Tunga",
      "Rokoggi",
      "Sa\u2019Agi",
      "Saiasi",
      "Suku",
      "Szuruta",
      "Tankpatu",
      "Tbadan",
      "Tebe",
      "Tsanba",
      "Tutugi",
      "Vuma",
      "Wadata Duro",
      "Wake",
      "Yagbagi",
      "Yagbagi Roko",
      "Zhiswara",
      "Zunuta"
    ]
  },
  {
    state: "Kwara",
    lga: "Pategi",
    postal_codes: [
      "243104"
    ],
    streets: [
      "Bissan",
      "Chenegi",
      "Chitta",
      "Danikun",
      "Dengi",
      "Dina",
      "Dzake",
      "Edegi-Chapa",
      "Ekakpan",
      "Ekati",
      "Esun",
      "Gada-Wdake",
      "Gadavozuwa",
      "Gadaworo",
      "Gbangede",
      "Gbangede Bologi",
      "Gberi",
      "Gbodo",
      "Gbodoniji",
      "Ilua",
      "Kagewegi",
      "Kakafu",
      "Kokodo",
      "Kusokoti",
      "Lade",
      "Lalagi",
      "Lata",
      "Lille",
      "Magya",
      "Mawagi",
      "Okpoto",
      "Okuluse",
      "Sagnuwan",
      "Sakpefu",
      "Sansita",
      "Szwajiwo",
      "Yekosa"
    ]
  },
  {
    state: "Kwara",
    lga: "Pategi",
    postal_codes: [
      "243105"
    ],
    streets: [
      "Charikpan",
      "Dangifu",
      "Edegi Ekpasananke",
      "Edozhigi",
      "Ellah",
      "Emigi",
      "Esungi",
      "Gabi Ward",
      "Gada",
      "Gada-Bazuwa",
      "Gamejefu",
      "Gbade Pati",
      "Gbadekin",
      "Gbaradego",
      "Gbogi",
      "Geduragi",
      "Kolushin-Egboro",
      "Koshiworo",
      "Kparumagi",
      "Kpayi",
      "Kpotun",
      "Kpotwa",
      "Kusogi",
      "Lagada",
      "Lanlegi",
      "Lazgi Yissa",
      "Likefu",
      "Makun Ward",
      "Nawogi",
      "Ndeji Ward",
      "Opta-Wgboro",
      "Pategi",
      "Ragada",
      "Rifun",
      "Sheshi Sahaaba Ward",
      "Shesihi Tsaha",
      "Taadza Ward",
      "Tsaduke Ward",
      "Tswatagi",
      "Wando",
      "Yabinti"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Akwanga",
    postal_codes: [
      "960107"
    ],
    streets: [
      "Adde",
      "Adu",
      "Agyaga",
      "Koko",
      "Lalia",
      "Lalle",
      "Ninga"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Akwanga",
    postal_codes: [
      "960101"
    ],
    streets: [
      "Akwanga",
      "Unguwar Raka"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Akwanga",
    postal_codes: [
      "960110"
    ],
    streets: [
      "Ancho Babba",
      "Anjagwa"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Akwanga",
    postal_codes: [
      "960102"
    ],
    streets: [
      "Andaha",
      "Gugyar",
      "Mochu"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Akwanga",
    postal_codes: [
      "960108"
    ],
    streets: [
      "Ang Zaria",
      "Moroa"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Akwanga",
    postal_codes: [
      "960111"
    ],
    streets: [
      "Akwandar",
      "Anjida",
      "Bakin Kogi"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Akwanga",
    postal_codes: [
      "960109"
    ],
    streets: [
      "Boher",
      "Nigo",
      "Rija"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Akwanga",
    postal_codes: [
      "960105"
    ],
    streets: [
      "Aricha",
      "Gudi",
      "Gwadi"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Akwanga",
    postal_codes: [
      "960104"
    ],
    streets: [
      "Gbuje",
      "Gbunchu",
      "Gwanje",
      "Kambre",
      "Kurmin Tagwaye"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Akwanga",
    postal_codes: [
      "960103"
    ],
    streets: [
      "Ancho-Nigha\u2019an",
      "Anji",
      "Arum",
      "Beki-Riga",
      "Katanza",
      "Nidan",
      "Numa",
      "Pam-Pam"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Akwanga",
    postal_codes: [
      "960106"
    ],
    streets: [
      "Gbujah",
      "Goho",
      "Nunku",
      "Nunku Chun"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Awe",
    postal_codes: [
      "951103"
    ],
    streets: [
      "Abuni",
      "Awe",
      "Gadadima-Awe",
      "Kanje",
      "Kekura",
      "Kofin Moye",
      "Madakin Awe",
      "Magaji M. Awe",
      "Makwangiji Awe"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Awe",
    postal_codes: [
      "951104"
    ],
    streets: [
      "Akiri",
      "Arubagu",
      "Azara",
      "Mauakin Azara",
      "Ribi",
      "Wuse"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Awe",
    postal_codes: [
      "951105"
    ],
    streets: [
      "Barkano",
      "Baure",
      "Booga",
      "Gidrin Kadai",
      "Hassan Gayam",
      "Jagan Gari",
      "Jangara",
      "Tsohon Tunga",
      "Tunga"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Doma",
    postal_codes: [
      "950107"
    ],
    streets: [
      "Adadu",
      "Aguma",
      "Agwashi",
      "Akiwata",
      "Akptta"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Doma",
    postal_codes: [
      "950105"
    ],
    streets: [
      "Alagye",
      "Ana",
      "Arege",
      "Burumburum",
      "Ruru"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Doma",
    postal_codes: [
      "950104"
    ],
    streets: [
      "Doka",
      "Gidan Rai",
      "Yelwa"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Doma",
    postal_codes: [
      "950103"
    ],
    streets: [
      "Awuse",
      "Doma",
      "Gwanshigid",
      "Kwarra",
      "Okuba",
      "Osabonya",
      "Osote",
      "Wunge"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Doma",
    postal_codes: [
      "950106"
    ],
    streets: [
      "Agyema",
      "Akpanaja",
      "Ankana",
      "Equd Adori",
      "Rukubi"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Karu",
    postal_codes: [
      "961106"
    ],
    streets: [
      "Abam",
      "Abui",
      "Achak",
      "Ago",
      "Agwan Sauyi",
      "Akwaf",
      "Ang. Paparo",
      "Ang. Payasha",
      "Ang. Wayo",
      "Anguwa-Ayaba",
      "Angwa Maje",
      "Angwan Alura",
      "Angwan Gyara",
      "Ankara",
      "Ankoma",
      "Ankomaa",
      "Ankuta",
      "Auta",
      "Bagaji",
      "Bunkusa",
      "Dakuma",
      "Dangwa",
      "Dogon Daji",
      "Duaro",
      "Dutsen Gogo",
      "Gaibo",
      "Garamba",
      "Gardi",
      "Gid Bagobiri",
      "Gidan Alhassan",
      "Gidan Bugobiri",
      "Gidan Dogo",
      "Gidan Kiso",
      "Gidan-Allura",
      "Gunduma",
      "Gwalaji",
      "Iatara",
      "Jaba Panda",
      "Jemage",
      "Jimagen Mada",
      "Kajin",
      "Kare",
      "Kawo",
      "Kogintaro",
      "Kogon Masha",
      "Kondoro",
      "Kondoro-Yeskwa",
      "Kuban",
      "Kube",
      "Kubere",
      "Kuda",
      "Kuda-Yeskwa",
      "Kukan",
      "Kukok-Gardi",
      "Kukuri",
      "Kunan",
      "Kurmin Giwa",
      "Kwagiri",
      "Kwaso",
      "Lengwanpa Koro",
      "Padan Gwari",
      "Panda",
      "Panigbe",
      "Paperi",
      "Rafin Pa\u2019a",
      "Shadami",
      "Shinkafa",
      "Takalafia",
      "Tanga",
      "Tudu Uku",
      "Tudun-wada",
      "Zang Gitata",
      "Zungon Gitata"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Karu",
    postal_codes: [
      "961104"
    ],
    streets: [
      "Ang. Maiganga",
      "Bakin Kogi",
      "Dansa",
      "Jijefe",
      "Kabeni",
      "Karshi",
      "Katal",
      "Kurafe",
      "Kwatarma",
      "Piyanku",
      "Rafin Kwara",
      "Sabon Layi",
      "Takalafia"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Karu",
    postal_codes: [
      "961105"
    ],
    streets: [
      "Ang. Rana",
      "Anta Ba Laifi",
      "Aso Pada",
      "Auta Gurgi",
      "Bakin Ado I",
      "Guata",
      "Gurku",
      "Jan Kanwa",
      "Jikwai",
      "Kabusu",
      "Kalbo Mada",
      "Karu",
      "Katare",
      "Kofa",
      "Kucikau",
      "Kufe",
      "Kugwaru",
      "Kurman Daura",
      "Lakwa",
      "Liguda",
      "Mararaban-Gurku",
      "Masaka",
      "Nassarawa Bada",
      "Pakin Ado II",
      "Timutna",
      "Yayan Gwandara",
      "Yelwan Sobo"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Karu",
    postal_codes: [
      "961103"
    ],
    streets: [
      "Agada",
      "Ang Bako",
      "Ang. Chediya",
      "Ang. Gwandara",
      "Ang. Jaba",
      "Ang. Kade",
      "Ang. Kura",
      "Ang. Madugu",
      "Ang. Malam",
      "Ang. Saka",
      "Ang. Shaho",
      "Ang. Shamaki",
      "Ang. Soji",
      "Ang. Tandu",
      "Ang. Toni",
      "Ang. Tudu",
      "Ang. Waya",
      "Ang. Zakara",
      "Badiko",
      "Bagaji",
      "Bakin Kogi",
      "Bako",
      "Dauduwa",
      "Dorawa",
      "Dorawan Kunu",
      "Eshi",
      "Gidan Biri",
      "Gidan Kwaro",
      "Gidan Liman",
      "Gidan Rai",
      "Gidan Saka",
      "Gidan Sarki Noma",
      "Gidan Shaho",
      "Gora",
      "Gunduma",
      "Gwagwa",
      "K/Gwandara",
      "Kadaki",
      "Katun Mada",
      "Kawo",
      "Keffi Shanu",
      "Madubi",
      "Magajin Gari",
      "Murai",
      "Nike",
      "Roguwa",
      "Saka",
      "Shata",
      "Takalafia",
      "Tsakani",
      "Tudun Wada",
      "Tundun Uku",
      "Uke",
      "Yelwa"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Keana",
    postal_codes: [
      "951107"
    ],
    streets: [
      "Agaza",
      "Aloshi",
      "Omogade"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Keana",
    postal_codes: [
      "951108"
    ],
    streets: [
      "Agbari Agbashu",
      "Akuna",
      "Gaskawa",
      "Giza",
      "Odapu Ogaji"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Keana",
    postal_codes: [
      "951109"
    ],
    streets: [
      "Abubakar-Isaleku",
      "Kadarko",
      "Kwara"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Keana",
    postal_codes: [
      "951106"
    ],
    streets: [
      "Keana"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Keffi",
    postal_codes: [
      "961101"
    ],
    streets: [
      "Ang. Salabu",
      "Anguwan Jaba",
      "Anguwan Maiganga",
      "Anguwan-Lambu",
      "Dan Dabi",
      "Fagidi",
      "Ganta",
      "Gidan-Kare",
      "Jigwada",
      "Kaibo Mada",
      "Sabon Gari",
      "Saura",
      "Tila",
      "Tunayi",
      "Yar Kadde"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Kokona",
    postal_codes: [
      "961102"
    ],
    streets: [
      "Agwada",
      "Ajuye",
      "Akolo",
      "Akware",
      "Amaha",
      "Amba",
      "Ambase",
      "Ang. Arume",
      "Ang. Doka",
      "Ang. Magaji",
      "Ang. Mai Nasara",
      "Ang. Mai Sauri",
      "Ang. Yaro",
      "Ang. Zabuwa",
      "Apawu",
      "Arusu",
      "Atama",
      "Audun Galadima",
      "Auguwan Kuramai",
      "Bakin Ayeni",
      "Bassan Zarangi",
      "Bazariye",
      "Dari",
      "Doma",
      "Endo",
      "Garaku",
      "Gate",
      "Gidan Sarkin",
      "Gidan-Mal Ugo",
      "Gudindi",
      "Gungu",
      "Gunka",
      "Gurgu",
      "Hadar",
      "Igwo",
      "Jama-Agayan",
      "Jenta",
      "Kabugu",
      "Kafanchan Mada",
      "Kana",
      "Kandare",
      "Karu-Mada",
      "Kodo",
      "Kokona",
      "Kubero",
      "Kufan Gwari",
      "Kundami",
      "Kurmin Shinkaf",
      "Kuture",
      "Lamingan Janjala",
      "Lokogoma",
      "Mahuta",
      "Marke",
      "Maro",
      "Maute",
      "Ninkoro",
      "Noma",
      "Rafin Gabas",
      "Sabon Gida",
      "Sakwato",
      "Shabu",
      "Tatara Mari",
      "Uken Bassa",
      "Yelwan Bassa",
      "Yelwan Mai-Taba"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Lafia",
    postal_codes: [
      "950102"
    ],
    streets: [
      "Abu",
      "Achigogo",
      "Adogi",
      "Agbulagu",
      "Akura",
      "Akuya",
      "Alawa-Gana",
      "Ambana",
      "Andasin",
      "Aridi",
      "Arikya",
      "Arugbadu",
      "Ashangwa",
      "Ashige",
      "Assakio",
      "Awuwa",
      "Azuba",
      "Barikin Abdullahi",
      "Barkin Kogi",
      "Danka",
      "Fefe Ruwa",
      "Gidan-Aiki Ajiga",
      "Giddan Akeffi",
      "Gilan Buka",
      "Godam Mai",
      "Gwayaka",
      "Jibel",
      "Keffi Wambai",
      "Kiguna",
      "Kireyi",
      "Koro Kuje",
      "Kwandere",
      "Mankwar",
      "Padaman-Bauna",
      "Padan Bauwa-Alh Audu",
      "Rafin Ganye",
      "Randa",
      "Sabon Gida",
      "Shabu",
      "Shimar",
      "Tunga Nupawa",
      "Ugah",
      "Wanza",
      "Wata",
      "Wuyi",
      "Zagyo",
      "Zambala"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Lafia",
    postal_codes: [
      "950108"
    ],
    streets: [
      "Angbako",
      "Aridi",
      "Ashapa",
      "Awuma",
      "Awuye",
      "Bakin-Gudi",
      "Keffi Wambai",
      "Ruwaya",
      "Takpa-Ozzi"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Lafia",
    postal_codes: [
      "950101"
    ],
    streets: [
      "Agabija",
      "Agudu",
      "Agyarag Yakubu",
      "Agyaragu To",
      "Akunza",
      "Akurba",
      "Akurba Asanya",
      "Alakyo",
      "Angwa Ayaba",
      "Bassa",
      "Bukan Allu",
      "Bukan Buzu",
      "Bukan Kwato",
      "Bukan Sidi",
      "Bukan Tambo",
      "Chiroma",
      "Gandu Sarki",
      "Gayam",
      "Gimare",
      "Gudu Sarki",
      "Kan Ashara",
      "Kayarda",
      "Kurikyo",
      "Lachuce",
      "Lahuce",
      "Madagwa",
      "Mararaba",
      "Sabo Dale",
      "Wakwa",
      "Zanwa"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Nasarawa Eggon",
    postal_codes: [
      "960168"
    ],
    streets: [
      "Agunji",
      "Alogani",
      "Angbaku \u2013 Krami",
      "Angbaku Buba",
      "Arikpa",
      "Ezzen",
      "Galle",
      "Gbamze",
      "Ogba",
      "Ogbagi",
      "Wakama",
      "Wogan"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Nasarawa Eggon",
    postal_codes: [
      "960169"
    ],
    streets: [
      "Aboshon",
      "Alushi",
      "Awunza",
      "Burum \u2013 Burum",
      "Ekpan",
      "Ekpon",
      "Endehu",
      "Gaji",
      "Ginda",
      "Igeah",
      "Ikka",
      "Kagbu Ero",
      "Kudugba",
      "Lambaga",
      "Landama Onzu",
      "Lizzin Keffi",
      "Mada Station",
      "Ubbe",
      "Wachuku",
      "Wana",
      "Wangibi",
      "Washo",
      "Wata",
      "Whazan",
      "Wolaga",
      "Wollon",
      "Women",
      "Wulko"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Nasarawa Eggon",
    postal_codes: [
      "960167"
    ],
    streets: [
      "Alizaga",
      "Arugbadu",
      "Bakyano",
      "Nass/Eggon",
      "Sako",
      "Umme"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Nasarawa",
    postal_codes: [
      "962103"
    ],
    streets: [
      "Aguba",
      "Aissa",
      "Angewa",
      "Ataga",
      "Ayele",
      "Aza",
      "Bakono",
      "Dora",
      "Guto",
      "Gwafa",
      "Hamsin-Hamsin",
      "Illa",
      "Illshan-Kasa",
      "Mai Yawa",
      "Oshugun",
      "Rafin Sita",
      "Tunga",
      "Uke",
      "Zangon-Daji"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Nasarawa",
    postal_codes: [
      "962101"
    ],
    streets: [
      "Agoi",
      "Ara",
      "Araba",
      "Dansa",
      "Gida Biri",
      "Gidan S/Wari",
      "Gogon Dutse",
      "Gudigi",
      "Gunki",
      "Kampanu",
      "Kurudu",
      "Laminga",
      "Marmara",
      "Marrarabar Ara",
      "Nahuche",
      "Nassarawa",
      "S/Garin",
      "Saukan-Ara",
      "Shamage",
      "Tammah",
      "Tulluwa",
      "Zabutu",
      "Zaku Bello",
      "Zaku Sarki"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Nasarawa",
    postal_codes: [
      "962102"
    ],
    streets: [
      "Afura",
      "Agam",
      "Akum",
      "Amaku",
      "Andewayo",
      "Apawu",
      "Endo",
      "Gidan Zabutu",
      "Itta",
      "Kama Otto",
      "Kana",
      "Marraraban",
      "Odu",
      "Ombi",
      "Ube",
      "Udege Kasa",
      "Udegi",
      "Udenin Gida",
      "Udenin Magaji",
      "Useni",
      "Yelwa"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Obi",
    postal_codes: [
      "951102"
    ],
    streets: [
      "Adudu",
      "Agwatashi",
      "Akanga",
      "Atabara",
      "Daddere",
      "Dedere",
      "Obi"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Obi",
    postal_codes: [
      "951101"
    ],
    streets: [
      "Abiuga",
      "Agrugwa",
      "Agwade",
      "Agyaragu",
      "Ajeregwa",
      "Akaba",
      "Akaleku",
      "Akunza Migula",
      "Akwanka",
      "Angantiv",
      "Angwan-Madaki",
      "Ashiga",
      "Ashipe",
      "Atu Kwasa",
      "Baba",
      "Dazillah",
      "Duduguro",
      "Echiechene",
      "Eregwa",
      "Eshugu",
      "Gidan Ausa",
      "Gwadanya",
      "Idevi",
      "Kwashiri",
      "Kyakale",
      "Mutum Daya",
      "Sabo",
      "Tabula",
      "Umah"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Toto",
    postal_codes: [
      "962104"
    ],
    streets: [
      "Abebasen",
      "Akureba",
      "Akwashi",
      "Araba",
      "Buga",
      "Buke",
      "Daji",
      "Dajio",
      "Dikko",
      "Gada bake",
      "Garagwa",
      "Gombe",
      "Gudun Karya",
      "Gwargwada",
      "Jaun",
      "Karmo",
      "Karmo Ganji",
      "Kpembo",
      "Kulo Sabo",
      "Kunke",
      "Loko-Goma",
      "Madeki",
      "Majaga",
      "Muro",
      "Nakuse",
      "Offu",
      "Pesun",
      "Saukan Buga",
      "Saukan-Kure",
      "Segiya",
      "Tudu-Uku",
      "Warrakata",
      "Zochi"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Toto",
    postal_codes: [
      "962106"
    ],
    streets: [
      "Adadu",
      "Ajurawa",
      "Akutu",
      "Bakate",
      "Biye",
      "Chiji",
      "Dare",
      "Dumbeku-Toto",
      "Gate",
      "Gbwachi",
      "Inyeji",
      "Karbana",
      "Kolo",
      "Kuru",
      "Ladaya",
      "Rakpami",
      "Rudu",
      "Sadauna",
      "Shaffa Abakwa",
      "Shaffan Kwato",
      "Shekara-Uku",
      "Shinshinga-Nashi",
      "Toto",
      "Ugya",
      "Ukya-Sabo",
      "Zono"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Toto",
    postal_codes: [
      "962105"
    ],
    streets: [
      "Anda",
      "Dausu",
      "Egwa Pati",
      "Fofuru",
      "Iggi",
      "Kaita",
      "Karbana",
      "Katakwa",
      "Kein Yahu",
      "Kokoto",
      "Kpadebu",
      "Kuwa",
      "Ogbere",
      "Shege",
      "Sogane",
      "Uffu",
      "Umaisha"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Wamba",
    postal_codes: [
      "960135"
    ],
    streets: [
      "Ambaka",
      "Amboga",
      "Arum",
      "Arum Sarki",
      "Binna",
      "Chini",
      "Chugbu",
      "Jimiboli",
      "Jimiya",
      "Jini Duffat",
      "Jini Mut",
      "Kado",
      "Kam Lamo",
      "Kanje",
      "Kumurum",
      "Kwarra",
      "Lam Kire",
      "Machai",
      "Mangar",
      "Mansseuge",
      "Marhai",
      "Muggu",
      "Muttu",
      "Shawai",
      "Shua",
      "Sisinbaki",
      "Toff",
      "Tsaro",
      "Tumara",
      "Turkwai",
      "Ukambu",
      "Ukanju",
      "Ukolo",
      "Yashi"
    ]
  },
  {
    state: "Nassarawa",
    lga: "Wamba",
    postal_codes: [
      "960134"
    ],
    streets: [
      "Angba",
      "Angbo",
      "Dechu",
      "Gbagi",
      "Gbata",
      "Gbogi Ugu",
      "Gbombu",
      "Gbriji",
      "Gbude",
      "Gitta Barmo",
      "Gitta Kasa",
      "Gitta Klogba",
      "Gitta Maisaje",
      "Gitta Mbasha",
      "Jidda",
      "Klama",
      "Konvah",
      "Kose",
      "Kurize",
      "Kwanza",
      "Lago",
      "Langi",
      "Maigauga",
      "Nakere",
      "Ninkada",
      "Ogye",
      "Ragga",
      "Riuza",
      "Ugure",
      "Ungo",
      "Utugu",
      "Wado",
      "Waja",
      "Waji",
      "Wamba",
      "Wamba Kurmi",
      "Wayo Arewa",
      "Wayo Kudu",
      "Wude Kurmi",
      "Wude Kwano",
      "Wuji"
    ]
  },
  {
    state: "Niger",
    lga: "Agaie",
    postal_codes: [
      "911105"
    ],
    streets: [
      "Abunndace",
      "Akwanu",
      "Aliko",
      "Baro",
      "Bawalagi",
      "Bini-Edrira",
      "Ebangi",
      "Edoman-Woro",
      "Edomem Gbako",
      "Egunkpa",
      "Essui Mutum",
      "Eyatsu",
      "Fogbe",
      "Gari-Nwake",
      "Gbani",
      "Gbawugi",
      "Gbimigi",
      "Gunge",
      "Guregi",
      "Gushe",
      "Gutsungi",
      "Illubo",
      "Jiya Dzama",
      "Kapagi",
      "Kibban",
      "Koroba",
      "Kpasa",
      "Kujikp",
      "Kusogba",
      "Kusoti",
      "Kusoyaba",
      "Laban",
      "Lado",
      "Lakan I",
      "Lakan II",
      "Magaji",
      "Makum-Babba",
      "Mamman-Dogo",
      "Mamman-Ndale",
      "Mashine-Cikan",
      "Maurogi Getsa",
      "Mayaki-Yisa",
      "Munigo",
      "Ndace Kolo",
      "Ndako",
      "Nnegenu",
      "Saganuwa",
      "Sankangi I",
      "Sankungi II",
      "Shehshi",
      "Shipogi",
      "Sonjami",
      "T/Gwari",
      "Tagagi",
      "Tsaduko",
      "Tsagbenku",
      "Tsnaye",
      "Tswayan Doka",
      "Tudunwada",
      "Wace Gbenku",
      "Wadata",
      "Wanigi",
      "Zago",
      "Zeko"
    ]
  },
  {
    state: "Niger",
    lga: "Agaie",
    postal_codes: [
      "911104"
    ],
    streets: [
      "Afuwagi",
      "Agaie",
      "Ahashe",
      "Alikenci",
      "Angunu",
      "Ashinu",
      "Assayin",
      "Baba-Kasuwa",
      "Bantigi",
      "Batako II",
      "Batako III",
      "Boku",
      "Bororo",
      "Bororoko",
      "Bototi",
      "Bugana",
      "Chata",
      "Chekp-Kinpa",
      "Chekpadan",
      "Chemiyan",
      "Chirik-Olo",
      "Danbole",
      "Daniya",
      "Daracita",
      "Dawaworo",
      "Dekodza",
      "Doko-Baba",
      "Dokoci",
      "Duguyi-Woro",
      "Dzukodan",
      "Dzungi-Kudiri",
      "Ebami",
      "Ebugi",
      "Edo-Kenchi",
      "Edoko",
      "Efi-Gana",
      "Efu-Ladan",
      "Efu-Naskuta",
      "Efu-Ndagi",
      "Efu-Yagi",
      "Efu-yalwa",
      "Egbangi",
      "Eginna",
      "Ejiko",
      "Ejin",
      "Ejingi",
      "Ekagi",
      "Eko Liman",
      "Eko-Egiganyan",
      "Ekogo-",
      "Ekohadegi",
      "Ekosa Nakorji",
      "Ekossa",
      "Ekowugi",
      "Ekowugi-Taci",
      "Ekowugi-Tako",
      "Ekowuha",
      "Ekowuna Nufu",
      "Ekpangi",
      "Emi-Jipoci",
      "Emi-Linan",
      "Emi-Sheshi",
      "Emi-Yanni",
      "Emidigi",
      "Emijiko",
      "Emitacigi",
      "Emiworogi",
      "Esafarigi",
      "Esanka",
      "Esozhi",
      "Estako I",
      "Etsu-Audu",
      "Etsu-Nugba",
      "Etsugale",
      "Etsun-Ndako",
      "Evuntagi",
      "Evutagi",
      "Evutagi-Cikan",
      "Ewangi-Sheshi",
      "Ewugi Dagaci",
      "Ewugi-Gabi",
      "Ewugi-Kofa",
      "Eyangi-Sale",
      "Eye",
      "Ezhi-Woro",
      "Fullako",
      "Fuyaka",
      "Gambo",
      "Gba Cita-Ganyi",
      "Gbadaroko",
      "Gbaji",
      "Gbanatako",
      "Gbogun",
      "Goba",
      "Goyi-Gonta",
      "Goyiko",
      "Gudungu",
      "Guluci",
      "Itsaduko",
      "Jikpangi",
      "Jipo I",
      "Jipo II",
      "Jitu-Magaji",
      "Kakati",
      "Kalema",
      "Kandigi",
      "Kanpi",
      "Kansnagi",
      "Katchafu",
      "Kenci-Keza",
      "Kodogi",
      "Kolo Tidun",
      "Koloshemi",
      "Koriyagi",
      "Kpatafi",
      "Kpatsunlo",
      "Kpotun",
      "Kucitagi",
      "Kungaru",
      "Kunguru",
      "Kutiriko",
      "Lafiyagi",
      "Lafiyagi-Wace",
      "Lakan",
      "Lamduworo",
      "Liman",
      "Lociko",
      "Loguma",
      "Maba",
      "Magaji-Woro",
      "Magajiko",
      "Magba",
      "Maikudi",
      "Maikudi-Nupe",
      "Maikurdi-",
      "Majaki",
      "Makagi I",
      "Makagi II",
      "Malowo",
      "Mamman-Kobo",
      "Mamman-Zagi",
      "Mammantsu",
      "Manfara",
      "Marnati",
      "Masaka-",
      "Masakawagi",
      "Mashina",
      "Mawogi",
      "Mawogi-Tswayan",
      "Mayaki",
      "Maza",
      "Mdugu",
      "Naawoyegi",
      "Nami",
      "Nanfara",
      "Nankokan",
      "Ndabade",
      "Ndagoshi-Woro",
      "Ndaiji",
      "Ndaiji-Ndasure",
      "Ndaiji-Tswayan",
      "Ndalelu",
      "Ndamaza",
      "Ndannade",
      "Nnafene",
      "Nugban",
      "Rani",
      "S/Gari-Hausawa",
      "Sakiwa",
      "Sall-Gbakoroko",
      "Sallaaaru-Tako",
      "Sallawu",
      "Santali",
      "Sarkin-Samari",
      "Shabawoshi",
      "Shabayisa",
      "Shaisa",
      "Sheshi",
      "Sonfara-Abu",
      "Sowanke",
      "Taragi",
      "Tawagayeci",
      "Timigi",
      "Tsa Bororo",
      "Tsadu",
      "Tsadza-Ewen",
      "Tsadza-Nupe",
      "Tsaka",
      "Tsakpati",
      "Tswaciko",
      "Tswasha",
      "Tsweci",
      "Turkur",
      "Umaru",
      "Wadata",
      "Wawegi",
      "Wubago",
      "Wugbe",
      "Wuna",
      "Wuna-",
      "Wuna-Dagaci",
      "Wuna-Kan",
      "Wuna-Lafiagi",
      "Wuna-Woro",
      "Wuna-Zhinde",
      "Yagbaci I",
      "Yellwa",
      "Yelwa-Woro",
      "Zayiko",
      "Zhima"
    ]
  },
  {
    state: "Niger",
    lga: "Agwara",
    postal_codes: [
      "923107"
    ],
    streets: [
      "Abebugur",
      "Agwara",
      "Akisanri",
      "Alhaji-Da Are",
      "Berkete",
      "Boro Gandugi",
      "Budo",
      "Budo Kadinta",
      "Budo Saidu",
      "Budo Sule",
      "Bukari",
      "Dabon Sansani",
      "Dada Bio",
      "Dauda Bagidi",
      "Debuguru",
      "Den-Kwaita",
      "Dodo",
      "Duga",
      "Fulani",
      "Gabi-Bi",
      "Gada-Gobe",
      "Gade-Aguda",
      "Ganda Bedo",
      "Gandugi",
      "Gani Sani",
      "Garu-Anara",
      "Gera Abubakar",
      "Guffanti",
      "Gungawa",
      "Kando",
      "Kanigungawa",
      "Kuri Bio",
      "Luma",
      "Luma Sanke",
      "Magajin Teku",
      "Mail Wiridi",
      "Mego",
      "Musa Fulani",
      "Naroru",
      "New Sansani",
      "Ofiki",
      "Olan",
      "Old Sansani",
      "Pasatulu",
      "Road",
      "Ruga Boroko",
      "Rugan Nari",
      "Rugan oga",
      "Rugan Raina",
      "Rugan-Munkpa",
      "Sabi",
      "Sahgna",
      "Shagunu",
      "Shinanade",
      "Shubayo",
      "Silinaru",
      "Swashi Madiga",
      "Swashi Mair",
      "Tebetebere",
      "Toafon Sansani",
      "Tumbuya",
      "Tunga Ajia",
      "Tungan Mamba",
      "Tungan-Kara",
      "Tungar Noma",
      "Ujiju",
      "Ulakanini",
      "Unguar Samai",
      "Unguwar",
      "Ungwar",
      "Wakamini",
      "Wausawa",
      "Wee",
      "Wora",
      "Yumu"
    ]
  },
  {
    state: "Niger",
    lga: "Bida",
    postal_codes: [
      "912101"
    ],
    streets: [
      "Wanigi",
      "A/Adisa",
      "Agibogga",
      "Aketanbako",
      "Baba Ko",
      "Babeko",
      "Bakin-Zenebide",
      "Bamisu-Wuya",
      "Bangie",
      "Banniu Gbogi",
      "Bantuwa Area",
      "Bazumagi",
      "Bello",
      "Bida",
      "Bida-Fawa",
      "Bidafwa",
      "Bwana",
      "Dangana",
      "Daruda",
      "Dauda",
      "Dzukogi",
      "Dzwayagi",
      "E/A/ Tswanku",
      "E/Abeshin",
      "E/Abonichi",
      "E/Abubakar",
      "E/Afa-Sarkin-Daji",
      "E/Al. J. Wandoi",
      "E/Alh -Tanko",
      "E/Alh-Allah-Yakiyaya",
      "E/Alh-Banmisu",
      "E/Alh-Tahiru",
      "E/Alh. Banmibu",
      "E/Alh. Cijici",
      "E/Alh. Ndagiferuk",
      "E/Alkali-Bwafe",
      "E/Baba-Banga",
      "E/Baba-Jeba",
      "E/Babakor-Dzung",
      "E/Badawu",
      "E/Bafugi",
      "E/Bamisu-Nma",
      "E/Bangaye",
      "E/Banin Bida",
      "E/Banwunangi",
      "E/Banyagi",
      "E/Basheru",
      "E/Bayage",
      "E/Bazumagi",
      "E/BCCC",
      "E/Bentigi",
      "E/Benue Tank-Loncita",
      "E/Benue-Jukegi",
      "E/Besakun",
      "E/Bonwuya",
      "E/Bube",
      "E/Chekpa",
      "E/Coce",
      "E/Dadaima-Mgni",
      "E/Danbugi",
      "E/Dandanma",
      "E/Danyiya",
      "E/Daracita",
      "E/Dokodza",
      "E/Dukya Annebi",
      "E/Duma",
      "E/Dzwale",
      "E/Easghara",
      "E/Edita",
      "E/Edogifu",
      "E/Eengbara",
      "E/Efogi Munzhi",
      "E/Efogi-Leman",
      "E/Efogimenshi",
      "E/Ejiko",
      "E/Ejiko II",
      "E/Ejiko-Rijiya",
      "E/Emiworo",
      "E/Esheta",
      "E/Essozhi",
      "E/Etsu Gbeni",
      "E/Etsu Umaru",
      "E/Etsu-yiza",
      "E/Fengcci",
      "E/Fogun",
      "E/Gabi",
      "E/Galadima",
      "E/Galaima",
      "E/Galedime-Gari",
      "E/Gara",
      "E/Gazacizhi",
      "E/Gbaboruwate",
      "E/Gbafe Bida",
      "E/Gbagbaruku",
      "E/Gbazhi",
      "E/Gbezhi",
      "E/Geniya",
      "E/Ginya",
      "E/Gozanzhi",
      "E/Guduko",
      "E/Gudun",
      "E/Gyaye",
      "E/Hassen Taga",
      "E/Kabeligulu",
      "E/Kania",
      "E/Kanuwan",
      "E/Karako",
      "E/Kari",
      "E/Katanbeko",
      "E/Kibokun",
      "E/Kobonki",
      "E/Kodondo",
      "E/Kolo-Taki",
      "E/Koroko",
      "E/Kotan Komu",
      "E/Kotonkoman",
      "E/Kotonkonem",
      "E/Kpokpo Tswazhi",
      "E/Kuccfagi",
      "E/Kutufani",
      "E/Kyari",
      "E/Labezhici",
      "E/Lakpene",
      "E/Lalenu",
      "E/Lcman",
      "E/Ledan",
      "E/Liman Shafii",
      "E/Liman-Jipan",
      "E/Limen -Gogun",
      "E/Lukepan",
      "E/Lukpan",
      "E/Lumgoyi",
      "E/Madajin-Yagi",
      "E/Madaki",
      "E/Madami",
      "E/Madodo",
      "E/Mai Truku",
      "E/Majin-Kenp",
      "E/Makans",
      "E/Makanta",
      "E/Makuda",
      "E/Mallam-Abba",
      "E/Mambelo Dzugu",
      "E/Man Danganedi",
      "E/Man Makuwa",
      "E/Man Nakisu",
      "E/Man-Jiya",
      "E/Man-Santali",
      "E/Manfafa",
      "E/Manjiya Area",
      "E/Manmosu",
      "E/Manmusa Kidogi",
      "E/Manndaguniji",
      "E/Manzuruku",
      "E/Marinatu",
      "E/Marnati",
      "E/Mashera",
      "E/Mataki",
      "E/Mayak ndejiya",
      "E/Mayaki",
      "E/Mdace Wleya",
      "E/Megayaki",
      "E/Mekame",
      "E/Modki-Bale",
      "E/Mukedami",
      "E/Nagu",
      "E/Naibi",
      "E/Naibi Area",
      "E/Naiji",
      "E/Nakode",
      "E/Nasarafu",
      "E/Natsu",
      "E/Nda Kpaye",
      "E/Nda Tsade",
      "E/Nda-Gimba",
      "E/Ndaji",
      "E/Ndakobokolo",
      "E/Ndaleti",
      "E/Ndamaimi",
      "E/Ndameraki",
      "E/Ndaminaain",
      "E/Ndatafya",
      "E/Ndazwafu",
      "E/Ndeburu",
      "E/Ndeji Kafabi",
      "E/Ndigi",
      "E/Ndoguye",
      "E/Nducekpa",
      "E/Nnedyakpe",
      "E/Nudandyepe",
      "E/Ogi Limen-Shaba",
      "E/Rafi",
      "E/Rani Bida",
      "E/Rofya",
      "E/S/Gone",
      "E/S/Kudu",
      "E/Sagi",
      "E/sakiwa",
      "E/San Sani",
      "E/Sani-Lamu",
      "E/Sanjiya",
      "E/Sanjon",
      "E/Sanluec",
      "E/Santali Benwuya",
      "E/Sapanuwa Kuts",
      "E/Sarken-Kyauro",
      "E/Shamako",
      "E/Sheba",
      "E/Shehu",
      "E/Shengbo",
      "E/Shesa Nupe",
      "E/Sheshi-penti",
      "E/Sheshi-Shaba",
      "E/Shimini",
      "E/Sonfadako",
      "E/Sonfawa",
      "E/Sonfede",
      "E/Sunatsuzhi",
      "E/Tafaski",
      "E/Taka",
      "E/Tako",
      "E/Tako Alh.",
      "E/Tako-Jwabishi",
      "E/Tangbo",
      "E/Tifi-Nnasanci",
      "E/Tsaduya",
      "E/Tsu Kenehi",
      "E/Tsu Musa",
      "E/Tsu Usnen",
      "E/Tsu-Abenchi",
      "E/Tsu-Kenchi",
      "E/Tsuratemukun",
      "E/Tswajiyatsu",
      "E/Tswanku",
      "E/Tswashko",
      "E/Tswatako",
      "E/Tswato",
      "E/Tswato Area",
      "E/Tswatswana",
      "E/Tswaya \u2013 shaba",
      "E/Twia",
      "E/Ubandawaki",
      "E/Ubandone",
      "E/Usmantsozhi",
      "E/Wacai Tswa",
      "E/Wacai-Iswa II",
      "E/Wachin-Tafa",
      "E/Wacin Lapa",
      "E/Wambai",
      "E/Wazhiri",
      "E/Ya Ekumisu",
      "E/Yekoko",
      "E/Yekunisu",
      "E/Yikunu",
      "E/Yisanaku",
      "Efu Laruta",
      "Efu Alkeli Musa",
      "Efu Mdatureki",
      "Efu Tsu Nitsa",
      "Efu Tsu-Dazen",
      "Egbeshi",
      "Ekusodu Area",
      "Elsarin Daji",
      "Emi Kuta-Kin",
      "Esso Area",
      "Fogun Area",
      "Gbagbifu Area",
      "Gbagi Ladan",
      "Gbajigi",
      "Gbongbon Tigi",
      "Gundum-Ndasa",
      "Ibrahim",
      "Iswazhi",
      "Iyararuwa-Area",
      "Karan Kuba",
      "Kasuwa-Danuda",
      "Kasuzhi",
      "Kerau Kuba",
      "Kereu Keba",
      "Kereu Kuba",
      "Kpanta",
      "Kpotu",
      "Kucitafi Area",
      "Lomcita",
      "Lomcita Area",
      "Lomen Shabe II",
      "Lubasafugi",
      "Mali",
      "Masaga",
      "Masaruli",
      "Nasalach Bologi",
      "Nayazu",
      "R/Aaba Kpekoo",
      "S/Gida",
      "Serki",
      "Shaba",
      "Shabe",
      "Tadafu",
      "Tafa",
      "Tako Wasa",
      "Tswatagi Area",
      "W/Wacaintswa",
      "Yadafu",
      "Yakiyaya",
      "Zdazaba"
    ]
  },
  {
    state: "Niger",
    lga: "Borgu",
    postal_codes: [
      "913106"
    ],
    streets: [
      "Abdullahi Kparu",
      "Abdullahi Woru",
      "Abu Kparu",
      "Agbeloban",
      "Agbelobu Kparu",
      "Agen Budo",
      "Akwaru Saka-",
      "Alfa Bani Bodo",
      "Alh. Hussaini",
      "Alh. Ibrahim",
      "Alh. Msciden",
      "Aliri Kparu",
      "Aliyu-Budeboin",
      "Arikpru",
      "Ayooru",
      "Baba Karin",
      "Babana",
      "Bani Awayer",
      "Bano budo",
      "Bariya Woru",
      "Beni Ture",
      "Bio Ago Orokin",
      "Bio Gbern",
      "Bip Gizah",
      "Biyan",
      "Bobioro",
      "Bodo",
      "Bodu",
      "Boni Yori Bodu",
      "Brobuye",
      "Budo",
      "Budo Saidu Sabi",
      "Budo Wara",
      "Budu Aiki",
      "Bukarnikparu",
      "Buogan Kparu",
      "Dabon Kparu",
      "Dawiru",
      "Dekale",
      "Dekale Gbeji",
      "Digoro-Kparu",
      "Fidena Kparu",
      "Galadimaru",
      "Gamoru",
      "Gauji",
      "Gauyi",
      "Gawkosu Budo",
      "Gbabanbudo",
      "Gbade",
      "Gbeteru",
      "Gbo",
      "Gbogbonu",
      "Geri Wari",
      "Gigoro Kparu",
      "Gogen Kparu",
      "Goro Bani",
      "Goromgun",
      "Gudmi Kparu",
      "Gukenbi",
      "Gumbadoro",
      "Guruko Baku",
      "Gururu",
      "Gusakp Aru",
      "Ibrahim Kparu",
      "Ibrahim Woru",
      "Ilorin",
      "Jurgunwan",
      "Kabe",
      "Kabotu-Budo",
      "Kabun Bude",
      "Kai",
      "Kanu",
      "Kapubara",
      "Kara",
      "Karenzi",
      "Karinu",
      "Katafo",
      "Kenerun Kparu",
      "Kigbe",
      "Kiyoru",
      "Koburen Kparu",
      "Kokani",
      "Komoduren",
      "Konkwesso",
      "Koro Achin",
      "Kpakotoru",
      "Kparu",
      "Kpenwonki",
      "Kpura",
      "Kpura Mondoro",
      "Kpyen Kpatu",
      "Ksokonbara",
      "Kubil",
      "Kuri",
      "Kwaya",
      "Kyeru",
      "Lumoto",
      "Machu",
      "Mai-Areoan",
      "Mammen Kparu",
      "Mancido Kparu",
      "Manden Budo",
      "Marani",
      "Mare",
      "Maroji",
      "Memko",
      "Monkon",
      "Mubure",
      "Mure Budo",
      "Nameru",
      "Ochan Kparu",
      "Ogun Budo",
      "Ogun Madugun",
      "Oluji",
      "Pa",
      "Pege",
      "Puissa Bani",
      "Saba yunusa",
      "Sabi Sidin Budo",
      "Safelumo",
      "Sakan Lajia",
      "Sanboora Kparu",
      "Sani Kparu",
      "Sani Yeron",
      "Sann Bani Ayoo ru",
      "Sarkini Fulani",
      "Sekini Budo",
      "Seoya Shafasiri",
      "Sheron Bune",
      "Shinken",
      "Ssanomoru",
      "Subi-Sike",
      "Suno Sabi",
      "Sure",
      "Swapa",
      "Swate",
      "T. Bube",
      "Taben Budo Takun Budo",
      "Tu Ganvuda",
      "Tunger-Jaraa",
      "Tungun",
      "Tutu Sumonu",
      "Uma Ru Sudu",
      "W oru Gobin",
      "Wa-Kekubu",
      "Waba",
      "Woru",
      "Woru Doro",
      "Woru Gura",
      "Woru Yeriman",
      "Woru Yoyo",
      "Wuri Woru",
      "Wuro",
      "Wuru",
      "Yahayan Budo",
      "Yaken Budo",
      "Yakinbun",
      "Yanban Kparu",
      "Yangbasum",
      "Yangbasun",
      "Yanpokorun",
      "Yaro",
      "Yendana sabi",
      "Yere",
      "Zugariji"
    ]
  },
  {
    state: "Niger",
    lga: "Borgu",
    postal_codes: [
      "912105"
    ],
    streets: [
      "Abdullahi",
      "Abun Kparu",
      "Ada Shakarun",
      "Adamu",
      "Agbeshidi",
      "Agbyadya",
      "Agumu",
      "Aheandum",
      "Alafiyaro",
      "Alen Kuyeba",
      "Alhaji Kparu",
      "Aliyu Goyi",
      "Alkusu",
      "Alufeturen",
      "Alun Kparu",
      "Anbara",
      "Andemi Kparu",
      "Anita Boyuja",
      "Ankomu Kparu",
      "Aranguru",
      "Argungu New Settlement",
      "Aso Inan Kparu",
      "Ason Kparu",
      "Assanyi",
      "Asuman Kparu",
      "Aubira",
      "Awaye",
      "Ayiatila",
      "Ba Ah",
      "Baba",
      "Baba Dwafu",
      "Babasola",
      "Babsumkparu",
      "Bakeko",
      "Bakuta",
      "Bamkubu",
      "Bantigi",
      "Bashi",
      "Bashi Mugun",
      "Basten Kparu",
      "Bawallali",
      "Beben Baru",
      "Benorabu",
      "Bero Keru Kpani",
      "Beruko Kparu",
      "Biborun",
      "Biokpor Kparu",
      "Bioponto Weran",
      "Bologi",
      "Boni Zunbu",
      "Bonni Iben",
      "Bonni Sikan",
      "Bugan Kparu",
      "Bussa",
      "Cekpa",
      "Cetuko",
      "Cetukpagi",
      "Dagba Kota",
      "Dahseki",
      "Dama",
      "Danbokparu",
      "Dancita",
      "Dancitagabi",
      "Dawa",
      "Dekera",
      "Dogen Kpanu",
      "Dogon Gari",
      "Dore",
      "Dorian",
      "Dugu Isa",
      "Dwafu Tako",
      "Dwafu Tifi",
      "Dwalle",
      "Dzangbodo",
      "Eba",
      "Eccgi",
      "Edotsu",
      "Ega-Kua",
      "Egb Nagya",
      "Egbati Mayaki",
      "Egbati Tswaki",
      "Ekugi",
      "Emi Cimbo",
      "Emi Dado",
      "Emi Daniya",
      "Emi Kakemi",
      "Emi Kosu",
      "Emi Kugi",
      "Emi Shaba",
      "Emi Sode Gabi",
      "Emi Tacigi",
      "Emi Tsoda",
      "Emi Tswaci",
      "Emi Tswanko",
      "Emi Woronangi",
      "Emiguye",
      "Emitsu",
      "Emiwoarongi",
      "Ewo-zhi",
      "Eye Babba",
      "Eye Karani",
      "Forfon",
      "Fugaka",
      "Fulani",
      "Ga A Yakparu",
      "Gaa Gasows",
      "Gaa Mango",
      "Gaa Tawun",
      "Gabi",
      "Gada Oli",
      "Gado Yakparu",
      "Gadun Sarkin",
      "Gaji Amn",
      "Gana-Dzurugi",
      "Gandege Kparu",
      "Gandu",
      "Gandu Gbere",
      "Gandu Take",
      "Gangalesaho",
      "Gangle",
      "Gara",
      "Gara Lakpene",
      "Garafin",
      "Gari",
      "Gbaguda",
      "Gbakogi",
      "Gbangwa",
      "Gbape",
      "Gbebara",
      "Gbehjin",
      "Gbogi",
      "Gboyako II",
      "Gen Din Kparu",
      "Gengadu",
      "Genikasayi",
      "Getidon Kparu",
      "Getula Safadi",
      "Gidagbanso",
      "Gidan Bamekidi",
      "Gidan Goshijiza Gidan Marafa",
      "Gidan Nabuku",
      "Giddan Doma",
      "Gidigi",
      "Ginanle",
      "Godebe",
      "Godza",
      "Gogan Samun",
      "Gogo",
      "Goide",
      "Gonagbaso",
      "Gonwa",
      "Goyan Kparu",
      "Gubagi",
      "Gunanguru",
      "Gunji",
      "Guzan",
      "Gyagogi",
      "Ibrahim Kparu",
      "Imile",
      "Indun Bube",
      "Isa",
      "Issa B. Ason",
      "Jabekwari",
      "Jacita",
      "Jantawun Kparu",
      "Jibbo",
      "Jiya Zagi",
      "Jobbon Kparu",
      "Kaba",
      "Kabu Keya",
      "Kagbenja",
      "Kai",
      "Kaji Gboyako I",
      "Kakuria",
      "Kali",
      "Kandami",
      "Kanji Dan",
      "Kankuria",
      "Kanu",
      "Kaojera Fulani",
      "Kapubare",
      "Karabombe",
      "Kashe",
      "Katcha",
      "Katcha-Areda",
      "Katcha-Kudu",
      "Katcha-Yama",
      "Kaunkpe",
      "Kekepe",
      "Kemi",
      "Kemken Kparu",
      "Kere",
      "Kerenji",
      "Keronji",
      "Ketiden Kparu",
      "Kigbera",
      "Kobo",
      "Kodabo",
      "Kogogi",
      "Kokani",
      "Kolo Gbako",
      "Konkoso",
      "Kori",
      "Koro",
      "Korogba",
      "Kpame",
      "Kpand Subi",
      "Kpandaragi-Kinpa",
      "Kpanti",
      "Kpanu",
      "Kpara",
      "Kparu",
      "Kpasan-Ralee",
      "Kpenya",
      "Kpepiya",
      "Kporu",
      "Kuble",
      "Kudogi",
      "Kunbo",
      "Kupau",
      "Kusoti",
      "Kutigbari",
      "Kuyere",
      "Kwa Sare",
      "Kwakhuna",
      "Kwaran kparu",
      "Kwatan Wara",
      "Lafiyagi",
      "Lafujagi-Saba",
      "Lafyagi Kuli",
      "Lekun",
      "Leshigbe",
      "Lesu",
      "Libraray",
      "Litensure",
      "Maduns-Menga",
      "Magayaki",
      "Mahuta",
      "Majahidu",
      "Makam Dzana",
      "Malale",
      "Mamengte",
      "Manaoyi",
      "Manbe Ndace",
      "Mandana",
      "Mandasuki",
      "Marani",
      "Maresumun",
      "Masana",
      "Masgia Karani",
      "Mashin Baba",
      "Mibbe",
      "Mohammed",
      "Mongola Fulani",
      "Mongoro",
      "Mucita",
      "N/Settlement",
      "Naakuso",
      "Ndabisa",
      "Ndadako",
      "Ndadoko",
      "Ndagunu",
      "Ndaji",
      "New Bussa",
      "New Kuruwasa",
      "Nnakuso",
      "Nnatsu",
      "Nunworugu",
      "Old Rurwara",
      "Oskete",
      "Patai",
      "Pati Maza",
      "Qua",
      "Rakuni",
      "Rebagore",
      "Rugan S. Fulani",
      "S/Garo",
      "Saboh Gari",
      "Sabon",
      "Sabon Pogi",
      "Sadoro",
      "Safeluna",
      "Sagi Karami",
      "Sakon Bara",
      "Sakun",
      "Salawu",
      "Sanni Kparu",
      "Saon Gari",
      "Sarabe",
      "Sarkwama",
      "Sat Gayi-new B",
      "Segun",
      "Sesura",
      "Shaba Mambe",
      "Shafari",
      "Shakaru Kparu",
      "Shamage",
      "Shani",
      "Shiyaman Kparu",
      "Shiyen",
      "Sobi yarun",
      "Sode Tana",
      "Sofon Degan",
      "Soinmazhi",
      "Songubi",
      "Sukenkaru",
      "Summa",
      "Sutaran Kparu",
      "T. Alh. Dan",
      "T. Angulu",
      "T/Abashi",
      "T/Adanu",
      "T/Ajikomi",
      "T/Ali",
      "T/Ankiki",
      "T/Auta",
      "T/Awaru",
      "T/Awato",
      "T/Azangonno",
      "T/Azunfa",
      "T/Baare",
      "T/Babun",
      "T/Babushi",
      "T/Bagudu",
      "T/bako",
      "T/Bana",
      "T/Bani",
      "T/Bani mari",
      "T/Barimini",
      "T/Basuna",
      "T/Bawa",
      "T/Bela",
      "T/Bezuna",
      "T/Bobadomu",
      "T/Bogo",
      "T/Bogonnkure",
      "T/Bube",
      "T/Buhago",
      "T/Buje",
      "T/Chinlamai",
      "T/Chuguru-",
      "T/Damana",
      "T/Damisa",
      "T/Daw",
      "T/Dogari",
      "T/Dokule",
      "T/Doran Roma",
      "T/Dore",
      "T/Ecko",
      "T/Eoka",
      "T/Gada",
      "T/Galadima",
      "T/Garba Adda",
      "T/Garbasashi",
      "T/Goro Kunbo",
      "T/Gwani",
      "T/Hassan",
      "T/Ibrahim-",
      "T/Jaddikaka",
      "T/Jaru",
      "T/Jatau",
      "T/Jatua",
      "T/Jetaru",
      "T/Kanta",
      "T/Kikwashi",
      "T/Kogbale",
      "T/Konde",
      "T/Kudu",
      "T/Kuginya",
      "T/Kulikuli",
      "T/Kyanre",
      "T/Lafuja",
      "T/Lakalle",
      "T/Lakunle",
      "T/Lofiye",
      "T/Magaji",
      "T/Magaji-Generu",
      "T/Magala",
      "T/Magiro",
      "T/Makili",
      "T/Makunderi",
      "T/Makunle",
      "T/Mamata",
      "T/Mamman",
      "T/Masara",
      "T/Moma",
      "T/Monohi",
      "T/Musami",
      "T/Mzigibi",
      "T/Nayasha",
      "T/Noma-Majego",
      "T/Odegu",
      "T/Okofun",
      "T/Omeru",
      "T/Pakie",
      "T/Sabi Dogo",
      "T/Sadakaya",
      "T/Sadangi",
      "T/Sagaru",
      "T/Saji",
      "T/Sallai",
      "T/Sami",
      "T/Samu",
      "T/Sembe",
      "T/Semmo",
      "T/Shaba-Umaru",
      "T/Shagamu",
      "T/Tudu",
      "T/Tuma Jidda",
      "T/umaru",
      "T/Woru Issu",
      "T/Yaru Kuma",
      "T/Zakawu",
      "Taada",
      "Tabo Goshi",
      "Tagan Sarkawa",
      "Tamanai",
      "Tasare",
      "Temidire",
      "Ten",
      "Ten-Bonu",
      "Tengan",
      "Tikendu",
      "Tonguwen",
      "Tsadoyagi",
      "Tsadu Baba",
      "Tsayan",
      "Tsowa Alhesi",
      "Tsowa Anagulu",
      "Tswaciko",
      "Tswako",
      "Tswasha",
      "Tudan Sani",
      "Tukanzoro",
      "Tungan",
      "Tungan Gado",
      "Tungan Gungun",
      "Tungan Kjwani",
      "Tungan Kuka",
      "Tungan Kure",
      "Tungan Lami",
      "Tungan Mai",
      "Tungan Maile",
      "Tungan Nagoda",
      "Tungan Sani",
      "Tungan Sule",
      "Tungan Tasmiya",
      "Tungan usaman",
      "Tungan Yahaya",
      "Tungan Yahjuza",
      "Tungan Yakubu",
      "Tungan Zabairu",
      "Turuku",
      "UmaruMauberun",
      "Unguwan Fulani",
      "Ungwan Waje",
      "Usman Bi Sani",
      "Usman Kparu",
      "Wanhin-Kparu",
      "Wawa",
      "Woriya Woru",
      "Woru Yen",
      "Wucetagi",
      "Yagwso",
      "Yakparu",
      "Yakubur Kparu",
      "Yalle Menosi",
      "Yami",
      "Yammmashiru",
      "Yanbon",
      "Yanjowu Kparu",
      "Yarun Beru",
      "Yawagin Kparu",
      "Yeshikiri",
      "Yinti",
      "Yowdomun",
      "Zafiyagi",
      "Zattena",
      "Zhit U",
      "Zhitu Karam",
      "Zu Gunji",
      "Zugunji"
    ]
  },
  {
    state: "Niger",
    lga: "Bosso",
    postal_codes: [
      "920102"
    ],
    streets: [
      "Bejo",
      "Bosso",
      "Chanchaga",
      "Garatu",
      "Kampala",
      "Kodo",
      "Maikunkele",
      "Maitumbi",
      "Shata"
    ]
  },
  {
    state: "Niger",
    lga: "Chanchaga",
    postal_codes: [
      "920101"
    ],
    streets: [
      "Babeji",
      "Bako",
      "Bako Pampe",
      "Debbi",
      "Ekpigi",
      "Etsu Musa",
      "G. Dutse",
      "Gwodworo",
      "Jamgaru",
      "Jigbeji",
      "K. Dajuwa",
      "Kampani",
      "Kangwa",
      "Kuka",
      "Kurumi",
      "Lapai",
      "Lashami",
      "Nagun",
      "Nkankutu",
      "Pette",
      "Popoi",
      "Shana",
      "Zakwogi"
    ]
  },
  {
    state: "Niger",
    lga: "Gbako",
    postal_codes: [
      "912102"
    ],
    streets: [
      "Abu Sonmasu",
      "Abukogi",
      "Abulijali",
      "Adamaru",
      "Akote",
      "Akotie",
      "Alfa Kolo",
      "Aliyu Gonyi",
      "Asba Takun",
      "Audu",
      "Babban",
      "Baga Biri",
      "Bakolo",
      "Bara",
      "Baratsu",
      "Barje",
      "Benuko",
      "Biramafu",
      "Bubakar",
      "Cakopanfu-",
      "Cekpanfu",
      "Cemity An",
      "Chegungi",
      "Chekpan",
      "Da agba",
      "Dabanfu",
      "Dabarako",
      "Dada",
      "Dakpan Babben",
      "Dakpan Majin",
      "Dakpan Wuro",
      "Dancita-Shaba",
      "Dancitako",
      "Dandegi",
      "Dantigi B",
      "Dantigi Dzan",
      "Dantigi Saba",
      "Dapansode",
      "Dari",
      "Dingi",
      "Dogbe",
      "Dukun Sakum",
      "Dunguru",
      "Dupashi-Ladan",
      "Dwalle",
      "E/Amare Eyagi",
      "E/Guzan",
      "E/Jibo",
      "E/Liman",
      "E/Madaki",
      "E/Nadaoko",
      "E/Ndaturaki",
      "E/Sheshi Pati",
      "E/Sollawu",
      "E/Tsadu Rani",
      "E/Worogi",
      "E/Yakako",
      "Ebu Sokun",
      "Edobagi",
      "Edogi Karami",
      "Edosi Babban",
      "Edozhugi",
      "Egbako",
      "Egbati-Chatafu",
      "Egbe Dzama",
      "Egbe Mamm",
      "Egbeko",
      "Egokota",
      "Ehukpangi",
      "Ejiki Kpata B",
      "Ejiko Kpata",
      "Ekpangi",
      "Elagi",
      "Elagi II",
      "Emagiti",
      "Emagiti Gadza",
      "Emagiti-",
      "Emi Afa",
      "Emi Goyi",
      "Emi Isah",
      "Emi Jibo",
      "Emi Kakara",
      "Emi Kolo-Sagi",
      "Emi Lada",
      "Emi Likali",
      "Emi Likoli",
      "Emi Man",
      "Emi Manko",
      "Emi Mayaki",
      "Emi Men",
      "Emi Mustafa",
      "Emi Ndace",
      "Emi Ndaiji",
      "Emi Ndayagi",
      "Emi Qoroyi",
      "Emi Rafi",
      "Emi Sagi",
      "Emi Shaba",
      "Emi Sheshi",
      "Emi Shiru",
      "Emi Souma",
      "Emi Wasako",
      "Emi Woshi",
      "Emi yamma",
      "Emi Yatsu",
      "Emi-Bube",
      "Emi-Dwalle",
      "Emi-gba",
      "Emibusokungi",
      "Emigii",
      "Emijibo",
      "Emijiko",
      "Emitan Legbo",
      "Emitete",
      "Emitsu",
      "Emitsu Alhassan",
      "Emitsu Dangana",
      "Emitsu Mmedu",
      "EmiWorogi",
      "Emiworogi-Babba",
      "Emiworongi",
      "Emo Gba",
      "Emu Tiswayan",
      "Eni Gba",
      "Eni Ladan",
      "Eni M.Adama",
      "Enugi",
      "Epan",
      "Essan",
      "Etsu Audu",
      "Etsu Sidi",
      "Etsu-Diko",
      "Ewu Zuma",
      "Fakinba",
      "Fenbo Degi",
      "Gadza",
      "Gakogi",
      "Gb/Ndaijiko",
      "Gbadafu",
      "Gbangba",
      "Gbaricaogi",
      "Gbate",
      "Gbebon Zhitsu",
      "Gberifu",
      "Gbgimuta",
      "Gegata",
      "Gidegi",
      "Girigichi",
      "Gogata",
      "Gogata Rabo",
      "Gogota",
      "Gorogban",
      "Goyata Cekpa",
      "Gubagi Slkyata",
      "Gusadi-Kenko",
      "Halidu Halidu",
      "Jigada",
      "Kagowogi",
      "Kanko Mamman",
      "Karami",
      "Karamio",
      "Karani",
      "Katakpo",
      "Katamba Bologi",
      "Katayeregi",
      "Kechigi",
      "Kncitagi",
      "Kocikota",
      "Kolo Nnatsu",
      "Kolosa",
      "Koya",
      "Kpafu",
      "Kpatanti",
      "Kpotu Nupe",
      "Ktambako",
      "Kucikota",
      "Kucita Alkali",
      "Kueifa",
      "Kupa Ndagbaci",
      "Kuragba",
      "Kusako",
      "Kusogoyi",
      "Lafiyagi",
      "Lemuta",
      "Liman II Fin",
      "Liman Tako",
      "Lime Durakpe",
      "Lukoro",
      "M. Gbachi",
      "Madege",
      "Magoji",
      "Majin Badi",
      "Majin Karami",
      "Majin Ndaishi",
      "Majin Zhitsu",
      "Majinsen",
      "Makussan",
      "Man Ganagidi",
      "Man Gojere",
      "Manafu",
      "Mandafa",
      "Masalkaci",
      "Mayin Raka",
      "Medede",
      "Mengarasa",
      "Mywofu",
      "Nda aba",
      "Nda Baba",
      "Nda Doko",
      "Nda Mamman",
      "Ndace Suma",
      "Ndadzuru",
      "Ndagbaci",
      "Ndagbira",
      "Ndagiwagi",
      "Ndaiji Gazan",
      "Ndakama",
      "Ndakotsu-Allah",
      "Ndarubu",
      "Ndarunbu",
      "Ndeiji San",
      "Nimadu",
      "Nina Tukuru",
      "Ninwoye",
      "Nmagumu",
      "Ntakogi",
      "Nu Ayan",
      "Nungorota",
      "Pacifu",
      "Paciko",
      "Pati Atitu",
      "Patifagi",
      "Patigi",
      "Patigi-Edozhigi",
      "Patitagi",
      "Potungi",
      "Rabaci",
      "Rogota",
      "S/Gida",
      "Saba",
      "Sagamuwan",
      "Saganuwan",
      "Sakiwa",
      "Sakofu",
      "Sanfada Kpotu",
      "Santali Umanu-Dandgi",
      "Senkpata",
      "Shaba Dangana",
      "Shaba Dangana II",
      "Shabafu",
      "Shabe Nupe",
      "Sheshi",
      "Sheshi Benu",
      "Sheshi Nnako",
      "Sheshi-Rani",
      "Sheshiko",
      "Sheshishi",
      "Shishe Legbo",
      "Shishi Babba",
      "Soje Benu",
      "Somiyan",
      "Sonfadako",
      "Sotowutsu",
      "Swajiya Tsu",
      "Swasu Dzma",
      "Tabo",
      "Tanti Wusa Isa",
      "Teteko",
      "Ts/Majin",
      "Ts/Mayake",
      "Tsachu Nda",
      "Tsadza",
      "Tsndu Rani",
      "Tsowa Duzuru",
      "Tsowa Nda",
      "Tswako",
      "Tswanku Tako",
      "Tswanku Tifi",
      "Tswasha Benu",
      "Tswashako",
      "Tswatafi",
      "Tswatswana",
      "Tswoko",
      "Ttschiko",
      "Tukugi Ndatam",
      "Tunga Benu",
      "Twaki",
      "Twakifu",
      "Umaru",
      "Umaru Baba",
      "Waciko",
      "Wan/Aliyu",
      "Wanbaji",
      "Wanbaji Aloiyu",
      "Wawagi",
      "Wuga Sona",
      "Wuye Sakonba",
      "Yagbafu",
      "Yakubu",
      "Yebotsu",
      "Yeluwa",
      "Yelwa",
      "Yidabo",
      "Yilakocat",
      "Yinfu",
      "Zancita",
      "Zimbo"
    ]
  },
  {
    state: "Niger",
    lga: "Gbako",
    postal_codes: [
      "912103"
    ],
    streets: [
      "Abaguta",
      "Abuchado",
      "Ajake a",
      "Ala-Tswaci",
      "Algeta-Bubakon",
      "Aloyu yagi",
      "Anfaur",
      "Ayiso",
      "Babban-Zaure",
      "Bafaworo",
      "Baki ja abo",
      "Bata",
      "Batagi",
      "Batako",
      "Bicafu",
      "Bine",
      "Bisauti",
      "Buki Manu",
      "Buku Kota",
      "Cemiyan I",
      "Cemyan Tako",
      "Cen/Tifin",
      "Chogo",
      "Cijimisu",
      "Dacaita",
      "Dacaita Sabo",
      "Dacitako",
      "Dakore",
      "Dancita Kolo",
      "Dangi",
      "Dasa ma Salali",
      "Dasa Turia",
      "Dautigi-Borogun",
      "Dikko",
      "Edokota",
      "Edotsu",
      "Egbatisan",
      "Ejiko",
      "Emi Dewo",
      "Emi Iyeti",
      "Emi Ndaji",
      "Emi Ndako",
      "Emi Rowa",
      "Emi Sanmasu",
      "Emi Takogi",
      "Emi Tswaci",
      "Emi Tswanyan",
      "Emi Worong",
      "Emi Yagi",
      "Emi-Daci",
      "Emiaru Sabo",
      "Emibezhi",
      "Emigiyatsu",
      "Emigozan",
      "Emikupa",
      "Emitsu Bubakan",
      "Emitsu Isado",
      "Emitsu Yagi",
      "Emiyezhi",
      "Emo Sagi",
      "Eni Maru",
      "Enogogi",
      "Enu Gaka",
      "Essa",
      "Etsu Abu",
      "Etsu Alashe",
      "Etsu Audu",
      "Etsu Yisa",
      "Evatagi",
      "Ewanko",
      "Fujeregi",
      "Gabanginigi-",
      "Gagato",
      "Ganabigi",
      "Gari",
      "Gatagi",
      "Gbagba Tsofo",
      "Gbaginigotako",
      "Gbandun",
      "Gbangba",
      "Gbanguita",
      "Gbegbaruku",
      "Gidanko",
      "Giwa Yagi",
      "Godogo",
      "Gududzuru",
      "Guye",
      "Ja Jadu",
      "Jaba",
      "Jangana",
      "Jatau",
      "Jeban Ciko",
      "Jiyako",
      "Kagowogi",
      "Kalace",
      "Kalobu",
      "Kantogi",
      "Kpapeci",
      "Kpauta Nakoji",
      "Kucitagi",
      "Kudugi Nakorji",
      "Kukakugi",
      "Kukece",
      "Kusogi",
      "Kuyi Babba",
      "Kuyi Karami",
      "Lada",
      "Lagbo Zukum",
      "Lago",
      "Lakin",
      "Laukorogi",
      "Lemi",
      "Lori",
      "Magi",
      "Magujin Geri",
      "Mamagi",
      "Mamasala",
      "Mandzukwa",
      "Mangevala",
      "Manmuna",
      "Mantafen",
      "Manzainu",
      "Masaasa",
      "Masani",
      "Mawoge",
      "Mucita",
      "Mundisabo",
      "Munditsofo",
      "Ndace Yeko",
      "Ndadce Babbo",
      "Ndagbaci",
      "Ndaiji",
      "Ndakogana",
      "Ndakotsu-Gbagba",
      "Ndakotsu-Shuru",
      "Ndalado",
      "Ndamake",
      "Ndamanman",
      "Ndarubu",
      "Ndasheuko",
      "Ndatuki",
      "Ndaturaki",
      "Nmagunu",
      "Nngwogegi",
      "Nuwako-Souman",
      "Nuwakota",
      "Patigi Tabo",
      "Patishun",
      "Patoshin",
      "Picitu",
      "Pundzuru",
      "S/Gari",
      "Sabon Gida",
      "Sagunwo",
      "Sakiwo",
      "Sautigi",
      "Shaba Legbo",
      "Shabafu",
      "Sheeshi Gona",
      "Sheshi Ya Benu",
      "Sheshiko",
      "Somajiko",
      "Sonfacako",
      "Sonmajigi",
      "Sunsun Ndadan",
      "Swagungi-Sebon",
      "Tangwagi-Woro",
      "Titin",
      "Totoko",
      "Tsadko",
      "Tsadu",
      "Tsadu Kafa",
      "Tsadu Kashi",
      "Tsadu-Baraja",
      "Tsadza",
      "Tsadze",
      "Tsakpazhi",
      "Tswako yagi",
      "Tswako-Makun",
      "Tswako-Yabi",
      "Tswanyan",
      "Tswasho",
      "Tswatagi",
      "Wacin Saba",
      "Walin Gana",
      "Wasagi",
      "Washigi",
      "Wodata",
      "Yabatagi",
      "Yazhingi-Tswala",
      "Yikangi",
      "Yizhigi",
      "Yizhigi Tsadu",
      "Ysia Dzuru",
      "Zanagi",
      "Zanfita Daku"
    ]
  },
  {
    state: "Niger",
    lga: "Gurara",
    postal_codes: [
      "910102"
    ],
    streets: [
      "Abuchi",
      "Baji",
      "Boku",
      "Bonu",
      "Daku",
      "Dikko",
      "Gawu",
      "Guna",
      "Gurara",
      "Gwachife",
      "Gwari",
      "Izom",
      "Kabo",
      "Kadna",
      "Kaka",
      "Kungo",
      "Kungoshi",
      "Ladan",
      "Lambata",
      "Lefu",
      "Mararaba",
      "Nasami",
      "Saku",
      "Shanu",
      "Shegi",
      "Tuchi",
      "Tufu",
      "Tuna"
    ]
  },
  {
    state: "Niger",
    lga: "Kontagora",
    postal_codes: [
      "923101"
    ],
    streets: [
      "Abubakar",
      "Alala",
      "Am. Benyo",
      "An. Auta",
      "An. Dan Jibo",
      "An. Maidandum",
      "An. Mamman Gwdan",
      "An. Man, G/Abara",
      "An. Muham.",
      "An. Nagani",
      "An. Saidu",
      "Badakkar",
      "Badukke",
      "Bakin Gulbi",
      "Basullube",
      "Bawa Ragura",
      "Buda",
      "D/Dawan Tum",
      "D/Fadama",
      "Daji Kamuku",
      "Dappa",
      "F/Usalle",
      "Fangu Us",
      "Fun Abdu",
      "Ganawa",
      "Ibini",
      "Ibolid/Fadama",
      "Kafin Maikomo",
      "Kag. Gabirawa",
      "Kagara Tsahuwa",
      "Kam Bain",
      "Kamuka",
      "Kamutu",
      "Kontagora",
      "M. Bnuda Sadau",
      "M. Buda Sadau",
      "M/Adamu",
      "M/Bisallah",
      "Maaji Mashingin",
      "Magaida",
      "Magaji",
      "Magandu",
      "Maje",
      "Makeri Boka",
      "Malehe Gari",
      "Malo",
      "Maraba Lamba",
      "Masaha",
      "Masama",
      "Mashigin Maje",
      "Masuga Gari",
      "Matacibu",
      "Mint. Masakara",
      "Monde",
      "Munt. M.",
      "Nama",
      "Noma",
      "Rafin Gora Gari",
      "Rafin/Wa-Gona",
      "Ragadawa",
      "S/G Managu",
      "S/Garin",
      "Sar/Sudan",
      "T/Amadu Kama",
      "T/Gamu-Gaku",
      "T/Jaye",
      "T/Kawata",
      "T/Kawo",
      "T/Mande",
      "T/Na Ukku",
      "T/Sakko",
      "T/Siri",
      "T/Usubu",
      "T/Wada",
      "T/Wawa",
      "Tun Akwati",
      "Tun Babandogo",
      "Tun Bagudu",
      "Tun Habu",
      "Tun. Gelawa",
      "Tun. Habu",
      "Tun. Maikame",
      "Tun. Makeri",
      "Tun. Sullubawa",
      "Tun/Ga-Allah",
      "Tund Ado",
      "Udara",
      "Ung. Amaduri-Zargina",
      "Ung. Balassar/",
      "Ung. Dukkawa",
      "Ung. Galadiman",
      "Ung. Jan. Buda",
      "Ung. Janwuru",
      "Ung. Mamman",
      "Ung. Ranga",
      "Ung. Saturan Noma",
      "Ung. Zuru Gadan",
      "Urungwa Gari",
      "Usale",
      "Usalle",
      "Ushinda",
      "Usualle",
      "Utacu Gari",
      "Uzange",
      "Uzange M.",
      "Uzawe",
      "Yarkade"
    ]
  },
  {
    state: "Niger",
    lga: "Lapai",
    postal_codes: [
      "911101"
    ],
    streets: [
      "Acitukpa",
      "Adagba",
      "Ajiji",
      "Anmadu",
      "Baban Gwari",
      "Badegi-Lapai",
      "Bargo",
      "Basa Sabo",
      "Batatu",
      "Binin-Maza",
      "Bwacha Basa",
      "Bwache",
      "Bwaji",
      "Cecetudun- Lalada",
      "Cheche",
      "Dado Dangana",
      "Dara",
      "Dwafu",
      "Efubankogi",
      "Efujwaja",
      "Efushaba II",
      "Efutsawa",
      "Eminuku",
      "Etsugi",
      "G. Un-Gabas",
      "Gabi",
      "Gananadi",
      "Garawa",
      "Gatako",
      "Gbacidan",
      "Gbanwa",
      "Girkuma",
      "Gudani",
      "Gurdi-Basa",
      "Gwauna",
      "Isadza",
      "Jaligah",
      "Jimada",
      "Juguda-Fulani",
      "Kache",
      "Kapako",
      "Katakiti",
      "Kawu",
      "Kotara",
      "Kpabisan",
      "Kpagu",
      "Kudugu",
      "Kungoshin",
      "Kunguni",
      "Lapai",
      "Lenfa",
      "Magbashin",
      "Magudan",
      "Mai Jaki",
      "Mawogi",
      "Mayali",
      "Mdamurugi",
      "Mukugi",
      "Muwanbubu",
      "Ndawashi",
      "Ndeji",
      "Pangu",
      "Ruga",
      "Ruga (II)",
      "Rugan-Mugu",
      "Rulani",
      "Sami Naka-Gwari",
      "Saminaka",
      "Saminaka Hausa",
      "Shaku",
      "Sonfada",
      "Sundugi",
      "T/Alallam",
      "T/baushe",
      "T/Jaiye",
      "T/Makafo",
      "T/Sarkin Fulani",
      "T/Tukura",
      "Takalafiya",
      "Tako Achau",
      "Takuti-Ruga",
      "Tashibo",
      "Titundo",
      "Un Yuguda",
      "Un-Arewa",
      "Un-Jamma",
      "Un-Natena",
      "Un.Limen-Ashin",
      "Zagom-Basa",
      "Znimadegi",
      "Zologi",
      "Zugi-Mazabo",
      "Akoyi",
      "Akwanvu-Oaji",
      "Anguwan-Havshwa",
      "Apataku",
      "Baka Tako",
      "Baka-Fifin",
      "Bashi",
      "Bashi-Gwuari",
      "Beba",
      "Cibeyaga",
      "Daku Bwaje",
      "Dakunmi-Gati",
      "Dere",
      "Dwale",
      "Ebbo",
      "Ebwa-Kikoshinna",
      "Ebwadakiri",
      "Ebwekoba Madi",
      "Ebwoa",
      "Eda",
      "Elegi Mumbu",
      "Eshi",
      "Euchi-Yababia",
      "Ezhin Sabo",
      "Gbami",
      "Gbedu-Sabo",
      "Gbege",
      "Geku",
      "Katakpa-Scho",
      "Koki",
      "Kpange",
      "Kuchi-Eye",
      "Kuchi-gbago",
      "Kuchi-Kebba",
      "Kuci",
      "Nyanbabo",
      "Paisa",
      "Puzhi",
      "Rakapa",
      "Rarabuku",
      "Rigivo",
      "Tana",
      "Yawa-Kanaworo",
      "Yawa-Wadata"
    ]
  },
  {
    state: "Niger",
    lga: "Lapai",
    postal_codes: [
      "911102"
    ],
    streets: [
      "Abeta",
      "Abugi-Jankana",
      "Abugi-Kenigi",
      "Abugi-Kenigo",
      "Aciba",
      "Aciba Woro",
      "Aciba-Gudo",
      "Adun-Beku",
      "Adwakia",
      "Agb Beku",
      "Akiba",
      "Akwanu",
      "Amina",
      "Arah",
      "Atsu",
      "Atsu-Amiko",
      "Atsu-Re Kpan",
      "Avukucita",
      "Ayuya",
      "Azopati",
      "Bgeye",
      "Bina",
      "Bina Yaba",
      "Biwa Gbedu",
      "Bokyo",
      "Borokpan",
      "Bwasoje",
      "Ceku",
      "Dabagaje-Woka",
      "Dabogi",
      "Dagbaje",
      "Daji",
      "Dalami",
      "Danbe",
      "Doba",
      "Duma",
      "Duman-Bassa",
      "Eba Emitachi",
      "Ebaloti",
      "Edo",
      "Edo-Etsubagi",
      "Efan",
      "Efutsu-Abu",
      "Egba",
      "Egba-Tuko",
      "Egbagomacibe",
      "Egbati",
      "Egun",
      "Egya",
      "Ekkan",
      "Ekku",
      "Ekun",
      "Emiko-Tako",
      "Emileban",
      "Emiworogi",
      "Emu",
      "Epe",
      "Eshinshinbu",
      "Etsu-Makka",
      "Etsu-Ndakoji",
      "Evti",
      "Ewabademi",
      "Ewan-",
      "Ewtc-Emiko",
      "Ewugi",
      "Ewukponu",
      "Fapo",
      "Faru",
      "Gada-kpan",
      "Galle",
      "Galu",
      "Ganyakpa",
      "Garabda",
      "Gati",
      "Gbaguje",
      "Gbakinku",
      "Gbandara",
      "Gbedako",
      "Gbedu",
      "Gbodumega",
      "Gbolu",
      "Gupa",
      "Gupa-Atsu",
      "Gupa-Mifin",
      "Guragi",
      "Gurdi",
      "Gurgudu",
      "Gwa",
      "Hasheyimi",
      "Jakapami",
      "Jakucita",
      "Jihu",
      "Kagbodoi",
      "Kalaba",
      "Kandi-Emiko",
      "Kandi-Gbimi",
      "Katakiti",
      "Katakpan",
      "Kiripo",
      "Kpada",
      "Kpasama",
      "Kpotegi",
      "Kuba",
      "Kukwo",
      "Kuti",
      "Lafuya-Kpada",
      "Lapaigi",
      "Malaba",
      "Mararbba",
      "Mukugi",
      "Muti",
      "Muye-Gbako",
      "Naibi",
      "Nakwabi",
      "Nasarawa",
      "Nasarwa-Bassa",
      "Nikpe",
      "Nnakpan",
      "Nuugbangi",
      "Nyanda",
      "Nyimi",
      "Pele",
      "Pelemi-Kunkond",
      "Poko",
      "Revu",
      "Rifi",
      "Sabo Muye",
      "Samle",
      "Sanumwagi",
      "Shevu-Sabo",
      "Sokun-Fvba",
      "Sokunsheba",
      "Sokvn-Pege",
      "Sokvntaki",
      "Sulu-Lukati",
      "Tanaye",
      "Vatsa-Adeyan",
      "Vatsa-Agbana",
      "Vatsa-Eminworogu",
      "Vuiegbo",
      "Wue-Wuna",
      "Yabata",
      "Yelwa",
      "Yelwa-Pacha",
      "Yung-Guji",
      "Ywlwa-ana",
      "Zabba",
      "Zaikpe",
      "Zango",
      "Zhitmigi"
    ]
  },
  {
    state: "Niger",
    lga: "Lavun/Edatti",
    postal_codes: [
      "913102"
    ],
    streets: [
      "Adoga",
      "Anbgbaba",
      "Anfani",
      "B/Ndagbaji",
      "B/Tako",
      "B/Tifin",
      "Baba",
      "Baba Isa",
      "Baja",
      "Barwa",
      "Bokangi",
      "Boki/Yekotacin",
      "Ceko",
      "Cetufu",
      "D/K/Guragi",
      "Dadofu Idoko",
      "Dakani",
      "Dakuntigi",
      "Dangi",
      "Dantigi",
      "Dato",
      "Dazhi/Doko",
      "Dicitagi",
      "Dingi",
      "Doko",
      "Dokofogi",
      "Dokogi",
      "Dokokpan",
      "Dokomba",
      "Dokotigi",
      "Dzwowu/ Kpocita",
      "E/Solawo",
      "Edoci",
      "Egubagi",
      "Ekpagi",
      "Elomi",
      "Emigba",
      "Emijiko",
      "Emikuta",
      "Enitsu Mangun",
      "Eoki/Yabaja",
      "Epsu Zagi",
      "Esumti",
      "Ewako",
      "G/Yekogi",
      "Gaba",
      "Gbaci",
      "Gbara",
      "Giragi",
      "Gudukoshaba",
      "Guga",
      "Jikanagi",
      "Jima",
      "K/Dakpan",
      "K/K/Giraki Kpacinifu",
      "Kupafu",
      "L/Danyagba",
      "Lacin",
      "Lagun",
      "Loncitagi",
      "Lugwa",
      "Ma Ag\u2019 Bukun",
      "Ma Agi Kenchi",
      "Mambwari",
      "Mustafa",
      "Nantu",
      "Nginda",
      "Nuwandurgi A",
      "Nuwandzungi",
      "Nuwandzurgi B",
      "Patigi",
      "Sanchiya",
      "Santali",
      "Seesshishaba",
      "Sunlati",
      "Swansun 2",
      "Swansun I",
      "T/K Bako",
      "T/Salkawa I",
      "T/Salkawa II",
      "Takpa",
      "Tokogi D",
      "Tokunzhi",
      "Tswasha",
      "Vunchi",
      "Wodata",
      "Wusanti",
      "Y/Doko",
      "Yagbagi"
    ]
  },
  {
    state: "Niger",
    lga: "Lavun/Edatti",
    postal_codes: [
      "913101"
    ],
    streets: [
      "(B)",
      "Ajanabu",
      "Ajanatu",
      "Alakusu-Tsah",
      "Aljusu Ndabu",
      "Aragieta",
      "Audu Kenco",
      "Bade",
      "Bafo",
      "Bakombgagi",
      "Baminda",
      "Bana",
      "Bankawu",
      "Bantogi",
      "Baratsu",
      "Barzzhe",
      "Batagi",
      "Batagi Ndace",
      "Batagi-Dzwabu",
      "Batati",
      "Batavovogi",
      "Batzhitsu",
      "Bawu",
      "Benuko",
      "Bokungi",
      "Bongi",
      "Boromo",
      "Bukkasa",
      "Bwada",
      "Cegiama",
      "Changudugi",
      "Charati",
      "Charati (To)",
      "Chatafu",
      "Chegungi",
      "Ckkagi",
      "D/Masalaci",
      "D/Ndatuna",
      "Dabangi",
      "Dabban",
      "Dadi",
      "Dafi Buku",
      "Dagbegi",
      "Dagida",
      "Dakpanci",
      "Danara",
      "Dancitagi",
      "Dancitako",
      "Dangifu",
      "Danko Emi",
      "Danti",
      "Darafa",
      "Dari",
      "Dassun",
      "Datako",
      "Dati-Mapa",
      "Datso",
      "Dayifu",
      "Dikko",
      "Dikko Tako",
      "Dikko-Tikin",
      "Diko Koro",
      "Dodondawa",
      "Dofu Bake",
      "Dogbe",
      "Dokke",
      "Donko",
      "Dooci",
      "Dowogi",
      "Duma",
      "Dumagi",
      "Dzagwun",
      "Dzunmbe",
      "E/Bafu",
      "E/Dawle",
      "E/Gana",
      "E/Karami",
      "E/Ndyelu",
      "Ebangi",
      "Ebanti",
      "Ebbo",
      "Ebegi",
      "Edo Baba",
      "Edogi",
      "Edotsu",
      "Edugui Bawu",
      "Egagi",
      "Egbako",
      "Egbanti",
      "Ekota",
      "Emi \u2013 Emidakosule",
      "Emi Daga",
      "Emi Datishi",
      "Emi Emiworogi",
      "Emi Gazhelati",
      "Emi Gbodzu",
      "Emi Gbogbonti",
      "Emi Gorgo-Tifin",
      "Emi Jike",
      "Emi Kagba",
      "Emi Kanda",
      "Emi Kosunti",
      "Emi Lukpa",
      "Emi Manbaru",
      "Emi Mangujaza",
      "Emi Nadeji",
      "Emi Nda Kotsu",
      "Emi Ndafa",
      "Emi Ndaleko",
      "Emi Ndanuwan",
      "Emi Ndashaba",
      "Emi Nkonin",
      "Emi Nkpayiko",
      "Emi Poto",
      "Emi Shaba",
      "Emi Tete",
      "Emi Tsadu",
      "Emi Tsuyisa",
      "Emi Tswayan",
      "Emi Worokuso",
      "Emi Zhutsu",
      "Emi- Emidakosule",
      "Emi- Evungi",
      "Emi-?Worongi",
      "Emi-Akpaki",
      "Emi-Batagi",
      "Emi-Bongi",
      "Emi-Botan",
      "Emi-Dawu",
      "Emi-Dokociz",
      "Emi-Dokocizhi",
      "Emi-Dznazhi",
      "Emi-Edosuerwayi",
      "Emi-Ekpagi",
      "Emi-Ewognsu",
      "Emi-Gamu",
      "Emi-Garako",
      "Emi-Gawo",
      "Emi-Gawo Iswari",
      "Emi-Gawo Tswa",
      "Emi-Gawo Tsysankpa",
      "Emi-Gazhe",
      "Emi-Gazhevata",
      "Emi-Gbanditati",
      "Emi-Gbogingi",
      "Emi-Gbokota",
      "Emi-Ghazhe Mu",
      "Emi-Kokonkara",
      "Emi-Kpansa-Nagi",
      "Emi-Kpareji",
      "Emi-Kpatadzupu",
      "Emi-Kpatanti",
      "Emi-Kpayi",
      "Emi-Kucitagi",
      "Emi-Kugi",
      "Emi-Lagada",
      "Emi-Lanfa",
      "Emi-Likede",
      "Emi-Luci",
      "Emi-Majin",
      "Emi-Makama",
      "Emi-Makun",
      "Emi-Mantawaki",
      "Emi-Mantuaki",
      "Emi-Manyisa",
      "Emi-Masaki",
      "Emi-Matswagi",
      "Emi-Mayaki",
      "Emi-Ndadzan",
      "Emi-Ndagi Isa",
      "Emi-Ndalikali",
      "Emi-Ndanida",
      "Emi-Ndarani",
      "Emi-Ndasheshi",
      "Emi-Ndashun",
      "Emi-Ndaswanyan",
      "Emi-Ndatsyiya",
      "Emi-Ndayamma",
      "Emi-Ndayiko",
      "Emi-Poto",
      "Emi-Sakpefu",
      "Emi-Shaba Keji",
      "Emi-Shabako",
      "Emi-Tswaako",
      "Emi-Tswanyan",
      "Emi-Twaci",
      "Emi-Uluko",
      "Emi-Waki",
      "Emi-Wodata",
      "Emi-Wokali",
      "Emi-Woro",
      "Emi-Woro-Shaba",
      "Emi-Worong (1)",
      "Emi-Worong (II)",
      "Emi-Worongi",
      "Emi-Worongo",
      "Emi-Yabindin",
      "Emi-Yebosoko",
      "Emi-Yekoko",
      "Emidadocin",
      "Emigi",
      "Emikako",
      "Emikarmu",
      "Emiladan",
      "EmiNdaceko",
      "Emindaniya",
      "Emitsu",
      "Emitsuzuru",
      "Emizhigici",
      "Emu Mapa",
      "Enagi",
      "Endekotsu",
      "Enuta",
      "Esungi",
      "Etnudogo",
      "Etsan",
      "Etsu Woro",
      "Etsu-Tasha",
      "Evungi",
      "Evuntagi",
      "Eyagi",
      "Ezhigi",
      "Fada",
      "Fadshi",
      "Fanga",
      "Fikun",
      "Fitigi",
      "G/Dancitagi",
      "G/Kata",
      "G/Tagi",
      "Gaba",
      "Gana mar",
      "Gara",
      "Gatagi",
      "Gazhe",
      "Gazhitu",
      "Gbaci",
      "Gbada-Gbadzu",
      "Gbade",
      "Gbaguda",
      "Gbanagi",
      "Gbancitagi",
      "Gbangba",
      "Gbanpin",
      "Gbarigi",
      "Gbencitgi",
      "Gbenko",
      "Gbeteru Tarwo",
      "Gbodoti",
      "Gbongonati",
      "Gekpa",
      "Giwa",
      "Goga",
      "Gogata",
      "Gogata-Majin",
      "Gogata-Tsadu",
      "Goggata",
      "Gogoti",
      "Gonagi",
      "Gudu Tako",
      "Guduko",
      "Gukuko",
      "Guzan",
      "Jangi",
      "Jiga",
      "Jina",
      "Jipan",
      "K/Kanzhi",
      "K/Sokyara",
      "K/Tagi II",
      "Kabici",
      "Kafetun",
      "Kagowogi",
      "Kakuti",
      "Kangi",
      "Kangi-Makun",
      "Kanko",
      "Kansanagi",
      "Kapami",
      "Katamba-Bologi",
      "Keogi Sabo",
      "Ketsa",
      "Kinbokun",
      "Kitsa Tifun",
      "Kkpatagi I",
      "Koccla",
      "Kocitako",
      "Koegi Tsofo",
      "Kokogi",
      "Kolowasa",
      "Kolowoni",
      "Kolozuru",
      "Kotugi Dada",
      "Kpambo",
      "Kpankuruzhi B",
      "Kpanzhi",
      "Kpautasaci",
      "Kpekpo",
      "Kpenyeto",
      "Kpizhi I",
      "Kplitagi",
      "Kpunkuruzhi",
      "Kuci Yabata",
      "Kuci-Woro",
      "Kucitagi",
      "Kudogi",
      "Kukpagi",
      "Kuna",
      "Kuni-Awo",
      "Kupafu",
      "Kupe",
      "Kuragba",
      "Kuso Tachin",
      "Kusodu",
      "Kusogi",
      "Kusotaci",
      "Kutigi",
      "Kutiwongi C",
      "L/Fazhi",
      "Labozhi",
      "Lade Makun",
      "Lafarma",
      "Lafigagi",
      "Lafiyagi",
      "Lagun",
      "Lagun Malogi",
      "Lagun-Efuko",
      "Lalo",
      "Lamboeh",
      "Lancikagi",
      "Lanfagi",
      "Langbata",
      "Lanle",
      "Lasagi",
      "Latiko",
      "Lazhi-Kolo",
      "Legbo",
      "Lelefu",
      "Lukaro",
      "Madi",
      "Madodo",
      "Mafoko",
      "Maintwaki",
      "Majidai",
      "Majimkaji",
      "Majin Gari",
      "Majin-Kusoagi",
      "Makufu",
      "Makwafu",
      "Makwagi",
      "Makwako",
      "Malungi",
      "Mamagi",
      "Mambe",
      "Mamina",
      "Mamuzhi",
      "Mana",
      "Manamama",
      "Manyisa",
      "Manzwakwa",
      "Masaleci",
      "Masha I",
      "Masingo",
      "Mawogi",
      "Mazari",
      "Miniko",
      "Mucita",
      "Mumuni",
      "Nacita",
      "Nadmanki",
      "Nafogi",
      "Nagyafu",
      "Naike",
      "Nambe-Jako",
      "Nasaratu",
      "Ndabo",
      "Ndafuraki",
      "Ndaijiko",
      "Ndakehei",
      "Ndaketsa",
      "Ndako A",
      "Ndakogitsu",
      "Ndakogitsu A",
      "Ndakolo",
      "Ndalaba",
      "Ndale",
      "Ndaleutswa",
      "Ndaloke",
      "Ndarubu",
      "Ndashaba",
      "Ndawangwa",
      "Ndayama",
      "Nku",
      "Nmamayi",
      "Nnadindi",
      "Nnadukun",
      "Nnafeane",
      "Nwakanuna",
      "Pako Panti",
      "Pantiwodata",
      "Pat-Kasangi",
      "Patigi-Shaba",
      "Patigi-Waziri",
      "Patignin",
      "Pokpo",
      "Potox",
      "Rama",
      "Ribiku",
      "Rokota",
      "Rugagi",
      "Rugga",
      "Rwakwa-Nda",
      "Rwankwa",
      "S/Ewowara",
      "Sabo",
      "Saci",
      "Sacifu",
      "Sakpe",
      "Sakwa",
      "Salwu",
      "Sanmaji",
      "Sansanu balo",
      "Santali",
      "Shaba Kaiji",
      "Shaba Legbo",
      "Shaba Maliki",
      "Shaba Manma",
      "Shabatu",
      "Shakpetu",
      "Shaku B",
      "She Matsu",
      "She-Katsa",
      "She-Tsa",
      "Shebe",
      "Shebe Woro",
      "Shegba",
      "Sheshi",
      "Sheshi Agba",
      "Sheshi Madaki",
      "Sheshi-Bikun",
      "Shet",
      "Sodangi",
      "Sokomba",
      "Sokyara Gabi",
      "Sonfada",
      "Sonmazair",
      "Sopa",
      "Swajiya",
      "Swalagi",
      "T/Baban",
      "T/Kabagi",
      "T/Karami",
      "T/Mamudu",
      "T/Tswada",
      "Tabo I",
      "Tabu Gari",
      "Taci",
      "Tada-Miliki",
      "Tafian",
      "Tafien",
      "Tama",
      "Tanaworo",
      "Tate",
      "Tatun",
      "Tayuma",
      "Teregi",
      "Totomi",
      "Tsadu",
      "Tsadu Alokochi",
      "Tsampa",
      "Tsavni",
      "Tsoegi",
      "Tsun",
      "Tswadzuru",
      "Tswagba",
      "Tswagi",
      "Tswako",
      "Tswance",
      "Tswankiwagi",
      "Tswashaworo (T.I)",
      "Tswatagi",
      "Tswowo-Dzama",
      "Tugi",
      "Tumaka",
      "Tunga D. Masha",
      "Tunga Zavarna",
      "Tutuntiko",
      "Twaki 2",
      "Twaki I",
      "U/Sheti II",
      "U/Sheti III",
      "Ubaandoma",
      "Uluko",
      "Vuntako",
      "Vunun",
      "Wangwa",
      "Washigi",
      "Wochiko",
      "Wodata",
      "Wodiko",
      "Woliko",
      "Wuchi",
      "Wulifa",
      "Wunigi",
      "Wunta",
      "Wuya",
      "Yakowodu",
      "Yakudi-Kpangi",
      "Yakudi-Tanko",
      "Yalwa",
      "Yebosoko",
      "Yekoko",
      "Yekosa",
      "Yekotacingi",
      "Yelwa",
      "Yeti",
      "Yezegha",
      "Yidzuwugi",
      "Yifengi",
      "Z/Kencifu",
      "Z/Majin",
      "Zakari",
      "Zhigati",
      "Zhigun",
      "Zhiluko",
      "Zhiwu"
    ]
  },
  {
    state: "Niger",
    lga: "Magama",
    postal_codes: [
      "923106"
    ],
    streets: [
      "Agido",
      "Aiki",
      "Akutu",
      "Akwan Manke",
      "Akwaru",
      "Alunguci",
      "Alura",
      "Amale",
      "Amali",
      "Anaba",
      "Andarai",
      "Ang/ Dawa",
      "Ang/Dakuza",
      "Ang/Dan Auta",
      "Ang/Dandariya",
      "Ang/M. Bako",
      "Ang/Nadawaju",
      "Ang/Nasamu",
      "Ang/Sansana",
      "Anifani",
      "Arhu",
      "Asala-Karama",
      "Asaya",
      "Auna",
      "Awanjabi",
      "B.Zabgi",
      "Balugu",
      "D. Hili",
      "Damale",
      "Danladibiri",
      "Finga",
      "G. Fulani",
      "G. Gona",
      "G.Y. Alaucho",
      "Galanzare",
      "Gallehe",
      "Gatagi",
      "Gele",
      "Gengi",
      "Gilo",
      "Gode",
      "Gumbi",
      "Gungawa",
      "Hiriya",
      "Inkwai",
      "Ipama Bima",
      "Iraba",
      "Irama",
      "Iriyan",
      "Isama",
      "Issale",
      "Iteri",
      "Jagura",
      "Janyau",
      "Kabara",
      "Kada",
      "Kafigo",
      "Kaida",
      "Kajabu",
      "Kanfani",
      "Karandadi",
      "Kasuwan Ndaji",
      "Kawo",
      "Keriko",
      "Kindawa",
      "Kinkiya",
      "Koso",
      "Ksoshi",
      "Kumbi Sani",
      "Kwakolo",
      "Kyau",
      "Lade",
      "Ladibin",
      "Libale",
      "Lofawa",
      "Luhu",
      "Luwo",
      "M. Kawa",
      "Mabunguri",
      "Madaki",
      "Madakin Koma",
      "Madalo",
      "Madalu",
      "Madugu",
      "Magana",
      "Magashi",
      "Magilk",
      "Magumo",
      "Mahara",
      "Mahuta",
      "Mahute",
      "Maigoge",
      "Majabu",
      "Maje-Mabin",
      "Majeme",
      "Maketi",
      "Makici",
      "Makogi",
      "Makuki",
      "Makyalo",
      "Malaga",
      "Malela",
      "Managara",
      "Mangwaro",
      "Mapapo",
      "Maragwasa",
      "Maranya",
      "Matadangwani",
      "Maundu",
      "Mazakari",
      "Momagi",
      "Nnali",
      "Old Izalo",
      "Old Kaiabu",
      "Old Magala",
      "R. Akwai",
      "R. kaba",
      "R.Gora",
      "Rafinahankachi",
      "Raha",
      "Rataya",
      "Rikwanjen",
      "Runtuwa Fulani",
      "S. G. Gwagwade",
      "S. Garafuni",
      "S. Gare",
      "S. Gumbi",
      "S. Majinga",
      "S. Manuta",
      "S/Garin Bobi",
      "Sarkwe",
      "Shuwale",
      "Suibonu",
      "Sukuntuntunun",
      "T. Ajiya",
      "T. Angulu",
      "T. Asala",
      "T. Assisa",
      "T. Audu",
      "T. bala",
      "T. bature",
      "T. Bawa",
      "T. Dandare",
      "T. Danjuma",
      "T. Gandi",
      "T. Gano",
      "T. Gere",
      "T. Giwa",
      "T. Gunzu",
      "T. Gwonda",
      "T. Hakeri",
      "T. Ibrahim",
      "T. isa",
      "T. isale",
      "T. Jibo",
      "T. Jika",
      "T. Joji",
      "T. Kade",
      "T. Kowa",
      "T. M. Alu",
      "T. M. Gengi",
      "T. M<agati< li=\u201D\u201D></agati<>",
      "T. Magaji",
      "T. Magala",
      "T. Maidabo",
      "T. Mairawa",
      "T. Maisamari",
      "T.A Maikola",
      "T.A. Dandare",
      "T.A. Zange",
      "T.bata",
      "T.Boko",
      "T.Maje",
      "T.Makada",
      "T.Makei",
      "T.Mansha",
      "T.Matachi",
      "T.Mazuwa",
      "T.Numa",
      "T.Nupawa",
      "T.Raba",
      "T.Riba",
      "T.S. Ketagi",
      "T.Sani",
      "T.Sara",
      "T.Taudu",
      "T.Tilosa",
      "T.U. Gububi",
      "T.Wada",
      "T.Waka",
      "T.Wakili",
      "T.Wariyali",
      "T.Zinari",
      "Tosohon",
      "Tsohon Gari",
      "Tun.Mailaka",
      "Tunku",
      "Turngan Maje",
      "U. Dan-Damale",
      "U. Danisa",
      "U. Dogon",
      "U. Gayara",
      "U. Gumuko",
      "U. Jamba",
      "U. Makeri",
      "U. Nome",
      "U. S. Fulami",
      "U. Usulu",
      "U. Utunwa",
      "Udaro",
      "Wamba",
      "Wata",
      "Wawu"
    ]
  },
  {
    state: "Niger",
    lga: "Magama",
    postal_codes: [
      "923105"
    ],
    streets: [
      "Abaka",
      "Agille",
      "Agumo",
      "Akwau",
      "Atabo",
      "Azozo",
      "Bado",
      "Billi",
      "Bukkawa",
      "Buta",
      "D.Dandare",
      "D.Hill",
      "D.Kidi",
      "D.Saura",
      "Dakkolo",
      "Dankiyabu",
      "Dautai",
      "Doka",
      "F.Hill",
      "Farar Doka",
      "G. Baluwa",
      "G. Danboka",
      "G. Gamo",
      "G. Gamu",
      "G. Kwanu",
      "G. Magala",
      "G. Magashi",
      "G. Maigoge",
      "G. Mutun Daya",
      "G. Ubandakwaki",
      "Gaji Barabade",
      "Gari",
      "Gwari",
      "Hayi",
      "Hinsawan-Kume",
      "Ibeto",
      "Ibili",
      "Illela",
      "Ipana",
      "Itali",
      "Jange",
      "Jangu",
      "Kadarko",
      "Kura Gari",
      "Kwanzokwanzo",
      "Lagam",
      "Lagunmo",
      "Lujuru",
      "Mabunya",
      "Machinfa",
      "Magaman Baji",
      "Mahorondawa",
      "Maigaraja",
      "Mailanbu",
      "Mara a",
      "Masabu",
      "Masamagu",
      "Masanji",
      "Matalengo",
      "Nasko",
      "Old Madusa",
      "R. Daji",
      "Rafin Fada",
      "Shadadi",
      "Shashunwa",
      "T. Audu",
      "T. Auta",
      "T. Bagudu",
      "T. Baha",
      "T. Basu",
      "T. Bukawa",
      "T. Dogari",
      "T. Galadima",
      "T. Kade",
      "T. Kambari",
      "T. Kure",
      "T. Magaji",
      "T. Makeri",
      "T. Mangworo",
      "T. S. Fambo",
      "T. W. Mahilo",
      "T. Wakili",
      "Takalafiay",
      "U. .S. Fulani",
      "U. B. Mai",
      "U. Baguda",
      "U. Bagudu",
      "U. Bamago",
      "U. Bande",
      "U. Bauna",
      "U. Bisalla",
      "U. Burgu",
      "U. Dambawa",
      "U. Danjule",
      "U. Dogo",
      "U. Gado",
      "U. Gishiri",
      "U. Hussani",
      "U. Kaddayui",
      "U. Kambari",
      "U. Kanda",
      "U. kettu",
      "U. Kibiya",
      "U. Langi",
      "U. Madalla",
      "U. Maje",
      "U. Maliki",
      "U. Mallam",
      "U. Mande",
      "U. Noma",
      "U. S. hardo",
      "U. S. Noma",
      "U. Shanu",
      "U. W. Ladan",
      "Wakili Gata",
      "War",
      "Yazariya",
      "Ygwama"
    ]
  },
  {
    state: "Niger",
    lga: "Mariga",
    postal_codes: [
      "922106"
    ],
    streets: [
      "Ang S/Fillani",
      "Ang. Bangawa",
      "Ang. Bingara",
      "Ang. Citama",
      "Ang. Damagata",
      "Ang. Danbakwai",
      "Ang. Dangami",
      "Ang. Duda",
      "Ang. Maisigari",
      "Ang. Majiro",
      "Ang. Mitauni",
      "Ang. Nadaki",
      "Ang. Rugu",
      "Ang. Shekarau",
      "Ang/Wakili",
      "Asaya",
      "Basaya",
      "Bawa",
      "Beri Gari",
      "Bijagira",
      "Bobi Gari",
      "Danko",
      "Dogon Dawa",
      "Dorawai",
      "Durugu",
      "Dutsin Magaji",
      "Dutsindosa",
      "Fagai Sabuwa",
      "Galma Sama",
      "Ganda",
      "Garin Mamba",
      "Gauji",
      "Geshe",
      "Gudashi",
      "Ibaru",
      "Ifari Sabuwa",
      "Igwama Gari",
      "Indago",
      "Inkwai",
      "Iraba",
      "Jarenbana",
      "Kafigo",
      "Kanfani",
      "Kasuwan Ango",
      "Kasuwan Dogo",
      "Kasuwan Garba",
      "Kawawu Gari",
      "Kisisu",
      "Kotonkoro",
      "Kubaba",
      "Kudungunai",
      "Kukunga",
      "Kunai",
      "Kunugo",
      "Kurigi",
      "Kwanye",
      "Magumo",
      "Mahuta",
      "Maigoge",
      "Maketi",
      "Makici",
      "Mangwaro",
      "Mariga Gari",
      "Matari",
      "Matseri",
      "Maundu",
      "Mkaura",
      "Mudi",
      "Murai",
      "Rikwanjen",
      "S/Garin",
      "S/Garin Bobi",
      "Saban Gurugu",
      "Sabuwan",
      "Tsohon Gari",
      "Tumgan Maje",
      "Tun. Mailaka",
      "Tunku",
      "Uanbaru",
      "Ukuru",
      "Ung/Makama",
      "Unguwan Koto",
      "Urama",
      "Ushaman",
      "Wamba",
      "Yadi",
      "Zabiya"
    ]
  },
  {
    state: "Niger",
    lga: "Mariga",
    postal_codes: [
      "922105"
    ],
    streets: [
      "Afaga",
      "Bangi",
      "Chuchu",
      "Daguzu",
      "G/Boka",
      "Gabbas",
      "Ibde",
      "Isanga",
      "Kakuza",
      "Kasankici",
      "Kazau",
      "Kazau Ung-",
      "Kuinme Gari",
      "Kumbashi",
      "Liwji",
      "Mabinni",
      "Mabirni",
      "Maburya Fada",
      "Mahoro Gari",
      "Makyankyane",
      "Mazame",
      "Ragada",
      "Runtuwa",
      "T/Dutsi",
      "U. Magaji",
      "Ukata Banji",
      "Ung. Dada",
      "Ung. Dutsi",
      "Ung. Fada",
      "Ung. Galadima",
      "Ung. Madawaki",
      "Ung. S. Fulani",
      "Ung. Ubandawaki",
      "Ung. Wan ya",
      "Ung. Waziri"
    ]
  },
  {
    state: "Niger",
    lga: "Mashegu",
    postal_codes: [
      "923102"
    ],
    streets: [
      "Adabo",
      "Adogo",
      "Adogo Abase",
      "Agiya Dadin",
      "Akumu",
      "Amungi",
      "Ashiwa",
      "Assan",
      "Babagi",
      "Babban Aso",
      "Babban Rami",
      "Bagada",
      "Bakwai Bakwai",
      "Bangi",
      "Buzana",
      "Cagwa",
      "Dadin Kowa",
      "Dokoki",
      "Duba",
      "Dutsimangaji",
      "Gamu Gaku",
      "Gwata Muma",
      "Ibeton Kara",
      "Jagira",
      "Jaraku",
      "Jemaku",
      "Jigawa",
      "Kaboji",
      "Kalanto",
      "Karkaka",
      "Katati",
      "Kawo",
      "Konwan",
      "Labije",
      "Likyaule",
      "Magma",
      "Mahuta",
      "Maibabban Doki",
      "Makeri",
      "Mashegu",
      "Masudi",
      "Masughi",
      "Matande",
      "Matane",
      "Nagogo",
      "Nasarawan",
      "Nsarawa Lugge",
      "S/Rijaya",
      "Sassa",
      "Soba",
      "Tibamu",
      "Tung Gusso",
      "Tung Madabiya",
      "Tung Maidoji",
      "Tung Nabobi",
      "Tung. Abba",
      "Tung. Afaf-Saiwa",
      "Tung. Ango",
      "Tung. Baare",
      "Tung. Barwa",
      "Tung. Dakarkar",
      "Tung. Damiwira",
      "Tung. Dan",
      "Tung. Dogo",
      "Tung. Edima",
      "Tung. Hussami",
      "Tung. Inda",
      "Tung. Ingilishi",
      "Tung. Kanahu",
      "Tung. Kassinawa",
      "Tung. M. Haussinmi",
      "Tung. Masara",
      "Tung. Namadala",
      "Tung. S/Noma-Masari",
      "Tung. Sa are",
      "Tung. Sabarma",
      "Tung. Sami Naka",
      "Tung. Tanangi",
      "Tung. Usaman Kano",
      "Tung. Wanzan",
      "Tung. Zarunmi",
      "Tung.Inwala",
      "Tung.Jagaba",
      "Tung.jiyya",
      "Tung.Kura",
      "Tung.Lelle",
      "Tung.Madagu",
      "Tung.Madawaki",
      "Tung.Magaji",
      "Tung.Maibanga",
      "Tung.Mairakumi",
      "Tung.Maisamari",
      "Tung.Mudi",
      "Tung.Namata",
      "Tung.Rafingora",
      "Tung.Tanko Tung.Ubandasaki",
      "Ugimu",
      "Ukaghu",
      "Zanfara"
    ]
  },
  {
    state: "Niger",
    lga: "Mashegu",
    postal_codes: [
      "923103"
    ],
    streets: [
      "/M/Tanto",
      "Arewa",
      "Awuru",
      "Awuru Salkawa",
      "Babagi",
      "Baffan",
      "Bakochi",
      "Bakoshi",
      "Bakwai",
      "Bambafu",
      "Bani Zumbu",
      "Bawugi",
      "Bazabalmo",
      "Beji",
      "Bishe Kashi",
      "Bitagi",
      "Bodinga",
      "Bokota",
      "Bonko Salwaka",
      "Chafu",
      "Chega",
      "Cikogi",
      "Cuwankumin",
      "Daja",
      "Danpangi",
      "Danshe",
      "Dapangi",
      "Doka",
      "Donko",
      "Edam",
      "Edan Mallam",
      "Edogi",
      "Ekwagi",
      "Estagi",
      "Etsagi",
      "Faje",
      "Fala Tako",
      "Fala Tifi",
      "Fanga",
      "Fellagi",
      "Gatakum",
      "Gbogan",
      "Gungawa",
      "Gwaji",
      "Hayin Buhari",
      "Ibbi",
      "Indamushi",
      "Jibwangi",
      "Jikimba",
      "Jiya",
      "Kachi",
      "Kangon Mulo",
      "Kanti",
      "Kawatachi",
      "Kawo Faje",
      "Kawo mulo",
      "Kiji",
      "Kuda",
      "Kulho",
      "Kupa",
      "Kuso",
      "Kusoko",
      "Kwabu",
      "Kwaifawa",
      "Kwantu",
      "Kwatachi",
      "Kwati",
      "Kyangawa",
      "Labin Shamu",
      "Lafu",
      "Leaba Salkowa",
      "Lebba",
      "Likoro",
      "Mabima",
      "Madubandaji",
      "Magama Mulo",
      "Mai Azara",
      "Mai Azara Faje",
      "Maikade",
      "Majeme",
      "Makuleshi",
      "Manigi Kotare",
      "Mapayi Mulo",
      "Mararaban",
      "Mash,",
      "Mazakuka",
      "Mule",
      "Mulo Faje",
      "Nasarawa",
      "Nasarrawa Faje",
      "Nbokugi",
      "Pate",
      "Patiko",
      "Patiko Baki-Rafi",
      "Patiko U/Makera",
      "Pyi",
      "Rijoyogi",
      "Robu",
      "Ruga",
      "S/Garin Bisha",
      "S/Garin Bokosta",
      "S/Garin Yemi",
      "S/Maigodiya",
      "S/Mangara",
      "S/Mashigi I",
      "S/Mashigi II",
      "S/pegi",
      "S/Rijiya",
      "S/Sari Ubegi",
      "Sadugi",
      "Saho Rami",
      "Saikawa",
      "Salkawa",
      "Shafini",
      "Shakade",
      "T/Abu",
      "T/Abudu",
      "T/Ajiya",
      "T/Alh. Banjima",
      "T/Alhaji",
      "T/Aliyu",
      "T/Bakwai",
      "T/Dan Iya",
      "T/Danlando",
      "T/Dashi",
      "T/Dawa",
      "T/Gara",
      "T/Gero",
      "T/Gobirawa",
      "T/Gungawa",
      "T/Gyara",
      "T/Hassan",
      "T/Ibrahim",
      "T/Idirisu",
      "T/Jagbba",
      "T/Karo",
      "T/Lamba Biyu",
      "T/Liman",
      "T/Mabdu Jiya",
      "T/Magaji",
      "T/Magamata",
      "T/Mairiga",
      "T/Maisamale",
      "T/Miri",
      "T/Musa",
      "T/Raba Gardama",
      "T/Sabon Leaba",
      "T/Saidu Dule",
      "T/Sami",
      "T/Sammi",
      "T/Wansan",
      "T/Zabarma",
      "Talle",
      "Tung. Abba",
      "U/Dukkawa",
      "Ubegi",
      "Uddu",
      "Ung. Kodage",
      "Ung. Maidawa",
      "Ung. Sarki",
      "Wadata",
      "Yemi",
      "Zuguma Yari"
    ]
  },
  {
    state: "Niger",
    lga: "Mokwa",
    postal_codes: [
      "913103"
    ],
    streets: [
      "A. Aliyi",
      "A. Aliyu",
      "A. Ibrahim",
      "A. Moh. Haya",
      "Afugi",
      "Agatu",
      "Alh. Saidu",
      "Bade",
      "Banda",
      "Batagi",
      "Batangi",
      "Camp",
      "Cida Adua",
      "Cikangi",
      "Dakogi",
      "Dakungi",
      "Dalachi",
      "Denfa Kuso",
      "Dikko",
      "Edan",
      "Edolusa",
      "Edugi",
      "Egbagi",
      "Ekpagi",
      "Epa",
      "Esunginda",
      "Foti",
      "Fulani",
      "Ganamaru",
      "Gbatagi",
      "Gbogifu",
      "Gboto Alfarma",
      "Gudugi",
      "Gunduko",
      "Haruna Honad",
      "Ibba",
      "Irrigation",
      "Jangi",
      "Jebba",
      "Jedan Life",
      "Jiffu",
      "Kagowogi",
      "Kapataki",
      "Karogi",
      "Kodan",
      "Koshaba",
      "Koso Tsun",
      "Kpacita",
      "Kpaki",
      "Kpata Nku",
      "Kpetagi",
      "Kukpanti",
      "Kusoko Kota",
      "Labozhi",
      "Ladefu",
      "Lafiyagi",
      "Lafiyagi Ebigi",
      "Lafu",
      "Mahhanci",
      "Mai Saje",
      "Makatar S.",
      "Mamma Yagba",
      "Mamman Loko",
      "Mawogi",
      "Mureji",
      "Musa Giwa",
      "Mutari",
      "Muwo",
      "Ndafu",
      "Ndafu Hausawa",
      "Ndamaga",
      "Ndanawu",
      "Neieupa",
      "Nwogi",
      "Nyafu Olu",
      "P/Shaba Kolo",
      "Pati Zhiko",
      "Rabba Mokwa",
      "Rakun",
      "Sheshi Shaba 1",
      "Sheshi Shaba 2",
      "Takuma",
      "Tama Ai",
      "Tanapa",
      "Tatabu",
      "TEKpagi",
      "Tsafa",
      "Tswanle",
      "Tuna Hausawa",
      "Tunga",
      "Tyabo",
      "U/Hakimi",
      "Umaru",
      "Umaru M.",
      "Ungwar Dakari",
      "Usman Bukka Tusman Hakimin",
      "Wadat Uman",
      "Yahwa"
    ]
  },
  {
    state: "Niger",
    lga: "Mokwa",
    postal_codes: [
      "913104"
    ],
    streets: [
      "Alj. Maikumbo",
      "Arma",
      "Bado",
      "Bali",
      "Batagi",
      "Bia Agi Eyi",
      "Bijagi",
      "Bokani",
      "Bukka",
      "Cattle Ranch",
      "Dakpan",
      "Egangi",
      "Ekwa",
      "Ezhi",
      "Fadegi",
      "G/Mai Bitagi",
      "Gbajibo",
      "Gunjigi",
      "K/Bokun",
      "Kagogi",
      "Kalema",
      "Kaniyan",
      "Kpakiko",
      "Kudu",
      "Kumigi",
      "Lafiyagi",
      "Magun",
      "Maraba II",
      "Marraba",
      "Mile-One",
      "Mokwa",
      "Ndayako",
      "Ngpe Camp",
      "Saw Mill",
      "Shika",
      "T/Alh. Musa",
      "T/Jirgi Gari",
      "Tab Gidan I",
      "Tika",
      "Tswakwagi",
      "Tung Dukawa",
      "Tuntuntiko",
      "Wa Abim Azhi",
      "Yakede Fimaye",
      "Yalwa Zab"
    ]
  },
  {
    state: "Niger",
    lga: "Muyi",
    postal_codes: [
      "921103"
    ],
    streets: [
      "Angunu",
      "Beni",
      "Chibani",
      "Dandaudu",
      "Dangunu",
      "Daza",
      "Fuka",
      "G. Auta",
      "Gini",
      "Gwaderi",
      "Kabula",
      "Kazai",
      "Sarkin-Pawa",
      "Zaggaga"
    ]
  },
  {
    state: "Niger",
    lga: "Paikoro",
    postal_codes: [
      "920104"
    ],
    streets: [
      "Abolo",
      "Adunu",
      "Agwa",
      "Baani",
      "Beji",
      "Beni",
      "Bukpasi",
      "Chimbi",
      "Danda",
      "Egwa",
      "Feri",
      "Fiene",
      "G. Bahago",
      "G. Garuba",
      "G. Gejere",
      "G. Gwari",
      "Gakoro",
      "Gbajawi",
      "Gwato",
      "Ishau",
      "Jibi Gida",
      "Jpamako",
      "Kafinkoro",
      "Kakuri",
      "Kamarini",
      "Kapadna",
      "Kuchiribi",
      "Kuchis",
      "Kudere",
      "Kuka",
      "Kumin Gwa",
      "Kunukunu",
      "Kurshi",
      "Kutikwa",
      "Kwagana",
      "Kwakuau",
      "Kwatuti",
      "Miye",
      "Nabw",
      "Nanati",
      "New Angnanpa",
      "New Dakolo",
      "Pinai",
      "S. Gbusami",
      "Shapkere",
      "Shaudna",
      "T. Amale",
      "T. Dndu",
      "T. Samari"
    ]
  },
  {
    state: "Niger",
    lga: "Paikoro",
    postal_codes: [
      "920103"
    ],
    streets: [
      "Amini",
      "Baidna",
      "Bakajiba",
      "Bambe",
      "Buti",
      "Chapa",
      "Chawagi",
      "Chawnara",
      "Chefe",
      "Damago",
      "Damawopon",
      "Dankele",
      "Danu",
      "Dogon Ruma",
      "Dugba",
      "Eloigi",
      "Essan",
      "Farindoki",
      "Fenaleta",
      "Fide",
      "For a",
      "Gangare",
      "Gbam",
      "Gbansegodan",
      "Gbeite",
      "Gbodna",
      "Gemi",
      "Guada",
      "Gugo",
      "Guto",
      "Gwali",
      "Gwam",
      "Gwara",
      "Gwari",
      "I. Komo",
      "Isan",
      "Isari",
      "Jatau",
      "Jatayi",
      "Jedna",
      "Jere",
      "Jinboi",
      "Kaikuta",
      "Knatu",
      "Kuchisara",
      "Kwachi",
      "Kwakuti",
      "Kwanpi",
      "Laitapi",
      "Latuto",
      "Lukochi",
      "Lukopi",
      "M. Yaro",
      "Mikweji",
      "Mkuchi",
      "Mugi",
      "Mukapa",
      "Muye",
      "Nago",
      "Nagopita",
      "Ndayma",
      "Nubipe",
      "Nusupi",
      "Paiko",
      "Panshe",
      "Peta",
      "Pisiyingbo",
      "Raboji",
      "Ratati",
      "S. Gwari",
      "Sabo Gida",
      "Sala",
      "Sapai",
      "Seita",
      "Sesita",
      "Shai",
      "T/Mago",
      "T/mallam",
      "Takumpara",
      "Tanu",
      "Tau",
      "Tutungo",
      "Wabe",
      "Yida",
      "Zaje",
      "Zuru"
    ]
  },
  {
    state: "Niger",
    lga: "Rafi",
    postal_codes: [
      "922102"
    ],
    streets: [
      "Abidi",
      "Ajimi",
      "Akusu",
      "G. Majaman",
      "Garungabas",
      "Guna",
      "Gunugu",
      "Guria",
      "Gushi",
      "Jangaru",
      "Jimawa",
      "Kato",
      "Kundu",
      "Kwange",
      "Lelemu",
      "Pangu",
      "Sheta",
      "T. Maijaki",
      "T. Mauzu",
      "Ushama",
      "Yakila"
    ]
  },
  {
    state: "Niger",
    lga: "Rafi",
    postal_codes: [
      "922103"
    ],
    streets: [
      "G.Abaki",
      "Afilamaza",
      "Bakura",
      "Barkin Koci",
      "Bisama",
      "Bisura",
      "Canye",
      "D. Mainono",
      "Dasa",
      "G. B. Wakili",
      "G. Bagugu",
      "G. Baji",
      "G. Bidawa",
      "G. Bwabiyu",
      "G. Dangana",
      "G. Dankanu",
      "G. Gajere",
      "G. Haruna",
      "G. Kadaku",
      "G. Koko",
      "G. Maidoka",
      "G. Maidugu",
      "G. Maima",
      "G. Myau",
      "G. Sualia",
      "G. Tawai",
      "G. Telu",
      "G. Ukuru",
      "G. W. Mmaturu",
      "G. Wagari",
      "G.. S. usama",
      "G.Danjuma",
      "G.Dogonkagari",
      "G.Gamahemari",
      "G.Jibomakeri",
      "Gidigori",
      "Godere",
      "Jakiri",
      "K. Kano",
      "Karaku",
      "Kashuwa",
      "Keke",
      "Kofanpawa",
      "Kugu",
      "Kukoki",
      "Kusheriki",
      "Masuku",
      "Moogo",
      "S. Gida",
      "S. ukusu",
      "Sambuga",
      "Shamuyambu",
      "T. Bako",
      "Tukunguna",
      "U. Hamza",
      "U. Sani",
      "U. Toro",
      "Ufwaka",
      "Ukushe",
      "Ukusu",
      "Uregi",
      "Ushama",
      "Zari"
    ]
  },
  {
    state: "Niger",
    lga: "Rafi",
    postal_codes: [
      "922104"
    ],
    streets: [
      "Dan-Gwasa",
      "Dogonfili",
      "G. Auta",
      "G. Biyuboki",
      "G. Dangaladima",
      "G. Dassa",
      "G. Galadima",
      "G. Jatau",
      "G. Kalia",
      "G. Kuyambana",
      "G. Maiduku",
      "G. Nakada",
      "G. Sarkinoma",
      "G.Masira",
      "G.Wusheynu",
      "Gabi",
      "Ganye",
      "Kwongoma",
      "Maikujeri",
      "Mangoro",
      "Pandogori",
      "Ringa",
      "T. Makeri",
      "Uranciki",
      "Ussiba"
    ]
  },
  {
    state: "Niger",
    lga: "Rafi",
    postal_codes: [
      "922101"
    ],
    streets: [
      "Agwai",
      "Ankawa",
      "B. Gona",
      "Bangu",
      "Biito",
      "D. Padama",
      "Dada",
      "G. Abashi",
      "G. Angu",
      "G. Barau",
      "G. Danbiki",
      "G. Dangama",
      "G. Dangoru",
      "G. Danjuma",
      "G. Dijimakert",
      "G. Jada",
      "G. Katina",
      "G. Kushama",
      "G. Maiganga",
      "G. Maikangara",
      "G. Manzo",
      "G. Tanko",
      "G. Wakayi",
      "G. Wani",
      "G. Zubdomgi",
      "Gende",
      "Gini",
      "Gisisi",
      "Godora",
      "Gulangi",
      "Gunugu",
      "Halatayi",
      "Indaki",
      "Inga",
      "Inga Gari",
      "Jambaka",
      "Jiro",
      "K. Madaka",
      "Kagara",
      "Kakuri",
      "Katako",
      "Kuru",
      "Kwana",
      "Luaga",
      "Machinanugu",
      "Madagwa",
      "Mahanga",
      "Natsina",
      "Rubo",
      "Rubu",
      "Sabon Gari",
      "Samboro",
      "Sufawa",
      "T. Ceshi",
      "T. Duste",
      "Tegina",
      "Tunma",
      "U. Alhaji",
      "U. Uban-Dawaki",
      "U.Butsi",
      "Ugu",
      "Ussa",
      "Wayan",
      "Yalwa"
    ]
  },
  {
    state: "Niger",
    lga: "Shiroro",
    postal_codes: [
      "921102"
    ],
    streets: [
      "Abaku",
      "Agumi",
      "Agwanggi",
      "Aiwa",
      "Akwaki",
      "Aleji",
      "Allawa",
      "Ayaba",
      "Bassa",
      "Batako",
      "Berago",
      "Bikwo",
      "Burwayi",
      "Chinwanya",
      "Chiwayu",
      "Chukuba",
      "Daggan",
      "Dami Dami",
      "Danumi",
      "Dogwashi",
      "Durni",
      "Ealali",
      "Erena",
      "Falele",
      "G. Sarkin",
      "G. Baguda",
      "G. Bako",
      "G. Galadima",
      "G. Idi",
      "G. Kama",
      "G. Kogo",
      "G. Maaji",
      "G. Maikomo",
      "G. Maimo",
      "G. Sarki",
      "G. Umaru",
      "G. Usisi",
      "G. Zamfara",
      "Godogodo",
      "Guadguri",
      "Gudo",
      "Gurmana",
      "Gwagwaulu",
      "Gwama",
      "Gwassa",
      "Ibunu",
      "Jabki",
      "Jangara",
      "K. Doma",
      "K. pada",
      "K/ Gurumai",
      "Kabagu",
      "Kalagai",
      "Kalia",
      "Kambari",
      "Karki",
      "Kasuman Kwaki",
      "Kawo",
      "Kazuma",
      "Kpakari",
      "Kuchid",
      "Kudodo",
      "Kukoki",
      "Kundimdna",
      "Kurebe",
      "Kurebi",
      "Kurusu",
      "Kushaka",
      "Kwaiki",
      "Kwaiko",
      "Laban",
      "Ladmana",
      "Lugga",
      "Lukupe",
      "Maganda",
      "Makera",
      "Mangwai",
      "Manta",
      "Mokuri",
      "Musuku",
      "Nakinde",
      "Numa",
      "Roro",
      "S. Gari",
      "Safari",
      "Shafi",
      "Sunnayu",
      "T. Garba",
      "T. Gora",
      "Tambaji",
      "Tatu",
      "U. Chirau",
      "Zangono"
    ]
  },
  {
    state: "Niger",
    lga: "Shiroro",
    postal_codes: [
      "921101"
    ],
    streets: [
      "Daboye",
      "A. Kolo",
      "Abera",
      "Adnami",
      "Agwagwa",
      "Aje",
      "Amuku",
      "Apomi",
      "Asha",
      "Awolo",
      "Badampa",
      "Bagnape",
      "Baguna",
      "Baku",
      "Bakuchi",
      "Bangajiya",
      "Bawa",
      "Bawaki",
      "Bayko",
      "Bushimi",
      "Cachala",
      "Chapai",
      "Chik Wale",
      "Chimbi",
      "D. Kofa",
      "Demi",
      "Dnalepe",
      "Dnawi",
      "Dugo",
      "Dumi",
      "Ebba",
      "Egba",
      "G. Gonday",
      "G. Akawu",
      "G. Alugoy",
      "G. Baroe",
      "G. Basakuri",
      "G. Dalawi",
      "G. Dibata",
      "G. Galadima",
      "G. Gazoma",
      "G. Guwa",
      "G. Jiko",
      "G. Kabori",
      "G. Kurumbe",
      "G. Kwabaita",
      "G. Kwato",
      "G. Laydna",
      "G. Madaki",
      "G. Mayo",
      "G. Musa",
      "G. Mutundaya",
      "G. Pinayi",
      "G. Sama",
      "G. Sugbi",
      "G. Sule",
      "G. Tapi",
      "G. Tuguru",
      "G. Tukwo",
      "G. Wakili",
      "G. Wambai",
      "G. Yarmasama",
      "G. Zar",
      "G. Zarumai",
      "G. Zarumaji",
      "G.Bakai",
      "G.Barga",
      "G.Karba",
      "Gbakopoi",
      "Gijiwa",
      "Gilwa",
      "Gunu",
      "Gurusu",
      "Gusoro",
      "Gwada",
      "Gwadna",
      "Gwarame",
      "Igu",
      "Ikanpini",
      "Ikwa",
      "Jataye",
      "Kafa",
      "Kakuru",
      "Kamache",
      "Kamari",
      "Kami",
      "Kapana",
      "Katipe",
      "Kato",
      "Kongo",
      "Kperi",
      "Kubi",
      "Kuchehuru",
      "Kuchi",
      "Kudami",
      "Kudodna",
      "Kufe",
      "Kukuwari",
      "Kulumi",
      "Kuna",
      "Kuno",
      "Kurmi",
      "Kushayi",
      "Kushi",
      "Kuta",
      "Kutitibi",
      "Kwamie",
      "Kwochi",
      "Lappa",
      "Lowa",
      "Lukuma",
      "Lukumbasa",
      "Luma",
      "Magayeba",
      "Maiganga",
      "Maikakaki",
      "Makama",
      "N. Gurusupe",
      "Nabi",
      "Nako",
      "Naza",
      "Nungbai",
      "Obaba",
      "Piwa",
      "Rafin Kuta",
      "Rowo",
      "Sabongida",
      "Sakwata",
      "Shaga",
      "Shakada",
      "Shakwati",
      "She",
      "Shinoro",
      "Shiri",
      "Sumaila",
      "T-Dama",
      "T. Sawadna",
      "T. Wakili",
      "Tagnari",
      "Tankita",
      "Taya",
      "Tepai",
      "Twalayi",
      "U. Agmay",
      "U. Kwaipe",
      "U. Kwase",
      "Ubandoma",
      "Ugba",
      "Yadna",
      "Yanuako",
      "Zuba"
    ]
  },
  {
    state: "Niger",
    lga: "Suleja",
    postal_codes: [
      "910101"
    ],
    streets: [
      "Apia",
      "Buru",
      "Burum",
      "Bwoi",
      "Chimbi",
      "Chizako",
      "Dachine",
      "Dwakoro",
      "Gauraka",
      "Gupena",
      "Gusun",
      "Ibo",
      "Ikume",
      "Jigbodo",
      "Kopu",
      "Kuchin Pwele",
      "Kutudibi",
      "Kwalada",
      "Kwamba",
      "Kwankashe",
      "Lafu",
      "Madalla",
      "Madugu",
      "Maje",
      "Muran",
      "Nabulic",
      "Numewa",
      "Padawa",
      "Rafin Kaffi",
      "Shingere",
      "Suleja",
      "Tunga Gwuntu",
      "Yagun",
      "Yaldna",
      "Zahehna"
    ]
  },
  {
    state: "Niger",
    lga: "Tapa",
    postal_codes: [
      "910103"
    ],
    streets: [
      "Dogon-Kurmi",
      "Garam",
      "Ija",
      "Iku",
      "Jakoro",
      "New Bwari",
      "Wuse",
      "Zuma"
    ]
  },
  {
    state: "Niger",
    lga: "Wushishi",
    postal_codes: [
      "922107"
    ],
    streets: [
      "Dagbaiko",
      "Akare",
      "Alkollko",
      "Ashishi",
      "Bada Mai Tulu",
      "Bankwagi",
      "Barwa",
      "Batan-Ndaba",
      "Bayan_Gayi",
      "Begi",
      "Bumigi",
      "Butuyi",
      "Buzu",
      "Cheji",
      "Dabbo",
      "Dabiti Woro",
      "Dankumagi",
      "Dogan Ruwa",
      "Dukusakun",
      "Dunyutugi",
      "Emi-Shiru",
      "Emiworo",
      "Enagi",
      "Erina",
      "Fugagi",
      "Gadan Merke",
      "Gboyagi",
      "Gekun",
      "Gidan Pangu Ndac",
      "Gidan Pangu Toko",
      "Gidan-Pangu",
      "Girin",
      "Gudi",
      "Gwasakun",
      "Indiga",
      "Jankwata",
      "Kacha",
      "Kado",
      "Kalakala",
      "Kaliko",
      "Kanankogi",
      "Kanfanin Kirya",
      "Kankara",
      "Kanko",
      "Kantin Kwari Hausawa",
      "Kanwa",
      "Katuna",
      "Kutai",
      "Kutunku",
      "Kutunkwaci",
      "Kwankwagi",
      "Kwaragi",
      "Kwata Chedu",
      "Liala Hausawa",
      "Lokjogoma",
      "Madegi",
      "Makera",
      "Makusudi",
      "Matajiya",
      "Mato",
      "Nadasako",
      "Naganu",
      "Nda-Ganshi",
      "Nda-Sara",
      "Nda-Shanko",
      "Ndace-Mamman",
      "Ndace-Shanko",
      "Ndaka-Gisau",
      "Pakara Gari",
      "Pakara Tasha",
      "Pasa",
      "Sabongari",
      "Saidan",
      "Saminaku",
      "Sancigi",
      "Shaku",
      "Tashan Dirigi Agwa",
      "Tsogi",
      "Tundun Alumu",
      "Tung. Kano",
      "Tunga",
      "Tunkunji",
      "Un. Sarkin Baka",
      "Ung. Madaki B",
      "Ung. Alkali",
      "Ung. Anarwa",
      "Ung. Barawa A",
      "Ung. Barawa B",
      "Ung. Madaki A",
      "Ung. Maje",
      "Ung. Makeri",
      "Ung. Mallam Lawal",
      "Ung. Pangu",
      "Ung. Rimi",
      "Ung. Tukura",
      "Ung. Tura",
      "Ung. Undako",
      "Ushiba",
      "Utare",
      "Wodata Hausawa",
      "Wushishi",
      "Yakaji",
      "Yalwa",
      "Yamigi",
      "Zargin Hausawa"
    ]
  },
  {
    state: "Plateau",
    lga: "Barkin Ladi",
    postal_codes: [
      "931104"
    ],
    streets: [
      "Dafiyona",
      "Ndina Gura",
      "Ndina Rankassa",
      "Nding",
      "Nwok",
      "Rafan",
      "Rite",
      "Tafan"
    ]
  },
  {
    state: "Plateau",
    lga: "Barkin Ladi",
    postal_codes: [
      "931105"
    ],
    streets: [
      "Fo",
      "Kamang",
      "Kapwen",
      "Kapwis",
      "Ket",
      "Newo",
      "Nofok",
      "Rarung",
      "Rung",
      "Sho",
      "Zabot"
    ]
  },
  {
    state: "Plateau",
    lga: "Barkin Ladi",
    postal_codes: [
      "931102"
    ],
    streets: [
      "Exland",
      "Gindan-Akwati",
      "Kakuruk",
      "Kurra-Falls",
      "Kuzen",
      "Ruku",
      "Tenti Baba",
      "Zakerek"
    ]
  },
  {
    state: "Plateau",
    lga: "Barkin Ladi",
    postal_codes: [
      "931103"
    ],
    streets: [
      "Ban",
      "Chit",
      "Kpang",
      "Pomol",
      "Tagbam",
      "Tapo",
      "Tatu"
    ]
  },
  {
    state: "Plateau",
    lga: "Jos East",
    postal_codes: [
      "930106"
    ],
    streets: [
      "Adabok",
      "Awari",
      "Faraka",
      "Farin Yashi",
      "Foda Fobur",
      "Fogom",
      "Fulani",
      "Kerker",
      "Kwang \u2018A",
      "Laminga",
      "Nabatong",
      "Rizak",
      "Sabon Gari",
      "Woda",
      "Zarrazong"
    ]
  },
  {
    state: "Plateau",
    lga: "Jos East",
    postal_codes: [
      "930107"
    ],
    streets: [
      "Doss",
      "Fadan Fursum",
      "Foro Jarawa",
      "Fulanin Kabba",
      "Fusan Jarawa",
      "Gingin Karra",
      "Hardo Bello",
      "Hardp Rusa",
      "Hausawan Fusaa",
      "Hausawan Gora",
      "Kwanga",
      "Mai Ido Taro",
      "Maijuju",
      "Nakwon foron",
      "Naton Doss",
      "Niji",
      "Nitseng",
      "Tere",
      "Ungwan Awang"
    ]
  },
  {
    state: "Plateau",
    lga: "Jos East",
    postal_codes: [
      "930109"
    ],
    streets: [
      "Angwara",
      "Ardo Adamu",
      "Ardo Halilu",
      "Danehe",
      "Dankurma",
      "Duze",
      "Fadamdabo",
      "Federe Tudu",
      "Fefur",
      "Feram",
      "Fries",
      "Gurgu",
      "Gwadong",
      "Gwaji",
      "Jail",
      "Kasuwan Dada",
      "Lamingle",
      "Layarda",
      "Mu,un",
      "Nashanana",
      "Nuku",
      "Pa",
      "Rando",
      "Seradang Isafi",
      "Sjibiri",
      "Tudun Baro",
      "Zangam"
    ]
  },
  {
    state: "Plateau",
    lga: "Jos East",
    postal_codes: [
      "930108"
    ],
    streets: [
      "Chele",
      "Dabo",
      "Dayong",
      "Fefur",
      "Fesumuijng",
      "Fesumuing",
      "Fulani",
      "Gwashe",
      "Lurbi",
      "Sako",
      "Yelwa",
      "Zakin"
    ]
  },
  {
    state: "Plateau",
    lga: "Jos North",
    postal_codes: [
      "930105"
    ],
    streets: [
      "Babale",
      "Dong",
      "Fudawa",
      "Furaka",
      "Gwafan",
      "Gwash",
      "Jos Jarawa",
      "Kabong",
      "Larantos",
      "Nabgar",
      "Nabor",
      "Nagohom",
      "Naraguta",
      "Nassarawa A",
      "Nupkis",
      "Rigiza",
      "Rusau",
      "T/Wada",
      "Targwong",
      "Zakaliyo",
      "Zangam",
      "Zangan"
    ]
  },
  {
    state: "Plateau",
    lga: "Jos South",
    postal_codes: [
      "930101"
    ],
    streets: [
      "Anguldi",
      "Bek",
      "Challang",
      "Cham",
      "Chuel",
      "Dadop",
      "Dadura",
      "Dahwol",
      "Dahwol N\u2019tong",
      "Dahwol Vvorok",
      "Dahwol-Dangwong",
      "Dati",
      "Dayah",
      "Diye-Du",
      "Dogo Na-Hauwa",
      "Dorowa Gindin Dutse",
      "Fwapwa",
      "Giring",
      "Got",
      "Hwolshe",
      "Kabong",
      "Kazong",
      "Kufang",
      "Kugiya",
      "Kwang",
      "Kwata",
      "Madu",
      "Mazaram",
      "Rabin Rahol",
      "Rahwol Kanag",
      "Rashonong",
      "Rawarak",
      "Rogatak",
      "Sabwak",
      "Shen",
      "T/Wada",
      "Timtim",
      "Viafyang",
      "Vyara",
      "Wawan",
      "Zawan",
      "Zek",
      "Zok"
    ]
  },
  {
    state: "Plateau",
    lga: "Jos South",
    postal_codes: [
      "930104"
    ],
    streets: [
      "Cafeng",
      "Gero",
      "Got",
      "Gura-Lando",
      "Gura-Riyom",
      "Kaxong",
      "Nyango",
      "Rafin Bauna",
      "Ran Gyel",
      "Rankyeng",
      "Ranta",
      "Rasot",
      "S/Gidan Ramar",
      "Tahel",
      "Takum",
      "Tanchol",
      "Yelwa"
    ]
  },
  {
    state: "Plateau",
    lga: "Jos South",
    postal_codes: [
      "930102"
    ],
    streets: [
      "Bakuanvwei",
      "Conservation",
      "Dahwul-Wat",
      "Daken",
      "Dancho-Kosho",
      "Danchol",
      "Dankarang",
      "Dawol",
      "Dazek",
      "Gakok (H. Jenta)",
      "Gatsen",
      "Hwak",
      "Kanadap",
      "Kazong",
      "Kumbuna",
      "Kuntei",
      "Kushe",
      "Ohol",
      "Police Staff College",
      "Sabon Pegi",
      "School",
      "Shwan",
      "Vwei",
      "Wat",
      "Zankong Soil"
    ]
  },
  {
    state: "Plateau",
    lga: "Jos South",
    postal_codes: [
      "930103"
    ],
    streets: [
      "Barikin Turu",
      "Changwi Tawo",
      "Chugwi",
      "Dagai",
      "Daggshet",
      "Danchugwi",
      "Dandyes",
      "Fwil Vwang Kogot",
      "Gott",
      "Hwen",
      "Kaduna Vom",
      "Kogom",
      "Lo Ngeng",
      "Lo-Kun",
      "Rawuk",
      "Tunu Gozok",
      "Tura Chwe",
      "Turu Gweh",
      "Turu Lah"
    ]
  },
  {
    state: "Plateau",
    lga: "Kanam",
    postal_codes: [
      "942101"
    ],
    streets: [
      "Bagyar",
      "Bandiri",
      "Bankilong",
      "Basson",
      "Bwalangyip",
      "Dangi Town",
      "Gar-Duam",
      "Gumshir",
      "Guzuk",
      "Gwomgwom",
      "Jahun",
      "Kagyyal",
      "Kass",
      "Kunkyam",
      "Kwalkai",
      "Kyankurum",
      "Mabr",
      "Namaran",
      "Nan-Gar",
      "Yipmong",
      "Yugur"
    ]
  },
  {
    state: "Plateau",
    lga: "Kanam",
    postal_codes: [
      "942103"
    ],
    streets: [
      "Bayar",
      "Dadda",
      "Garga Mban",
      "Garga-Kufai",
      "Gyangyang-Garga",
      "Kukawa",
      "Kyansar",
      "Kyaram",
      "Munbutbo",
      "Yalwa"
    ]
  },
  {
    state: "Plateau",
    lga: "Kanam",
    postal_codes: [
      "942102"
    ],
    streets: [
      "Dal",
      "Dugub",
      "Gagdi",
      "Gidgid",
      "Gilong",
      "Gwarong",
      "Gyangyang",
      "Kam",
      "Mbat",
      "Mun",
      "Mun-Galamkya",
      "Sallaman Kanam",
      "Zakkam"
    ]
  },
  {
    state: "Plateau",
    lga: "Kanam",
    postal_codes: [
      "942104"
    ],
    streets: [
      "Bawas",
      "Bribyang",
      "Ganjuwa",
      "Jarmai",
      "Jarmai Hausawa",
      "Jom",
      "Kantana",
      "Takwar",
      "Takzul",
      "Tukur",
      "Tunga",
      "Wakkat-Mulas",
      "Yanla (Wan)"
    ]
  },
  {
    state: "Plateau",
    lga: "Kanke",
    postal_codes: [
      "933109"
    ],
    streets: [
      "Ampang",
      "Dungung",
      "Goktok",
      "Kadang",
      "Kuwang Kaler",
      "Langshi",
      "Lerpye",
      "Leshim Mwel",
      "Munok",
      "Shaktu",
      "Sharam"
    ]
  },
  {
    state: "Plateau",
    lga: "Kanke",
    postal_codes: [
      "933110"
    ],
    streets: [
      "Amper",
      "Chika",
      "Goltan",
      "Gwamlar",
      "Jewang Jwat",
      "Jimi",
      "Kalin",
      "Lawatang Gugur",
      "Lepgel",
      "Leptar",
      "Lepter Gugur",
      "Nefur Mep",
      "Neran",
      "Pibwir",
      "Rong",
      "Sebri",
      "Shiwer",
      "Tor",
      "Warang",
      "Wekkop Leng",
      "Zangsan"
    ]
  },
  {
    state: "Plateau",
    lga: "Kanke",
    postal_codes: [
      "933107"
    ],
    streets: [
      "Chiroma",
      "Galadima Tollong",
      "Garram",
      "Goilong Lapiek",
      "Gollong Dangkem",
      "Gollong Forkong",
      "Golong Tollong",
      "Gontingkal",
      "Kangmun",
      "Madaki Dangkem",
      "Madaki Nyayik"
    ]
  },
  {
    state: "Plateau",
    lga: "Kanke",
    postal_codes: [
      "933108"
    ],
    streets: [
      "Bolkon",
      "Dawaki",
      "Gamadaji",
      "Gyangyang",
      "Kabwir",
      "Kudus",
      "Lur",
      "Pada",
      "Rang",
      "Tasha",
      "Teng",
      "Tuwan"
    ]
  },
  {
    state: "Plateau",
    lga: "Kanke",
    postal_codes: [
      "933111"
    ],
    streets: [
      "Dok",
      "Ewer"
    ]
  },
  {
    state: "Plateau",
    lga: "Kanke",
    postal_codes: [
      "933112"
    ],
    streets: [
      "Basunsunwang",
      "Chiroma-Kwabzak",
      "Dambi",
      "Galdima-Kwabzak",
      "Killing",
      "Longwap",
      "Madakin Kwabzak",
      "Mungue",
      "Mungyim",
      "Puyam",
      "Tangle"
    ]
  },
  {
    state: "Plateau",
    lga: "Langtang North",
    postal_codes: [
      "941112"
    ],
    streets: [
      "Bangkur",
      "Biller",
      "Chikwak",
      "Dabur",
      "Dangre",
      "Fillap",
      "Kankur",
      "Kensong",
      "Kpadiar",
      "Kumkwam",
      "Kwampe",
      "Laka",
      "Limum",
      "Lohmak",
      "Luwki",
      "Miyam-Shiko",
      "Myam",
      "Nachang",
      "Nyapkai",
      "Pagwam",
      "Pakuk",
      "Pang-myer",
      "Reak",
      "Sabon \u2013 Layi",
      "Shiyik",
      "Tippang",
      "Tiuam",
      "Tunkun",
      "Wacha",
      "Zambau-Bwarat",
      "Zambau-Diyan"
    ]
  },
  {
    state: "Plateau",
    lga: "Langtang North",
    postal_codes: [
      "941102"
    ],
    streets: [
      "Ang. Chiroma",
      "Ang. Galadima",
      "Dabgyil",
      "Danbur",
      "Dibbar",
      "Fujul",
      "Funyallany",
      "Gabong",
      "Gantang",
      "Igbar",
      "Jwakber",
      "Kukwar",
      "Kullok",
      "Kumkaka",
      "Kumkwar",
      "Kwallak",
      "Langan",
      "Langbap",
      "Pang",
      "Panmyam",
      "Wallyat",
      "Waroh",
      "Warrang",
      "Zambaraki"
    ]
  },
  {
    state: "Plateau",
    lga: "Langtang North",
    postal_codes: [
      "941101"
    ],
    streets: [
      "Ang. Pada",
      "Bali",
      "Bankun",
      "Bapkwai",
      "Batkilang",
      "Danga",
      "Danglong",
      "Dingjor",
      "Durgu",
      "Gazaam",
      "Gian \u2013 Gazadima",
      "Gwandamung",
      "Jidadi",
      "Kalapi",
      "Kandim",
      "Kangtang",
      "Kongnkog",
      "Kuffen",
      "Kukwar",
      "Kuyim",
      "Lazhan",
      "Lipchok",
      "Lop",
      "Mabe",
      "Mankot",
      "Mantamtam",
      "Mban",
      "Nassarawa",
      "Ngura",
      "Ngwak",
      "Nowar",
      "Nwur",
      "Nyattang",
      "Nyer",
      "Nyer \u2013 Jarak",
      "Nyer \u2013 Ponzhi",
      "Padur",
      "Pajat",
      "Pangna",
      "Phache",
      "Pock",
      "Pyar",
      "Rimi",
      "Sabon \u2013 Layi",
      "Shiber",
      "Shifor",
      "Shikal",
      "Shishiri",
      "Tabat",
      "Tahfa",
      "Talbul",
      "Taroh",
      "Tongtong",
      "Yal",
      "Zambur",
      "Zamchan",
      "Zamkumkum",
      "Zanko",
      "Zanzat",
      "Zhantani"
    ]
  },
  {
    state: "Plateau",
    lga: "Langtang North",
    postal_codes: [
      "941103"
    ],
    streets: [
      "Angwan \u2013 gani",
      "Angwan Marafa",
      "Angwan Yari",
      "Binding",
      "Dangyil",
      "Ganjglang",
      "Gindim",
      "Gunnunu",
      "Kaplak",
      "Kurgwan",
      "Kynjit",
      "Laka",
      "Lawur",
      "Mai Bangyel",
      "Pil",
      "Pishe",
      "Yakot",
      "Zamadede",
      "Zamgwar"
    ]
  },
  {
    state: "Plateau",
    lga: "Mangu Zip",
    postal_codes: [
      "932103"
    ],
    streets: [
      "Chanso",
      "Cinbun",
      "Janaret",
      "Kasuwan Ali"
    ]
  },
  {
    state: "Plateau",
    lga: "Mangu Zip",
    postal_codes: [
      "932108"
    ],
    streets: [
      "Kaper",
      "Katual",
      "Kundun",
      "Zuwahai"
    ]
  },
  {
    state: "Plateau",
    lga: "Mangu Zip",
    postal_codes: [
      "932107"
    ],
    streets: [
      "Ampang",
      "Sabon Kerang"
    ]
  },
  {
    state: "Plateau",
    lga: "Mangu Zip",
    postal_codes: [
      "932105"
    ],
    streets: [
      "Bwai",
      "Dari",
      "Kumbul"
    ]
  },
  {
    state: "Plateau",
    lga: "Mangu Zip",
    postal_codes: [
      "932102"
    ],
    streets: [
      "Babban Rinji",
      "Kadunun",
      "Langai"
    ]
  },
  {
    state: "Plateau",
    lga: "Mangu Zip",
    postal_codes: [
      "932101"
    ],
    streets: [
      "Bunga",
      "Chakfem",
      "Jipal",
      "Kantoma",
      "Mairana",
      "Mangu",
      "Mangu Halle",
      "Sabon Gari"
    ]
  },
  {
    state: "Plateau",
    lga: "Mangu Zip",
    postal_codes: [
      "932104"
    ],
    streets: [
      "Daika",
      "Kombul",
      "Kopal",
      "Poyam"
    ]
  },
  {
    state: "Plateau",
    lga: "Mangu Zip",
    postal_codes: [
      "932106"
    ],
    streets: [
      "Bwonpe",
      "Garkun",
      "Kambring",
      "Kopshir",
      "Puka",
      "Pushit",
      "Telengpat",
      "Vodni"
    ]
  },
  {
    state: "Plateau",
    lga: "Wase",
    postal_codes: [
      "942108"
    ],
    streets: [
      "Bashar",
      "Gaji Bashar",
      "Gingir",
      "Gudu",
      "Kanpani",
      "Madaci",
      "Nyalun",
      "Sabon-Layi",
      "Safiyo",
      "Yuli",
      "Zurak"
    ]
  },
  {
    state: "Plateau",
    lga: "Wase",
    postal_codes: [
      "942107"
    ],
    streets: [
      "Bakin-Rijiya",
      "Danshanya",
      "Dogon-Ruwa",
      "Garga",
      "Gimbi",
      "Glakwai",
      "Gwuman-Kogi",
      "Jauri",
      "Jigawan-Audu",
      "Kadarko",
      "Kumboug",
      "Mavo",
      "Pinou",
      "Ruwan Goggo",
      "Team",
      "Tsamiya"
    ]
  },
  {
    state: "Plateau",
    lga: "Wase",
    postal_codes: [
      "942106"
    ],
    streets: [
      "Anguwan-Clar",
      "Damau",
      "Gumshar",
      "Kuka",
      "Lamba",
      "Nakibulala",
      "Nassarawa",
      "Pako",
      "Salawai",
      "Talafiya",
      "Wase Tofa"
    ]
  },
  {
    state: "Plateau",
    lga: "Wase",
    postal_codes: [
      "942105"
    ],
    streets: [
      "Ang. Garkuwa",
      "Ang. Kuyambana",
      "Ang. Makaki",
      "Ang. Sayawa",
      "Angwan",
      "Rugan Jodi",
      "Zamburun"
    ]
  },
  {
    state: "Adamawa",
    lga: "Demsa",
    postal_codes: [
      "642109"
    ],
    streets: [
      "Bali",
      "Barinkin Jatau",
      "Bomni",
      "Bujin Kona",
      "Dakkli",
      "Dem",
      "Donwa I",
      "Donwa II",
      "Guri",
      "Kpankpai",
      "Kpasham",
      "Kwafara",
      "Tamshi",
      "Yagombali"
    ]
  },
  {
    state: "Adamawa",
    lga: "Demsa",
    postal_codes: [
      "642110"
    ],
    streets: [
      "Bajan Long",
      "Bamaro",
      "Bille",
      "Dakusung",
      "Dingle Dutse",
      "Ga-Fulani",
      "Gah belwa I",
      "Gah Belwa II",
      "Gansari",
      "Gorin Kasuwa",
      "Maizanshe",
      "Mayo Bandaru",
      "Ntorong",
      "Pishi",
      "Tere",
      "Waka apare",
      "Waka Tunga"
    ]
  },
  {
    state: "Adamawa",
    lga: "Demsa",
    postal_codes: [
      "642105"
    ],
    streets: [
      "Bange",
      "Borrong",
      "Borrong Habe",
      "Busso",
      "Dili",
      "Garan Loh",
      "Gosho",
      "Kunteri",
      "Lassale",
      "Linga",
      "Loh",
      "Mbumaa",
      "Morro",
      "Morro II",
      "Ngongolang",
      "Salabangha",
      "Takka",
      "Tikka Lafiya",
      "Tunga",
      "Uganda",
      "Wuro Swangu"
    ]
  },
  {
    state: "Adamawa",
    lga: "Demsa",
    postal_codes: [
      "642103"
    ],
    streets: [
      "Bwashi",
      "Dakanta",
      "Demsa New",
      "Demsa Old",
      "Dowaya",
      "Dwam",
      "Farai",
      "Gani Gaku",
      "Gindin Dutse",
      "Gorogbake",
      "Green Village",
      "Gwassala",
      "Hosere Bembal",
      "Kadomum",
      "Kawon",
      "Kindam",
      "Kokumto",
      "Kudiri",
      "Kunliro",
      "Kwale",
      "Kwayine",
      "Lanyaling",
      "Lupanga",
      "Maliki",
      "Mbukanga",
      "Moya Nyalibi",
      "Murgarang",
      "Nzuramta",
      "Pode",
      "Sabon Gari",
      "Wuro Laka",
      "Wuro Yero",
      "Zuran"
    ]
  },
  {
    state: "Adamawa",
    lga: "Demsa",
    postal_codes: [
      "642108"
    ],
    streets: [
      "Bolon",
      "Fara Baraune",
      "Gada Lawaru",
      "Janawuri",
      "Kedemure",
      "Lawaru",
      "Ngbekedewe",
      "Unguwan Tukur"
    ]
  },
  {
    state: "Adamawa",
    lga: "Demsa",
    postal_codes: [
      "642107"
    ],
    streets: [
      "Billachi",
      "Bungudo",
      "Byelanga",
      "Famtami",
      "Gamba",
      "Lassala",
      "Mbamburu",
      "Sabewa",
      "Salara",
      "Sondi",
      "Tswaban",
      "Wuro Munchi"
    ]
  },
  {
    state: "Adamawa",
    lga: "Demsa",
    postal_codes: [
      "642102"
    ],
    streets: [
      "Bajifang",
      "Bangun",
      "Chafan",
      "Garan-Mbula",
      "Guguri",
      "Kade",
      "Kpakmyagi",
      "Kulangilung",
      "Kulasala",
      "Labakuri",
      "Mbula Kuli",
      "Nzungwaling",
      "Shime",
      "Tahau",
      "Tahau Gula",
      "Tandakai",
      "Tassala",
      "Tsonbwang",
      "Tsware",
      "Uni-Lab"
    ]
  },
  {
    state: "Adamawa",
    lga: "Fufure",
    postal_codes: [
      "640108"
    ],
    streets: [
      "Babirwo",
      "Bagale",
      "Bngo",
      "Daware",
      "Digino Jubawo",
      "Digino Ngarawo",
      "Furo",
      "Hamdallah\u2019Holmawo\u2019Kadang",
      "Nyibire",
      "Pariya Hqtrs D",
      "Wuro-Yolde",
      "Yaungo"
    ]
  },
  {
    state: "Adamawa",
    lga: "Fufure",
    postal_codes: [
      "640104"
    ],
    streets: [
      "Bappawo",
      "Beli Chiuti",
      "Chigari",
      "Chikito",
      "Fema",
      "Filingo",
      "Gawi",
      "Gurin Town",
      "Hes-Beti",
      "Jammare",
      "Mbamga",
      "Muninga",
      "Pateri",
      "Perda",
      "Vamni",
      "Wuro-Yolde"
    ]
  },
  {
    state: "Adamawa",
    lga: "Fufure",
    postal_codes: [
      "640103"
    ],
    streets: [
      "Balachi Konchi",
      "Bilachi Bwatiye",
      "Chekeuro",
      "Dasin Abba Kumbo",
      "Farang",
      "Goshidang",
      "Kofa Gafade",
      "Kofa-Lamurde",
      "Litare",
      "Magdari",
      "Malabu",
      "Mbilla Malabu",
      "Mubako",
      "Nassarawo",
      "Teleuchi",
      "Wuro-Bokki",
      "Wuro-Kachalla",
      "Wuro-Ujiri"
    ]
  },
  {
    state: "Adamawa",
    lga: "Fufure",
    postal_codes: [
      "640106"
    ],
    streets: [
      "Boggare",
      "Budiyang",
      "Hegga Barudu",
      "Hirungo",
      "Kiri",
      "Mayo Mbulo",
      "Sirotore",
      "Watango Hqtrs",
      "Wuro-Sam"
    ]
  },
  {
    state: "Adamawa",
    lga: "Fufure",
    postal_codes: [
      "640109"
    ],
    streets: [
      "Bati",
      "Jili",
      "Koksupa",
      "Mboi",
      "Nyibango",
      "Ugi",
      "Wom-Jangi",
      "Wuro Jauro",
      "Yadim Kura DHQS"
    ]
  },
  {
    state: "Adamawa",
    lga: "Fufure",
    postal_codes: [
      "640107"
    ],
    streets: [
      "Chafajaule",
      "Dasin Bwatiye",
      "Dasin Hausa",
      "Dulo Bwatiye",
      "Dulo-Fulani",
      "Farang-Farang",
      "Fufore",
      "Ribadu",
      "Slomsi",
      "Wuro-Mallum"
    ]
  },
  {
    state: "Adamawa",
    lga: "Fufure",
    postal_codes: [
      "640105"
    ],
    streets: [
      "Bai",
      "Baraja",
      "Beti Giware",
      "Doaka Fulani",
      "Gagdi",
      "Guigwa",
      "Gurati",
      "Karlahi & DHQS",
      "Tali",
      "Toza"
    ]
  },
  {
    state: "Adamawa",
    lga: "Ganye",
    postal_codes: [
      "642115"
    ],
    streets: [
      "Anguwan Kuka",
      "Anguwan Waja",
      "Bagana",
      "Botoni",
      "Dabosino",
      "Dagumal",
      "Daingubi",
      "Dajubin",
      "Dakauro",
      "Dakemdu",
      "Daketi Keri",
      "Dakpukum bambi",
      "Dalanvau",
      "Dalepkin",
      "Dalkiname\u2019Daluya",
      "Damoka",
      "Dapellum",
      "Dataguba-Sani",
      "Dimoso",
      "Dinyabbi",
      "Dmkusum",
      "Ga Farang",
      "Gang Yigen Gaiga",
      "Gangaila",
      "Ganglomen",
      "Gangnuyika",
      "Gangtimeni",
      "Gangwoki",
      "Garaja Garuwa",
      "Gawakola",
      "Gayemjangba",
      "Goso",
      "Jamisu",
      "Juzengti",
      "Kineni",
      "Kokiwa",
      "Kong lata",
      "Kutu",
      "Lekwoshi",
      "Mallah",
      "Manti",
      "Nabantura",
      "Nadeu",
      "Najira",
      "Nasiti",
      "Naya",
      "Nolomi\u2019Nasa",
      "Sandoka",
      "Saugubi",
      "Tiduti",
      "Timkiti",
      "Timpukki (Fulani)",
      "Timpukki (Sanda)",
      "Timpukki (Umaru)",
      "Timtubi",
      "Timyemma",
      "Tingno Dutse",
      "Waduku",
      "Wame II",
      "Wowokki",
      "Yab van viti",
      "Yapashi",
      "Yemlaibu",
      "Zuggo"
    ]
  },
  {
    state: "Adamawa",
    lga: "Ganye",
    postal_codes: [
      "642116"
    ],
    streets: [
      "Balaifi",
      "Bandawa",
      "Bolere",
      "Botoni II",
      "Bunari",
      "Dabo Bara",
      "Dabtelum",
      "Daguma",
      "Dajabi Chamba",
      "Dakobben",
      "Dakom",
      "Dakuma",
      "Dakuna",
      "Dakuna tiba",
      "Dalam",
      "Dalebi Fulani",
      "Danubi",
      "Dapeon Vahu",
      "Darah",
      "Dat Mibu Gari",
      "Dattam Sama",
      "Dauti",
      "Dimkurma",
      "Dimkurma Fulani",
      "Dullum",
      "Dutsen Maka",
      "Gamgkobo",
      "Gangdiyi",
      "Gangkwah",
      "Gatanen",
      "Gudin",
      "Gurben Baure",
      "Gurum Pawo",
      "Gyakan",
      "Jangani gari",
      "Jangpan",
      "Jusan",
      "Kauya",
      "Kwah",
      "Lingbi",
      "Masah",
      "Mayo bewa",
      "Nasiti",
      "Nayabbo",
      "Nayah",
      "Ruwan Zafi",
      "Sabon",
      "Sadon Chamba",
      "Saman",
      "Samarun",
      "Sambem",
      "Sammeti gari",
      "Sangbang",
      "Sangotim",
      "Sanjetiti",
      "Sanjetum",
      "Santanen",
      "Santarum",
      "Sanzuseu Kiti",
      "Saudon Fulani",
      "Saukem",
      "Sitim",
      "Song",
      "Soppken",
      "Tarum",
      "Tiabuti",
      "Timbenkum",
      "Timbeurki",
      "Timpoma",
      "Timtubbi",
      "Timyela",
      "Tsayawa",
      "Wokji",
      "Yola Chabbal"
    ]
  },
  {
    state: "Adamawa",
    lga: "Ganye",
    postal_codes: [
      "642114"
    ],
    streets: [
      "Angawab Mammuye",
      "Bafio",
      "Bambe",
      "Banshe",
      "Bari Gajere",
      "Bari Gare",
      "Bibadu",
      "Dauto",
      "Dubwagun",
      "Foka",
      "Garamba",
      "Goh",
      "Gyawana",
      "Hoki",
      "Ibadan",
      "Jaggu",
      "Jalingo",
      "Jaudi",
      "Jauro Bello",
      "Jauro Idi",
      "Jawo Fulani Bantahi",
      "Jutingal",
      "Kowei",
      "Kubaje",
      "Labawa",
      "Leko",
      "Lugere",
      "Mapiadi",
      "Mbemum",
      "Nabon",
      "Nakomi",
      "Nassarawo (Yspachi)",
      "Natubi",
      "Nayiti Yelwa",
      "Ngbakowo",
      "Ngodogoron",
      "Ngurote Jokate",
      "Opalo",
      "Overseer",
      "Padimso",
      "Peshi Yika",
      "Pude",
      "Sabannah",
      "Sabon Layi",
      "Sakule",
      "Shemun",
      "Tingno Kogi",
      "Wadore (Jalingo)",
      "Wuro Baka",
      "Zekun"
    ]
  },
  {
    state: "Adamawa",
    lga: "Ganye",
    postal_codes: [
      "641111"
    ],
    streets: [
      "Arnadodebbo",
      "Batal (Chamba)",
      "Batal (Fulani)",
      "Biri (Wuro Hausa)",
      "Bwole",
      "Da\u2019age",
      "Dabadu",
      "Dabaku",
      "Dabgerum",
      "Dabulla",
      "Daburma",
      "Dadera",
      "Dago",
      "Daloo",
      "Dampiya",
      "Danjangla",
      "Dapellum",
      "Dataraa",
      "Desigba\u2019a",
      "Deuti",
      "Dissol",
      "Faragba",
      "Gamgaraso",
      "Gamgbanen",
      "Gamu",
      "Ganglumgorori",
      "Gangsanen",
      "Gangteme",
      "Gangtum Wuro",
      "Gangwoni",
      "Jagaba",
      "Jamisu",
      "Jijjiwa",
      "Ju\u2019kurum",
      "Ju\u2019sangum",
      "Juduisa",
      "Kamen",
      "Kass (Mumuyawa)",
      "Komyegga",
      "Kona Uku",
      "Luggere",
      "Mayo Kurdo",
      "Nabeng",
      "Naomi",
      "Nawai",
      "Naya",
      "Naya Pu\u2019ivan",
      "Sabere",
      "Sabere Karandang",
      "Sabon Layi",
      "Sahl Kano",
      "Sakkamidari",
      "Samaran",
      "Sambari",
      "Sanbum",
      "Sandokka",
      "Sankom",
      "Sanyikkmi",
      "Sugu",
      "Tapare Gangtum",
      "Tim Moni",
      "Tim Yenuma",
      "Timdesi",
      "Timdokkami",
      "Timkusum",
      "Timpki",
      "Timukum (Timpukum)",
      "Tit Yabumso",
      "Tunga (Kumsaran)",
      "Wukari",
      "Wuro Lemu",
      "Wuromodibbo",
      "Yalaki",
      "Yandomenbu",
      "Yem Kani bu",
      "Yem\u2019amalamu",
      "Yemdakkamenb",
      "Yemdimdo"
    ]
  },
  {
    state: "Adamawa",
    lga: "Ganye",
    postal_codes: [
      "641112"
    ],
    streets: [
      "Abuja",
      "Dabora",
      "Daguni",
      "Dasine",
      "Dasksam",
      "Dayiri",
      "Dayiri (Fulani)",
      "Dimgbara",
      "Gang Bannen",
      "Gang Jonen",
      "Gang Won",
      "Gangbeu-en Munmmniye",
      "Gangbuen",
      "Gangkoen",
      "Ganglaren",
      "Gangminomi",
      "Gayen imyema",
      "Jauro Saga",
      "Mallam Audi",
      "Nagboko",
      "Naya",
      "Nongvan",
      "Sabon Layi",
      "Sakkuwa",
      "Samari Ssebo",
      "Sandasini",
      "Sandoka",
      "Sangubi",
      "Sanjo Fulani",
      "Sanjubi",
      "Sankuran",
      "Sankurum",
      "Sanlala (Misan-Kut-ta)",
      "Sanyiri",
      "Sausiri",
      "Tasa",
      "Timdore (Fulani)",
      "Timyenmia"
    ]
  },
  {
    state: "Adamawa",
    lga: "Ganye",
    postal_codes: [
      "641113"
    ],
    streets: [
      "Alhamisa",
      "Balankaren",
      "Basule",
      "Burum",
      "Buweti",
      "Damema",
      "Dasuku",
      "Dawu",
      "Degorde",
      "Dinkokum",
      "Gamgmen",
      "Gang Duren",
      "Gang Gamen",
      "Gang Yaware",
      "Gang Yeun",
      "Gangbebbi",
      "Gangbiren",
      "Ganggoken",
      "Gangjairi",
      "Gangjomen",
      "Gangjuken",
      "Gangkero",
      "Ganglari",
      "Gangmuyal",
      "Gangpokken",
      "Gangsanen",
      "Gangtari",
      "Gangvan",
      "Gbanni",
      "Gbokkni",
      "Gbukni",
      "Gbunglung",
      "Ginti",
      "Jangpuli",
      "Jarandi",
      "Kaika",
      "Kakusum",
      "Karan",
      "Kemkusum",
      "Konage",
      "Kotolo",
      "Kubbi",
      "Kurumji",
      "Kusmji",
      "Labari",
      "Lamvan",
      "Lisabi",
      "Mago",
      "Muranin",
      "Nagana",
      "Nalomi",
      "Nashiri",
      "Nawaru",
      "Neksiri",
      "Ngurore-Yebbi",
      "Nwejjah",
      "Nyagang",
      "Nyemgpke",
      "Sabon Layi Lungu",
      "Sarkinyema",
      "Semendeunivan",
      "Sese",
      "Seuchi",
      "Shiga Daniyya",
      "Talading",
      "Timdingga",
      "Timkori",
      "Timyami"
    ]
  },
  {
    state: "Adamawa",
    lga: "Gombi",
    postal_codes: [
      "652101"
    ],
    streets: [
      "\u2018Kanesu\u2019Kangohobe",
      "Alhaji Buda",
      "Bada",
      "Banga",
      "Baru",
      "Boga",
      "Boma",
      "Dadware",
      "Dangwara",
      "Farma Anawa",
      "Ferumara",
      "Ga\u2019anda",
      "Gahumba",
      "Galga",
      "Gangrang",
      "Ganjare",
      "Gardama",
      "Garfite",
      "Hina",
      "Jula",
      "Kamsu",
      "Karkwane",
      "Kawunda",
      "Kojoli",
      "Koko",
      "Kwanta",
      "Njebjeba",
      "Palara",
      "Prakwanta",
      "Shime",
      "Ulfa",
      "Umdur",
      "Urshelima",
      "Vurwara",
      "Wambai",
      "Zangara",
      "Zangra",
      "Zanra"
    ]
  },
  {
    state: "Adamawa",
    lga: "Gombi",
    postal_codes: [
      "652109"
    ],
    streets: [
      "Babal Palsura",
      "Bala Ungi",
      "Balhona I",
      "Balhona II",
      "Bawa",
      "Bebe",
      "Bijibiji\u2019",
      "Blwhona",
      "Dangula Bijibiji",
      "Dangula Killba",
      "Demna",
      "Dongo",
      "Dzangwala Tasha Yusuf",
      "Futudan",
      "Ganji",
      "Gardama",
      "Garkida",
      "Gegeli",
      "Gir",
      "Girgithang",
      "Guyaku",
      "Hursada",
      "Hurunda",
      "Jau",
      "Jouk on John",
      "Kurara",
      "Kwalamba",
      "Kwari",
      "Lubu",
      "Mbewa",
      "Merja",
      "Ngina Kara",
      "Ngurore",
      "Parijo",
      "Pirfa",
      "Pirkasa",
      "Raba",
      "Shigane",
      "Sosai",
      "Tashan Yusufu",
      "Tofa",
      "Tsakesimta",
      "Vurgwi",
      "Wuyaku",
      "Zthzurzu"
    ]
  },
  {
    state: "Adamawa",
    lga: "Gombi",
    postal_codes: [
      "652108"
    ],
    streets: [
      "Alaji Buda",
      "Barma",
      "Barmishu",
      "Bokki",
      "Dahai",
      "Farmi Shi",
      "Ferumara",
      "Gada Mai Saje",
      "Gardama",
      "Garin Dadi",
      "Gombi",
      "Gulza",
      "Gural",
      "Jula Barni\u2019Kanguru Gun",
      "Kaudi Fulani",
      "Kaula\u2019",
      "Kawunda",
      "Kojoli",
      "Kurara Alh. Maijo",
      "Kwanan Kura",
      "Kwarwa",
      "Maraba Sangere",
      "Marja",
      "Mbilla",
      "Mijiwana",
      "Muchalla",
      "Sabon Gari",
      "Tawa",
      "Turba",
      "Walaw",
      "Wmbai",
      "Wugulsa",
      "Wulbara",
      "Wungara",
      "Wuro Pappa"
    ]
  },
  {
    state: "Adamawa",
    lga: "Gombi",
    postal_codes: [
      "652107"
    ],
    streets: [
      "Alanra",
      "Bafi",
      "Bala",
      "Bidel",
      "Bidim",
      "Dimaska",
      "Dingai",
      "Dini Fulani",
      "Dkungama",
      "Dungal",
      "Duwa",
      "Fotta",
      "Gabun",
      "Ganjing",
      "Gudu",
      "Hursama",
      "Hursea",
      "Jebral",
      "Jebre",
      "Joroboi",
      "Kandesum",
      "Kanjita",
      "Kilake",
      "Kilar",
      "Kiro",
      "Kwada",
      "Kwanta Korra",
      "Kwaran Gwashe",
      "Mboi",
      "Melbasi",
      "Ngalga",
      "Riji",
      "Sabon Gari",
      "Sama",
      "Shanapa",
      "Shime",
      "Sokra",
      "Talire",
      "Tangda",
      "Tawasu",
      "Tunu",
      "Unguwan Nene",
      "Wamdituru",
      "Wammirote",
      "Wojoli",
      "Yamthiar",
      "Yang",
      "Zugru"
    ]
  },
  {
    state: "Adamawa",
    lga: "Guyuk",
    postal_codes: [
      "643110"
    ],
    streets: [
      "Banjiram",
      "Dakiti",
      "Dumburi Fulani",
      "Gadajuga",
      "Gargijik",
      "Gimakurje",
      "Gugu",
      "Gunda",
      "Jabi",
      "Kambila",
      "Katte",
      "Kukumli",
      "Kwadadai",
      "Labaram",
      "Lakati",
      "Libbo Dutse",
      "Lokoro",
      "Mittim",
      "Shumshi",
      "Sukelye",
      "Vanera",
      "Wadafa",
      "Wurotuge",
      "Wuroyanka",
      "Zaunan-Bako"
    ]
  },
  {
    state: "Adamawa",
    lga: "Guyuk",
    postal_codes: [
      "643111"
    ],
    streets: [
      "Arah/The",
      "Bobini",
      "Bodeno",
      "Dakiti",
      "Doma",
      "Dumburi Fulani",
      "Gadajuga",
      "Gargijik",
      "Gimakurje",
      "Gorotoro",
      "Jabi",
      "Kambila",
      "Katte",
      "Kukumli",
      "Labaram",
      "Lakati",
      "Libbo Dutse",
      "Mada",
      "Mittim",
      "Shumshi",
      "Vanera",
      "Wadafa",
      "Wawi",
      "Wurotuge",
      "Wuroyanka",
      "Zaunan-Bako"
    ]
  },
  {
    state: "Adamawa",
    lga: "Guyuk",
    postal_codes: [
      "643107"
    ],
    streets: [
      "Chikila",
      "Dakiti",
      "Dangir",
      "Dumburi Fulani",
      "Gadajuga",
      "Gargijik",
      "Gimakurje",
      "Gwalura",
      "Jabi",
      "Jiu",
      "Kambila",
      "Katte",
      "Kukumli",
      "Labaram",
      "Lakati",
      "Libbo Dutse",
      "Mittim",
      "Shumshi",
      "Sili",
      "Vanera",
      "Wadafa",
      "Wurotuge",
      "Wuroyanka",
      "Zaunan-Bako"
    ]
  },
  {
    state: "Adamawa",
    lga: "Guyuk",
    postal_codes: [
      "643108"
    ],
    streets: [
      "Dakiti",
      "Dumburi Fulani",
      "Falu",
      "Gadajuga",
      "Gargijik",
      "Gimakurje",
      "Gundenyi",
      "Gwana",
      "Jabi",
      "Kambila",
      "Katte",
      "Kukumli",
      "Kurnyi",
      "Labaram",
      "Lakati",
      "Lamz",
      "Lapandi",
      "Libbo Dutse",
      "Mittim",
      "Shumshi",
      "Vanera",
      "Wadafa",
      "Walu",
      "Wurotuge",
      "Wuroyanka",
      "Zaunan-Bako"
    ]
  },
  {
    state: "Adamawa",
    lga: "Guyuk",
    postal_codes: [
      "643109"
    ],
    streets: [
      "Boshikiri",
      "Burthi",
      "Dakiti",
      "Dumburi Fulani",
      "Dumna Dutse",
      "Dumna Zerbu",
      "Gadajuga",
      "Gargijik",
      "Gimakurje",
      "Jabi",
      "Kambila",
      "Katte",
      "Kukumli",
      "Labaram",
      "Lakati",
      "Libbo Dutse",
      "Mittim",
      "Salbu",
      "Shumshi",
      "Vanera",
      "Wadafa",
      "Wurotuge",
      "Wuroyanka",
      "Zakawon",
      "Zaunan-Bako"
    ]
  },
  {
    state: "Adamawa",
    lga: "Guyuk",
    postal_codes: [
      "643101"
    ],
    streets: [
      "Guyuk",
      "Jagira",
      "Lakumna",
      "Purakayo",
      "Udun Guyuk"
    ]
  },
  {
    state: "Adamawa",
    lga: "Guyuk",
    postal_codes: [
      "643112"
    ],
    streets: [
      "Dakiti",
      "Dumburi Fulani",
      "Gadajuga",
      "Gargijik",
      "Gimakurje",
      "Jabi",
      "Kambila",
      "Katte",
      "Kerau",
      "Kola",
      "Kukumli",
      "Labaram",
      "Lakati",
      "Libbo Dutse",
      "Mittim",
      "Pondiwe",
      "Shumshi",
      "Theble",
      "Vanera",
      "Wadafa",
      "Wurotuge",
      "Wuroyanka",
      "Zaunan-Bako"
    ]
  },
  {
    state: "Adamawa",
    lga: "Hong",
    postal_codes: [
      "650111"
    ],
    streets: [
      "Buzza",
      "Dagza",
      "Dulchidama",
      "Dzumah",
      "Fachi",
      "Gudumiya",
      "Mbu Inyi",
      "Midillah",
      "Mothol",
      "Ngalbi",
      "Pella",
      "Pella Gwaja",
      "Tasha hindenga",
      "Uding",
      "Wuro Bokki",
      "Zhedinyi"
    ]
  },
  {
    state: "Adamawa",
    lga: "Hong",
    postal_codes: [
      "650109"
    ],
    streets: [
      "Dabna",
      "Daku",
      "Dazal",
      "Garaha",
      "Garaha Dutse",
      "Kinging",
      "Kuddah",
      "Kwaprey",
      "Lar",
      "Mbanga",
      "Mugwalar",
      "Shashau",
      "Washim",
      "Zah"
    ]
  },
  {
    state: "Adamawa",
    lga: "Hong",
    postal_codes: [
      "650107"
    ],
    streets: [
      "Chika",
      "Faah Gaya",
      "Fadama Reke",
      "Gay Gartsanu",
      "Gaya Thlang",
      "Hong",
      "Jabba Gaya",
      "Kura Gay",
      "Mubula",
      "Mutuku",
      "Sikaluri"
    ]
  },
  {
    state: "Adamawa",
    lga: "Hong",
    postal_codes: [
      "650108"
    ],
    streets: [
      "Bangshika",
      "Dulmava",
      "Dulwachira",
      "Dzegayerima",
      "Garavi",
      "Gashaka",
      "Jabba",
      "Jalingo",
      "Kala\u2019a",
      "Kubtava",
      "Kwakwa\u2019ah",
      "Kwambula",
      "Kwatau",
      "Lugga",
      "Makera",
      "Maki",
      "Mbalwaha",
      "Mbulagyeng",
      "Mijili",
      "Mombol",
      "Mung",
      "Shiwa"
    ]
  },
  {
    state: "Adamawa",
    lga: "Hong",
    postal_codes: [
      "650110"
    ],
    streets: [
      "Dzakwa",
      "Gashala",
      "Hildi\u2019Husara",
      "Kwarhi",
      "Migzil",
      "Mukuving",
      "Njerri",
      "Uba"
    ]
  },
  {
    state: "Adamawa",
    lga: "Jada",
    postal_codes: [
      "641127"
    ],
    streets: [
      "Danaba",
      "Nadeu",
      "Naguma"
    ]
  },
  {
    state: "Adamawa",
    lga: "Jada",
    postal_codes: [
      "641107"
    ],
    streets: [
      "Dagula",
      "Jada",
      "Jamtari",
      "John Holt",
      "Pakorgel",
      "Sarkin Yamma"
    ]
  },
  {
    state: "Adamawa",
    lga: "Jada",
    postal_codes: [
      "641109"
    ],
    streets: [
      "Choncha",
      "Deggi",
      "Konglo",
      "Ngolomba",
      "Samlo",
      "Tantile",
      "Tuli"
    ]
  },
  {
    state: "Adamawa",
    lga: "Jada",
    postal_codes: [
      "641108"
    ],
    streets: [
      "Dalami",
      "Kubi",
      "Mayo-Hako",
      "So\u2019o",
      "So\u2019o Yelli"
    ]
  },
  {
    state: "Adamawa",
    lga: "Jada",
    postal_codes: [
      "641126"
    ],
    streets: [
      "Jalingo",
      "Lengdo",
      "Mapeo Gari",
      "Mayo-Bewa"
    ]
  },
  {
    state: "Adamawa",
    lga: "Jada",
    postal_codes: [
      "641124"
    ],
    streets: [
      "Gangnai",
      "Kilbawo",
      "Mayo-Kalaye",
      "Nassarawo",
      "Wuro Abbo"
    ]
  },
  {
    state: "Adamawa",
    lga: "Jada",
    postal_codes: [
      "641123"
    ],
    streets: [
      "Farang Van",
      "Mangla",
      "Mbngan Tiren",
      "Mbulo Gari",
      "Mbulo Kombuwal",
      "Pola"
    ]
  },
  {
    state: "Adamawa",
    lga: "Jada",
    postal_codes: [
      "641122"
    ],
    streets: [
      "Banche",
      "Dashen",
      "Nyibango"
    ]
  },
  {
    state: "Adamawa",
    lga: "Jada",
    postal_codes: [
      "641125"
    ],
    streets: [
      "Balauru",
      "Gaadjo",
      "Kojoli",
      "Koma",
      "Mayo-Ine",
      "Namberu",
      "Sapeo"
    ]
  },
  {
    state: "Adamawa",
    lga: "Lamurde",
    postal_codes: [
      "642114"
    ],
    streets: [
      "Angawab Mammuye",
      "Bafio",
      "Bambe",
      "Banshe",
      "Bari Gajere",
      "Bari Gare",
      "Bibadu",
      "Dauto",
      "Dubwagun",
      "Foka",
      "Garamba",
      "Goh",
      "Gyawana",
      "Hoki",
      "Ibadan",
      "Jaggu",
      "Jalingo",
      "Jaudi",
      "Jauro Bello",
      "Jauro Idi",
      "Jawo Fulani Bantahi",
      "Jutingal",
      "Kowei",
      "Kubaje",
      "Labawa",
      "Leko",
      "Lugere",
      "Mapiadi",
      "Mbemum",
      "Nabon",
      "Nakomi",
      "Nassarawo (Yspachi)",
      "Natubi",
      "Nayiti Yelwa",
      "Ngbakowo",
      "Ngodogoron",
      "Ngurote Jokate",
      "Opalo",
      "Overseer",
      "Padimso",
      "Peshi Yika",
      "Pude",
      "Sabannah",
      "Sabon Layi",
      "Sakule",
      "Shemun",
      "Tingno Kogi",
      "Wadore (Jalingo)",
      "Wuro Baka",
      "Zekun"
    ]
  },
  {
    state: "Adamawa",
    lga: "Lamurde",
    postal_codes: [
      "642116"
    ],
    streets: [
      "Balaifi",
      "Bandawa",
      "Bolere",
      "Botoni II",
      "Bunari",
      "Dabo Bara",
      "Dabtelum",
      "Daguma",
      "Dajabi Chamba",
      "Dakobben",
      "Dakom",
      "Dakuma",
      "Dakuna",
      "Dakuna tiba",
      "Dalam",
      "Dalebi Fulani",
      "Danubi",
      "Dapeon Vahu",
      "Darah",
      "Dat Mibu Gari",
      "Dattam Sama",
      "Dauti",
      "Dimkurma",
      "Dimkurma Fulani",
      "Dullum",
      "Dutsen Maka",
      "Gamgkobo",
      "Gangdiyi",
      "Gangkwah",
      "Gatanen",
      "Gudin",
      "Gurben Baure",
      "Gurum Pawo",
      "Gyakan",
      "Jangani gari",
      "Jangpan",
      "Jusan",
      "Kauya",
      "Kwah",
      "Lingbi",
      "Masah",
      "Mayo bewa",
      "Nasiti",
      "Nayabbo",
      "Nayah",
      "Ruwan Zafi",
      "Sabon",
      "Sadon Chamba",
      "Saman",
      "Samarun",
      "Sambem",
      "Sammeti gari",
      "Sangbang",
      "Sangotim",
      "Sanjetiti",
      "Sanjetum",
      "Santanen",
      "Santarum",
      "Sanzuseu Kiti",
      "Saudon Fulani",
      "Saukem",
      "Sitim",
      "Song",
      "Soppken",
      "Tarum",
      "Tiabuti",
      "Timbenkum",
      "Timbeurki",
      "Timpoma",
      "Timtubbi",
      "Timyela",
      "Tsayawa",
      "Wokji",
      "Yola Chabbal"
    ]
  },
  {
    state: "Adamawa",
    lga: "Lamurde",
    postal_codes: [
      "642104"
    ],
    streets: [
      "Bajen",
      "Gangare Tito",
      "Gongong Rigange",
      "Hadiyo",
      "Kauya",
      "Lamurde",
      "Mwana Mango",
      "Mwana Tari",
      "Mwana Wongo Estate",
      "Nasarawo",
      "Ngbamoto",
      "Rigange",
      "Sabon Gari",
      "Toto"
    ]
  },
  {
    state: "Adamawa",
    lga: "Lamurde",
    postal_codes: [
      "642117"
    ],
    streets: [
      "Badim",
      "Bashaka",
      "Bulkutu",
      "Galu",
      "Gunduli",
      "Kizza",
      "Kwaa",
      "Kwana",
      "Lassin",
      "Luwafute",
      "Mala",
      "Sulne",
      "Suwa",
      "Tiso",
      "Tsayawa I",
      "Wankan",
      "Wodipwa"
    ]
  },
  {
    state: "Adamawa",
    lga: "Lamurde",
    postal_codes: [
      "642115"
    ],
    streets: [
      "Anguwan Kuka",
      "Anguwan Waja",
      "Bagana",
      "Botoni",
      "Dabosino",
      "Dagumal",
      "Daingubi",
      "Dajubin",
      "Dakauro",
      "Dakemdu",
      "Daketi Keri",
      "Dakpukum bambi",
      "Dalanvau",
      "Dalepkin",
      "Dalkiname\u2019Daluya",
      "Damoka",
      "Dapellum",
      "Dataguba-Sani",
      "Dimoso",
      "Dinyabbi",
      "Dmkusum",
      "Ga Farang",
      "Gang Yigen Gaiga",
      "Gangaila",
      "Ganglomen",
      "Gangnuyika",
      "Gangtimeni",
      "Gangwoki",
      "Garaja Garuwa",
      "Gawakola",
      "Gayemjangba",
      "Goso",
      "Jamisu",
      "Juzengti",
      "Kineni",
      "Kokiwa",
      "Kong lata",
      "Kutu",
      "Lekwoshi",
      "Mallah",
      "Manti",
      "Nabantura",
      "Nadeu",
      "Najira",
      "Nasiti",
      "Naya",
      "Nolomi\u2019Nasa",
      "Sandoka",
      "Saugubi",
      "Tiduti",
      "Timkiti",
      "Timpukki (Fulani)",
      "Timpukki (Sanda)",
      "Timpukki (Umaru)",
      "Timtubi",
      "Timyemma",
      "Tingno Dutse",
      "Waduku",
      "Wame II",
      "Wowokki",
      "Yab van viti",
      "Yapashi",
      "Yemlaibu",
      "Zuggo"
    ]
  },
  {
    state: "Adamawa",
    lga: "Madagali",
    postal_codes: [
      "651111"
    ],
    streets: [
      "Duhu",
      "Dzuel",
      "Giwa Bula",
      "Kojiti",
      "Kuburshuwa",
      "Kuda",
      "Kwakwaghu",
      "Kwalbadi",
      "Kwambula",
      "Lumadu",
      "Mayowandu",
      "Njahili",
      "Pallam",
      "Shuwa",
      "Thalwancina",
      "Tsitil",
      "Wurogas",
      "Zhau"
    ]
  },
  {
    state: "Adamawa",
    lga: "Madagali",
    postal_codes: [
      "651113"
    ],
    streets: [
      "Bakin Dutse",
      "Bitiku",
      "Dar",
      "Gadadamayo",
      "Gadadamayo uda",
      "Ghantsa",
      "Ghumbili",
      "Guak",
      "Gwaram",
      "Hashi",
      "Hyambula I",
      "Hyambula II",
      "Iirsa",
      "Jalingo",
      "Kafin Hausa",
      "Kaya",
      "Kubu",
      "Kuda Wazu",
      "Kwamda",
      "Lamore",
      "Makwan",
      "Pambul",
      "Tsidla",
      "Wanuki",
      "Yinagu"
    ]
  },
  {
    state: "Adamawa",
    lga: "Madagali",
    postal_codes: [
      "651110"
    ],
    streets: [
      "Dagali",
      "Gadamayo",
      "Kirchinga",
      "Kopa",
      "Kwammnu",
      "Maigana",
      "Maradi",
      "Shuwari",
      "Wurongayandi"
    ]
  },
  {
    state: "Adamawa",
    lga: "Madagali",
    postal_codes: [
      "651102"
    ],
    streets: [
      "Bebel",
      "Chakawa",
      "Ghunilse",
      "Gilma",
      "Sukur Daurawa",
      "Sukur Settlement",
      "Turtakiva",
      "Viengo",
      "Visik",
      "Visik Mattakam",
      "Wagga",
      "Yebango"
    ]
  },
  {
    state: "Adamawa",
    lga: "Madagali",
    postal_codes: [
      "651112"
    ],
    streets: [
      "Damai Kasa",
      "Damai Sama",
      "Giwa Higgi",
      "Gubla",
      "Jelang",
      "Kurang",
      "Mafer",
      "Magar",
      "Mildo Shalmi",
      "Mildo Vapura",
      "Muduvu",
      "Ndalmi",
      "Rugudum",
      "Sukur",
      "Wakara",
      "Wula Mango"
    ]
  },
  {
    state: "Adamawa",
    lga: "Maiga",
    postal_codes: [
      "650106"
    ],
    streets: [
      "Alamisa",
      "Belel",
      "Bodeje",
      "Boloko",
      "Bungel",
      "Jamtari",
      "Kasagila",
      "Kirdagirma",
      "Kiringabu",
      "Konkol Bappare",
      "Mayoteyel",
      "Pete",
      "Tirsi",
      "Wuro Kurori"
    ]
  },
  {
    state: "Adamawa",
    lga: "Maiga",
    postal_codes: [
      "650104"
    ],
    streets: [
      "Bwade",
      "Cede",
      "Dafra",
      "Hubari",
      "Hudu",
      "Jalingo Buih",
      "Kesure",
      "Kilanye",
      "Kubaje",
      "Kuna",
      "Kwa\u2019aboon",
      "Lande",
      "Lugdera",
      "Lunde",
      "Maiha",
      "Manjikir",
      "Nguli",
      "Paraiyel",
      "Salma",
      "Sikmavi",
      "Wuro Kau"
    ]
  },
  {
    state: "Adamawa",
    lga: "Maiga",
    postal_codes: [
      "650115"
    ],
    streets: [
      "Boken",
      "Dude",
      "Ejunturi",
      "Furiemo",
      "Kasagila",
      "Lefen",
      "Lugga",
      "Lugga Ahamadu",
      "Maiha Gari",
      "Majaula",
      "Mbegechi",
      "Nassarawo",
      "Tambajam",
      "Wuro Alaji",
      "Wuro Deeh",
      "Wuro Iya"
    ]
  },
  {
    state: "Adamawa",
    lga: "Maiga",
    postal_codes: [
      "650105"
    ],
    streets: [
      "Bafere",
      "Dagchere",
      "Holma",
      "Jababa",
      "Jalingo Mbamba",
      "Jamtari",
      "Jilang",
      "Kolwa",
      "Kungoli",
      "Kwagol",
      "Laide",
      "Massagala",
      "Mayo Vamde",
      "Njanyi",
      "Njilang",
      "Sarau",
      "Walewal Manga",
      "Watango Jamtari",
      "Wuro Ahmadu",
      "Wuro Badde",
      "Wuro Gende",
      "Wuro Mallam"
    ]
  },
  {
    state: "Adamawa",
    lga: "Mayo Belwa .",
    postal_codes: [
      "642121"
    ],
    streets: [
      "Alkali Manga",
      "Bajama",
      "Bum Bum",
      "Bunyayi",
      "Chukkol Fulani",
      "Dapanti",
      "Gorobi",
      "Mayo Danbe",
      "Nassarawo Jereng",
      "Ubaka",
      "Wakka",
      "Yelwa"
    ]
  },
  {
    state: "Adamawa",
    lga: "Mayo Belwa .",
    postal_codes: [
      "641103"
    ],
    streets: [
      "Binyeri",
      "Gambe",
      "Gang Fada",
      "Ganglushi Bamfo",
      "Gangsubeni",
      "Gangtagani",
      "Mbanga",
      "Mbullo",
      "Mokki",
      "Pola Kanoki",
      "Tola",
      "Tola Jabu"
    ]
  },
  {
    state: "Adamawa",
    lga: "Mayo Belwa .",
    postal_codes: [
      "641101"
    ],
    streets: [
      "Binkola",
      "Chukkol",
      "Garu",
      "Gengle",
      "Kauram",
      "Mbilla",
      "Ndikong",
      "Ribadu",
      "Sindigawa",
      "Tugga",
      "Wappa",
      "Yoffo",
      "Yolde Gubdo"
    ]
  },
  {
    state: "Adamawa",
    lga: "Mayo Belwa .",
    postal_codes: [
      "641102"
    ],
    streets: [
      "Gijaro",
      "Labara",
      "Liringo",
      "Mayo Farang",
      "Mbalgara",
      "Sate Jauro Mbilla",
      "Wuro Bantare"
    ]
  },
  {
    state: "Adamawa",
    lga: "Mayo Belwa .",
    postal_codes: [
      "642120"
    ],
    streets: [
      "Bambe",
      "Bura Manga",
      "Ganglamja",
      "Lamja",
      "Mayo Lamja",
      "Munchi",
      "Zabi"
    ]
  },
  {
    state: "Adamawa",
    lga: "Michika .",
    postal_codes: [
      "651103"
    ],
    streets: [
      "Bazza Margi",
      "Dilichime",
      "Jigalambu",
      "Kudzum",
      "Tsukumu",
      "Tuden Wada",
      "VIH",
      "Watsila"
    ]
  },
  {
    state: "Adamawa",
    lga: "Michika .",
    postal_codes: [
      "651106"
    ],
    streets: [
      "Futudu",
      "Futuless",
      "Himike",
      "Vu-Kaghe"
    ]
  },
  {
    state: "Adamawa",
    lga: "Michika .",
    postal_codes: [
      "651105"
    ],
    streets: [
      "Diwa",
      "Garta",
      "Garta Kasa",
      "Ghevi",
      "Glumchi",
      "Hule",
      "Kemale",
      "Mwagwa",
      "Nkala",
      "Pee",
      "Sima Gali",
      "Sima Mallo",
      "Simakwande"
    ]
  },
  {
    state: "Adamawa",
    lga: "Michika .",
    postal_codes: [
      "657108"
    ],
    streets: [
      "Bedi",
      "Gra",
      "Kasuwa Naira",
      "Kelen Kela",
      "Kubi",
      "Kuda",
      "Kura Tsandza",
      "Madzi",
      "Madzi II",
      "Muzuku",
      "Tilli",
      "Wambilumi",
      "Warakauze",
      "Watu II",
      "Yamue"
    ]
  },
  {
    state: "Adamawa",
    lga: "Michika .",
    postal_codes: [
      "657101"
    ],
    streets: [
      "Anguwan Layi Lassa",
      "Bokka",
      "Bulabili",
      "Dzuroke",
      "Jang",
      "Kambadea",
      "Kwabapale",
      "Kwalia",
      "Layi Lughu",
      "Likune",
      "Michika",
      "Mutse",
      "Rafin Samyi",
      "Sangari I",
      "Villegwa",
      "Vu-Zhehyi"
    ]
  },
  {
    state: "Adamawa",
    lga: "Michika .",
    postal_codes: [
      "651107"
    ],
    streets: [
      "Dlaka",
      "Dzali",
      "Ghenjawa",
      "Gilhenki",
      "Hudzukwi",
      "Kwatsabe",
      "Lidle",
      "Mboruro",
      "Mbradzewi",
      "Minkisi",
      "Moda",
      "Mukaracitta",
      "Mumi",
      "Murva",
      "Nkafa Mnalamai",
      "Pambulo",
      "Patha",
      "Waya Ndawa",
      "Wula",
      "Wurarike",
      "Wuro Gayandi",
      "Wuro Ngiki"
    ]
  },
  {
    state: "Adamawa",
    lga: "Michika .",
    postal_codes: [
      "651104"
    ],
    streets: [
      "Sufuku",
      "Thukudou",
      "Zah",
      "Zah Megha"
    ]
  },
  {
    state: "Adamawa",
    lga: "Mubi North .",
    postal_codes: [
      "650113"
    ],
    streets: [
      "Bakaya",
      "Bantahi",
      "Duga",
      "Gada Mayo",
      "Ginnziha",
      "Gudumiya",
      "Guri",
      "Gurmanjara",
      "Gurunshida",
      "Maduguva",
      "Mbiduwa",
      "Nduku",
      "Tsamu Tela",
      "Tsemo",
      "Wafango"
    ]
  },
  {
    state: "Adamawa",
    lga: "Mubi North .",
    postal_codes: [
      "650102"
    ],
    streets: [
      "Betso",
      "Betso Manga",
      "Cha",
      "Dadgala",
      "Didif",
      "Hosere Tumbal",
      "Jerengol",
      "Kelluje",
      "Kotirde",
      "Kwa",
      "Manzil",
      "Muva",
      "Suzuwa",
      "Tapare"
    ]
  },
  {
    state: "Adamawa",
    lga: "Mubi North .",
    postal_codes: [
      "650101"
    ],
    streets: [
      "Barama",
      "Dazala",
      "Diagil",
      "Kwaba",
      "Kwachifa",
      "Wuro Barka",
      "Wuro Gendeji",
      "Wuro Harde",
      "Yaza"
    ]
  },
  {
    state: "Adamawa",
    lga: "Mubi North .",
    postal_codes: [
      "650112"
    ],
    streets: [
      "Baagira",
      "Chabul",
      "Duda",
      "Gyumbula",
      "Kamnda",
      "Kapoli",
      "Kiriya",
      "Koma",
      "Kwaskine",
      "Maskoka",
      "Mbamba",
      "Mitira",
      "Miza",
      "Mujilu",
      "Mukta",
      "Muvudi",
      "Muvur",
      "Pawi",
      "Ribawa",
      "Vimtim",
      "Wudivi"
    ]
  },
  {
    state: "Adamawa",
    lga: "Numan .",
    postal_codes: [
      "643104"
    ],
    streets: [
      "Bakta",
      "Birwit",
      "Dakiti",
      "Dakkiti",
      "Dumburi Fulani",
      "Gadajuga",
      "Gargijik",
      "Gimakurje",
      "Golla",
      "Gwadinge",
      "Gwagarap",
      "Jabbi Makki",
      "Jabi",
      "Jakinda",
      "Jonkolo",
      "Kambila",
      "Katte",
      "Kondoronhe",
      "Kukumli",
      "Kula Duse",
      "Labaram",
      "Lagonsho",
      "Laidedama",
      "Lakati",
      "Lanuwa",
      "Libbo Dutse",
      "Lipiro",
      "Mittim",
      "Pupa",
      "Sabon Pegi",
      "Sembuluri",
      "Shumshi",
      "Vanera",
      "Wadafa",
      "Waoje",
      "Welmet",
      "Wuroladde",
      "Wurotuge",
      "Wuroyanka",
      "Zaunan-Bako"
    ]
  },
  {
    state: "Adamawa",
    lga: "Numan .",
    postal_codes: [
      "642112"
    ],
    streets: [
      "Bare",
      "Batache",
      "Daso",
      "Daso Fulani",
      "Fare",
      "Jere",
      "Koh",
      "Luram",
      "Morro",
      "Ngella",
      "Ngendan",
      "Nuguwun Soja",
      "Nyol \u2018Usulu",
      "Sabon \u2013 Pegi \u2013 Bare",
      "Takoh",
      "Tamara",
      "Tamu",
      "Uban Doma"
    ]
  },
  {
    state: "Adamawa",
    lga: "Numan .",
    postal_codes: [
      "643106"
    ],
    streets: [
      "Bandah",
      "Biki",
      "Bodwai",
      "Bolama",
      "Dakiti",
      "Deben",
      "Dolla",
      "Dumburi Fulani",
      "Gadajuga",
      "Gargijik",
      "Gimakurje",
      "Goroshi",
      "Gorum",
      "Gusungu",
      "Gwakta",
      "Gwapopolok",
      "Homra",
      "Iwiriwi",
      "Jabi",
      "Jalingo",
      "Jimbo",
      "Kambila",
      "Karlaje",
      "Katte",
      "Komadi",
      "Kongma",
      "Kukumli",
      "Labaram",
      "Lakati",
      "Leda",
      "Libbo Dutse",
      "Mittim",
      "Nafada",
      "Pella",
      "Ruhum",
      "Shebta",
      "Shumshi",
      "Surara",
      "Tangah",
      "Vanera",
      "Wadafa",
      "Wurotuge",
      "Wuroyanka",
      "Zaunan-Bako"
    ]
  },
  {
    state: "Adamawa",
    lga: "Numan .",
    postal_codes: [
      "643105"
    ],
    streets: [
      "Bare Fulani",
      "Bayen Dutse Gundo",
      "Bobere",
      "Bubari",
      "Dabewo",
      "Dakiti",
      "Dumburi Fulani",
      "Gadajuga",
      "Gargajo",
      "Gargijik",
      "Garin Baba Dija",
      "Gimakurje",
      "Gundo",
      "Jabi",
      "Jalingo",
      "Jauro Boderi",
      "Kambila",
      "Katte",
      "Kem",
      "Kiri",
      "Kogindole",
      "Kukumli",
      "Kurungu",
      "Lababiri",
      "Labaram",
      "Labau",
      "Lajang",
      "Lakati",
      "Libbo Dutse",
      "Mittim",
      "Nasarawo",
      "Rimi",
      "Sabon Pegi Washakara",
      "Shumshi",
      "Talum",
      "Vanera",
      "Wadafa",
      "Wuro-Gelaide",
      "Wurotuge",
      "Wuroyanka",
      "Zaunan-Bako"
    ]
  },
  {
    state: "Adamawa",
    lga: "Numan .",
    postal_codes: [
      "643103"
    ],
    streets: [
      "Dakiti",
      "Dumburi Fulani",
      "Gadajuga",
      "Gargijik",
      "Gimakurje",
      "Jabi",
      "Kambila",
      "Katte",
      "Kukumli",
      "Labaram",
      "Lakati",
      "Libbo Dutse",
      "Mittim",
      "Shumshi",
      "Vanera",
      "Wadafa",
      "Wurotuge",
      "Wuroyanka",
      "Zaunan-Bako"
    ]
  },
  {
    state: "Adamawa",
    lga: "Numan .",
    postal_codes: [
      "642101"
    ],
    streets: [
      "Dorawa I",
      "Dorawa II",
      "Hayin Gaba",
      "Imburu",
      "Kikan",
      "Kodomti",
      "Kwapuke",
      "Ngbalang",
      "Nzoruwe",
      "Pullum",
      "S/Pegi Ngbarang",
      "Shafforon",
      "Zambun",
      "Zangun"
    ]
  },
  {
    state: "Adamawa",
    lga: "Numan .",
    postal_codes: [
      "643102"
    ],
    streets: [
      "Barata",
      "Bira-Bira",
      "Boburo",
      "Bokayeki",
      "Dabewo",
      "Doge",
      "Dunge",
      "Gidan Koshi",
      "Gombel",
      "Gondong",
      "Gukuri",
      "Gwagira",
      "Jamali",
      "Jihadi",
      "Jonkolo",
      "Jumbul",
      "Ketembere",
      "Kula Kasa",
      "Kula Ladeno",
      "Labau",
      "Lama",
      "Monpdode",
      "Shelleng",
      "Tetek",
      "Timbu",
      "Wuroginnaji I",
      "Wuroginnaji II",
      "Yalo",
      "Yelwa",
      "Yorong"
    ]
  },
  {
    state: "Adamawa",
    lga: "Numan .",
    postal_codes: [
      "642111"
    ],
    streets: [
      "Bandawa Daudu",
      "Bang",
      "Bang Kala",
      "Bokotei",
      "Bolki- Gon",
      "Bulkm",
      "Bwei",
      "Byemti",
      "Gamadio",
      "Garin Gomro",
      "Gemun",
      "Kanti",
      "Kwnan Bujem",
      "Lawe Salti",
      "Monaga",
      "Nega",
      "Ngawalti",
      "Ngbalapun",
      "Nzumoso",
      "Sabon Layi",
      "Salti",
      "Tegbele",
      "Tungan \u2013 Besa",
      "Tungan \u2013 Ladan",
      "Vulpi",
      "Wodi Kakai",
      "Yanga"
    ]
  },
  {
    state: "Adamawa",
    lga: "Song .",
    postal_codes: [
      "652104"
    ],
    streets: [
      "Dirma",
      "Dumne"
    ]
  },
  {
    state: "Adamawa",
    lga: "Song .",
    postal_codes: [
      "652107"
    ],
    streets: [
      "Alanra",
      "Bafi",
      "Bala",
      "Bidel",
      "Bidim",
      "Dimaska",
      "Dingai",
      "Dini Fulani",
      "Dkungama",
      "Dungal",
      "Duwa",
      "Fotta",
      "Gabun",
      "Ganjing",
      "Gudu",
      "Hursama",
      "Hursea",
      "Jebral",
      "Jebre",
      "Joroboi",
      "Kandesum",
      "Kanjita",
      "Kilake",
      "Kilar",
      "Kiro",
      "Kwada",
      "Kwanta Korra",
      "Kwaran Gwashe",
      "Mboi",
      "Melbasi",
      "Ngalga",
      "Riji",
      "Sabon Gari",
      "Sama",
      "Shanapa",
      "Shime",
      "Sokra",
      "Talire",
      "Tangda",
      "Tawasu",
      "Tunu",
      "Unguwan Nene",
      "Wamdituru",
      "Wammirote",
      "Wojoli",
      "Yamthiar",
      "Yang",
      "Zugru"
    ]
  },
  {
    state: "Adamawa",
    lga: "Song .",
    postal_codes: [
      "652102"
    ],
    streets: [
      "Chukkol",
      "Gben",
      "Loko",
      "Mbilla",
      "Song"
    ]
  },
  {
    state: "Adamawa",
    lga: "Song .",
    postal_codes: [
      "652106"
    ],
    streets: [
      "Waltadi"
    ]
  },
  {
    state: "Adamawa",
    lga: "Song .",
    postal_codes: [
      "652103"
    ],
    streets: [
      "Boloko",
      "Holma",
      "Karlahi",
      "Kilange Hirna",
      "Lappae",
      "Zuno"
    ]
  },
  {
    state: "Adamawa",
    lga: "Yola South .",
    postal_codes: [
      "640102"
    ],
    streets: [
      "Changala",
      "Goduwu",
      "Gongoshi",
      "Kulangu",
      "Lagire",
      "Namtari Gurel",
      "Namtari Manga",
      "Ngolamba",
      "Ngorore",
      "Wuro Yanka"
    ]
  },
  {
    state: "Adamawa",
    lga: "Yola South .",
    postal_codes: [
      "640101"
    ],
    streets: [
      "Bbamba",
      "Bole",
      "Maalkobhi",
      "Njomboli Fulani",
      "Njombvoli Fulan",
      "Njoomboliyo",
      "Rugange",
      "Sebore",
      "Yola-Town",
      "Yolde Pate"
    ]
  },
  {
    state: "Bauchi",
    lga: "Bogoro",
    postal_codes: [
      "741104"
    ],
    streets: [
      "Dashem Bamin Kogi",
      "Gambar Sabon Layi"
    ]
  },
  {
    state: "Bauchi",
    lga: "Dass  Codes",
    postal_codes: [
      "741101"
    ],
    streets: [
      "Pegin Mallam Mato",
      "Sabon Garin Burgel"
    ]
  },
  {
    state: "Gombe",
    lga: "Balanga",
    postal_codes: [
      "761126"
    ],
    streets: [
      "Kwarge-Sabon-Layi"
    ]
  },
  {
    state: "Gombe",
    lga: "Balanga",
    postal_codes: [
      "761105"
    ],
    streets: [
      "Sabon Layi Maitunku"
    ]
  },
  {
    state: "Gombe",
    lga: "Kaitnugo",
    postal_codes: [
      "770113"
    ],
    streets: [
      "Garin Jauro Gambo"
    ]
  },
  {
    state: "Gombe",
    lga: "Kaitnugo",
    postal_codes: [
      "770114"
    ],
    streets: [
      "Jalingo-Unguwar Tudun Wada",
      "Unguwar Hausauwa",
      "Unguwar Mu`azu Boka"
    ]
  },
  {
    state: "Gombe",
    lga: "Kaitnugo",
    postal_codes: [
      "770111"
    ],
    streets: [
      "Shenge Shenge Bolkidiwo",
      "Tudun Ucada Singe"
    ]
  },
  {
    state: "Gombe",
    lga: "Kaitnugo",
    postal_codes: [
      "770110"
    ],
    streets: [
      "Mararaba or Bwinbin"
    ]
  },
  {
    state: "Gombe",
    lga: "Kaitnugo",
    postal_codes: [
      "770115"
    ],
    streets: [
      "Unguwan Ma`aikata"
    ]
  },
  {
    state: "Gombe",
    lga: "Kaitnugo",
    postal_codes: [
      "770116"
    ],
    streets: [
      "Ung`Galadima Bako"
    ]
  },
  {
    state: "Gombe",
    lga: "Yamaltu Deba",
    postal_codes: [
      "761101"
    ],
    streets: [
      "Baltongo",
      "Baure",
      "Boltongoyel",
      "Dangar",
      "Dumbu",
      "Jannawo",
      "Kakkau",
      "Kanawa",
      "Kunnuwal",
      "Kuri",
      "Lambam",
      "Lano",
      "Nasarawo",
      "Nono",
      "Nono M. Isa",
      "Poli",
      "Saruje",
      "W. Birdeka",
      "Wajari Jodoma",
      "Wudil",
      "Yelwa Kuri",
      "Zagaina",
      "Zamfarawa"
    ]
  },
  {
    state: "Gombe",
    lga: "Yamaltu Deba",
    postal_codes: [
      "761107"
    ],
    streets: [
      "Dahirma",
      "DasaNahuta",
      "Garin Nabawa",
      "Jagali",
      "Jarawa",
      "Jauro Gotel",
      "Jigawa",
      "Kadi",
      "Kurjale",
      "Maikaho",
      "Pata",
      "Tashar Kuka",
      "Tsandom Dele",
      "Tudun Wada"
    ]
  },
  {
    state: "Gombe",
    lga: "Yamaltu Deba",
    postal_codes: [
      "761102"
    ],
    streets: [
      "Beguwa",
      "Dakum",
      "Difa",
      "Gadawo",
      "Garin Kudi",
      "Gwani",
      "Hinna",
      "Kalo",
      "Kulau",
      "Kunji Kwadon",
      "Kurba",
      "Kwadon",
      "Kwali",
      "Laleko",
      "Liji",
      "Lubo",
      "Ruwa Biri",
      "Ruwan Biri",
      "Sabon Gari bk",
      "Shinga",
      "Shuwari",
      "Tsando",
      "Wade",
      "Zambuk"
    ]
  },
  {
    state: "Jigawa",
    lga: "Guri",
    postal_codes: [
      "731105"
    ],
    streets: [
      "Garin Mai-Ung.Cadu a m"
    ]
  },
  {
    state: "Kaduna",
    lga: "Birnin Gwari",
    postal_codes: [
      "800108"
    ],
    streets: [
      "Dangaladima",
      "Danhadau",
      "Galadima",
      "Shittu",
      "Tudun Jega",
      "Bagom",
      "Birnin Gwari",
      "Goron Dutse",
      "Kagi",
      "Kwaga",
      "Mando",
      "Ung. Katuka"
    ]
  },
  {
    state: "Kaduna",
    lga: "Birnin Gwari",
    postal_codes: [
      "800115"
    ],
    streets: [
      "Cikin Garin D/Dawa",
      "Dogo Dawa",
      "Funtuwan Badade",
      "Laca",
      "Ung. Danko"
    ]
  },
  {
    state: "Kaduna",
    lga: "Birnin Gwari",
    postal_codes: [
      "800119"
    ],
    streets: [
      "Bugai",
      "BUGAI 800120",
      "Dagara",
      "Fari",
      "Gayam",
      "Kaguru",
      "Kamfanin Doko",
      "Layin Maigwari",
      "Muya",
      "Rumanan Hause"
    ]
  },
  {
    state: "Kaduna",
    lga: "Birnin Gwari",
    postal_codes: [
      "800111"
    ],
    streets: [
      "Gauji",
      "Ishiwai",
      "Kakangi",
      "Kanoma",
      "Kisaya",
      "Kubau",
      "Kurgi",
      "Ukinkina"
    ]
  },
  {
    state: "Kaduna",
    lga: "Birnin Gwari",
    postal_codes: [
      "800112"
    ],
    streets: [
      "Dawakin Bassa",
      "Imagu",
      "Kuki",
      "Kungi",
      "Loko",
      "Nasarawa",
      "Unguwar Baduku",
      "Unguwar Madaki"
    ]
  },
  {
    state: "Kaduna",
    lga: "Birnin Gwari",
    postal_codes: [
      "800117"
    ],
    streets: [
      "Kanawa",
      "Kutemeshi",
      "Kwashi",
      "Raku",
      "Unguwar Chindo",
      "Unguwar Gajere"
    ]
  },
  {
    state: "Kaduna",
    lga: "Birnin Gwari",
    postal_codes: [
      "800110"
    ],
    streets: [
      "Dunya",
      "Kuyello",
      "Kwadaga",
      "Kwasa-kwasa",
      "Old Kuyello",
      "Shado",
      "Yankan Dutse"
    ]
  },
  {
    state: "Kaduna",
    lga: "Birnin Gwari",
    postal_codes: [
      "800118"
    ],
    streets: [
      "Dodo",
      "Maganda",
      "Old Birnin Gwari"
    ]
  },
  {
    state: "Kaduna",
    lga: "Birnin Gwari",
    postal_codes: [
      "800109"
    ],
    streets: [
      "Ijinga",
      "Karauchi",
      "Kimbi",
      "Kunun Gayya",
      "Randagi",
      "Shirya",
      "Ukuga"
    ]
  },
  {
    state: "Kaduna",
    lga: "Birnin Gwari",
    postal_codes: [
      "800114"
    ],
    streets: [
      "Jan Birni",
      "Old Saulawa",
      "Saulawa",
      "Sofa",
      "Unguwar Nacib"
    ]
  },
  {
    state: "Kaduna",
    lga: "Birnin Gwari",
    postal_codes: [
      "800116"
    ],
    streets: [
      "Dokan Ruwa",
      "Kamfanin Mamman",
      "Kwala-kwangi",
      "Layin Lassan",
      "Tabanni",
      "Yarwa"
    ]
  },
  {
    state: "Kaduna",
    lga: "Ikara",
    postal_codes: [
      "812101"
    ],
    streets: [
      "Auchan",
      "Chara",
      "Dan-Lawal",
      "Furana",
      "Ikara",
      "Janfalan",
      "Jibis",
      "Kankanki",
      "Kurmin Jau",
      "Kurmin Kogi",
      "Kwari",
      "Makurdi",
      "Malilanchi",
      "Pala",
      "Saulawa",
      "Saya-Saya"
    ]
  },
  {
    state: "Kaduna",
    lga: "Ikara",
    postal_codes: [
      "812102"
    ],
    streets: [
      "Allab-Gaba",
      "Baulawa",
      "Buchan",
      "Bunji",
      "Kakau",
      "Kuya",
      "Kwari",
      "Paki",
      "Rinji",
      "Romi",
      "Vauran",
      "Yalwa Deji",
      "Yauran"
    ]
  },
  {
    state: "Kaduna",
    lga: "Jaba",
    postal_codes: [
      "801111"
    ],
    streets: [
      "Ankung",
      "Duyyah",
      "Fai",
      "Sambam"
    ]
  },
  {
    state: "Kaduna",
    lga: "Jaba",
    postal_codes: [
      "801110"
    ],
    streets: [
      "Chori",
      "Daddu",
      "Nok",
      "Sabon Gari",
      "U.Galadima"
    ]
  },
  {
    state: "Kaduna",
    lga: "kachia",
    postal_codes: [
      "802156"
    ],
    streets: [
      "Ankwa",
      "Ankwa Kudu",
      "Gora",
      "Maid Iddo",
      "Parci"
    ]
  },
  {
    state: "Kaduna",
    lga: "kachia",
    postal_codes: [
      "802157"
    ],
    streets: [
      "Akwana",
      "Akwando",
      "Anturu",
      "Awon"
    ]
  },
  {
    state: "Kaduna",
    lga: "kachia",
    postal_codes: [
      "802102"
    ],
    streets: [
      "A&B",
      "Ariko",
      "Badoko",
      "Bishini",
      "Daddu",
      "Ingili",
      "K/Iya",
      "Kateri",
      "Kurutu"
    ]
  },
  {
    state: "Kaduna",
    lga: "kachia",
    postal_codes: [
      "802118"
    ],
    streets: [
      "Akilhu",
      "Anfu",
      "Doka",
      "Rigana"
    ]
  },
  {
    state: "Kaduna",
    lga: "kachia",
    postal_codes: [
      "802101"
    ],
    streets: [
      "Adage",
      "Jodu",
      "Kachia",
      "Sakwai"
    ]
  },
  {
    state: "Kaduna",
    lga: "kachia",
    postal_codes: [
      "802155"
    ],
    streets: [
      "Dabarga",
      "Gumel",
      "Kurmin baba",
      "Mafoa fadia"
    ]
  },
  {
    state: "Kaduna",
    lga: "kachia",
    postal_codes: [
      "802117"
    ],
    streets: [
      "Cyani",
      "Gidan Mana",
      "Gidan Tagwai",
      "Jaban Kogo",
      "Kurin Musa",
      "Kwaturu",
      "Sabon Sarki"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kagarko",
    postal_codes: [
      "802113"
    ],
    streets: [
      "Akote",
      "Kasangwai",
      "Kurmin Kira",
      "Pa Baki"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kagarko",
    postal_codes: [
      "802115"
    ],
    streets: [
      "Chakwama",
      "Chama",
      "Kpechi",
      "Kwaliko",
      "Tunga"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kagarko",
    postal_codes: [
      "802111"
    ],
    streets: [
      "Dogon Kurmi",
      "Kampani",
      "Kasabere",
      "Kusam",
      "Nkojo",
      "Shadalafiya"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kagarko",
    postal_codes: [
      "802114"
    ],
    streets: [
      "Gami",
      "Iddah",
      "Mape",
      "Tafa Gari"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kagarko",
    postal_codes: [
      "802112"
    ],
    streets: [
      "Gidan Makeri",
      "Ido",
      "Janjala",
      "Kohuto",
      "Kuku",
      "Taka Lafiya"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kagarko",
    postal_codes: [
      "802105"
    ],
    streets: [
      "Ang. Galadima",
      "Ang. Kanawa",
      "Ang. M. Musa",
      "Bakin Sudu",
      "Bakuchi",
      "Barde",
      "Chinka",
      "Daudu",
      "Dlmale",
      "Doka",
      "G/Jibo",
      "Guibi",
      "Gujeni",
      "Jere",
      "Kanawa",
      "Kpakulu",
      "Kwasare",
      "Kyanso",
      "Mahuta",
      "Makoyi",
      "Mazara",
      "Musawa",
      "Pmana",
      "Tanda",
      "Tashar Dan Kano"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kagarko",
    postal_codes: [
      "802104"
    ],
    streets: [
      "Dogon Daji",
      "Kadanyu",
      "Kagarko",
      "Kudiri"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kagarko",
    postal_codes: [
      "802116"
    ],
    streets: [
      "Kaguni",
      "Kuba",
      "Kuse",
      "Sabon Iche"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kagarko",
    postal_codes: [
      "802103"
    ],
    streets: [
      "Aribi",
      "Cikin Gari Katugal",
      "Gora \u2018B\u2019",
      "Kurmin Jibrin",
      "Kushanfa",
      "Sabon Gai Katugal"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kagarko",
    postal_codes: [
      "802106"
    ],
    streets: [
      "Abaye",
      "Buzu\u2019un",
      "ECWA",
      "Ishya",
      "Musa",
      "Ruguni",
      "Town Hall",
      "Dauke",
      "Arikuyin",
      "Atakum",
      "Bagaddi",
      "Dangayya",
      "Dokah",
      "Dorow one",
      "Dorowa one",
      "Duchu (Ung. Christopher",
      "G/Kudi",
      "G/Mai Gari",
      "Gidan D/Birni",
      "Gwandawa",
      "Hawan Mai Mashi",
      "Kadad Kada",
      "Kadah",
      "Kahir",
      "Kariburuk",
      "Katsinawa",
      "Kenyi",
      "Kok I",
      "Kok II",
      "Kpan Kok",
      "Kukyer",
      "Kuratam",
      "Kushigi",
      "Kutaho",
      "Lafiyi",
      "Layin Shaba",
      "Likoro",
      "Masat",
      "Rafin Kira",
      "Ramai",
      "S/gari Likoro",
      "S/Gida",
      "Sarki",
      "T/Daudu",
      "T/wada",
      "Tashan Jirgi",
      "Tsauni",
      "Tsinka",
      "Ung. Baftist",
      "Ung. Danbaki",
      "Ung. Mission",
      "Ung. Narom",
      "Ung. Rama",
      "Ung. Sanke",
      "Ung. Yabanat",
      "Zanzwan",
      "Zonkwa Central"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kagarko",
    postal_codes: [
      "802107"
    ],
    streets: [
      "Ang. Bakoshi",
      "Ang. Garba",
      "Ang. M. Alasan",
      "Ang. Maiyamu",
      "Ang. Makera",
      "Ang. Musa",
      "Ang. Tata",
      "Bakin Kasuwa Kubacha",
      "Bankangwa",
      "Baya Fulani",
      "Dan Daso",
      "Dangashi",
      "Dankala",
      "Dantaro",
      "Gabas",
      "Icce",
      "Kabara",
      "Kuakui",
      "Kubacha",
      "Sabon Gari",
      "Sanda",
      "Tashan Sani",
      "Tauran Wali",
      "Yalwa",
      "Yamma"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kagarko",
    postal_codes: [
      "802110"
    ],
    streets: [
      "Dogo Daji",
      "Kampani",
      "Kasaru",
      "Kurmin Dangana",
      "Nkojo",
      "Ruzai",
      "Shadalafiya"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kagarko",
    postal_codes: [
      "802109"
    ],
    streets: [
      "Kampani",
      "Koyi",
      "Kuchi",
      "Kushe",
      "Kushe Makaranta",
      "Nkojo",
      "Shadalafiya"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kagarko",
    postal_codes: [
      "802108"
    ],
    streets: [
      "Ang. Dandubo",
      "Ang. Galadima",
      "Ang. Makada",
      "Ang. Malamai",
      "Ang. Tijjani",
      "Ang.Jarmai",
      "Arewaci",
      "Dafa-Dufa",
      "Dan Tsoho",
      "Danbami",
      "Dumuga",
      "Garu",
      "Hunkuyi",
      "Jaja Babba",
      "Jaji",
      "Kampani",
      "Kyadai Ango",
      "Kyaudai",
      "Musawa",
      "Nkojo",
      "S/ Gari Hukuyi",
      "Sabon layi",
      "Sarama",
      "Shadalafiya",
      "Shekarau",
      "T/ Icce",
      "T/Matasa"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kaura",
    postal_codes: [
      "801153"
    ],
    streets: [
      "Apio Kura",
      "Araga",
      "Azente",
      "Biniki",
      "Dangwa",
      "Dogon Awo",
      "Fafinta",
      "Jagindi Tasha",
      "Janda",
      "Kogum Dutse",
      "Kogum Gindin Dutse",
      "Kogum Tasha",
      "Koho",
      "Kpgi, Tsakiya",
      "Madaki",
      "Mayigbunk",
      "Me-Bonet",
      "Mile one",
      "Pah Kogum",
      "Rafin Dadi",
      "Tinat Akut",
      "Tsok \u2013 Waney",
      "Ug. Patake",
      "Ung. Magaji",
      "Ung. Mangoro",
      "Ung. Ninzam Tasha",
      "Ung. Ninzum Kogum"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kaura",
    postal_codes: [
      "801118"
    ],
    streets: [
      "Akuku",
      "Bondong",
      "Chanshia",
      "Chikka",
      "Me-Boye",
      "Me-Bung",
      "Me-Kpakpang",
      "Me-Kura",
      "Me-Sankwai",
      "Tsok Adam",
      "Tsoknbwanu",
      "Tyekum"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kaura",
    postal_codes: [
      "801132"
    ],
    streets: [
      "Agafuwat",
      "Kadau",
      "Koduak",
      "Oagun Tsuod",
      "Oegbarak",
      "Tuyit",
      "Ung. Rimi",
      "Zankam"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kaura",
    postal_codes: [
      "801117"
    ],
    streets: [
      "Fada Cikin Gari",
      "Fada Dutse",
      "Khikarak",
      "Ung. Katungi",
      "Utak Ua\u2019o",
      "Uz Ua\u2019o"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kaura",
    postal_codes: [
      "801156"
    ],
    streets: [
      "Antrurng",
      "Araga",
      "Dangwa",
      "Dogon Awo",
      "Fadan Attakar",
      "Fafinta",
      "Jagindi Tasha",
      "Janda",
      "Kogum Dutse",
      "Kogum Gindin Dutse",
      "Kogum Tasha",
      "Koho",
      "Kpgi, Tsakiya",
      "Madaki",
      "Mile one",
      "Pah Kogum",
      "Rafin Dadi",
      "Tachira I",
      "Ug. Patake",
      "Ung. Magaji",
      "Ung. Mangoro",
      "Ung. Ninzam Tasha",
      "Ung. Ninzum Kogum"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kaura",
    postal_codes: [
      "801157"
    ],
    streets: [
      "Araga",
      "Dangwa",
      "Dogon Awo",
      "Fafinta",
      "Jagindi Tasha",
      "Janda",
      "Katsak",
      "Kogum Dutse",
      "Kogum Gindin Dutse",
      "Kogum Tasha",
      "Koho",
      "Kpgi, Tsakiya",
      "Madaki",
      "Mifi",
      "Mile one",
      "Pah Kogum",
      "Rafin Dadi",
      "Sakinye",
      "Tajak",
      "Ug. Patake",
      "Ung. Magaji",
      "Ung. Mangoro",
      "Ung. Ninzam Tasha",
      "Ung. Ninzum Kogum"
    ]
  },
  {
    state: "Kaduna",
    lga: "Kaura",
    postal_codes: [
      "801120"
    ],
    streets: [
      "Boyi",
      "Dakaci Anka",
      "Dakaci Gipa",
      "Madaki Anka",
      "Madaki Ghonbur",
      "Sarki Kadan Ahmadu",
      "Sarki Nigbu",
      "Sarki Yamma",
      "Sule Aboro",
      "Tela Chessu",
      "Timis",
      "Anbel \u2018A\u2019",
      "Anbel \u2018B\u2019",
      "Ang. Waziri \u2018A\u2019",
      "Angwai \u2018A\u2019",
      "Angwai \u2018B\u2019",
      "Babur Dakaci",
      "Fatu",
      "Ishen Gba",
      "Sabo Sanglo",
      "Ung. Adamu Makama",
      "Ung. Ashim",
      "Ung. Atili \u2018B\u2019 Sarki Baba Salihu",
      "Ung. Atili Sarki Abbas",
      "Ung. Bako",
      "Ung. Habu Yakubu",
      "Ung. Iliya Dugba",
      "Ung. Markus Injih",
      "Ung. Yakubu Adamu",
      "Ung. Yusuf Anof",
      "Ungw Sarki Bure",
      "Ungwa Bala Mai Lambu",
      "Ungwa Sule Aboro",
      "Utak Kamunan",
      "Uza Kajung",
      "Zumuruk"
    ]
  },
  {
    state: "Kaduna",
    lga: "lgabi .",
    postal_codes: [
      "800101"
    ],
    streets: [
      "Amaza",
      "Audi",
      "Bargu",
      "Dunki",
      "Dusten Mai",
      "Eadan Gayon",
      "Faro Kwai",
      "Garda",
      "Gehehu",
      "Igabi",
      "Kerawa",
      "Mangi",
      "Pumbi Ditse",
      "Turunku",
      "Yalwa",
      "Zangon Aya"
    ]
  },
  {
    state: "Kaduna",
    lga: "lgabi .",
    postal_codes: [
      "800102"
    ],
    streets: [
      "Bikaratu",
      "Birnin Yero",
      "Gadan-Gayan",
      "Girku",
      "Gwaraji",
      "Jaji",
      "Kabam",
      "Kabubuwa",
      "Kangimi",
      "Kashirmi",
      "Kurmin Kaduna",
      "Kwarau",
      "Labara",
      "Morarraban Jos",
      "Nagwari",
      "Panshanu",
      "Rigachikun",
      "Rihogi",
      "Rikota",
      "Rubu"
    ]
  },
  {
    state: "Kaduna",
    lga: "lgabi .",
    postal_codes: [
      "800103"
    ],
    streets: [
      "Afaka",
      "Birain-Daji",
      "Dunki",
      "Harawa",
      "Ifire",
      "Kudandan",
      "Kwate",
      "Mashjigwari",
      "Rigasa",
      "Riyawa",
      "Sabon-T Wada",
      "Tami",
      "Wasana"
    ]
  },
  {
    state: "Kano",
    lga: "Ajingi",
    postal_codes: [
      "713103"
    ],
    streets: [
      "Ajingi",
      "Balare",
      "Chula",
      "Dabir-Karawa",
      "Dagaji",
      "Dundun",
      "Fagawa",
      "Fulatan",
      "Gafasa",
      "Gurduba",
      "Jiyaiya",
      "Kara Makama",
      "Kunkurawa",
      "Kwari",
      "Kyaberi",
      "Sakalawa",
      "Toranke",
      "Ungwar Bai",
      "Yanwawa",
      "Zagon Gulya"
    ]
  },
  {
    state: "Kano",
    lga: "Albasu",
    postal_codes: [
      "712104"
    ],
    streets: [
      "Albasu",
      "Bataiya",
      "Burburwa",
      "Chararana",
      "Cilibiri",
      "Daho",
      "Duja",
      "Faragai",
      "Farantama",
      "Gagarame",
      "Gwagwarandan",
      "Hamdullahi",
      "Hungu Sabuwa",
      "Jigar",
      "Jirago",
      "K/Sumaila",
      "Koga",
      "Mangari",
      "Panada",
      "Sayasaya",
      "Tsangaya",
      "Yaura"
    ]
  },
  {
    state: "Kano",
    lga: "Bagwai",
    postal_codes: [
      "701104"
    ],
    streets: [
      "Alajawa",
      "Badodo",
      "Bagwai",
      "Daddudda",
      "Dangada",
      "Dugurawa",
      "Gadanya",
      "Galawa",
      "Gogori",
      "Gurdi",
      "Jarimawa",
      "Joben-Yamma",
      "Kiyawa",
      "Kwajali",
      "Majin Gini",
      "Riminbai",
      "Romo",
      "Santar Lungu",
      "Sare Sare",
      "Sarkin Iya",
      "Ungwan Waimma",
      "Wuro Bagga",
      "Yar Tofa"
    ]
  },
  {
    state: "Kano",
    lga: "Bebeji",
    postal_codes: [
      "711104"
    ],
    streets: [
      "Anadariya",
      "Baguda",
      "Bebeji",
      "Churta Biki",
      "Damau",
      "Dawakin Dogo",
      "Durumawa",
      "Gargai",
      "Gunki",
      "Gwarmai",
      "Jibga",
      "Kofa",
      "Kuki",
      "Rahama",
      "Ranka",
      "Ranta",
      "Tariwa",
      "Wak",
      "Yak",
      "Yakun",
      "Yanshere"
    ]
  },
  {
    state: "Kano",
    lga: "Bichi",
    postal_codes: [
      "703101"
    ],
    streets: [
      "Aawa",
      "Abakur",
      "Badume",
      "Beguwa",
      "Belli",
      "Bichi",
      "Chiromawa",
      "D/Dorawa",
      "Daddo",
      "Damargu",
      "Daminawa",
      "Danzabuwa",
      "Dokoki",
      "Fagwalo",
      "Garun Bature",
      "Hagawa",
      "Hugulawa",
      "Iyawa",
      "Kakari",
      "Kaukau",
      "Kawaje",
      "Kungu",
      "Kwamarawa",
      "Kyauta",
      "Malikawar Garu",
      "Malikawr Sarari",
      "Marga",
      "Muntsira",
      "Rimaye",
      "Sabo",
      "Sanakur",
      "Saye",
      "Sum Sum",
      "Tinki",
      "Tsaure",
      "Tukubi",
      "Waire",
      "Yan Bundu",
      "Yan Gwarzo",
      "Yan Lami",
      "Yandutse",
      "Zukumi"
    ]
  },
  {
    state: "Kano",
    lga: "Bunkure",
    postal_codes: [
      "710103"
    ],
    streets: [
      "Barkum",
      "Bono",
      "Chirin",
      "D/Dundu",
      "Dundu",
      "Dususu",
      "Falingo",
      "Gabo",
      "Gafan",
      "Garanga",
      "Gora",
      "Gurjiya",
      "Gwamma",
      "Gwaneri",
      "Jalabi",
      "Jallorawa",
      "Jaroji",
      "Karnawa",
      "Kokotawa",
      "Kumurya",
      "Sabon ruwa",
      "Satigal",
      "Shiye",
      "Tsamabaki",
      "Tudungali",
      "Tugugu",
      "Zanga"
    ]
  },
  {
    state: "Kano",
    lga: "Danbatta",
    postal_codes: [
      "702104"
    ],
    streets: [
      "Ajumawa",
      "Barebari",
      "Danratta",
      "Danya",
      "Diggol",
      "Dukewa",
      "Dungurumi",
      "F/Dashi",
      "Fayam-Fayam",
      "Fogolawa",
      "Galoru",
      "Gwalaiba",
      "Gwanda",
      "Gwarabjawa",
      "Gwauran Maje",
      "Hazo",
      "Kadandani",
      "Katsarduwa",
      "Kore",
      "Kwasauri",
      "Mahuta",
      "Nassarawa",
      "Rade",
      "Ruwantsa",
      "Sansan",
      "Satame",
      "Tabo",
      "Takai",
      "Yam Mawa",
      "Yambawa",
      "Yanlada",
      "Zago"
    ]
  },
  {
    state: "Kano",
    lga: "Dawaki Kudu",
    postal_codes: [
      "713104"
    ],
    streets: [
      "Behun",
      "Dabakwari",
      "Danbagina",
      "Dasan Dosan",
      "Dawaki",
      "Dawakin Kudu",
      "Dawakji",
      "Gano Gumaka",
      "Gurjiya",
      "Jido",
      "Kadawa",
      "Kamgata",
      "Kantsi",
      "Kanwa",
      "Kwagwar Kaza",
      "M. Mata",
      "Mabarin Taba",
      "Muras",
      "Runa",
      "Santolo",
      "Sarai",
      "T/Gabas",
      "Takai",
      "Tamburawa",
      "Tanagar",
      "Tar Tofa",
      "Tsakuwa",
      "Ungwar Duniya",
      "Yanbarci",
      "Yanfari",
      "Yankatsare",
      "Yargay",
      "Zogarawa"
    ]
  },
  {
    state: "Kano",
    lga: "Dawakin Tofa",
    postal_codes: [
      "701101"
    ],
    streets: [
      "Alajawa",
      "B/Tumau",
      "Babban Ruga",
      "Badau",
      "Bagari",
      "Bambarawa Nasara",
      "Bankaura",
      "Chedi",
      "Dandalama",
      "Dawanau",
      "Dnaguguwa",
      "Dungurawa Kwa",
      "F/Kawo",
      "Jalli",
      "Kaleku",
      "Kunnawa",
      "Kwidawa",
      "Marke",
      "Rumi",
      "Sharkakiya",
      "Tattarawa",
      "Tumfefi",
      "Ungwar Jobenkun",
      "Ungwar Rimi",
      "Yanrutu",
      "Yelwa"
    ]
  },
  {
    state: "Kano",
    lga: "Doguwa",
    postal_codes: [
      "710105"
    ],
    streets: [
      "Bakarfa",
      "Bebeji",
      "Dadabo",
      "Dadinkowa",
      "Dandoki",
      "Dariyar Kudu",
      "Doguwa",
      "Falgore",
      "Fanyabo",
      "G/Makera",
      "G/Shere",
      "Jangefe",
      "Katsinawa",
      "Lungu",
      "Mahuta",
      "Maigodo",
      "Maikwadira",
      "Makarfi",
      "Malamawa",
      "Maraku",
      "Muchia",
      "Murai",
      "Pegi",
      "Ragada",
      "Ririwai",
      "Sabon Kwara",
      "Sabuwar",
      "Shiburu",
      "Surutwawa",
      "Tagwaye",
      "Tanalafiya",
      "Tilanbawa",
      "Tsauni",
      "U/Masama",
      "U/Tanko",
      "U/Turai",
      "Ungwar Tsohon-Sarki",
      "Zenabi"
    ]
  },
  {
    state: "Kano",
    lga: "Gabasawa",
    postal_codes: [
      "702102"
    ],
    streets: [
      "Chikawa",
      "Dadin Duniya",
      "Dagar",
      "Darinawa",
      "Doga",
      "Gabasawa",
      "Gambawar Kanawa",
      "Garun Danga",
      "Gumawa",
      "Gunduwawa",
      "Guruma",
      "Jigawa",
      "Jigoron Kanawa",
      "Jijitar",
      "Joda",
      "K/Yunbu",
      "Kafamai",
      "Karmami",
      "Kawo",
      "Kiyawa",
      "Kumbo",
      "Kwakwashi",
      "Larabawa",
      "Mazangudu",
      "Mazauta",
      "Mekiya",
      "Saiye",
      "Santsi",
      "Sauna",
      "Shana",
      "Tagwamma",
      "Tankarau",
      "Tofai",
      "Wadugul",
      "Wailare",
      "Wasarde",
      "Yadai",
      "Yaltan Arewa",
      "Yaltan Kudu",
      "Yamar Fulani",
      "Yandake",
      "Yangwam",
      "Yar Zabaina",
      "Yunbu",
      "Zakirai",
      "Zango",
      "Zugochi"
    ]
  },
  {
    state: "Kano",
    lga: "Garko",
    postal_codes: [
      "712101"
    ],
    streets: [
      "Buda",
      "Dal",
      "Garinali",
      "Garko",
      "Gurjiya",
      "Kafin Malamai",
      "Katimari",
      "Kawo",
      "Kera",
      "Kwas",
      "Lamire",
      "Maida",
      "Makadi",
      "Raba",
      "Sanni",
      "Sarina",
      "Tsakuwardal",
      "Yarka",
      "Zakarawa"
    ]
  },
  {
    state: "Kano",
    lga: "Garun Malam",
    postal_codes: [
      "711103"
    ],
    streets: [
      "Agawa",
      "Chiromawa",
      "Dumati",
      "Durawar Sallan",
      "Garun Babba",
      "Garun Malam",
      "Jobawa",
      "Kuiwe Dan Maura",
      "Yadakwari",
      "Yanabawa",
      "Zango"
    ]
  },
  {
    state: "Kano",
    lga: "Gaya",
    postal_codes: [
      "713102"
    ],
    streets: [
      "Aku",
      "Amarawa",
      "Argida",
      "Balan",
      "Bangashe",
      "Fani Dau",
      "G/Sarki",
      "Gamarya",
      "Gamoji",
      "Gaya",
      "Gomo",
      "Gul",
      "Hausawa",
      "Jibawa",
      "Jobe",
      "Kademi",
      "Kazurawa",
      "Kera",
      "Larau",
      "Maimakawa",
      "Masabai",
      "Moda",
      "Shagogo",
      "Wudilawa",
      "Y. Audu",
      "Yankau",
      "Zanbur"
    ]
  },
  {
    state: "Kano",
    lga: "Gezawa",
    postal_codes: [
      "702101"
    ],
    streets: [
      "Abasawa",
      "Amarawa",
      "Andawa",
      "Aujarawa",
      "Babawa",
      "Badan",
      "Bangare",
      "Bujawa",
      "Charo",
      "Dagazam",
      "Dan Madanho",
      "Danawa",
      "Danja",
      "Danzaki",
      "Dausayi",
      "Gawo",
      "Gezawa",
      "Gidi",
      "Goforo",
      "Gunduwawa",
      "Indabo",
      "Jogana",
      "Katewa",
      "Kutil",
      "Kwagwar",
      "Kwasan Kwami",
      "L/Kwagwar",
      "Ranawa",
      "Sabo Gezawa",
      "T/Babba",
      "Tofa",
      "Tsalle",
      "Tsamiyar Kara",
      "Tumbau",
      "Uran",
      "Wangari",
      "Wasardi",
      "Yangwan",
      "Yarkogi",
      "Zango"
    ]
  },
  {
    state: "Kano",
    lga: "Gwale/Dala",
    postal_codes: [
      "700103"
    ],
    streets: [
      "Aburawa",
      "Bafin/Ruwa",
      "Dadankaya",
      "Dandunshi",
      "Fuska Arewa",
      "Gandu",
      "K/Lunkwi",
      "K/Waika",
      "Man/Ladan",
      "Tudun Yola",
      "Waika",
      "Yalwa",
      "Yan/Tandu"
    ]
  },
  {
    state: "Kano",
    lga: "Gwarzo",
    postal_codes: [
      "704101"
    ],
    streets: [
      "Badari",
      "Baderi",
      "Dakwara",
      "Dan Kado",
      "Dan Madadi",
      "Dan Nafada",
      "Dandawa",
      "Danja",
      "Dogami",
      "Fada",
      "Fadamar Fulani",
      "Gangare",
      "Garin Sarki Baka",
      "Getso",
      "Gwarzo",
      "Jaga",
      "Jama Yan Turu",
      "Kagon Kura",
      "Karar Tudu",
      "Karkari",
      "Kazoge",
      "Korkari",
      "Koyar",
      "Kutama",
      "Kwami",
      "Lakwaya",
      "Maimika",
      "Makan Wata",
      "Mariri",
      "Marori",
      "Moda",
      "Naibi",
      "Nassarawa",
      "Ratawa",
      "Rije (Riji)",
      "Sabon Birni",
      "Sabon Gwarzo",
      "Salihawa",
      "Tsauni",
      "Tumfafi",
      "Ungwar Tudu",
      "Wari Kado",
      "Yadau",
      "Yambashi",
      "Yangaruza",
      "Zangarmawa"
    ]
  },
  {
    state: "Kano",
    lga: "Kabo",
    postal_codes: [
      "704103"
    ],
    streets: [
      "Balan",
      "Baskore",
      "Binashi",
      "Dan Maliki",
      "Dugabau",
      "Durun",
      "Gabasawa",
      "Gadiya",
      "Garo",
      "Gommo",
      "Goza",
      "Gude",
      "Hauwade",
      "Kabo",
      "Kanwa Zango",
      "Kanya",
      "Karangiyare",
      "Katsinawa",
      "Kazo",
      "Malam Gajere",
      "Massanawa",
      "Nasarawa",
      "Sani",
      "Shabawa",
      "Ungwan Wusama",
      "Walawa",
      "Wari",
      "Yadau"
    ]
  },
  {
    state: "Kano",
    lga: "Karaye",
    postal_codes: [
      "704104"
    ],
    streets: [
      "Adama",
      "Barbaji",
      "Bauni",
      "Citama",
      "Dadinkowa",
      "Danzuwa",
      "Daura",
      "Daurawa",
      "Figi",
      "Jajaye",
      "Kalako",
      "Karaye",
      "Karshi",
      "Kumbu Gawa",
      "Kwanyawa",
      "Kyari",
      "Ma",
      "Nasarawa",
      "Saunagari",
      "Tofa",
      "Turawa",
      "Ungawar Randi",
      "Ungwar Alhazawa",
      "Ungwar Dawa",
      "Yola"
    ]
  },
  {
    state: "Kano",
    lga: "Kibiya",
    postal_codes: [
      "710102"
    ],
    streets: [
      "Agiri",
      "Bacha",
      "Burmuni",
      "Chaibo",
      "Dungu",
      "Durba",
      "Dususu",
      "Falange",
      "Fammar",
      "Fanchi",
      "Gadako",
      "Gari",
      "Gingiya",
      "Gunda",
      "Jabanni",
      "Jar Mawa",
      "Kadigana",
      "Kibiya",
      "Kuluki",
      "Kure",
      "Lausu",
      "Madachi",
      "Nariya",
      "Sanda",
      "Sarari",
      "Shingi",
      "Tarai",
      "U/Liman"
    ]
  },
  {
    state: "Kano",
    lga: "Kiru",
    postal_codes: [
      "711105"
    ],
    streets: [
      "Baawa",
      "Bauda",
      "Dangora",
      "Danshoshiya",
      "Dashi",
      "Daurawa",
      "Dum",
      "Jamar Barde",
      "Jibya",
      "Kadangaru",
      "Kankan",
      "Kiru",
      "Kogo",
      "Lamin Kwoi",
      "Mallam Bature",
      "Maraku",
      "Maska",
      "Rangas",
      "Sagi",
      "Sarkama",
      "Tsaudawa",
      "U/Isakuwa",
      "Ungwar Kaka",
      "Ungwar Kwari",
      "Ungwar Musa",
      "Yako",
      "Yalwa",
      "Yam",
      "Zuwo"
    ]
  },
  {
    state: "Kano",
    lga: "Kumbotso",
    postal_codes: [
      "700104"
    ],
    streets: [
      "Bechi",
      "Challawa",
      "Damfami",
      "Dan Gwauro Hago",
      "Dan Gwauro Illiyasu",
      "Dan Maliki",
      "Danbare",
      "Dangwauro",
      "Farawa",
      "Gaida",
      "Guringawa",
      "Gwazaya",
      "Hawandawaki",
      "Kayi Panshekara",
      "Krinbo",
      "Kumbotso",
      "Kure Ken",
      "Kusaba",
      "Kuyan Ta Inna",
      "Kuyan Tasidi",
      "Limana",
      "Maidinawa",
      "Mariri",
      "Panshekara",
      "Runkusawa",
      "Samegu",
      "Sarkin Shanu",
      "Shekar Barde",
      "Shekar Madaki",
      "Tamburawa",
      "U/Rimi",
      "Umarawa",
      "Unguwar Yamu",
      "Wailari",
      "Yankusa",
      "Yanshana"
    ]
  },
  {
    state: "Kano",
    lga: "Kunchi",
    postal_codes: [
      "703103"
    ],
    streets: [
      "B/Sadawa",
      "Baje",
      "Birkin",
      "Dankwai",
      "Dunbulin",
      "Dunkwai",
      "G/Sheme",
      "Gwadama",
      "Gwarmai",
      "Jodade",
      "Kaya",
      "Kuku",
      "Kunchi",
      "Luka",
      "Magawata",
      "Matan Fada",
      "Pollw",
      "Shamakawa",
      "Shuwaki",
      "Tofawa",
      "Unguwar Gyartai",
      "Yan Kifi",
      "Yandadi"
    ]
  },
  {
    state: "Kano",
    lga: "Kura",
    postal_codes: [
      "711101"
    ],
    streets: [
      "Danhassan",
      "Dukawa",
      "Gamadam",
      "Gundutse",
      "Imawa",
      "Imawakore",
      "Karfi",
      "Kosawa",
      "Kunshama",
      "Kura",
      "Mudawa",
      "Rugar Duka",
      "Sadauki",
      "Sayawa",
      "Shafawa",
      "Tofa",
      "Yakasai",
      "Yalwa"
    ]
  },
  {
    state: "Kano",
    lga: "Madobi",
    postal_codes: [
      "711102"
    ],
    streets: [
      "Abarchi",
      "Agalawa",
      "Bakinkogi",
      "Burji",
      "Chiinkoso",
      "Daburau",
      "Dan Maryame",
      "Dan\u2019auta",
      "Danzo Gari",
      "Gazana",
      "Gora",
      "Kafin Agur",
      "Kanwa",
      "Kaura Mata",
      "Kubarachi",
      "Kundurum",
      "Kwankwaso",
      "Madobi",
      "Ningawa",
      "Rikadawa",
      "Ruga",
      "Yakun"
    ]
  },
  {
    state: "Kano",
    lga: "Makoda",
    postal_codes: [
      "702105"
    ],
    streets: [
      "Bakarari",
      "Chidari",
      "Danya",
      "Dunawa",
      "Ganji",
      "Jibya",
      "Koguna",
      "Mai-Unguwa",
      "Maitse Dau",
      "Nakarari",
      "Sabon Ruwa",
      "Tabo",
      "Tangaji",
      "Yamawa",
      "Zago"
    ]
  },
  {
    state: "Kano",
    lga: "Minjibir",
    postal_codes: [
      "702103"
    ],
    streets: [
      "Abudakawa",
      "Agalawa",
      "Agarandawa",
      "Azore",
      "Bagurawa",
      "Beguwa",
      "Damusawa",
      "Dauni",
      "Daurawa",
      "Dingin",
      "Dukawa",
      "Dukuji",
      "Dumawa",
      "Farawa",
      "Farke",
      "Gandirwawa",
      "Garke",
      "Gasgainu",
      "Gawo",
      "Gezagezawa",
      "Goda",
      "Gurjiya",
      "Gyaranya",
      "Jamaare",
      "Kankarawa",
      "Kantama Baba",
      "Kazawa",
      "Koya",
      "Kuchir Chiwa",
      "Kukana",
      "Kunya",
      "Kurma",
      "Kuro",
      "Kuru",
      "Kwarkiya",
      "Ladan",
      "Madawa",
      "Magarawa",
      "Marke",
      "Minjibir",
      "Runfa",
      "Sanbaluna",
      "Sarbl",
      "Shagen",
      "Tsage",
      "Tsakuwa",
      "Tsankiya",
      "Tunkunawa",
      "Wakamawa",
      "Wasai",
      "Yabawa",
      "Yajin Rana",
      "Yargaya",
      "Yola",
      "Yukana",
      "Z/Dangwali",
      "Zabainawar",
      "Zango",
      "Zura"
    ]
  },
  {
    state: "Kano",
    lga: "Rano",
    postal_codes: [
      "710101"
    ],
    streets: [
      "Barnawa",
      "Burum",
      "Dususu",
      "Faran",
      "Fassi",
      "Fiyaran",
      "Gorabi",
      "Jellorawa",
      "Juma",
      "Kaiwa",
      "Kalambu",
      "Kundun",
      "Kunkura",
      "Lafsu",
      "Madaci",
      "Mashe",
      "Rano",
      "Rurum",
      "Saji",
      "Sanda",
      "Shike",
      "Tofa",
      "Torankawa",
      "Tsaure",
      "Tum",
      "Yado",
      "Yalwa",
      "Yankanchi",
      "Zambur",
      "Zanyau",
      "Zurgu"
    ]
  },
  {
    state: "Kano",
    lga: "Rimin Gado",
    postal_codes: [
      "701102"
    ],
    streets: [
      "Butubutu",
      "D/Gulu",
      "Dan Isa",
      "Gulu",
      "Indabo",
      "Janguza",
      "Jili",
      "Juli",
      "Karofi Yashi",
      "Maigari",
      "Rimin Gado",
      "Rinji",
      "Sakaratsa",
      "Tamawa",
      "Tuji",
      "Ungwan Rimi",
      "Wangara",
      "Yalwa",
      "Yan Kuni",
      "Yango"
    ]
  },
  {
    state: "Kano",
    lga: "Rogo  Zip Codes",
    postal_codes: [
      "704105"
    ],
    streets: [
      "Bari",
      "Beli",
      "Dan Sambo",
      "Dederi",
      "Falgore",
      "Fulatan",
      "Gidanjaro",
      "Gwan Gwan",
      "Kadafa",
      "Kadana",
      "Makwanyawa",
      "Nasarawa",
      "Rogo",
      "Ruwanbago",
      "Tsohuwar/Rogo",
      "Uguwar Sundu",
      "Ung. Makera",
      "Yammali",
      "Zamfarawa",
      "Zarewa"
    ]
  },
  {
    state: "Kano",
    lga: "Sumaila",
    postal_codes: [
      "712102"
    ],
    streets: [
      "Alfindi",
      "Bagagare",
      "Baji",
      "Bango",
      "Beta",
      "Birminawa",
      "Bunturu",
      "Dambazau Yamma",
      "Dando",
      "Dantsawa",
      "Doguwar Dorowa",
      "Doka",
      "Faradachi",
      "Farin Dutse",
      "Gajigi",
      "Gala",
      "Gani",
      "Garfa",
      "Gediya",
      "Giginya Biyar",
      "Gwanda",
      "Jisai",
      "Kanawa",
      "Kawo",
      "Madobi",
      "Magami",
      "Masu",
      "Matugwai",
      "Rimi",
      "Riyi",
      "Rumo",
      "Sabongida",
      "Sitti",
      "Sumaila",
      "Yamma"
    ]
  },
  {
    state: "Kano",
    lga: "Tarauni/Fegge  Z",
    postal_codes: [
      "700102"
    ],
    streets: [
      "Tudun Wada"
    ]
  },
  {
    state: "Kano",
    lga: "Tofa",
    postal_codes: [
      "701103"
    ],
    streets: [
      "Doka",
      "Dokadawa",
      "Dutwatsu",
      "Fofa",
      "Ginsawa",
      "Kadawa",
      "Kazardawa",
      "Kwami",
      "Lambu",
      "Langel",
      "Rinji",
      "Sabon Gari Katsalle",
      "Yango",
      "Yanoko",
      "Yarimawa"
    ]
  },
  {
    state: "Kano",
    lga: "Tsanyawa",
    postal_codes: [
      "703102"
    ],
    streets: [
      "Baje",
      "Bumai",
      "Dadarawa",
      "Dadarawa Tsohuwa",
      "Dakwai",
      "Dumbulum",
      "Farsa",
      "Gozaki",
      "Gurun",
      "Harbau",
      "Jamar\u2019a",
      "Jigilawa",
      "Kabagiwa",
      "Katsale",
      "Kokai",
      "Kuka",
      "Kwandawa",
      "Nassarawa",
      "Rafin Tsamiya",
      "Runji",
      "Tatsan",
      "Tsanyawa",
      "Yakanawa",
      "Yammaman",
      "Yanawaki",
      "Yancibi",
      "Yanganau",
      "Yankamaye",
      "Zaroc"
    ]
  },
  {
    state: "Kano",
    lga: "Tudun Wada",
    postal_codes: [
      "710104"
    ],
    streets: [
      "Baburi",
      "Bul",
      "Burun Burun",
      "Dalawa",
      "Fala",
      "Faskar Wambai",
      "Gazobi",
      "Hayindenu",
      "Jammaje",
      "Jandutse",
      "Jangefe",
      "Jeli",
      "Jita",
      "Kafin Dalawa",
      "Kankanu",
      "Karefa",
      "Nata Ala",
      "Rugurugu",
      "Ruwan Tabo",
      "Shuwaki",
      "Shuwi",
      "Sumana",
      "Tudun Wada",
      "Wuna",
      "Yar Fulani",
      "Yar Yasa",
      "Yarmaraya",
      "Yelwa"
    ]
  },
  {
    state: "Kano",
    lga: "Ungogo",
    postal_codes: [
      "700105"
    ],
    streets: [
      "Adaraye",
      "Alhrani",
      "Amar Zakawa",
      "Bacirawa",
      "Bagujan",
      "Ciromawa",
      "Dankunkuru",
      "Dausayi",
      "Doka",
      "Dorayi",
      "Fanisau",
      "Garinlya",
      "Gayawa",
      "Gera",
      "Hoto",
      "Indabo",
      "Inkyan",
      "Inusawa Babba",
      "Inusawa Karawa",
      "Jajira",
      "Kadawa",
      "Kakurun",
      "Kanawa",
      "Kansuwa",
      "Kantsi",
      "Karo",
      "Kauranchi",
      "Kawari",
      "Kera",
      "Koranci",
      "Kududu Fawa",
      "Kwajalawa",
      "Kyaran",
      "Malamawa",
      "Mushuni",
      "Rafin Mallam",
      "Rangaza",
      "Rijiyar Dinya",
      "Rijiyar Zaki",
      "Rimi",
      "Rimi Gata",
      "Rimi Zakara",
      "Sabon Gari",
      "Tarda",
      "Tudun Fulani",
      "Umasawa",
      "Wachani",
      "Watari",
      "Wujanare",
      "Yada Kunya",
      "Yan Ali",
      "Yanmata",
      "Yola",
      "Z/Babba",
      "Zango",
      "Zaura Dan Baba",
      "Zikaya"
    ]
  },
  {
    state: "Kano",
    lga: "Wudil",
    postal_codes: [
      "713101"
    ],
    streets: [
      "Achika",
      "Audaga",
      "Bange",
      "Buda",
      "Dagumawa",
      "Dal",
      "Darki",
      "Gariko",
      "Garin Ali",
      "Guna",
      "Gware",
      "Indabo",
      "Juma",
      "Kafin Malami",
      "Kausani",
      "Kawo",
      "Kwas",
      "Lajawa",
      "Maida",
      "Makadi",
      "Makera",
      "Mandawari",
      "Raba",
      "Tsakuwadal",
      "Utai",
      "Wudil",
      "Yarka"
    ]
  },
  {
    state: "Katsina",
    lga: "Danmusa",
    postal_codes: [
      "821104"
    ],
    streets: [
      "Yan-Tumaki-Galadima"
    ]
  },
  {
    state: "Katsina",
    lga: "Daura",
    postal_codes: [
      "824101"
    ],
    streets: [
      "Don-Nakola Garjiya"
    ]
  },
  {
    state: "Katsina",
    lga: "Kankara",
    postal_codes: [
      "832102"
    ],
    streets: [
      "Unguwar Alh. Garba"
    ]
  },
  {
    state: "Katsina",
    lga: "Kusada",
    postal_codes: [
      "822102"
    ],
    streets: [
      "Aganta",
      "Baurawa",
      "Boko",
      "Dangamau",
      "Dudunni",
      "Kai-Kai",
      "Kofa",
      "Kusada",
      "Magama-Gidan Mutun Daya",
      "Mairana",
      "Mawashi",
      "Tufani",
      "Yashe"
    ]
  },
  {
    state: "Katsina",
    lga: "Mai-Adua",
    postal_codes: [
      "824102"
    ],
    streets: [
      "Baida",
      "Buduma",
      "Bula",
      "Bumbum",
      "Daba",
      "Dadin Sarki",
      "Dagon Hawa",
      "Dagura",
      "Dan Nasara",
      "Dan Yawa",
      "Danmisa",
      "Dansawa",
      "Dunyashe",
      "Galadimawa",
      "Garon Maje",
      "Gojo-Gogo",
      "Guzu",
      "Gwajo-Gwajo",
      "Jassai",
      "Jirdede",
      "Ka Dangwaras",
      "Kahe",
      "Kalansanmi",
      "Katsinawa",
      "Kokutuko",
      "Kongolam",
      "Koza",
      "Kudi Jika",
      "Kurchi",
      "Kwadage",
      "Madaddaga",
      "Mai Daniya",
      "Mai Faru",
      "Mai Gari",
      "Mai Kwamame",
      "Mai-Adua",
      "Maikoni",
      "Maiturmi",
      "Makerawa",
      "Muludu",
      "Natsalle",
      "Saitawa",
      "Shabewa",
      "Sharta",
      "Shekiya",
      "Shiroka",
      "Tadi",
      "Tafakai",
      "Tilla",
      "Tsabu",
      "Tsauri",
      "Tsiga-Hamisu",
      "Tsohou Birni",
      "Tuga",
      "Unguwar Jimmai",
      "Unguwar Tuka",
      "Wala",
      "Yan Harkum",
      "Yan Kara",
      "Yar Yandi",
      "Yarima Jatau",
      "Yarogel"
    ]
  },
  {
    state: "Katsina",
    lga: "Malumfashi",
    postal_codes: [
      "832101"
    ],
    streets: [
      "Agagiwa",
      "Allah Madagara",
      "Almakiyayi",
      "Birin Dawa",
      "Dan-Sarai",
      "Dayi",
      "Dinyar Makeri",
      "Dogon Marke",
      "Fanisau",
      "Gamzaga",
      "Gandum Karfi",
      "Gangara",
      "Gora",
      "Gorar-Dansaka",
      "Gwanamarde",
      "Karfi",
      "Kuringaja",
      "Kurmin Gafa",
      "Kurmin Yan Daddawa",
      "Lamintani",
      "Layin Ministra",
      "M/Kankara",
      "Makaurachi",
      "Malumfashi A",
      "Malumfashi B",
      "Marmara",
      "Na-Alama",
      "Na-alma",
      "Rereji",
      "Ruwan Sanyi",
      "Sabon Gari",
      "Salihawa",
      "Tashar Ali",
      "Tashar Fulani",
      "Wanzamai",
      "Ya-Kwakare",
      "Yaba",
      "Yan Mama",
      "Yan-Janku",
      "Yan-Mama",
      "Yar Tashi",
      "Yaro",
      "Zamzago"
    ]
  },
  {
    state: "Katsina",
    lga: "Mashi",
    postal_codes: [
      "823102"
    ],
    streets: [
      "Agalla",
      "Badauri",
      "Bamle",
      "Birnin Kuka",
      "Dindiyel",
      "Doguru",
      "Dokawa",
      "Gallu",
      "Jigawa",
      "Karawa",
      "Korau",
      "Majigiri",
      "Mashi",
      "Morawa",
      "S/Rijiya",
      "Saye",
      "Shargalle",
      "Sonkaya",
      "Tamilo",
      "Tudu",
      "Yamal",
      "Yar Daddo"
    ]
  },
  {
    state: "Katsina",
    lga: "Matazu",
    postal_codes: [
      "833102"
    ],
    streets: [
      "Dan-Kwari",
      "Dissi",
      "Gidan-Dangata",
      "Gidan-Karo",
      "Gwarjo",
      "Gyazawa",
      "Jataka",
      "Jumawa",
      "Karaduwa",
      "Karmatako",
      "Kogari",
      "Matazu",
      "Mazoji",
      "Rinjin-Gora",
      "Rinjin-Idi",
      "Sabon Garin Matazu",
      "Sayaya",
      "Tashar Gurgu"
    ]
  },
  {
    state: "Katsina",
    lga: "Musawa",
    postal_codes: [
      "833101"
    ],
    streets: [
      "Aljawa",
      "Daminawa",
      "Dan Gani",
      "Dan Janku",
      "Dan Kado",
      "Farin-Dutse",
      "Filalawa",
      "Garu",
      "Gidan-Lumo",
      "Gin-Gin",
      "Jikamshi",
      "Karachi",
      "Katoge",
      "Kauyen-Gide",
      "Kira",
      "Kiryoyi",
      "Kurkujan",
      "Kuru",
      "Marabar-Musawa",
      "Musawa",
      "Rijar-Kusa",
      "Sako",
      "Sanyinawa",
      "Tabanni",
      "Tuge",
      "Unguwar-Rinji",
      "Yarradua",
      "Zodawa"
    ]
  },
  {
    state: "Katsina",
    lga: "Rimi",
    postal_codes: [
      "822103"
    ],
    streets: [
      "Abukar",
      "Allaraini",
      "Bardayya",
      "Bujawa",
      "Dan Musa",
      "Eka",
      "Fardami",
      "Iyatawa",
      "Iyatawu",
      "Kadandani",
      "Karare",
      "Kurabau",
      "Kuraye",
      "Lambar Rimi",
      "Madunka",
      "Magama",
      "Majen-Gobir",
      "Makurda",
      "Makwalla",
      "Masabo",
      "Remawa",
      "Rimi",
      "Rimin Guza",
      "Sabob Gari",
      "Siyya",
      "Tzegero"
    ]
  },
  {
    state: "Katsina",
    lga: "Sabuwa",
    postal_codes: [
      "830104"
    ],
    streets: [
      "Albasa",
      "Awala",
      "Damari",
      "Doka",
      "Dudun Ma\u2019azu",
      "Gamji",
      "Gazari",
      "Ginanna",
      "Gobirawa",
      "Hayin Issau",
      "Inonon Kabalawa (B)",
      "Inonon Madawaki (A)",
      "Inonon Makera (C)",
      "Inonon Malamai (D)",
      "Kabalawa",
      "Katsalle",
      "Machika",
      "Mai Bakko",
      "Mazare",
      "Nassarawa Daji",
      "Rafin Iwa",
      "Rumada",
      "Sabuwa",
      "Sarkin Dawa",
      "Sayau",
      "Un-Habibu",
      "Ung madugu",
      "Ung-Abdu",
      "Ung-Adamu",
      "Ung-Alh Tanimu Gagarkuwa",
      "Ung-Bako Banga",
      "Ung-Dabo",
      "Ung-Donkinari",
      "Ung-Garba",
      "Ung-Halidu",
      "Ung-Hamza",
      "Ung-Iliya",
      "Ung-Kadarko",
      "Ung-Kanawa",
      "Ung-Maigaiya",
      "Ung-Maiwasa",
      "Ung-Sani",
      "Unn-Kanta",
      "Ya Lagwada",
      "Yar Kaka",
      "Zaje-Zaji"
    ]
  },
  {
    state: "Katsina",
    lga: "Safana",
    postal_codes: [
      "821103"
    ],
    streets: [
      "B/Dahu",
      "Bare-Bari",
      "Barkiya",
      "Baude",
      "Baure",
      "Birchi",
      "Dabbana Duhu",
      "Dan-Jukku",
      "Dan-Magaya",
      "Gora",
      "Guzarawa",
      "Gwanzo",
      "Illela",
      "Kufan Agga",
      "Kunamawa",
      "Kurfi",
      "Kware",
      "Maikada",
      "Mammadau",
      "Moniya",
      "Nasarrawa",
      "Rawayau",
      "Runka",
      "Sabon Gari",
      "Safana",
      "Tamawa",
      "Tamu",
      "Tsakiya",
      "Tsauri",
      "Unadau",
      "Wurma"
    ]
  },
  {
    state: "Katsina",
    lga: "Sandamu",
    postal_codes: [
      "824103"
    ],
    streets: [
      "Dadin-Kowa",
      "Damagi",
      "Danji",
      "Duku-Duku",
      "Fago",
      "Gazori",
      "Ingawa",
      "Jar-Kuka",
      "Jiba",
      "Kaibaki",
      "Karkarku",
      "Katsayal",
      "Kwasarawa",
      "Lemo",
      "Lugga",
      "Markarku",
      "Rade",
      "Rijiyar Tsamiya",
      "Ruma",
      "Ruwau-Dutsi",
      "Sandamu",
      "Yakawada",
      "Yan-Manuwa",
      "Zugai"
    ]
  },
  {
    state: "Katsina",
    lga: "Zango",
    postal_codes: [
      "824104"
    ],
    streets: [
      "Agala",
      "Arautake",
      "Badake",
      "Barege",
      "Bidawa",
      "Bulungudu",
      "Dan Ali",
      "Dargage",
      "Dasha",
      "Dawan-Malam",
      "Ditse",
      "Fantaika",
      "Fiwuni",
      "Fiyuni",
      "Garandama",
      "Garni",
      "Gurda",
      "Gwamba",
      "Gwanba",
      "Huli",
      "Ishiyawa",
      "Jiba",
      "Jirdede",
      "Kanda",
      "Katsayai",
      "Kawarin Malamai",
      "Komo",
      "Kututture",
      "Kwarin-Kudi",
      "Kwarin-Malamai",
      "Madaka",
      "Maibara",
      "Makiyawa",
      "Ragogo-Cidari",
      "Rahamawa",
      "Rijiyar Mata",
      "Rogogo",
      "Rogogo Masabka",
      "Rogogo Yan Tuba (Jama\u2019a)",
      "Rogogon Gabsa",
      "Sara",
      "Unguwar Dima",
      "Unguwar Gaje",
      "Unguwar Kanja",
      "Walawa",
      "Yakubawa",
      "Yanduna",
      "Yar Daje",
      "Yardade",
      "Zagon Kofar Gabas",
      "Zango",
      "Zangon Customs Barracks",
      "Zangon Kachakurawa",
      "Zangon Kofar Yamma",
      "Zangon Kofar Arewa",
      "Zangon Kofar Kudu",
      "Zangon-Katukulo"
    ]
  },
  {
    state: "Kebbi",
    lga: "Alero",
    postal_codes: [
      "863102"
    ],
    streets: [
      "Agwada",
      "Alelu",
      "Alero",
      "Birnin Mallam",
      "Dangaladima",
      "Fagada",
      "Gehuru",
      "Geza",
      "Jadadi",
      "Jan Dutsi",
      "Jiga Birni",
      "Jiga Makera",
      "Katanga",
      "Kimba",
      "Magajin Gari",
      "R/Banwa",
      "S/Fada",
      "Tudun Wada"
    ]
  },
  {
    state: "Kebbi",
    lga: "Alero",
    postal_codes: [
      "863104"
    ],
    streets: [
      "D/ Galadima",
      "Dakala",
      "Gumbulu",
      "Kashin Zama Farafa",
      "Kashin Zama-",
      "Nasarawa",
      "R/ Bauna",
      "Sabiyel",
      "U/ Galadima"
    ]
  },
  {
    state: "Kebbi",
    lga: "Arewa",
    postal_codes: [
      "861106"
    ],
    streets: [
      "Baraje Buii",
      "Chibike",
      "Falde",
      "Fasko",
      "G/Dikko",
      "Gumundai",
      "Gunki",
      "Kangiwa",
      "Muza Jaffeji",
      "Rafin Taska"
    ]
  },
  {
    state: "Kebbi",
    lga: "Arewa",
    postal_codes: [
      "861107"
    ],
    streets: [
      "Bachaka",
      "Danstohuwa",
      "Dantsoho",
      "Daura",
      "Jantullu",
      "Jarkuka",
      "Laima",
      "Sakwaba",
      "Sarka",
      "Yeldu"
    ]
  },
  {
    state: "Kebbi",
    lga: "Augie",
    postal_codes: [
      "861104"
    ],
    streets: [
      "Augie",
      "Bagaye",
      "Dundaye",
      "IIIela Rafi",
      "Kwaido",
      "Mera",
      "Yola",
      "Zagi"
    ]
  },
  {
    state: "Kebbi",
    lga: "Augie",
    postal_codes: [
      "861105"
    ],
    streets: [
      "Awade",
      "B/Tude",
      "Bayawa",
      "Bubuce",
      "Gudale",
      "Tiggi"
    ]
  },
  {
    state: "Kebbi",
    lga: "Bagudo",
    postal_codes: [
      "871101"
    ],
    streets: [
      "Bagudo",
      "Bahindi",
      "Bokki(Doma)",
      "Geza",
      "Gumi",
      "Gyalange",
      "Illelar-Awwal",
      "Kaliel",
      "Kudi",
      "Maraka",
      "Marake",
      "Matsinkai",
      "Rafin Gari",
      "Sharabi",
      "Tuga",
      "Ubandawaki-Gummi"
    ]
  },
  {
    state: "Kebbi",
    lga: "Bagudo",
    postal_codes: [
      "871103"
    ],
    streets: [
      "Bani",
      "Gatswani",
      "Gesharo",
      "Giris",
      "IIIo",
      "Kali",
      "Kasati",
      "Kurkuru",
      "Lolo",
      "Sabon Gari",
      "Tsamiya",
      "Tundi",
      "Yantela"
    ]
  },
  {
    state: "Kebbi",
    lga: "Bagudo",
    postal_codes: [
      "871102"
    ],
    streets: [
      "Bakin Ruwa",
      "G/Fadama",
      "Gandome",
      "Ganten Tudu",
      "Gwamba",
      "Kaoje",
      "Lafagu Grande",
      "Yemusa"
    ]
  },
  {
    state: "Kebbi",
    lga: "Bagudo",
    postal_codes: [
      "871104"
    ],
    streets: [
      "Kende",
      "Kumbobo",
      "Kurgu",
      "Kwarguwai",
      "Kwasara",
      "Maidanenni",
      "Maitambari",
      "S/Gari",
      "Zagda Gari",
      "Zagga"
    ]
  },
  {
    state: "Kebbi",
    lga: "Bunza",
    postal_codes: [
      "862101"
    ],
    streets: [
      "Bunza",
      "Dangaladima",
      "Gwade"
    ]
  },
  {
    state: "Kebbi",
    lga: "Bunza",
    postal_codes: [
      "862102"
    ],
    streets: [
      "Maidahini",
      "Matseri",
      "Modomawa",
      "Raha",
      "Sabon Birni",
      "T/Dannufe"
    ]
  },
  {
    state: "Kebbi",
    lga: "Bunza",
    postal_codes: [
      "862103"
    ],
    streets: [
      "Salawai",
      "Tilli",
      "Zogirma"
    ]
  },
  {
    state: "Kebbi",
    lga: "Dandi",
    postal_codes: [
      "862105"
    ],
    streets: [
      "Bani-zumbu",
      "Buma",
      "Danyaku",
      "Dole Kaina",
      "Fana",
      "Fingilla",
      "Galaru",
      "Geza",
      "Kokani",
      "Kuka",
      "Kutu Kullu",
      "Kwakwaba",
      "Kyengakwai",
      "Maidaji",
      "Maigwaza",
      "Nayalwa",
      "Rundu Bussa",
      "Shiko",
      "Tungage",
      "Tungar Rogo",
      "Unguwar Rafi"
    ]
  },
  {
    state: "Kebbi",
    lga: "Fakai",
    postal_codes: [
      "872102"
    ],
    streets: [
      "B/Tudu",
      "Bajida",
      "Bangu",
      "Bullu",
      "D/Manddanau",
      "Darmi",
      "Garin Awwal",
      "Garin Isa",
      "Gelle",
      "Gulbin Kuka",
      "Inga",
      "Kangi",
      "Kelle",
      "Magaji Fakai",
      "Mahuta",
      "Makera",
      "Marafa",
      "Matseri",
      "Penin Gaba",
      "Rini",
      "S/ Gari/ Yargede",
      "Yarkofoji",
      "Yelwa",
      "Zussun"
    ]
  },
  {
    state: "Kebbi",
    lga: "Gwandu T",
    postal_codes: [
      "860103"
    ],
    streets: [
      "Amore",
      "Bundusule",
      "Dalijan",
      "Danjema",
      "Gwabbare",
      "Gwanyel",
      "Warari"
    ]
  },
  {
    state: "Kebbi",
    lga: "Gwandu T",
    postal_codes: [
      "860102"
    ],
    streets: [
      "Gora",
      "Gumbai",
      "Gyartau",
      "Jariyaje",
      "Karangiyar Sarki",
      "Kurya",
      "Kwazari",
      "Kwazgara",
      "Magama",
      "Malisa",
      "Marafa",
      "Maruda",
      "Naman Goma",
      "Rimaye",
      "Ruggar Dawa",
      "Rumbuki",
      "S/Fana",
      "Sabon Birni",
      "Sesseda",
      "Tufara",
      "Yalango"
    ]
  },
  {
    state: "Kebbi",
    lga: "Gwandu T",
    postal_codes: [
      "860104"
    ],
    streets: [
      "Bada",
      "Dodoru Kambaza",
      "Gamdatobe",
      "Gitta",
      "Gulmere",
      "Illelar Madadi",
      "Madadi",
      "Takari",
      "Tari",
      "Yole Magorama",
      "Yolen Birni"
    ]
  },
  {
    state: "Kebbi",
    lga: "Jega",
    postal_codes: [
      "863101"
    ],
    streets: [
      "Akalawa",
      "Basaura",
      "Dangamaji",
      "Dumbegu",
      "Firchin",
      "Gindi",
      "Illela",
      "Jega Magaji",
      "Kokani",
      "Kyarmi",
      "Maza Goma",
      "Nassarawa",
      "S/Yaki (T/Wada)",
      "Sarkin Fada",
      "U/Kuka",
      "Uban Doma"
    ]
  },
  {
    state: "Kebbi",
    lga: "Jega",
    postal_codes: [
      "863102"
    ],
    streets: [
      "Agwada",
      "Alelu",
      "Alero",
      "Birnin Mallam",
      "Dangaladima",
      "Fagada",
      "Gehuru",
      "Geza",
      "Jadadi",
      "Jan Dutsi",
      "Jiga Birni",
      "Jiga Makera",
      "Katanga",
      "Kimba",
      "Magajin Gari",
      "R/Banwa",
      "S/Fada",
      "Tudun Wada"
    ]
  },
  {
    state: "Kebbi",
    lga: "kalgo",
    postal_codes: [
      "862104"
    ],
    streets: [
      "Badariya",
      "Danaganna",
      "Dangoma",
      "Diggi",
      "Etene",
      "Gangare",
      "Gayi",
      "Hirishi",
      "Kalgo",
      "Keta Fulani",
      "Keta Hausawa",
      "Magarza",
      "Mutubore",
      "T/Wada",
      "Wuro Gauri"
    ]
  },
  {
    state: "Kebbi",
    lga: "kalgo",
    postal_codes: [
      "862105"
    ],
    streets: [
      "Bani-zumbu",
      "Buma",
      "Danyaku",
      "Dole Kaina",
      "Fana",
      "Fingilla",
      "Galaru",
      "Geza",
      "Kokani",
      "Kuka",
      "Kutu Kullu",
      "Kwakwaba",
      "Kyengakwai",
      "Maidaji",
      "Maigwaza",
      "Nayalwa",
      "Rundu Bussa",
      "Shiko",
      "Tungage",
      "Tungar Rogo",
      "Unguwar Rafi"
    ]
  },
  {
    state: "Kebbi",
    lga: "Koko-Besse",
    postal_codes: [
      "871105"
    ],
    streets: [
      "Amiru",
      "Bakoshi",
      "Besse",
      "BESSE 871106",
      "Dada",
      "Dulmeru",
      "Dutsin Mari",
      "Hirini",
      "K/Damba",
      "Kalakala",
      "Koko",
      "Lani",
      "M/ Marukka",
      "Shebba",
      "Shiyar Magaji",
      "Takware",
      "Zaria"
    ]
  },
  {
    state: "Kebbi",
    lga: "Maiyama",
    postal_codes: [
      "863103"
    ],
    streets: [
      "Aida",
      "Andarai",
      "Botoro Gadi",
      "Danwa",
      "Dogon Daji",
      "Gamjeji",
      "Gidiga",
      "Giwatazo",
      "Gumbin Kure",
      "Karaye",
      "Kawara",
      "Kuberi",
      "Kuka Kogo",
      "Kurun Kudu",
      "Kyasuwa",
      "Liba",
      "Maiyama",
      "Mayalo",
      "Mungadi Birni",
      "Ruwan Fili",
      "Sabon Sara",
      "Sambawa",
      "Saradosa",
      "T/ Mamman",
      "Unguwar Kurya",
      "Y/ Kamba",
      "Zara Birni",
      "Zugun Liba"
    ]
  },
  {
    state: "Kebbi",
    lga: "Ngaski",
    postal_codes: [
      "870103"
    ],
    streets: [
      "B/Yauri",
      "G/ Baka",
      "Kambuwa",
      "Kimo",
      "Makirim"
    ]
  },
  {
    state: "Kebbi",
    lga: "Ngaski",
    postal_codes: [
      "870104"
    ],
    streets: [
      "Chipanini",
      "G/ Kwano",
      "G/ Tagware",
      "Kwanga",
      "Libata",
      "Macufa",
      "Ngaski",
      "Utono",
      "Wara"
    ]
  },
  {
    state: "Kebbi",
    lga: "Sakaba",
    postal_codes: [
      "872105"
    ],
    streets: [
      "Adai",
      "Adkwnh",
      "Ahdgoga",
      "Bili",
      "D/ Kolo",
      "Dankan- Kambari",
      "Dirin Daji",
      "Dirin Gari",
      "Dokan Hausawa",
      "Domo Garu",
      "Dongo Manga",
      "Dorowa",
      "Elembelu",
      "Gelwasa",
      "Ghazi",
      "Jan Binni",
      "Jan Dutsi",
      "Jigawa",
      "K/ Hodo",
      "Kaiwar Kasa",
      "Kaiwar Sama",
      "Knata",
      "Kogo",
      "Ma-essah",
      "Madugwa",
      "Magami",
      "Mahuta",
      "Makuku",
      "Mogoro",
      "Niger",
      "Rio",
      "Sakaba",
      "Sembren Manga",
      "Tunga Gwamna",
      "Udun Kudu",
      "Unguwan Raku",
      "Unguwan S/Usara",
      "Unguwan S/Ushe",
      "Usi",
      "WH-Kwebe"
    ]
  },
  {
    state: "Kebbi",
    lga: "Shanga",
    postal_codes: [
      "870105"
    ],
    streets: [
      "Binuwa",
      "Bukunji",
      "Gebbe",
      "Kawara",
      "Kwanji",
      "Samanaji",
      "Sarge",
      "Turgu"
    ]
  },
  {
    state: "Kebbi",
    lga: "Shanga",
    postal_codes: [
      "870106"
    ],
    streets: [
      "Dugu Tsolo",
      "Golongo",
      "Hundeji",
      "Rafin Kirya",
      "Sakace",
      "Sawashi",
      "Shanga",
      "Tabki Tara",
      "Takware"
    ]
  },
  {
    state: "Kebbi",
    lga: "Suru",
    postal_codes: [
      "862108"
    ],
    streets: [
      "Daniya",
      "Ginga",
      "Gwafadi",
      "Hore",
      "Kainiki",
      "Kaji",
      "Kawara",
      "Kwakware",
      "Maikari",
      "Nagwade",
      "Sangelu",
      "Shema",
      "Suru",
      "Takalafiya",
      "Tanikwara",
      "Yarma"
    ]
  },
  {
    state: "Kebbi",
    lga: "Suru",
    postal_codes: [
      "862106"
    ],
    streets: [
      "Aljannare",
      "Bandan",
      "Barbarajo",
      "Bendu",
      "D/Sari",
      "Fanasabo",
      "T/ Alhaji",
      "T/ Mummuni",
      "Tindifai",
      "Zakkuwa"
    ]
  },
  {
    state: "Kebbi",
    lga: "Suru",
    postal_codes: [
      "862107"
    ],
    streets: [
      "Dandawa",
      "G/Taure",
      "Giro",
      "Kwaifa",
      "Matankari"
    ]
  },
  {
    state: "Kebbi",
    lga: "Yauri",
    postal_codes: [
      "870102"
    ],
    streets: [
      "Baha",
      "Chulu",
      "Gungun",
      "Jigima",
      "Kyauru",
      "Ruwan Dorowa",
      "Tondi",
      "Yabo",
      "Zamare"
    ]
  },
  {
    state: "Kebbi",
    lga: "Yauri",
    postal_codes: [
      "870101"
    ],
    streets: [
      "R/ Kuka",
      "T/ Maikaho",
      "Tungar Bindiga"
    ]
  },
  {
    state: "Kebbi",
    lga: "Zuru",
    postal_codes: [
      "872104"
    ],
    streets: [
      "Bedi",
      "Danko",
      "Domo",
      "Dongo",
      "Gwanfi",
      "Kele",
      "Kendu",
      "Koga",
      "Kyabu",
      "Landi",
      "Maraban Dako",
      "Marafa",
      "Sanforo (Filin-Jirgi)",
      "Shindi",
      "T/Maga",
      "Unguwan Gara",
      "Unguwan Joji",
      "Unguwan Kate Ubandawaki",
      "Unguwan Kwanchi Manga",
      "Unguwan Rimi",
      "Unguwan Zuttu",
      "Unguwar Bagna",
      "Unguwar Kobo",
      "Yelmo"
    ]
  },
  {
    state: "Kebbi",
    lga: "Zuru",
    postal_codes: [
      "872101"
    ],
    streets: [
      "Banto Wuya",
      "Barshi Gademe",
      "Bijizo",
      "Chiroma",
      "D\u2019Benzo",
      "D\u2019oh",
      "Dabai",
      "Dabai Same",
      "Dago",
      "Damba",
      "Gamji",
      "Gangara",
      "Garbadu",
      "Gatawa",
      "Gogadi",
      "Gommawa",
      "Gwaram",
      "Isgogo",
      "Jangebe",
      "Kagara",
      "Kahe",
      "Kalgo",
      "Kezge",
      "Klanko",
      "Kseva",
      "Kurawa",
      "Kwendo",
      "Lajinga",
      "Makuwana",
      "Manga",
      "Marai",
      "Matsgi",
      "Msune",
      "Rumu",
      "Ruwan Bore",
      "Ruwan Gizo",
      "Ruwan Gora",
      "Sabon Birni",
      "Sabon Garin Dabai",
      "Seam Saune",
      "Senchi",
      "Sh/Galadima",
      "Sh/Kayaya",
      "Tara",
      "Ukau",
      "Ung. Lalle",
      "Ushe",
      "Zom Zomo"
    ]
  },
  {
    state: "Kebbi",
    lga: "Zuru",
    postal_codes: [
      "872106"
    ],
    streets: [
      "Dago Gari",
      "Dago Karkari",
      "Idgobo",
      "Jambo",
      "Jondo Tuta",
      "Kdumti",
      "Komi Semna",
      "Riatu",
      "Semchlali",
      "Semgongo",
      "Tota",
      "Uhu",
      "Unguwan Galadima",
      "Utmu",
      "Wheleta",
      "Yadi",
      "Zangina"
    ]
  },
  {
    state: "Kebbi",
    lga: "Zuru",
    postal_codes: [
      "872105"
    ],
    streets: [
      "Adai",
      "Adkwnh",
      "Ahdgoga",
      "Bili",
      "D/ Kolo",
      "Dankan- Kambari",
      "Dirin Daji",
      "Dirin Gari",
      "Dokan Hausawa",
      "Domo Garu",
      "Dongo Manga",
      "Dorowa",
      "Elembelu",
      "Gelwasa",
      "Ghazi",
      "Jan Binni",
      "Jan Dutsi",
      "Jigawa",
      "K/ Hodo",
      "Kaiwar Kasa",
      "Kaiwar Sama",
      "Knata",
      "Kogo",
      "Ma-essah",
      "Madugwa",
      "Magami",
      "Mahuta",
      "Makuku",
      "Mogoro",
      "Niger",
      "Rio",
      "Sakaba",
      "Sembren Manga",
      "Tunga Gwamna",
      "Udun Kudu",
      "Unguwan Raku",
      "Unguwan S/Usara",
      "Unguwan S/Ushe",
      "Usi",
      "WH-Kwebe"
    ]
  },
  {
    state: "Kebbi",
    lga: "Zuru",
    postal_codes: [
      "872103"
    ],
    streets: [
      "Ayu",
      "Bagida",
      "Bakin Kasuwa",
      "Bena",
      "D/ Kibiya",
      "D/ Umaru",
      "Denkre",
      "Doga",
      "Dutsen Kwana",
      "Gwazawa",
      "Hedengen",
      "Jarkasa",
      "K\u2019bancho",
      "Kango",
      "Kanya",
      "Machika",
      "Morai",
      "Passo",
      "Rade",
      "Rambo",
      "Riba Susu",
      "Rimi",
      "Sarku",
      "Semch Loli",
      "Shengel",
      "Somdoro",
      "Susu",
      "Tashar Rimi",
      "Unashi",
      "Wadako",
      "Waje",
      "Wasagu",
      "Yar Ali",
      "Yarkuka",
      "Zuttu"
    ]
  },
  {
    state: "Kebbi",
    lga: "Zuru",
    postal_codes: [
      "872107"
    ],
    streets: [
      "Bakin Tsauni",
      "Galadima",
      "Mangori",
      "Rikoto Fada",
      "Sabon Garin Rikoto",
      "Sabon Tasha",
      "Tudun Wada",
      "Unguwan Doro",
      "Unguwan Galadima",
      "Unguwan Henso",
      "Unguwan Nagoro",
      "Unguwan Yan Biyu"
    ]
  },
  {
    state: "Sokoto",
    lga: "Binji",
    postal_codes: [
      "853101"
    ],
    streets: [
      "Binji",
      "Bunkari",
      "Gwazzai",
      "Inname",
      "Jamali",
      "Maikulki",
      "S/Gabas",
      "S/Yamma",
      "Samama"
    ]
  },
  {
    state: "Sokoto",
    lga: "Bodinga",
    postal_codes: [
      "852101"
    ],
    streets: [
      "Bodinga",
      "Garko",
      "Kaura-Minyo",
      "Mazar Gari",
      "Toma"
    ]
  },
  {
    state: "Sokoto",
    lga: "Bodinga",
    postal_codes: [
      "853104"
    ],
    streets: [
      "Badawa",
      "Dingyadi",
      "Kulafassa",
      "Tulluwa"
    ]
  },
  {
    state: "Sokoto",
    lga: "Bodinga",
    postal_codes: [
      "852103"
    ],
    streets: [
      "Badau",
      "Bindin",
      "Danguibi",
      "Dankurmi",
      "Lukuyawa",
      "S/Birn",
      "Sifawa"
    ]
  },
  {
    state: "Sokoto",
    lga: "Dange",
    postal_codes: [
      "852106"
    ],
    streets: [
      "Ba\u2019olere",
      "Bakwandi",
      "Bisilan",
      "Bodai",
      "Budude",
      "Bulujiri",
      "Bungi",
      "Dali",
      "Dange",
      "Fajallu",
      "G/Kare",
      "Galma",
      "Gidan Ratsau",
      "Hausare",
      "Helele",
      "Himasa",
      "Jurga",
      "Radama",
      "Rakwandi",
      "Salau",
      "Sokwando",
      "Wababe",
      "Wahabi"
    ]
  },
  {
    state: "Sokoto",
    lga: "Gada",
    postal_codes: [
      "843102"
    ],
    streets: [
      "Duka Maje",
      "Gada",
      "Gilbadi",
      "Holai",
      "Ilah",
      "Ingabura",
      "K/ Buda",
      "Kadadi",
      "Kadassaka",
      "Kaddi",
      "Kaffa",
      "Kiri",
      "Kwarma",
      "Kyadawa",
      "Madawa",
      "R/doma",
      "Sagira",
      "Tsitse",
      "Wauru"
    ]
  },
  {
    state: "Sokoto",
    lga: "Goronyo",
    postal_codes: [
      "842105"
    ],
    streets: [
      "Awakkala",
      "Birjingo",
      "Boyakai",
      "Danasakko",
      "Giyawa",
      "Goronyo",
      "Kagara",
      "Kojiyo",
      "Kwakwazo",
      "Rimawa",
      "S/G-dole",
      "Shinaka",
      "Takakume",
      "Tsolawo",
      "Yarimawa",
      "Z. Sabara"
    ]
  },
  {
    state: "Sokoto",
    lga: "Gudu .",
    postal_codes: [
      "841102"
    ],
    streets: [
      "Awalkiti",
      "Bachaka",
      "Balle",
      "Boto",
      "Chillas",
      "Gwazanye",
      "Jurga",
      "K/Chana",
      "K/Sarki",
      "Kurdula",
      "Makaya",
      "Marken-Bori",
      "Salau",
      "Tsafanade",
      "Tulun-Doya",
      "Wababi"
    ]
  },
  {
    state: "Sokoto",
    lga: "Gwadabawa .",
    postal_codes: [
      "843103"
    ],
    streets: [
      "Alela",
      "Asara",
      "Asara Arewa",
      "Attakwanyo",
      "Bamana",
      "Chaucha",
      "Chimmola",
      "Dan Abba",
      "Gidan Kaya",
      "Gigani",
      "Huchi",
      "Mammande",
      "Manmansuka",
      "Meli",
      "Salami",
      "T/Shanu",
      "Tudun Doki",
      "Tumbagarka",
      "Wodai",
      "Zugana"
    ]
  },
  {
    state: "Sokoto",
    lga: "Illela .",
    postal_codes: [
      "843101"
    ],
    streets: [
      "Abarura",
      "Araba",
      "D/Salau",
      "Damba",
      "Dango",
      "Dauna",
      "G/Katta",
      "Gadan",
      "Garu",
      "Gidan Hamma",
      "Illela",
      "Kalmalo",
      "Ketti",
      "R/Gatti",
      "Sabon Gari",
      "Tarke",
      "Tozai",
      "Tsolawa"
    ]
  },
  {
    state: "Sokoto",
    lga: "Isa .",
    postal_codes: [
      "883101"
    ],
    streets: [
      "Bafarawa",
      "Bargaja",
      "Gebe",
      "Gidan Bawa",
      "Gidan Dikko",
      "Isa",
      "Kurar Mota",
      "Modaci",
      "Rijia Mallam Ladan",
      "Shalla",
      "Tiddibale",
      "Tozai",
      "Tsabare",
      "Turba",
      "Yanfako"
    ]
  },
  {
    state: "Sokoto",
    lga: "Kebbe .",
    postal_codes: [
      "850105"
    ],
    streets: [
      "Budun",
      "Dukura",
      "Fakku",
      "Garaci",
      "Girkau",
      "Gwandi",
      "Jabga",
      "Kebbe",
      "Kuchi",
      "Margai",
      "Matseri",
      "Nasa-Gudu",
      "San gi",
      "Ungushi",
      "Zugu"
    ]
  },
  {
    state: "Sokoto",
    lga: "Kware",
    postal_codes: [
      "841103"
    ],
    streets: [
      "Bankanu",
      "Basansan R/Kade",
      "Gunduga",
      "K/kede",
      "Kalalawa",
      "Kware"
    ]
  },
  {
    state: "Sokoto",
    lga: "Kware",
    postal_codes: [
      "841105"
    ],
    streets: [
      "Durbawa",
      "Gelbawa",
      "Kabanga",
      "Malamawa",
      "Tsaki",
      "Turanka",
      "T|Kasara",
      "T|mallamawa"
    ]
  },
  {
    state: "Sokoto",
    lga: "Kware",
    postal_codes: [
      "841104"
    ],
    streets: [
      "Bargeni",
      "Dundaye",
      "G/Akwara",
      "G/Buba",
      "G/Danga",
      "G/Gabas",
      "G/Hamidu",
      "G/Kaya",
      "G/Modibbo",
      "G/Ruga",
      "G/Yaro",
      "Galaduntse",
      "Gandu",
      "Gumborawa",
      "Hadarawa",
      "Marabawa",
      "R/Samiya"
    ]
  },
  {
    state: "Sokoto",
    lga: "Kware",
    postal_codes: [
      "841107"
    ],
    streets: [
      "Gebawa",
      "Lambo",
      "Saki",
      "Walakai",
      "Zamau"
    ]
  },
  {
    state: "Sokoto",
    lga: "Kware",
    postal_codes: [
      "841106"
    ],
    streets: [
      "Bassan San",
      "Gidan Akura",
      "Hausawa",
      "More",
      "R/limma",
      "Sirijallu",
      "Ummaruma"
    ]
  },
  {
    state: "Sokoto",
    lga: "Rabah",
    postal_codes: [
      "842104"
    ],
    streets: [
      "Gandi",
      "Gundumar-Bunu",
      "Kurya",
      "Tsamiya",
      "Yar Tsakuwa"
    ]
  },
  {
    state: "Sokoto",
    lga: "Rabah",
    postal_codes: [
      "842103"
    ],
    streets: [
      "Baraya Zaki",
      "G/Buwai",
      "Galadima",
      "Gawa Kuke",
      "Goddodi",
      "Gundumar-Riji",
      "Mai Kujara",
      "Rabah",
      "Rarah",
      "Tofa",
      "Tursa",
      "Yari-Gwaddadi"
    ]
  },
  {
    state: "Sokoto",
    lga: "Sabon Birni",
    postal_codes: [
      "842106"
    ],
    streets: [
      "Gangara",
      "Gatawa",
      "Kalgo",
      "Kukawa",
      "Lajinga",
      "Makuwana",
      "Sabon Birni",
      "Tara",
      "Tsamaye",
      "U/Lalle"
    ]
  },
  {
    state: "Sokoto",
    lga: "Shagari",
    postal_codes: [
      "851103"
    ],
    streets: [
      "Aggur",
      "Bulanyaki",
      "Doruwa",
      "Gangam",
      "Kajiji",
      "Lambara",
      "Lungu",
      "Mandera",
      "Rugga",
      "Sanyinnawal",
      "Shagari",
      "Tunya dole"
    ]
  },
  {
    state: "Sokoto",
    lga: "Silame",
    postal_codes: [
      "853102"
    ],
    streets: [
      "Gande",
      "Katami",
      "Kubodu",
      "Labani",
      "Maji",
      "Marafa"
    ]
  },
  {
    state: "Sokoto",
    lga: "Tambawal",
    postal_codes: [
      "850102"
    ],
    streets: [
      "Bancho",
      "Barkeji",
      "Dogon-Daji",
      "Gambu",
      "Nabaguda",
      "Sabawa",
      "Salah",
      "Shabra"
    ]
  },
  {
    state: "Sokoto",
    lga: "Tambawal",
    postal_codes: [
      "850103"
    ],
    streets: [
      "Barkini",
      "Chakai",
      "Jabo",
      "Kagara",
      "Modo"
    ]
  },
  {
    state: "Sokoto",
    lga: "Tambawal",
    postal_codes: [
      "850106"
    ],
    streets: [
      "Bakaya",
      "Barga",
      "Danmadi",
      "Gindi",
      "Kaya",
      "Madacci"
    ]
  },
  {
    state: "Sokoto",
    lga: "Tambawal",
    postal_codes: [
      "850104"
    ],
    streets: [
      "Garam",
      "Goshe",
      "Gudum",
      "Saidah",
      "Sanyinna"
    ]
  },
  {
    state: "Sokoto",
    lga: "Tambawal",
    postal_codes: [
      "850101"
    ],
    streets: [
      "Alasan",
      "Bagida",
      "Bashire",
      "Dogon Marke",
      "Faga",
      "Ganuwa",
      "Garba Magaji",
      "Kaura Salihu",
      "Lukingo",
      "Maikada",
      "Moradun",
      "Shimfiri",
      "Tambawal",
      "Yagawal",
      "Zomawa"
    ]
  },
  {
    state: "Sokoto",
    lga: "Tureta",
    postal_codes: [
      "352105"
    ],
    streets: [
      "Abusoro",
      "Ajijoh",
      "Akotogbo",
      "Barogbo",
      "Bimasa",
      "Bimasa Lofa",
      "Dorawa",
      "Duma Nasarawa",
      "Fura-Girke",
      "G/kare",
      "Iju-Osun",
      "Kawara",
      "Kenumu",
      "Kuruwa",
      "Kwarare",
      "Naino",
      "Reuben",
      "Ruga Budda",
      "Tureta",
      "Yopiara"
    ]
  },
  {
    state: "Sokoto",
    lga: "Wurno",
    postal_codes: [
      "842102"
    ],
    streets: [
      "Achida",
      "Alkanmu",
      "G/Bango",
      "Gyalgyal",
      "Kwasare",
      "Lalodu",
      "Sisawa"
    ]
  },
  {
    state: "Sokoto",
    lga: "Wurno",
    postal_codes: [
      "842101"
    ],
    streets: [
      "Adakela",
      "Chacho",
      "Dankemu",
      "Dinawa",
      "Dinbiso",
      "Kwargaba",
      "Magargaba",
      "Magarya",
      "Marafa",
      "Marnowa",
      "S/Bazai-Abdu",
      "Wurno"
    ]
  },
  {
    state: "Sokoto",
    lga: "Yabo",
    postal_codes: [
      "851102"
    ],
    streets: [
      "Bakale",
      "Birni Ruwa",
      "Kilgori"
    ]
  },
  {
    state: "Sokoto",
    lga: "Yabo",
    postal_codes: [
      "851101"
    ],
    streets: [
      "Bingaje",
      "Binji",
      "Budurega",
      "Dono",
      "Fakka",
      "Kibiyare",
      "Muza",
      "Ruggar",
      "Torankawa",
      "Yabo"
    ]
  },
  {
    state: "Zamfara",
    lga: "Anka",
    postal_codes: [
      "631101"
    ],
    streets: [
      "Bade",
      "Adia",
      "Alagarno",
      "Amshi",
      "Azam",
      "Bursari",
      "Chirawa",
      "Dalia",
      "Dikum",
      "Dogona",
      "Gabaruwa",
      "Gapchia",
      "Garin-Dallari",
      "Garinkura",
      "Gasamu",
      "Gashua",
      "Gogaram",
      "Gweek",
      "Gwuiyo",
      "Jawa",
      "Jawun",
      "Karage",
      "Katamba",
      "Katuzu",
      "Lawan-Alwali",
      "Lawan-Audu",
      "Lawan-Fani",
      "LawanFannam",
      "Lawan-Musa",
      "Muguram",
      "N.A Kaku",
      "Ngelewa",
      "Ngeliabe",
      "Sarkin-Hausawa",
      "Tagli",
      "Tarjiwa",
      "Wasur",
      "Yakuburi",
      "Zabadam"
    ]
  },
  {
    state: "Zamfara",
    lga: "Anka",
    postal_codes: [
      "620103"
    ],
    streets: [
      "Bursari\xA0Bade Gana",
      "Bayammari",
      "Bula",
      "Buruta",
      "Butsari",
      "Damana",
      "Damanawa",
      "Dambuk",
      "Danani",
      "Dapchi",
      "Gadiriri",
      "Gareji Tsamowa",
      "Garin Alhaji",
      "Garin Boka",
      "Garindole",
      "Garin Lamido",
      "Giljabi",
      "Giruwon",
      "Gojiji Korem",
      "Goroji",
      "Gruawa",
      "Guba",
      "Guji",
      "Gumsa Gama",
      "Jafinori",
      "Jibirinti",
      "Juluri",
      "Kajimaram",
      "Kariari",
      "Kindilwa",
      "Komandugu",
      "Kurnawa",
      "Massaba",
      "Shettimari",
      "Sundwa",
      "Warodi",
      "Yobe"
    ]
  },
  {
    state: "Zamfara",
    lga: "Anka",
    postal_codes: [
      "620101"
    ],
    streets: [
      "Damaturu (Rural)\xA0Bulaburum",
      "Bula Kus",
      "Bulama Fordi",
      "Chungul Dambaram",
      "Chungul Jabbari",
      "Damakasu",
      "Damburam",
      "Dankalwa",
      "Debsa",
      "Gabai",
      "Garin Maisaja",
      "Goni Matar",
      "Gorogi",
      "Gubberi",
      "Gulamarram",
      "Gumunta",
      "Itsari",
      "Kaburu",
      "Kaita",
      "Kalalawa",
      "Kontula",
      "Korari",
      "Kuilamu",
      "Kukareta",
      "Kunguwol",
      "Kuskuri",
      "Makunari",
      "Malamuhari",
      "Mallam Tari",
      "Marta",
      "Nuw",
      "Sasawa"
    ]
  },
  {
    state: "Zamfara",
    lga: "Anka",
    postal_codes: [
      "622104"
    ],
    streets: [
      "FikaAnzie",
      "Boza",
      "Bulakos",
      "Chana",
      "Daniski",
      "Daya",
      "Didim",
      "Diffuel",
      "Dozi",
      "Dumbulwa",
      "Fika",
      "Fusami",
      "Gadaka",
      "Galamo",
      "Garin Aba",
      "Garin Jaji",
      "Garin Wayo",
      "Gashaka",
      "Gashinge",
      "Gashua",
      "Godowoli",
      "Gudi",
      "Gurijaji",
      "Jaga",
      "Jamgadole",
      "Jangarsiri",
      "Kadi",
      "Karem",
      "Lewe",
      "Maiduwa",
      "Maluri",
      "Mazawun",
      "Mubi",
      "Ngaida",
      "Paiono",
      "Shembire",
      "Shoye T.Nanai",
      "Turmi",
      "Yelwa",
      "Zei"
    ]
  },
  {
    state: "Zamfara",
    lga: "Anka",
    postal_codes: [
      "622105"
    ],
    streets: [
      "Fune\xA0Abakire",
      "Aigada",
      "Alagarno",
      "Balanyiwa",
      "Bam",
      "Banshe",
      "Basam",
      "Bauwa",
      "Bindigi",
      "Bufuna",
      "Bulakus",
      "Chirokusko",
      "Damagum",
      "Dawura",
      "Dogonkuka",
      "Dubbol",
      "Dumbulwa",
      "Fajalare",
      "Fulatari",
      "Fune",
      "Gabatasha",
      "Gishiwari",
      "Goyeri",
      "Gremari",
      "Gudugurka",
      "Gunnga",
      "Gununu",
      "Jajere",
      "Jamari",
      "Jauro Bukar",
      "Jauro Isa",
      "Jika",
      "Kafase",
      "Kamarum",
      "Kasko",
      "Kayeri",
      "Kolere",
      "Koriel",
      "Kwajula",
      "Kwalte",
      "Lawan-Kalam",
      "Manawaji",
      "Manwaji",
      "Mashio marmari",
      "Mil-Biyar",
      "Ngelshengale",
      "Ngelzarma",
      "Shamaka",
      "Sudande",
      "Tailai"
    ]
  },
  {
    state: "Zamfara",
    lga: "Anka",
    postal_codes: [
      "632101"
    ],
    streets: [
      "Geidam\xA0Abachari",
      "Ashekri",
      "Badi",
      "Balle",
      "Bisuga",
      "Borko",
      "Chirawa",
      "Dabkariba",
      "Dagambi",
      "Damakarwa",
      "Dejina",
      "Dilawa",
      "Fakuri",
      "Futchimiran",
      "Galaria",
      "Gallaba",
      "Geidam",
      "Gosora",
      "Gumsa",
      "Hausari",
      "Karamti",
      "Kawuri",
      "Keleri",
      "Kelluri",
      "Korkio",
      "Kukoram",
      "Kusur",
      "Kwiri",
      "Lariski",
      "Maannam",
      "Magario",
      "Maidari",
      "Maleri",
      "Murimari",
      "Musari",
      "Nallewa",
      "Rogo",
      "Shame-Kura",
      "Zugu-Ngilewa"
    ]
  },
  {
    state: "Zamfara",
    lga: "Anka",
    postal_codes: [
      "621101"
    ],
    streets: [
      "Gujba\xA0Bara",
      "Bokwai",
      "Borno-Kiji",
      "Bukul",
      "Bularaba",
      "Bulturam",
      "Bumsa",
      "Buni Gari",
      "Buni-Yadi",
      "Chandam",
      "Dadingel",
      "Dadma",
      "Dikshi",
      "Garinchina",
      "Gatumba",
      "Gazagana",
      "Gominja",
      "Goriri",
      "Gotala",
      "Gotumba",
      "Gujba",
      "Gulani",
      "Gutunia",
      "Kaduba",
      "Katarko",
      "Kolere Bomo",
      "Ligda",
      "Mafeni",
      "Maladuwari",
      "Mallam-Dunari",
      "Mandum",
      "Matal",
      "Ngeltawa",
      "Ngumal",
      "Ngurbuwa",
      "Njibulwa",
      "Shinda",
      "Taro",
      "Wagun",
      "Waranya"
    ]
  },
  {
    state: "Zamfara",
    lga: "Anka",
    postal_codes: [
      "621102"
    ],
    streets: [
      "Gulani\xA0Bara",
      "Borno-Kiji",
      "Bularaba",
      "Bumsa",
      "Burasari",
      "Chandam",
      "Dokshi",
      "Gabai",
      "Gagure",
      "Gargari",
      "Garin Tuwo",
      "Kukuwa",
      "Kushimaga",
      "Ngulwa",
      "Ngurun",
      "Nguzoa",
      "Ruhu",
      "Tetteba",
      "Zango"
    ]
  },
  {
    state: "Zamfara",
    lga: "Anka",
    postal_codes: [
      "631102"
    ],
    streets: [
      "Jakusko\xA0Bayam",
      "Buduwa",
      "Daifa",
      "Dudua",
      "Dumbari",
      "Gamajam",
      "Ganya",
      "Garin Maiturmi",
      "Garinsalha",
      "Gibbo",
      "Gidigid",
      "Gogaram",
      "Goldimari",
      "Gurunga",
      "Jaba",
      "Jakusko",
      "Japbo",
      "Japoji",
      "Jawur",
      "Katamona",
      "Labo",
      "Lafiya-Loi",
      "Muguram",
      "Nasari",
      "N.Gambo",
      "Ngelsom",
      "Saminaka",
      "Zabudum",
      "Zeddi"
    ]
  },
  {
    state: "Zamfara",
    lga: "Anka",
    postal_codes: [
      "630103"
    ],
    streets: [
      "Karasuwa\xA0Bukarti",
      "Fajiganari",
      "Garin Gawo",
      "Garu-Guna",
      "Gasma",
      "Jaji-Maji",
      "Karasuwa",
      "Waro",
      "Yajiri"
    ]
  },
  {
    state: "Zamfara",
    lga: "Anka",
    postal_codes: [
      "630102"
    ],
    streets: [
      "Machina\xA0Adturu",
      "Barinari-Lamiri",
      "Bogo",
      "Bulseri",
      "Damai",
      "Dimago",
      "Dole",
      "Faramiram",
      "Flimaram",
      "Garin",
      "Garin Kinna",
      "Garwadole",
      "Gogi",
      "Gunsi",
      "Kabaduna",
      "Kabera",
      "Kom-Komma",
      "Koremarun",
      "Kuka-Yasku",
      "Lamisu",
      "Machina",
      "Mamada",
      "Maskandare",
      "Maskarari",
      "Meori",
      "Sabawa",
      "Shekori",
      "Tagamama"
    ]
  },
  {
    state: "Zamfara",
    lga: "Anka",
    postal_codes: [
      "622103"
    ],
    streets: [
      "Mamudo\xA0Bala",
      "Dakasko",
      "Garintuja",
      "Mamudo"
    ]
  },
  {
    state: "Zamfara",
    lga: "Anka",
    postal_codes: [
      "622102"
    ],
    streets: [
      "Nangere\xA0Dowasa",
      "Fakarau",
      "Garin Gambo",
      "Kukuri",
      "Nangere",
      "Tarajim"
    ]
  },
  {
    state: "Zamfara",
    lga: "Anka",
    postal_codes: [
      "630101"
    ],
    streets: [
      "Nguru (Rural)\xA0Aroro",
      "Bajigama",
      "Bakwa",
      "Bambori",
      "Bilelam",
      "Bujiji",
      "Bulabulin",
      "Bulangua",
      "Bulanguaram",
      "Buleri",
      "Bundi",
      "Dadara",
      "Dogana",
      "Dogon-Kuka",
      "Dumsai",
      "Garbi",
      "Garin Malum",
      "Garin Naruwa",
      "Hausari",
      "Jigamari",
      "Kakori",
      "Kanuri",
      "Karanbari",
      "Kisogana",
      "Maidashi",
      "Maja-Kura",
      "Mamnia",
      "Margadu",
      "Masari",
      "Mirba-Kabir",
      "Mirba-Sagir",
      "Ngilewa",
      "Tashakang",
      "Wazzagl",
      "Wusur",
      "Yamdem",
      "Yamdugu",
      "Zolo"
    ]
  },
  {
    state: "Zamfara",
    lga: "Anka",
    postal_codes: [
      "622101"
    ],
    streets: [
      "Potiskum\xA0Alaraba",
      "Badejo",
      "Chalumno",
      "Dagare",
      "Daniski",
      "Daria",
      "Dazigal",
      "Kukargadu",
      "Potiskum",
      "Siminti"
    ]
  },
  {
    state: "Zamfara",
    lga: "Anka",
    postal_codes: [
      "620102"
    ],
    streets: [
      "Tarmuwa\xA0Babangida",
      "Barkami",
      "Biriri",
      "Borno-Kiji",
      "Bulturi",
      "Churokusko",
      "Dabala",
      "Garga",
      "Jumbam",
      "Lantaiwa",
      "Mandadawa",
      "Shegau"
    ]
  },
  {
    state: "Zamfara",
    lga: "Anka",
    postal_codes: [
      "632102"
    ],
    streets: [
      "Yunusari\xA0Baituwa",
      "Bomba",
      "Bukti",
      "Bulabulin",
      "Buluk Buluk",
      "Chillima",
      "Chokolo",
      "Damatoshia",
      "Dekwe",
      "Dilala",
      "Diriti",
      "Dogaltura",
      "Garin Kaigama",
      "Gremadi",
      "Gremari",
      "Gursula",
      "Jilo",
      "Kafaje",
      "Kalgi",
      "Kanamma",
      "Karaguwa",
      "Karigi",
      "Konta Kunu",
      "Kusur",
      "Mairari",
      "Mar",
      "Maruduari",
      "Mineklbu",
      "Mosogun",
      "Ngamzai",
      "Ngirabo",
      "Sasamna",
      "Sumbal",
      "Umari",
      "Wadi",
      "Yaro",
      "Yunusari",
      "Zagibinri",
      "Zedi"
    ]
  },
  {
    state: "Zamfara",
    lga: "Anka",
    postal_codes: [
      "631103"
    ],
    streets: [
      "Yusufari\xA0Alagiri",
      "Alanjirori",
      "Budum",
      "Bukardi",
      "Bula Madu",
      "Bulatula",
      "Bunsar",
      "Burari",
      "Garin Lawan",
      "Garin Momodu",
      "Gayuameri",
      "Grema Burari",
      "Gulmiri",
      "Gumsi",
      "Guya",
      "Hangilam",
      "Jebuwa",
      "Jogua",
      "Kajimaram",
      "Kaska",
      "Kulala",
      "Kurusalia",
      "Lalawa",
      "Ligarikura",
      "Maimalari",
      "Mayori",
      "Ndiju",
      "Njikilamma",
      "Sumbar",
      "Tilotoluwa",
      "Yusufari",
      "Zingidi",
      "Zumugu"
    ]
  },
  {
    state: "Abia",
    lga: "Ikwuano .",
    postal_codes: [
      "440112"
    ],
    streets: [
      "Umuegwu-Obiohuru",
      "Umuegwu-Okpuala",
      "Umumiri-Umukabia",
      "Umuokehi-Okpuara",
      "Umuokwhi-Obiohuru"
    ]
  },
  {
    state: "Abia",
    lga: "Isukwuato .",
    postal_codes: [
      "441101"
    ],
    streets: [
      "Amahia/Amaogudu"
    ]
  },
  {
    state: "Abia",
    lga: "Ohafia",
    postal_codes: [
      "453115"
    ],
    streets: [
      "Umuimo-Amaogwuawu"
    ]
  },
  {
    state: "Abia",
    lga: "Ohafia",
    postal_codes: [
      "442115"
    ],
    streets: [
      "Ndi-Uduma-Awoke"
    ]
  },
  {
    state: "Abia",
    lga: "Ohafia",
    postal_codes: [
      "114531"
    ],
    streets: [
      "6Akpa",
      "6Amankwu"
    ]
  },
  {
    state: "Abia",
    lga: "Ohafia",
    postal_codes: [
      "145311"
    ],
    streets: [
      "16Akpa 1V453116Akpa I453116Akpa II453116Akpa III453116Akpa iv453116Amaiyi453116Amaiyi453116Amankwu"
    ]
  },
  {
    state: "Abia",
    lga: "Osisioma",
    postal_codes: [
      "453113"
    ],
    streets: [
      "Umuojima-Okereke"
    ]
  },
  {
    state: "Abia",
    lga: "Osisioma",
    postal_codes: [
      "453115"
    ],
    streets: [
      "Umuimo-Amaogwuawu"
    ]
  },
  {
    state: "Abia",
    lga: "Osisioma",
    postal_codes: [
      "114531"
    ],
    streets: [
      "6Akpa",
      "6Amankwu"
    ]
  },
  {
    state: "Abia",
    lga: "Osisioma",
    postal_codes: [
      "145311"
    ],
    streets: [
      "16Akpa 1V453116Akpa I453116Akpa II453116Akpa III453116Akpa iv453116Amaiyi453116Amaiyi453116Amankwu"
    ]
  },
  {
    state: "Abia",
    lga: "Ugwunagbo",
    postal_codes: [
      "453120"
    ],
    streets: [
      "Amaokpu-Umuitiri"
    ]
  },
  {
    state: "Abia",
    lga: "Ukwa East",
    postal_codes: [
      "453109"
    ],
    streets: [
      "Abam-Nsulu",
      "Abam-Nsuluamapa",
      "Alaoji",
      "Amapu",
      "Amauvuru",
      "Amorji",
      "Ehere",
      "Eziama",
      "Iferefe",
      "Ikpakiri",
      "Ntigha",
      "Obeala",
      "Obete-Nchima",
      "Ohanze",
      "Okpuama-Uku",
      "Okuenyi",
      "Osusu Amaukwa",
      "Owohia",
      "Umuafor",
      "Umuaguma",
      "Umuali",
      "Umuguru",
      "Umuochoi",
      "Umuogele",
      "Umuokahia",
      "Umuokoroata",
      "Umuola Egbelu",
      "Umuorukwu",
      "Umuoruwu"
    ]
  },
  {
    state: "Abia",
    lga: "Ukwa East",
    postal_codes: [
      "453108"
    ],
    streets: [
      "Akpa-Mbator",
      "Amairingbua-Ovom 1",
      "Amairingbua-Ovom I",
      "Amasa-Ovom"
    ]
  },
  {
    state: "Abia",
    lga: "Ukwa East",
    postal_codes: [
      "453106"
    ],
    streets: [
      "Agbaragwu",
      "Agburuke",
      "Agburuke-Isiugwu",
      "Akanu-Afagha",
      "Akanu-Okpulo",
      "Akpuga",
      "Amapu",
      "Amuzu",
      "Avor",
      "Aziama",
      "Eziama",
      "Ichi",
      "Ikala-Umudagwu",
      "Isiahia",
      "Itu-Ikila",
      "Itu-Ngwa I",
      "Itu-Ngwa II",
      "Itukpa",
      "Mbutu",
      "Mgboko-Osa",
      "Mgboko-Umu-Ora",
      "Osa I",
      "Owo-Ahiafor",
      "Umuaforkwu",
      "Umuagada/",
      "Umuagada/umueijioke",
      "Umuagwa",
      "Umuagwula",
      "Umuakoma",
      "Umudim",
      "Umuechi",
      "Umueijioke",
      "Umueke",
      "Umuezigbe",
      "Umugwuma",
      "Umuibe",
      "Umujaghari",
      "Umulelu",
      "Umumagberugo",
      "Umuobasi",
      "Umuobiakwa",
      "Umuoji",
      "Umuokatawom",
      "Umuomegbi",
      "Umuoru",
      "Umusoiku-Ete-na-Onuma"
    ]
  },
  {
    state: "Abia",
    lga: "Ukwa East",
    postal_codes: [
      "452107"
    ],
    streets: [
      "Asumini-Stranger",
      "Azumini",
      "Ohukwu",
      "Okoloma Quarters",
      "Umunta"
    ]
  },
  {
    state: "Abia",
    lga: "Ukwa East",
    postal_codes: [
      "453110"
    ],
    streets: [
      "Abala-Ibeme",
      "Abala-Nkomiri",
      "Ahiaka",
      "Oberete",
      "Obete-Uku",
      "Obete-Umodu",
      "Obete-Umuoha",
      "Ohanze-Agwo"
    ]
  },
  {
    state: "Abia",
    lga: "Ukwa East",
    postal_codes: [
      "452104"
    ],
    streets: [
      "Amakam",
      "Amaobu",
      "Amorji",
      "Mkpukpator",
      "Mlpukpuokwo",
      "Ogbunga 1",
      "Ogbunga 11",
      "Ogbunga I",
      "Ogbunga II",
      "Ohaogwe",
      "Okotoko"
    ]
  },
  {
    state: "Abia",
    lga: "Ukwa East",
    postal_codes: [
      "452108"
    ],
    streets: [
      "Eti",
      "Mkpujakere",
      "Mkpuohia-Oba",
      "Obeaku",
      "Obunku",
      "Ohambele",
      "Ohanso"
    ]
  },
  {
    state: "Abia",
    lga: "Ukwa East",
    postal_codes: [
      "452105"
    ],
    streets: [
      "Abaki",
      "Akanu",
      "Mkpukpuaja",
      "Mkpukpule",
      "Mkpukpuoha",
      "Obuozu",
      "Ogbuagu",
      "Ohaobu",
      "Umuogor"
    ]
  },
  {
    state: "Abia",
    lga: "Ukwa East",
    postal_codes: [
      "452102"
    ],
    streets: [
      "Obohia"
    ]
  },
  {
    state: "Abia",
    lga: "Ukwa East",
    postal_codes: [
      "452103"
    ],
    streets: [
      "Ikiruamike",
      "Obegu",
      "Obija",
      "Oboau",
      "Obosau",
      "Obozu",
      "Osuogwo",
      "Ukebe",
      "Umise",
      "Umuaelaki",
      "Umumbukwa",
      "Umuodo",
      "Umuogazi",
      "Umuokara",
      "Umuopara"
    ]
  },
  {
    state: "Abia",
    lga: "Ukwa East",
    postal_codes: [
      "452106"
    ],
    streets: [
      "Akanu",
      "Akirika \u2013 Nta",
      "Akirika \u2013 Obu",
      "Akirika \u2013 Uku"
    ]
  },
  {
    state: "Abia",
    lga: "Ukwa East",
    postal_codes: [
      "452101"
    ],
    streets: [
      "Akwete",
      "Ohandu",
      "Umuibe"
    ]
  },
  {
    state: "Abia",
    lga: "Ukwa West .",
    postal_codes: [
      "452116"
    ],
    streets: [
      "obingwu",
      "omuma-Uzor",
      "umuekechi",
      "umuezeke",
      "umuikukor"
    ]
  },
  {
    state: "Abia",
    lga: "Ukwa West .",
    postal_codes: [
      "452114"
    ],
    streets: [
      "Aparazu",
      "Obiahia",
      "Obiawom",
      "Ogwe",
      "Okpokoro-Ala",
      "Ozanta",
      "Ozatta",
      "Ugwati",
      "Umuabali",
      "Umuachakwu",
      "Umuachoke",
      "Umuada",
      "Umuadata",
      "Umuaebo",
      "Umuakirika",
      "Umuanyika",
      "Umuazuta",
      "Umuechke",
      "Umukwuru",
      "Umunkpulocha-",
      "Umuodeke",
      "Umuogwu",
      "Umuololo",
      "Umura"
    ]
  },
  {
    state: "Abia",
    lga: "Ukwa West .",
    postal_codes: [
      "452112"
    ],
    streets: [
      "Ezebudele",
      "Obehie",
      "Obiakpu",
      "Obibor",
      "Obuzor",
      "Umuahala",
      "Umuajoha",
      "Umuelechi"
    ]
  },
  {
    state: "Abia",
    lga: "Ukwa West .",
    postal_codes: [
      "452113"
    ],
    streets: [
      "Etitiuzo-Owaza",
      "Eze Ugwu-Owaza",
      "Owaza",
      "Umoekekewekwe-",
      "Umu-Acharaba",
      "Umuagala-Owaza",
      "Umuakata-Owaza",
      "Umudobia",
      "Umuegwusi-Owaza",
      "Umueme-Owaza",
      "Umungbeje-Owaza",
      "Umungede-Owaza",
      "Umunkpulu-",
      "Umuohiata-Umudobia",
      "Umuokerete-",
      "Umuokwolu-Owaza",
      "Umuololo-Owaza",
      "Umuosakara-",
      "Umuoyeke-Owaza"
    ]
  },
  {
    state: "Abia",
    lga: "Ukwa West .",
    postal_codes: [
      "452115"
    ],
    streets: [
      "Amaukwu",
      "Ikenyi",
      "Ogwati",
      "Umuakwa",
      "Umuguru 1",
      "Umuika",
      "Umuinwere",
      "Umunduru",
      "Umuoka",
      "Umuopere",
      "Umuopere-Kamanu"
    ]
  },
  {
    state: "Abia",
    lga: "Ukwa West .",
    postal_codes: [
      "452109"
    ],
    streets: [
      "Oborhia",
      "Oke-Ikpe",
      "Owo-Ala",
      "Owo-Asa",
      "Umuadienwe",
      "Umuebulugwu",
      "Umuiku",
      "Umunteke"
    ]
  },
  {
    state: "Abia",
    lga: "Ukwa West .",
    postal_codes: [
      "452110"
    ],
    streets: [
      "Obalu",
      "Obiga",
      "Umuituru",
      "Umukalu",
      "Umuokwo",
      "Umuorie"
    ]
  },
  {
    state: "Anambra",
    lga: "Aguata",
    postal_codes: [
      "422120"
    ],
    streets: [
      "Umuezeinyi"
    ]
  },
  {
    state: "Anambra",
    lga: "Aguata",
    postal_codes: [
      "422113"
    ],
    streets: [
      "District: Agulueze-ChukwuAlu-Agulu",
      "Ezeagu",
      "Ezugwu",
      "Ifite",
      "Ihichi",
      "Ndiokolo",
      "Ozalla"
    ]
  },
  {
    state: "Anambra",
    lga: "Aguata",
    postal_codes: [
      "422119"
    ],
    streets: [
      "District: AkpuAgbaelu",
      "Amaite",
      "Amaohia",
      "Amopu",
      "Imofia",
      "Mgboko",
      "Ngodo",
      "Obiofia",
      "Obunetiti",
      "Ofemili",
      "Ogbo",
      "Udo",
      "Uhala",
      "Umuanaga",
      "Umueze",
      "Umuike",
      "Upata"
    ]
  },
  {
    state: "Anambra",
    lga: "Aguata",
    postal_codes: [
      "422122"
    ],
    streets: [
      "District: AmesiAmagbo",
      "Amaowerri",
      "Obinato",
      "Ubaha",
      "Umuocha"
    ]
  },
  {
    state: "Anambra",
    lga: "Aguata",
    postal_codes: [
      "422111"
    ],
    streets: [
      "District: EkwulobiaAbaogwuoma",
      "Agba",
      "Aguata",
      "Eziagulu",
      "Nkono",
      "Okpo",
      "Umuchi",
      "Umuchiana"
    ]
  },
  {
    state: "Anambra",
    lga: "Aguata",
    postal_codes: [
      "422115"
    ],
    streets: [
      "District: EzinifiteAku",
      "Amaekwulu",
      "Ifite",
      "District: Igbo-UkwuAku"
    ]
  },
  {
    state: "Anambra",
    lga: "Aguata",
    postal_codes: [
      "422116"
    ],
    streets: [
      "District: IkengaIkenga"
    ]
  },
  {
    state: "Anambra",
    lga: "Aguata",
    postal_codes: [
      "422112"
    ],
    streets: [
      "District: IsuofiaIsuofia"
    ]
  },
  {
    state: "Anambra",
    lga: "Aguata",
    postal_codes: [
      "422114"
    ],
    streets: [
      "District: NkpologwuIsioji",
      "Obinabo",
      "Ogugumezi",
      "Umuonyia"
    ]
  },
  {
    state: "Anambra",
    lga: "Aguata",
    postal_codes: [
      "422118"
    ],
    streets: [
      "District: Ora-EriEbenato",
      "Obiuno",
      "Obunri",
      "Umudike"
    ]
  },
  {
    state: "Anambra",
    lga: "Aguata",
    postal_codes: [
      "422124"
    ],
    streets: [
      "District: UgaAmalasi",
      "Oka",
      "Umueze",
      "Umuolu"
    ]
  },
  {
    state: "Anambra",
    lga: "Aguata",
    postal_codes: [
      "422123"
    ],
    streets: [
      "District: UmuchuAchara",
      "Akukwa",
      "Ameihe",
      "Ibughuba",
      "Ogwugwu",
      "Osote",
      "Ugwuakwu",
      "Umugana"
    ]
  },
  {
    state: "Anambra",
    lga: "Akwa North",
    postal_codes: [
      "420116"
    ],
    streets: [
      "Amukabia",
      "Odawa",
      "Udeze",
      "Umudiama",
      "Umuebie",
      "Umuezede",
      "Umunagu",
      "Umuozide"
    ]
  },
  {
    state: "Anambra",
    lga: "Akwa North",
    postal_codes: [
      "420111"
    ],
    streets: [
      "District: AmanseaAmaowelle",
      "Egbeagu",
      "Okikwa",
      "Orebe",
      "Umuekpala"
    ]
  },
  {
    state: "Anambra",
    lga: "Akwa North",
    postal_codes: [
      "420115"
    ],
    streets: [
      "District: AmanukeEnuagu",
      "Iruchiafo",
      "Isiogugu",
      "Omiah",
      "Oraukwu",
      "Umu-Ogbogu",
      "Umudiaba",
      "Umudome",
      "Umueze",
      "Umuonyala",
      "Umuyom"
    ]
  },
  {
    state: "Anambra",
    lga: "Akwa North",
    postal_codes: [
      "420117"
    ],
    streets: [
      "District: EbenebeObuna",
      "Okpuno",
      "Umuajana",
      "Umuji",
      "Umuogbefi",
      "Umuoye",
      "Uwani"
    ]
  },
  {
    state: "Anambra",
    lga: "Akwa North",
    postal_codes: [
      "420112"
    ],
    streets: [
      "District: Isu-AniochaAdama",
      "Ifite-Isu",
      "Oraofia",
      "Otoko",
      "Umudunu",
      "Umuelen",
      "Umuelom",
      "Umueze",
      "Umuleri",
      "Umumete",
      "Umuomite"
    ]
  },
  {
    state: "Anambra",
    lga: "Akwa North",
    postal_codes: [
      "420113"
    ],
    streets: [
      "District: MgbakwuAmankpu",
      "Amanwanyi",
      "Amazike",
      "Amede",
      "Umuotulu",
      "Uruonwu"
    ]
  },
  {
    state: "Anambra",
    lga: "Akwa North",
    postal_codes: [
      "420119"
    ],
    streets: [
      "District: UgbeneEnuagu",
      "Ifite-Ora",
      "Umu-Agunwoke",
      "Umu-Nokwam",
      "Umuemem"
    ]
  },
  {
    state: "Anambra",
    lga: "Akwa North",
    postal_codes: [
      "420118"
    ],
    streets: [
      "District: UgbuenuAgueke",
      "Akpulu",
      "Ametiti",
      "Enugu-Ugbenu",
      "Obubo",
      "Umuaneke",
      "Umunono",
      "Umuonyeukwu"
    ]
  },
  {
    state: "Anambra",
    lga: "Akwa North",
    postal_codes: [
      "420114"
    ],
    streets: [
      "District: UkumAkaeze",
      "Akaezi",
      "Akinyi",
      "Akitinyi",
      "Ifite-Ora",
      "Umu-Ufie"
    ]
  },
  {
    state: "Anambra",
    lga: "Akwa South",
    postal_codes: [
      "420108"
    ],
    streets: [
      "Akwa SouthDistrict: AmawbiaAdebebe",
      "Enuoji",
      "Ezimezi",
      "Ngene",
      "Umueze",
      "Umukabia"
    ]
  },
  {
    state: "Anambra",
    lga: "Akwa South",
    postal_codes: [
      "420110"
    ],
    streets: [
      "District: Awka-IfiteAkpana",
      "Enugu",
      "Enugwuagu",
      "Ezike",
      "Umuchibu",
      "Umuezeafor",
      "Umukpe",
      "Umuosite"
    ]
  },
  {
    state: "Anambra",
    lga: "Akwa South",
    postal_codes: [
      "420102"
    ],
    streets: [
      "District: EzinatoEzinato",
      "Ndikpa",
      "Ndiora",
      "Ntawkaw"
    ]
  },
  {
    state: "Anambra",
    lga: "Akwa South",
    postal_codes: [
      "420103"
    ],
    streets: [
      "District: IsiaguAnumeze",
      "Ebenano",
      "Emuofite",
      "Gbaragu",
      "Iruoge",
      "Umuakunwa",
      "Umudike-Irioman",
      "Umuonyia",
      "Uruoge"
    ]
  },
  {
    state: "Anambra",
    lga: "Akwa South",
    postal_codes: [
      "420105"
    ],
    streets: [
      "District: MbaukwuEgbeenano",
      "EkenboAkesi",
      "Ezinwafor",
      "Eziokpo/Obeagu",
      "Ndiagu",
      "Ngodo",
      "Obuofia",
      "Umuezilo",
      "Umuezume",
      "Umuoba",
      "Umuodum",
      "Uru"
    ]
  },
  {
    state: "Anambra",
    lga: "Akwa South",
    postal_codes: [
      "420107"
    ],
    streets: [
      "District: NiboEzeawulu",
      "Ezeoye",
      "Ifite",
      "Umuamuno"
    ]
  },
  {
    state: "Anambra",
    lga: "Akwa South",
    postal_codes: [
      "420106"
    ],
    streets: [
      "District: NiseAgbna-Arah",
      "Isiakpu",
      "Ngodo",
      "Obele",
      "Obunabo",
      "Obunto-Umuazu",
      "Umuazu",
      "Umuenwuze-Arah",
      "Umuezealo Arah",
      "Umuezeilo Arah",
      "Umugbulu",
      "Umunomo Ngodo",
      "Umuonyia"
    ]
  },
  {
    state: "Anambra",
    lga: "Akwa South",
    postal_codes: [
      "420109"
    ],
    streets: [
      "District: OkpunoNodu",
      "Okochi",
      "Okpu",
      "Umu-Odu"
    ]
  },
  {
    state: "Anambra",
    lga: "Akwa South",
    postal_codes: [
      "420104"
    ],
    streets: [
      "District: UmuawuluAgbana",
      "Enugwu",
      "Umuenu"
    ]
  },
  {
    state: "Anambra",
    lga: "Anambra East",
    postal_codes: [
      "432103"
    ],
    streets: [
      "Anambra EastDistrict: AguleriEziagulu",
      "Igboezunu/Ugwume",
      "Ivite-Umuleri",
      "Ogbu"
    ]
  },
  {
    state: "Anambra",
    lga: "Anambra East",
    postal_codes: [
      "432102"
    ],
    streets: [
      "District: Eziagulu-OutOkata",
      "Umuamievili",
      "Umuriabor"
    ]
  },
  {
    state: "Anambra",
    lga: "Anambra East",
    postal_codes: [
      "432106"
    ],
    streets: [
      "District: IgbariamAniekwem",
      "Eziafor",
      "Eziama",
      "Ivite",
      "Ogugu-Etiti",
      "Ubaru",
      "Umuchem",
      "Urualor"
    ]
  },
  {
    state: "Anambra",
    lga: "Anambra East",
    postal_codes: [
      "432107"
    ],
    streets: [
      "District: NandoAgbudu",
      "Agu",
      "Akamanator",
      "Akata",
      "Amuawor",
      "Dagama",
      "Isinyi",
      "Nisoye",
      "Nkwonando",
      "Ovu-Oke/Abubeuno",
      "Owaloka",
      "Ubaronisioye",
      "Ubaru"
    ]
  },
  {
    state: "Anambra",
    lga: "Anambra East",
    postal_codes: [
      "432108"
    ],
    streets: [
      "District: NsugbeAba",
      "Abalagbo",
      "Akpalagbo",
      "Amagu",
      "Amaunu",
      "Enugwu",
      "Nnadi & Amofu",
      "Ogwuari",
      "Ugwuaru"
    ]
  },
  {
    state: "Anambra",
    lga: "Anambra East",
    postal_codes: [
      "432101"
    ],
    streets: [
      "District: OtuochaAnaeze Nneyi",
      "Nmiata II",
      "Udeabor",
      "Umuoba Amam Amaeze"
    ]
  },
  {
    state: "Anambra",
    lga: "Anambra East",
    postal_codes: [
      "432104"
    ],
    streets: [
      "District: UmuleriAdagbe",
      "Mgbago Nneyi",
      "Nneyi Ogbu",
      "Ogubu",
      "Ugwume",
      "Umuatulu",
      "Umudiana"
    ]
  },
  {
    state: "Anambra",
    lga: "Anambra West",
    postal_codes: [
      "432110"
    ],
    streets: [
      "District: Enug-OutEnug-OutEnugu",
      "Igboezunu",
      "Isiokwe",
      "Mkpunando"
    ]
  },
  {
    state: "Anambra",
    lga: "Anambra West",
    postal_codes: [
      "432113"
    ],
    streets: [
      "District: EzianamOnono",
      "Umudora Anam",
      "Umuikwu Anam"
    ]
  },
  {
    state: "Anambra",
    lga: "Anambra West",
    postal_codes: [
      "432112"
    ],
    streets: [
      "District: Ifite AnamAbegbu",
      "Iyiora-Anam",
      "Mmiata",
      "Umundeze Mniata",
      "Umuoba",
      "Umuomuora"
    ]
  },
  {
    state: "Anambra",
    lga: "Anambra West",
    postal_codes: [
      "432114"
    ],
    streets: [
      "District: NzamAnakpa",
      "Atakol",
      "Aza",
      "Igeja",
      "Irubi",
      "Odobo",
      "Okpeluba",
      "Utaba"
    ]
  },
  {
    state: "Anambra",
    lga: "Anambra West",
    postal_codes: [
      "432115"
    ],
    streets: [
      "District: OlumbanasaAlla",
      "Igbedor",
      "Igbokenyi",
      "Inoma",
      "Odeh",
      "Odekpe",
      "Odomagwu",
      "Onugwa"
    ]
  },
  {
    state: "Anambra",
    lga: "Anambra West",
    postal_codes: [
      "432109"
    ],
    streets: [
      "District: Oroma EtitiUmanake",
      "Umuagha",
      "Umuche",
      "Umuebndu",
      "Umueze Anam",
      "Umuezumezu",
      "Umunzu",
      "Umuoje",
      "Umuomewni",
      "Umuotianya",
      "Unoosodi"
    ]
  },
  {
    state: "Anambra",
    lga: "Anambra West",
    postal_codes: [
      "432111"
    ],
    streets: [
      "District: Umuen-WelumNkwo-Oji",
      "Obodo-Otu",
      "Umu-Amachiala",
      "Umuotom"
    ]
  },
  {
    state: "Anambra",
    lga: "Anaocha",
    postal_codes: [
      "422103"
    ],
    streets: [
      "Ede",
      "Unuru"
    ]
  },
  {
    state: "Anambra",
    lga: "Anaocha",
    postal_codes: [
      "422106"
    ],
    streets: [
      "District: Adazi-EnuAkwankwo",
      "Enugu-Adazi",
      "Obe",
      "Ogweni-Oji",
      "Ogwoeniacha",
      "Umuabu"
    ]
  },
  {
    state: "Anambra",
    lga: "Anaocha",
    postal_codes: [
      "422104"
    ],
    streets: [
      "District: Adazi-NnukwuAmata",
      "Amolu",
      "Nnukwu"
    ]
  },
  {
    state: "Anambra",
    lga: "Anaocha",
    postal_codes: [
      "422102"
    ],
    streets: [
      "District: AguluAmaezike",
      "Amatutu",
      "Amorji",
      "Ifiteani",
      "Isiamaigbo",
      "Nkifaku",
      "Nnechia",
      "Nneogidi",
      "Nwanchi",
      "Obe",
      "Obeagu",
      "Odidama",
      "Okpu-Agulu",
      "Okpu-Ifite",
      "Uhueme",
      "Ukunu",
      "Umuifite",
      "Umunown",
      "Umuowelle"
    ]
  },
  {
    state: "Anambra",
    lga: "Anaocha",
    postal_codes: [
      "422109"
    ],
    streets: [
      "District: Agulu-UzoigboEtuleze",
      "Ifite",
      "Iruowelle",
      "Nduani",
      "Ufa",
      "Uhuhu"
    ]
  },
  {
    state: "Anambra",
    lga: "Anaocha",
    postal_codes: [
      "433107"
    ],
    streets: [
      "District: AkwaezeAmawa",
      "Azu",
      "Ifite",
      "Mgbuwa",
      "Osile",
      "Ukalor",
      "Umueri",
      "Umuezeani",
      "Umuideke",
      "Umuonyili",
      "Umutu",
      "Uruolu"
    ]
  },
  {
    state: "Anambra",
    lga: "Anaocha",
    postal_codes: [
      "422108"
    ],
    streets: [
      "District: IchidaAjani",
      "Ezebuazu",
      "Ihe",
      "Mgbudu",
      "Nuhukwu",
      "Ubulu",
      "Umuezeosue",
      "Uruamindo"
    ]
  },
  {
    state: "Anambra",
    lga: "Anaocha",
    postal_codes: [
      "422101"
    ],
    streets: [
      "District: NeniEtitinabor",
      "Eziaja",
      "Ezineni",
      "Okofia",
      "Ugwudunu",
      "Umuabia",
      "Umudioka",
      "Umueze",
      "Umukabia",
      "Umunri",
      "Umuu"
    ]
  },
  {
    state: "Anambra",
    lga: "Anaocha",
    postal_codes: [
      "422110"
    ],
    streets: [
      "District: NriAgbadani",
      "Akamkpisi",
      "Diodo",
      "Obeagu",
      "Uruoji"
    ]
  },
  {
    state: "Anambra",
    lga: "Anaocha",
    postal_codes: [
      "422105"
    ],
    streets: [
      "District: ObeleduEnuabor",
      "Enugwu-Iwa",
      "Ezele",
      "Iluowelle",
      "Obeledu-Ani",
      "Okofia",
      "Umudibunan",
      "Unuaneke"
    ]
  },
  {
    state: "Anambra",
    lga: "Ayamelum",
    postal_codes: [
      "433109"
    ],
    streets: [
      "Aturia",
      "Ikenga",
      "Umueragu",
      "Umuria",
      "District: OmorAmaikwo"
    ]
  },
  {
    state: "Anambra",
    lga: "Ayamelum",
    postal_codes: [
      "433113"
    ],
    streets: [
      "District: Ifite OgwariAmadie",
      "Amah",
      "Aniocha",
      "Isiudala",
      "Umuawa"
    ]
  },
  {
    state: "Anambra",
    lga: "Ayamelum",
    postal_codes: [
      "433112"
    ],
    streets: [
      "District: IgbakwuAmagu",
      "Irator",
      "Isiachelle",
      "Isiokwe"
    ]
  },
  {
    state: "Anambra",
    lga: "Ayamelum",
    postal_codes: [
      "433115"
    ],
    streets: [
      "District: UmuejiAmoli",
      "Umuoke"
    ]
  },
  {
    state: "Anambra",
    lga: "Ayamelum",
    postal_codes: [
      "433108"
    ],
    streets: [
      "District: UmuerumAyigo",
      "Ukpobaka",
      "Umuali",
      "Umuelem",
      "Umuerike",
      "Umuodu"
    ]
  },
  {
    state: "Anambra",
    lga: "Ekwusigo",
    postal_codes: [
      "435114"
    ],
    streets: [
      "Oka",
      "Umunandu"
    ]
  },
  {
    state: "Anambra",
    lga: "Ekwusigo",
    postal_codes: [
      "435115"
    ],
    streets: [
      "District: IhembosiUbahuihe",
      "Umuabor",
      "Umunakwu",
      "Umuohi"
    ]
  },
  {
    state: "Anambra",
    lga: "Ekwusigo",
    postal_codes: [
      "435113"
    ],
    streets: [
      "District: OraifiteAnakom",
      "Etitinabo",
      "Ibolo",
      "Ifite",
      "Ireri",
      "Nkwukwo",
      "Onodu",
      "Oraifite",
      "Umuezopi"
    ]
  },
  {
    state: "Anambra",
    lga: "Ekwusigo",
    postal_codes: [
      "435112"
    ],
    streets: [
      "District: OzubuluAmakwa",
      "Egbema",
      "Eziora",
      "Nza"
    ]
  },
  {
    state: "Anambra",
    lga: "Idemili North",
    postal_codes: [
      "434106"
    ],
    streets: [
      "Nogba",
      "Umuazu",
      "Umulisi",
      "Umuokpeli",
      "Umuokpulo",
      "Umuoti"
    ]
  },
  {
    state: "Anambra",
    lga: "Idemili North",
    postal_codes: [
      "434107"
    ],
    streets: [
      "District: AbateteAgbaja",
      "Nsukwu",
      "Odida",
      "Ogbu"
    ]
  },
  {
    state: "Anambra",
    lga: "Idemili North",
    postal_codes: [
      "434105"
    ],
    streets: [
      "District: EziowelleEzimimo",
      "Okpaliko",
      "Ubuhu",
      "Umuikpelle",
      "Umunnama"
    ]
  },
  {
    state: "Anambra",
    lga: "Idemili North",
    postal_codes: [
      "434109"
    ],
    streets: [
      "District: IdeaniAkama",
      "Nzokwe",
      "Oko",
      "Umexhem",
      "Umuoduba",
      "Umuru",
      "Urueze"
    ]
  },
  {
    state: "Anambra",
    lga: "Idemili North",
    postal_codes: [
      "434102"
    ],
    streets: [
      "District: NkporAkuzor",
      "Amafor",
      "Ekele",
      "Isungwu",
      "Mgbachu",
      "Ububa",
      "Umuisiowe",
      "Umuochi"
    ]
  },
  {
    state: "Anambra",
    lga: "Idemili North",
    postal_codes: [
      "434104"
    ],
    streets: [
      "District: Obosi (Rural)Ire",
      "Manakwum",
      "Okpuno",
      "Ugamuna",
      "Umuota",
      "Uruowulu"
    ]
  },
  {
    state: "Anambra",
    lga: "Idemili North",
    postal_codes: [
      "434101"
    ],
    streets: [
      "District: Ogidi (Rural)Ezi-Ogidi",
      "Ikenga-Ogidi",
      "Ireh-Ogidi",
      "Nkwelle-Ogidi",
      "Odida-Ogidi",
      "Ogidiani Ukwu",
      "Ogidiani-Etiti",
      "Uru-Ogidi"
    ]
  },
  {
    state: "Anambra",
    lga: "Idemili North",
    postal_codes: [
      "434110"
    ],
    streets: [
      "District: OraukwuAmaeze",
      "Dimubana",
      "Ezemmaja",
      "Ibenabo",
      "Iruowelle",
      "Nkwelle",
      "Otta",
      "Uba-Ani",
      "Uma-Amada"
    ]
  },
  {
    state: "Anambra",
    lga: "Idemili North",
    postal_codes: [
      "434108"
    ],
    streets: [
      "District: UkeNkwelle",
      "Oba-Ani",
      "Omimi",
      "Ubuluenu",
      "Umuazu",
      "Uruaboh"
    ]
  },
  {
    state: "Anambra",
    lga: "Idemili North",
    postal_codes: [
      "434103"
    ],
    streets: [
      "District: UmuojiAbidi",
      "Abor",
      "Aguma",
      "Akala-Ekiti",
      "Amogu",
      "Amoji",
      "Anegu",
      "Dianokwu",
      "Dimboko",
      "Ekwulu",
      "Etiti",
      "Ideoma",
      "Ifite",
      "Ire",
      "Umuaze",
      "Umuechem",
      "Umuegbe",
      "Umuobia",
      "Umuoli",
      "Umuoma",
      "Urueze",
      "Uruideke",
      "Urunaneke",
      "Urunikpu"
    ]
  },
  {
    state: "Anambra",
    lga: "Idemili South",
    postal_codes: [
      "434117"
    ],
    streets: [
      "Iruowelle",
      "Nkpolofia",
      "Nnaba",
      "Ogunsele",
      "Umudunu",
      "Umunocha"
    ]
  },
  {
    state: "Anambra",
    lga: "Idemili South",
    postal_codes: [
      "434113"
    ],
    streets: [
      "District: AkwuAkama",
      "Ekele",
      "Umuibu",
      "Umuosiukpana"
    ]
  },
  {
    state: "Anambra",
    lga: "Idemili South",
    postal_codes: [
      "434114"
    ],
    streets: [
      "District: AlorEkebunoyo",
      "Etiti",
      "Idam",
      "Okide",
      "Omuoshi",
      "Umuokwu",
      "Uruezeani"
    ]
  },
  {
    state: "Anambra",
    lga: "Idemili South",
    postal_codes: [
      "434116"
    ],
    streets: [
      "District: NnobiAmadumu",
      "Awuda",
      "Ebenesi",
      "Eziora",
      "Ifite",
      "Ndam",
      "Ngo",
      "Ubaha",
      "Umagu",
      "Umuafor",
      "Umudinya",
      "Umuegbu",
      "Umuezike",
      "Umuobi",
      "Umuru"
    ]
  },
  {
    state: "Anambra",
    lga: "Idemili South",
    postal_codes: [
      "434115"
    ],
    streets: [
      "District: NnokwaAbo",
      "Eziama",
      "Isuangbede",
      "Odumodu",
      "Ogonogo",
      "Ozala",
      "Ubili",
      "Umuide",
      "Umushi"
    ]
  },
  {
    state: "Anambra",
    lga: "Idemili South",
    postal_codes: [
      "434112"
    ],
    streets: [
      "District: ObaAbime",
      "Aboji",
      "Ezelle",
      "Isu",
      "Ogbenwa",
      "Ogwugwu",
      "Okuzu",
      "Umeze-Abute",
      "Umuogali"
    ]
  },
  {
    state: "Anambra",
    lga: "Idemili South",
    postal_codes: [
      "434111"
    ],
    streets: [
      "District: OjotoAkabor",
      "Ezema",
      "Ezieke",
      "Ire",
      "Ojo",
      "Umuechem"
    ]
  },
  {
    state: "Anambra",
    lga: "Ihiala",
    postal_codes: [
      "431125"
    ],
    streets: [
      "Umuejim",
      "Umueze",
      "Umuezeala",
      "Umuezike",
      "Umumakwa",
      "Umuokpara"
    ]
  },
  {
    state: "Anambra",
    lga: "Ihiala",
    postal_codes: [
      "431119"
    ],
    streets: [
      "District: AziaAham",
      "Egbuayiga",
      "Ihite Azia",
      "Issiokwe",
      "Ukpakpa Azia",
      "Ukwakwu",
      "Umudanso",
      "Umudiokpara"
    ]
  },
  {
    state: "Anambra",
    lga: "Ihiala",
    postal_codes: [
      "431116"
    ],
    streets: [
      "District: IhialaOdoata",
      "Ogboro",
      "Ogwuaniocha",
      "Okohia",
      "Ubahuekwem",
      "Umuabike",
      "Umuada",
      "Umuadobaihe",
      "Umudabode",
      "Umudala",
      "Umuebugwu",
      "Umuehekwone",
      "Umueze",
      "Umuezeawala",
      "Umuezeogu",
      "Umuezeolutu",
      "Umummeri",
      "Umunwajiobi",
      "Uzoakwa"
    ]
  },
  {
    state: "Anambra",
    lga: "Ihiala",
    postal_codes: [
      "431120"
    ],
    streets: [
      "District: IssekeAmudo",
      "Awonta",
      "Edeke",
      "Etitilukpo",
      "Ihueke",
      "Isseke",
      "Ozo",
      "Ubaha",
      "Umueze",
      "Uwawulu"
    ]
  },
  {
    state: "Anambra",
    lga: "Ihiala",
    postal_codes: [
      "431117"
    ],
    streets: [
      "District: MbosiEzikala",
      "Izu Mbosi",
      "Mbahunnaka",
      "Ogwugwuekwe",
      "Ubahu-Mbosi",
      "Umudarigwe",
      "Umueala",
      "Umuezike",
      "Umuhuanaka"
    ]
  },
  {
    state: "Anambra",
    lga: "Ihiala",
    postal_codes: [
      "431121"
    ],
    streets: [
      "District: OkijaAkwa",
      "Ehuejim",
      "Ezeani",
      "Ihudim",
      "Mbarakpaka",
      "Ndiezike",
      "Obadaawa",
      "Agbasike",
      "Ezieke",
      "Ihite",
      "Ndeakoba",
      "Ogbalegbu",
      "Ohukpaia",
      "Okpaladike",
      "Ubahu",
      "Ubahuagbugha",
      "Ubahumonum",
      "Ubalwoti",
      "Uhungwu",
      "Uhuobo",
      "Uhuowelie",
      "Umuagu",
      "Umuagusioma",
      "Umuakporom",
      "Umuapani",
      "Umudalaegwu",
      "Umudioka",
      "Umuegbieeli",
      "Umueriagwani",
      "Umuezeagwute",
      "Umuezedam",
      "Umuezelipi",
      "Umuezeona",
      "Umuezesom",
      "Umuezewuhum",
      "Umuezulu",
      "Umuhu",
      "Umundumanya",
      "Umuofor",
      "Umuogu",
      "Umuohi"
    ]
  },
  {
    state: "Anambra",
    lga: "Ihiala",
    postal_codes: [
      "431123"
    ],
    streets: [
      "District: OsumoghuAkwalihu",
      "Amadunu",
      "Ebenator",
      "Eziala",
      "Ihuoweri",
      "Initesha",
      "Isungwu",
      "Ogunmabiri",
      "Umudi"
    ]
  },
  {
    state: "Anambra",
    lga: "Ihiala",
    postal_codes: [
      "431118"
    ],
    streets: [
      "District: UbulusiozorAmaoriji",
      "Ihile Uzi",
      "Ubahiogu",
      "Umudioka",
      "Umuzu"
    ]
  },
  {
    state: "Anambra",
    lga: "Ihiala",
    postal_codes: [
      "431124"
    ],
    streets: [
      "District: UliAmaputu",
      "Idinwanedo",
      "Ihite",
      "Ndirokwo",
      "Ndiumereaka",
      "Ubahudara",
      "Umaku",
      "Umuabuchi",
      "Umubazu",
      "Umuchima",
      "Umuezike",
      "Umuoma",
      "Uziama"
    ]
  },
  {
    state: "Anambra",
    lga: "Njikoka",
    postal_codes: [
      "421101"
    ],
    streets: [
      "Adagbo-Oraofia",
      "Adagbo-Umuduna",
      "Akpu-Abagama",
      "Amuenuye",
      "Enora-Oraofia",
      "Enuora-Umidin",
      "Nahuru",
      "Uruokpala"
    ]
  },
  {
    state: "Anambra",
    lga: "Njikoka",
    postal_codes: [
      "421103"
    ],
    streets: [
      "District: AbbaAmabo",
      "Ekpuloji",
      "Eziabba",
      "Ire"
    ]
  },
  {
    state: "Anambra",
    lga: "Njikoka",
    postal_codes: [
      "421104"
    ],
    streets: [
      "District: Enugwu-AgidiAchala",
      "Egbedeamu",
      "Etiti",
      "Ifite",
      "Igbolo",
      "Irunebo",
      "Iruobigeli",
      "Iruoma",
      "Nomu",
      "Ogwugwu"
    ]
  },
  {
    state: "Anambra",
    lga: "Njikoka",
    postal_codes: [
      "421106"
    ],
    streets: [
      "District: Enugwu-UkwuAdagbabomini",
      "Akiyi",
      "Awaobu",
      "Enuabomini",
      "Enuage",
      "Ire",
      "Orji",
      "Orofia",
      "Osili",
      "Umuakwu",
      "Umuatulu-Awa-Abu",
      "Umuatulu-Ifiteani",
      "Umuoji",
      "Uruabor",
      "Uruekwo",
      "Urukpalake",
      "Urunnebe",
      "Uruogbo"
    ]
  },
  {
    state: "Anambra",
    lga: "Njikoka",
    postal_codes: [
      "421105"
    ],
    streets: [
      "District: NawfiaIfite",
      "Mmini",
      "Nmukwa",
      "Umudunu",
      "Umuriam",
      "Uruoji"
    ]
  },
  {
    state: "Anambra",
    lga: "Njikoka",
    postal_codes: [
      "421102"
    ],
    streets: [
      "District: NimoAbba",
      "Ajanzo",
      "Amafum",
      "Atukpolom",
      "Awator",
      "Ebonano",
      "Ebonato",
      "Ezira",
      "Obiagu Otenyi",
      "Umuanua",
      "Umudigba",
      "Umudunu",
      "Umueze",
      "Umulu",
      "Urakwelora",
      "Uruakponalu",
      "Uruani Otenyi",
      "Uruanyaugani",
      "Uruchime",
      "Uruezebaluchia",
      "Uruezewebo-Na",
      "Urumegwalu",
      "Urumkpoke",
      "Uruo-Kpalabani",
      "Uruoboa",
      "Uruokoke",
      "Uruokokwe",
      "Uruonyejem",
      "Uruuze"
    ]
  },
  {
    state: "Anambra",
    lga: "Nnewi North",
    postal_codes: [
      "435101"
    ],
    streets: [
      "Otolo",
      "Umudim",
      "Uruagu"
    ]
  },
  {
    state: "Anambra",
    lga: "Nnewi South",
    postal_codes: [
      "435111"
    ],
    streets: [
      "Nnewi SouthDistrict: AkwaihediOrume",
      "Umunnama",
      "Umunwehi"
    ]
  },
  {
    state: "Anambra",
    lga: "Nnewi South",
    postal_codes: [
      "435105"
    ],
    streets: [
      "District: AmichiAfoube",
      "Ebenasa",
      "Ebenator",
      "Enugwu",
      "Eziama",
      "Obiogu",
      "Ogbodi",
      "Okpala",
      "Okpokoro",
      "Udene",
      "District: UtuhAfoube"
    ]
  },
  {
    state: "Anambra",
    lga: "Nnewi South",
    postal_codes: [
      "435102"
    ],
    streets: [
      "District: AzigboEbenato",
      "Imokpara",
      "Okpuno",
      "Umunnalo",
      "Umunnobe"
    ]
  },
  {
    state: "Anambra",
    lga: "Nnewi South",
    postal_codes: [
      "435104"
    ],
    streets: [
      "District: EbenatorUbaha",
      "Umunama",
      "Umuonyelikpa"
    ]
  },
  {
    state: "Anambra",
    lga: "Nnewi South",
    postal_codes: [
      "435110"
    ],
    streets: [
      "District: Ekwulu-MiliIsigwu",
      "Owelechukwu",
      "Umudiri",
      "Urueze"
    ]
  },
  {
    state: "Anambra",
    lga: "Nnewi South",
    postal_codes: [
      "435109"
    ],
    streets: [
      "District: EzinifiteAwo",
      "Ifite",
      "Umudiama"
    ]
  },
  {
    state: "Anambra",
    lga: "Nnewi South",
    postal_codes: [
      "435108"
    ],
    streets: [
      "District: OsumenyiEzeabom",
      "Umeojilienyi"
    ]
  },
  {
    state: "Anambra",
    lga: "Nnewi South",
    postal_codes: [
      "435106"
    ],
    streets: [
      "District: UkporAmakom",
      "Durumaduru",
      "Umuahama",
      "Umunuko"
    ]
  },
  {
    state: "Anambra",
    lga: "Nnewi South",
    postal_codes: [
      "435113"
    ],
    streets: [
      "District: UnubiAnakom",
      "Etitinabo",
      "Ibolo",
      "Ifite",
      "Ireri",
      "Nkwukwo",
      "Onodu",
      "Oraifite",
      "Umuezopi"
    ]
  },
  {
    state: "Anambra",
    lga: "Ogbaru",
    postal_codes: [
      "431114"
    ],
    streets: [
      "OgbaruDistrict: Akili OgidiKochio",
      "Umuaguzana",
      "Umuedem",
      "Umumba",
      "Umuogwuezi",
      "Umuoniha",
      "Umuonyaechi",
      "Umuotake",
      "Umuotutu"
    ]
  },
  {
    state: "Anambra",
    lga: "Ogbaru",
    postal_codes: [
      "431105"
    ],
    streets: [
      "District: AmiyiAbilibaose",
      "Ibelenta",
      "Umuekeke",
      "Umumaika"
    ]
  },
  {
    state: "Anambra",
    lga: "Ogbaru",
    postal_codes: [
      "431101"
    ],
    streets: [
      "District: AtaniAbilibose",
      "Ibelenta",
      "Onyu",
      "Ujadimegwu",
      "Umieze-Atani",
      "Umu-Emere",
      "Umudimeh",
      "Umuyasele"
    ]
  },
  {
    state: "Anambra",
    lga: "Ogbaru",
    postal_codes: [
      "431110"
    ],
    streets: [
      "District: MputuUmuamam",
      "Umuchi"
    ]
  },
  {
    state: "Anambra",
    lga: "Ogbaru",
    postal_codes: [
      "431112"
    ],
    streets: [
      "District: Obea-GweOumuogini",
      "Umuagbu",
      "Umuagha",
      "Umuakpa",
      "Umuanunwanyi",
      "Umuekekeobodo",
      "Umugbo",
      "Umuikazu",
      "Umuiyabala",
      "Umumma",
      "Umuoguluji"
    ]
  },
  {
    state: "Anambra",
    lga: "Ogbaru",
    postal_codes: [
      "431103"
    ],
    streets: [
      "District: OchucheUmuisama",
      "Umukoligbo",
      "Umuolokwu"
    ]
  },
  {
    state: "Anambra",
    lga: "Ogbaru",
    postal_codes: [
      "431104"
    ],
    streets: [
      "District: OdekpeAnibueze, Okoti",
      "Idemili",
      "Isioha",
      "Iyiowa",
      "Ogbetiti",
      "Okpalika"
    ]
  },
  {
    state: "Anambra",
    lga: "Ogbaru",
    postal_codes: [
      "431108"
    ],
    streets: [
      "District: Ogba-KubaNkwekochie",
      "Umuizagbo",
      "Umunkwo"
    ]
  },
  {
    state: "Anambra",
    lga: "Ogbaru",
    postal_codes: [
      "431113"
    ],
    streets: [
      "District: Oguu-AniochaObolo",
      "Umueleke",
      "Umuezoma",
      "Umunyasi"
    ]
  },
  {
    state: "Anambra",
    lga: "Ogbaru",
    postal_codes: [
      "431115"
    ],
    streets: [
      "District: Ogwu-IkpeleObolo",
      "Okichi",
      "Umuezeoma",
      "Umungasi",
      "Umunkwekocha",
      "Umuoleke"
    ]
  },
  {
    state: "Anambra",
    lga: "Ogbaru",
    postal_codes: [
      "431107"
    ],
    streets: [
      "District: Okoili-OzizorUmakika",
      "Umuaniham",
      "Umuateke",
      "Umuebo",
      "Umuoma"
    ]
  },
  {
    state: "Anambra",
    lga: "Ogbaru",
    postal_codes: [
      "431102"
    ],
    streets: [
      "District: OshitaIhum",
      "Umomune",
      "Umundu",
      "Umuonyi"
    ]
  },
  {
    state: "Anambra",
    lga: "Ogbaru",
    postal_codes: [
      "431111"
    ],
    streets: [
      "District: Osso-MalaAkpanam",
      "Igbuzor",
      "Isoru",
      "Ndam",
      "Ogwasiji",
      "Ugolo",
      "Umichi",
      "Umobo",
      "Umuonyogwu"
    ]
  },
  {
    state: "Anambra",
    lga: "Ogbaru",
    postal_codes: [
      "431106"
    ],
    streets: [
      "District: Umu-UzuUmuidi",
      "Umuobuo",
      "Umuosanya"
    ]
  },
  {
    state: "Anambra",
    lga: "Ogbaru",
    postal_codes: [
      "431109"
    ],
    streets: [
      "District: Umunan-KwoEzele",
      "Umuadigwe",
      "Umueke",
      "Umuezehobi",
      "Umuoniha",
      "Umuonyesom",
      "Umuonyogbom",
      "Umutaba"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba North",
    postal_codes: [
      "423120"
    ],
    streets: [
      "Orumba NorthDistrict: AjalliAjango",
      "Amagu",
      "Ezibegbe",
      "Ngodo Obinikpa",
      "Nkwa",
      "Obinikpa",
      "Ogbiti",
      "Ohiajana",
      "Ohiakwouru",
      "Uhuana",
      "Uhuana Obinikpa",
      "Uhuana Umueve",
      "Umuabiama",
      "Umueve",
      "Umunkwa",
      "Upata"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba North",
    postal_codes: [
      "423199"
    ],
    streets: [
      "District: AkpuAmaohia",
      "Amopu",
      "Imoia",
      "Mboko",
      "Ngodo",
      "Obiofia",
      "Obunetiti",
      "Oemili",
      "Umuanaga",
      "Umueze",
      "Umuike",
      "Upata"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba North",
    postal_codes: [
      "423123"
    ],
    streets: [
      "District: AmaokpalaAmokwe",
      "Ndikpa",
      "Umudike"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba North",
    postal_codes: [
      "423116"
    ],
    streets: [
      "District: AmeatitiEnuko",
      "Uhuana",
      "Umueghuo"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba North",
    postal_codes: [
      "423129"
    ],
    streets: [
      "District: AwaAgbada",
      "Agbanokwe",
      "Ajango",
      "Akwulofia",
      "Amoji",
      "Egbeagu",
      "Eziobiuno",
      "Eziokbikpa",
      "Ndiokpo",
      "Obinagu",
      "Okeofia",
      "Umuefu"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba North",
    postal_codes: [
      "423128"
    ],
    streets: [
      "District: AwgbuAbor",
      "Mbuluko",
      "Osikwu",
      "Ozu na Amugo",
      "Ugwu"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba North",
    postal_codes: [
      "423125"
    ],
    streets: [
      "District: NankaAgbiligba",
      "Amako",
      "Enugwu",
      "Etti",
      "Ifite",
      "Ubaha",
      "Umudala"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba North",
    postal_codes: [
      "423126"
    ],
    streets: [
      "District: Ndikeli-OnwuAmagu",
      "Arogwe",
      "Aronato",
      "Ezinkwo",
      "Eziokwe",
      "Ndiefele",
      "Ndikpa",
      "Ndinwedo",
      "Obinikpa",
      "Umudim",
      "Umuochu"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba North",
    postal_codes: [
      "423117"
    ],
    streets: [
      "District: NdiokoloAnumkpu",
      "Uhuama"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba North",
    postal_codes: [
      "423118"
    ],
    streets: [
      "District: NdiokpalaAjango",
      "Obumetiti",
      "Ojiagbeni",
      "Okpalebuteku",
      "Umuikpa"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba North",
    postal_codes: [
      "423122"
    ],
    streets: [
      "District: NdiowuAbomgbego",
      "Agbata",
      "Enumgbom",
      "Igweakpu-Ofia Udo",
      "Obinagu",
      "Oboulhuala",
      "Ubaha",
      "Uhueze",
      "Umudiabo"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba North",
    postal_codes: [
      "423131"
    ],
    streets: [
      "District: Ndiu-KwuenuAguogu",
      "Ikpangene",
      "Nkpogbo",
      "Ozu",
      "Ubani"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba North",
    postal_codes: [
      "423130"
    ],
    streets: [
      "District: OkpoezeAro Neato",
      "Gbalagu",
      "Ozogu",
      "Umunkwo",
      "Umuodabiri",
      "Umuokato"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba North",
    postal_codes: [
      "423127"
    ],
    streets: [
      "District: OmoghoIsiamachi",
      "Iwollo-Omogho",
      "Kolulu",
      "Umunaba"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba North",
    postal_codes: [
      "423124"
    ],
    streets: [
      "District: UfumaEnuguaboh",
      "Ozegu",
      "Umuagu",
      "Umuaguisibe",
      "Umueji",
      "Umunebonato",
      "Umuogem",
      "Umuonyiba",
      "Umyonyinka"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba South",
    postal_codes: [
      "423107"
    ],
    streets: [
      "Orumba SouthDistrict: AgbuduAdani-Ikpa",
      "Adazi",
      "Ajango",
      "Imedin",
      "Ndibeokpalaeze",
      "Ndiudensi",
      "Obioffia",
      "Ogbunise",
      "Umuezeregwu",
      "Umunegbu",
      "Umuora"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba South",
    postal_codes: [
      "423108"
    ],
    streets: [
      "District: Enugu-UmuonyiaAbombe",
      "Enekenta",
      "Ufuene",
      "Umucheke"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba South",
    postal_codes: [
      "423106"
    ],
    streets: [
      "District: EziaguAmokwe",
      "Obeagu",
      "Omumueji",
      "Umueleke",
      "Umumbaka",
      "Umunwozo",
      "Umunwozonde",
      "Umunwozonokebe",
      "Umuokparaibekwe",
      "Umuonogu"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba South",
    postal_codes: [
      "423105"
    ],
    streets: [
      "District: EziraImeofia-Okii",
      "Obuotu",
      "Ubaha",
      "Umuoram"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba South",
    postal_codes: [
      "423102"
    ],
    streets: [
      "District: IhiteAmaoji",
      "Amorie",
      "Ndinkwu",
      "Umuekwere",
      "Umueonye Kanma",
      "Umuezeawuru",
      "Umuokparukwu"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba South",
    postal_codes: [
      "423110"
    ],
    streets: [
      "District: IsuloAkata",
      "Alaohia",
      "Obuluihu",
      "Ubaha-Akwosa",
      "Uhuala"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba South",
    postal_codes: [
      "423115"
    ],
    streets: [
      "District: NawfijaAmokwu",
      "Ezeome",
      "Ohukabia",
      "Umuawahi",
      "Umuezeiyi",
      "Umuezeogbu",
      "Umuoma"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba South",
    postal_codes: [
      "423109"
    ],
    streets: [
      "District: Ndiok-PalezeIjebuonwu",
      "Mbagbo",
      "Obunnetiti"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba South",
    postal_codes: [
      "423113"
    ],
    streets: [
      "District: NkerehArekpa",
      "Isiama",
      "Ndioba",
      "Okwaya",
      "Uhu",
      "Umalaoma",
      "Umuana",
      "Umueje",
      "Umueze"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba South",
    postal_codes: [
      "423114"
    ],
    streets: [
      "District: OgbojiAgbakuru",
      "Amaeke",
      "Amangwu",
      "Aniru",
      "Ebiefe",
      "Eziagu",
      "Obeagu",
      "Obinikpa",
      "Okpuno Ifite",
      "Ugwuama-Ameke",
      "Umuokpara"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba South",
    postal_codes: [
      "423111"
    ],
    streets: [
      "District: OgbunkaAgbala",
      "Akwuoba",
      "Awuka",
      "Isiokpu",
      "Umunebe"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba South",
    postal_codes: [
      "423104"
    ],
    streets: [
      "District: OnnehNgodo",
      "Umaumachi",
      "Umuanumachi",
      "Umuenweremobi",
      "Umuezeamasi"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba South",
    postal_codes: [
      "423112"
    ],
    streets: [
      "District: Owerre-EzukalaIhie",
      "Isiafor",
      "Iyiafor",
      "Lette",
      "Mkputu",
      "Ogwuada",
      "Okpohota",
      "Okpu",
      "Owerre"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba South",
    postal_codes: [
      "423101"
    ],
    streets: [
      "District: UmunzeAmuda",
      "Lomu",
      "Nsogwu",
      "Ozara",
      "Ubaha",
      "Ugwunano",
      "Umuizo",
      "Ururo"
    ]
  },
  {
    state: "Anambra",
    lga: "Orumba South",
    postal_codes: [
      "423103"
    ],
    streets: [
      "District: UmuomakuNdiocha",
      "Okpobe",
      "Umunambu",
      "Umuokpurukpu"
    ]
  },
  {
    state: "Anambra",
    lga: "Oyi",
    postal_codes: [
      "433107"
    ],
    streets: [
      "OyiDistrict: AgbunikeAmawa",
      "Azu",
      "Ifite",
      "Mgbuwa",
      "Osile",
      "Ukalor",
      "Umueri",
      "Umuezeani",
      "Umuideke",
      "Umuonyili",
      "Umutu",
      "Uruolu"
    ]
  },
  {
    state: "Anambra",
    lga: "Oyi",
    postal_codes: [
      "433103"
    ],
    streets: [
      "District: AwkuzuAkaezi",
      "Dusogu",
      "Ezinkwo",
      "Igbu",
      "Iru-Anika",
      "Otoko",
      "Ozu",
      "Umudioka",
      "Umuobi"
    ]
  },
  {
    state: "Anambra",
    lga: "Oyi",
    postal_codes: [
      "433106"
    ],
    streets: [
      "District: NkwelleAmuche",
      "Ezi-Nkwelle",
      "Ifite",
      "Oze",
      "Uruabo-Na-Amaeye"
    ]
  },
  {
    state: "Anambra",
    lga: "Oyi",
    postal_codes: [
      "433101"
    ],
    streets: [
      "District: NtejeEzinteje"
    ]
  },
  {
    state: "Anambra",
    lga: "Oyi",
    postal_codes: [
      "433102"
    ],
    streets: [
      "District: UmunebaAchalla",
      "Agba",
      "Agwa",
      "Akpakwu",
      "Amadiaba",
      "Amaupa",
      "Ifite",
      "Ikenga",
      "Iruoyim",
      "Mmuru",
      "Orukaba",
      "Umuanunwa",
      "Umuaza",
      "Umuejebo",
      "Umuevi"
    ]
  },
  {
    state: "Anambra",
    lga: "Oyi",
    postal_codes: [
      "433104"
    ],
    streets: [
      "District: UmunyaAjakpani",
      "Amaezike",
      "Eziumunya",
      "Isioyo",
      "Odumuode-Ani",
      "Odumuodenu",
      "Ojobi",
      "Okpu",
      "Ukunu",
      "Umuebo"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ebonyi .",
    postal_codes: [
      "480101"
    ],
    streets: [
      "Abakaliki (RURAL)",
      "Agalegu",
      "Akpanya",
      "Ameta",
      "Egwudulegu",
      "Ete",
      "Ibom",
      "Ijaga",
      "Izzilokwo",
      "Mgbabeluzor",
      "Ndeboshi-Oku",
      "Ndingwutu",
      "Ndiofutu",
      "Ndiudara",
      "Ndoketa",
      "Ndugbaleze",
      "Nwanwu",
      "Obeagu",
      "Ochobu-Okum",
      "Ofioku",
      "Ogbuchia",
      "Ohabele",
      "Okoria",
      "Onyikwa",
      "Onyirigbo",
      "Uburu",
      "Uwarem"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ebonyi .",
    postal_codes: [
      "480107"
    ],
    streets: [
      "Agalegu I",
      "Agalegu II",
      "Agukpobe",
      "Alibaruhu",
      "Amachi-Amagu",
      "Amachi-Onuteta",
      "Amechara",
      "Amegu-Onicha",
      "Amike",
      "Eketube",
      "Enwuagba",
      "Enyibuchiri",
      "Ezza Inyi",
      "Ezza-Ebia I",
      "Ezza-Ebia II",
      "Igbegu-Amagu",
      "Ishiagu",
      "Magu-Amagu",
      "Mgbalukwu-Amagu",
      "Ndiakochi",
      "Ndiegbe",
      "Ndieze-Amagu",
      "Ndinwamini",
      "Ndiube",
      "Nwafo-Ogu",
      "Obegu Ebia",
      "Obulechi",
      "Oferekpe",
      "Ohamini I",
      "Ohamini II",
      "Okpitumo-Amangu",
      "Okpuru Egbu",
      "Okwefurike",
      "Olua",
      "Opamma",
      "Orizo"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ebonyi .",
    postal_codes: [
      "480106"
    ],
    streets: [
      "Abarigwe",
      "Efunefune",
      "Ibula",
      "Ime Abali",
      "Iyariya",
      "Izziakpo",
      "Ndi Anamacha",
      "Ndiekpe",
      "Ndiofutu",
      "Oberu",
      "Obovu",
      "Ogada",
      "Ohatekwe",
      "Okaria",
      "Okaria-Echi",
      "Okpoduma",
      "Onu Akpara",
      "Oshimaka",
      "Otam"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ebonyi .",
    postal_codes: [
      "480108"
    ],
    streets: [
      "Abarigwe",
      "Alibaruhu",
      "Anyadulogu",
      "Edomia",
      "Egwudilegu",
      "Ekebeligwe",
      "Enyibichiri",
      "Ezza Ofu",
      "Idembia",
      "Ikelegu",
      "Ishihumini",
      "Ishile",
      "Izenyi",
      "Nchokefu",
      "Ndiabo Ofoke",
      "Ndiefi",
      "Ndiogodo Aba",
      "Ndiogodo Idoko",
      "Ndioke",
      "Obodo",
      "Ochekwu",
      "Odomoke",
      "Oferekpe",
      "Ogbuyaroku",
      "Ohatekwe",
      "Ojiegbe",
      "Okpoduma",
      "Omorodu",
      "Onyirigbo",
      "Oumini",
      "Ugbana",
      "Ugbovo"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ebonyi .",
    postal_codes: [
      "480103"
    ],
    streets: [
      "Abia",
      "Agalegu",
      "Alike Agbaja",
      "Amaechara-Nkaleke",
      "Ameta",
      "Amozo",
      "Ananchi-Nkaleke",
      "Azama-Agbaja",
      "Azu-Uda-Echara",
      "Azuebirigba-Agbaja",
      "Azugwu-Agbaja",
      "Azuiyokwu-Agbaja",
      "Echjara-Unuhu",
      "Eguagu-Agbaja",
      "Ekaeru-Inyimagu",
      "Ezia-Agbaja",
      "Ihweokpu-Nkaleke",
      "Mgbabo",
      "Ndiebo-Nkaleke",
      "Ndieze-Nkaleke",
      "Ndinwinyima-Echora",
      "Ndiokwase-Echara",
      "Ndizze-Agbaja",
      "Obulechi-Agbaja",
      "Obulechi-Nkaleke",
      "Odiofia-Echara",
      "Ofe-Iyi-Okwu",
      "Okwefurike",
      "Omege-Nkaleke",
      "Unagboke-Inyimagu"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ebonyi .",
    postal_codes: [
      "480102"
    ],
    streets: [
      "Alibaruhu",
      "Amachi",
      "Amagu",
      "Eke",
      "Ekebe",
      "Ekejube",
      "Enwu Agba",
      "Enwumini",
      "Enyiagba",
      "Enyibuchiri",
      "Ete",
      "Item",
      "Mbamini",
      "Ndi Ekpe",
      "Ndibulofia-Echara",
      "Ndiochi-Igbo",
      "Ndiugbala",
      "Ndiukabi",
      "Nkoroma",
      "Nwofo-Ogu",
      "Obegu-Okpe",
      "Ofia Ube",
      "Oguzaruonmeya",
      "Ojiegbe",
      "Ojienya",
      "Okaria",
      "Okpanku",
      "Okwefurike",
      "Okworeka",
      "Omege",
      "Onyikwa",
      "Oponma",
      "Otam",
      "Oterufie",
      "Ozibo",
      "Uburu",
      "Ugbo-Enyim",
      "Ukpachachia",
      "Umuigwe"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ebonyi .",
    postal_codes: [
      "480104"
    ],
    streets: [
      "Aba",
      "Azu-Oji-Ntezi Aba",
      "Azu-Uda-Eda-Echora",
      "Echi Aba",
      "Edufu Akparata",
      "Ezilulo-Eda Echara",
      "Ishi Nwachi-Ntezi",
      "Mbukobe-Ntezi Aba",
      "Mgbabo Echara",
      "Ndebe Oko Onuoha",
      "Ndebo Abaofia",
      "Ndebo Ede-Echara",
      "Ndebo-Mgbabo-Echara",
      "Ndebo-Opfunyionu",
      "Ndu Ak-Eda Echara",
      "Nedbo-Aghamohu",
      "Nkebe-Opfunyionu",
      "Ntezi Aba",
      "Obegu Oroke Onuoha",
      "Obegu-Aba Onu-Oji",
      "Obegu-Aba-Ekpido",
      "Obegu-Abaofra",
      "Obegu-Aghamehu",
      "Obegu-Opfunyionu",
      "Ogboji Aba",
      "Ogegu-",
      "Okpuizumo",
      "Udeku Aba"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ebonyi .",
    postal_codes: [
      "480105"
    ],
    streets: [
      "Agundzu",
      "Ameji",
      "Azuabe",
      "Azuoto",
      "Echegu Nkaleke",
      "Edda Abarigwe",
      "Efugbo",
      "Egwuagu",
      "Egwuagu Ndegu",
      "Ephuenyia",
      "Erueke",
      "Igidiagu",
      "Izekwe",
      "Mba-Offia",
      "Nchegbu",
      "Ndebo-Odeligbo",
      "Ndechi",
      "Ndi-Igboke",
      "Ndiaja",
      "Ndialo",
      "Ndimbam",
      "Ndioduma",
      "Ndioke",
      "Ndiokenyi",
      "Nkaleke",
      "Obusia-Amechi",
      "Odeligbo-Ndegu",
      "Ohatekwe",
      "Okpanku",
      "Omege",
      "Ovuoba",
      "Ubegu-Odeligbo",
      "Ubegu-Omege",
      "Uwalakabe"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482105"
    ],
    streets: [
      "Abam",
      "Amebia",
      "Ekerigwe",
      "Ndiagu",
      "Ndioffia",
      "Ndufu Ukwuachi",
      "Ndufu-Amelu",
      "Ndufu-Azuinyirigwu",
      "Ngbogoroafunu"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "842110"
    ],
    streets: [
      "Agbakoro",
      "Eguefium",
      "Iddao",
      "Ndegeazu",
      "Nudufu",
      "Omege"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482115"
    ],
    streets: [
      "Amagu",
      "Ekwetekwe",
      "Ekwurukwu",
      "Enyim",
      "Igbeagu",
      "Ikwerikwo",
      "Isiofffia",
      "Ndufu Ndeguazu",
      "Odeligbo",
      "Ohaigbo",
      "Ohaoffia",
      "Okeagba",
      "Oshugbo",
      "Ugbodo",
      "Ugbonia"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482104"
    ],
    streets: [
      "Agbakoro",
      "Agbamegidi",
      "Aghamehu",
      "Amefi",
      "Egogbo",
      "Eguazuwhu I",
      "Ndeguazu",
      "Ndiagu Okaria",
      "Ndufu",
      "Ohaike",
      "Ohuoguazuwhu II",
      "Okaria",
      "Tatakwu"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482117"
    ],
    streets: [
      "Effium",
      "Egwudilegu",
      "Nkporume",
      "Umuefi"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482101"
    ],
    streets: [
      "Amuda",
      "Enyima",
      "Ndiaguazu",
      "Ndufu I",
      "Ndufu II",
      "Ngbo",
      "Ntezi",
      "Omege",
      "Onoffia",
      "Onueke"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482109"
    ],
    streets: [
      "Amagim",
      "Amalekwune",
      "Amaogwe",
      "Ihoto",
      "Ndiaguazu-Amajim",
      "Ndiaguazu-Amalekwune",
      "Ndufu-Amalokwune"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482121"
    ],
    streets: [
      "Ikeregu",
      "Ojorokpo"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482111"
    ],
    streets: [
      "Agbaja",
      "Akwunagu",
      "Anyadilogu",
      "Equinyima",
      "Ndiagu",
      "Ndueguazu",
      "Nduwhu",
      "Odoko",
      "Ohetekwe",
      "Okpagu"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482102"
    ],
    streets: [
      "Azu-Ugwu",
      "Azuakparata",
      "Egu Eke",
      "Ekka Village",
      "Intergration",
      "Ndiagu",
      "Ndufu",
      "Ugrodo"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482112"
    ],
    streets: [
      "Ameta",
      "Ekelebi",
      "Ishieke",
      "Ndiagakp",
      "Ndiagu",
      "Ohanya",
      "Okaleka-Opazeka",
      "Onicha",
      "Onunwafor",
      "Orokonu"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482106"
    ],
    streets: [
      "Amaparata",
      "Azueseikpa",
      "Azuide",
      "Inyimagu",
      "Ndiagu",
      "Ndufu-Ide",
      "Ngambo",
      "Ochuhuagba",
      "Odagere",
      "Ohaffia",
      "Ohage",
      "Ohangbe",
      "Onugbo",
      "Onuorieagu",
      "Ugwuogo",
      "Ugwuogo Agu"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482114"
    ],
    streets: [
      "Amagu",
      "Umuechem",
      "Umuefi",
      "Umuobi"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482119"
    ],
    streets: [
      "Agbakoro",
      "Azuafor",
      "Igweledoha",
      "Ndeguazu",
      "Obike",
      "Ohinya",
      "Omegu",
      "Onuafor",
      "Udenyi"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482116"
    ],
    streets: [
      "Amachi",
      "Amaefi",
      "Ameka",
      "Egwudinagu",
      "Ekebengwene",
      "Ekwetekwe",
      "Igweledoha",
      "Izekwe",
      "Ohankwu",
      "Omege"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482113"
    ],
    streets: [
      "Agukwuchie",
      "Ananchi",
      "Azuagu",
      "Azuide",
      "Enigwe",
      "Evirigu",
      "Ezufu",
      "Igwefere",
      "Ndiaguazu",
      "Nwakparata",
      "Obioma",
      "Odagere",
      "Ofutu",
      "Ogbenu",
      "Oguzaraonweya",
      "Ojiegbo",
      "Okalieru",
      "Onuagbonyi",
      "Uhuagba"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482103"
    ],
    streets: [
      "Umuezeali",
      "Umuezekwe",
      "Umuigboke",
      "Umuome",
      "Umuouru"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482108"
    ],
    streets: [
      "Achiagu",
      "Akpurata",
      "Azuinyima",
      "Ebushike",
      "Mgbalibe",
      "Ndiegu",
      "Obaju",
      "Ogbojiegu",
      "Ohuola",
      "Onunworie"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482120"
    ],
    streets: [
      "Ekwetekwe",
      "Ndegu",
      "Ndeguazu",
      "Udenyi"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482122"
    ],
    streets: [
      "Anyagharigwe",
      "Ededegu",
      "Ndeagazu",
      "Ohatekwe",
      "Okaleru",
      "Okposi",
      "Omege",
      "Oshiegbe",
      "Owunweke",
      "Ugbona"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482107"
    ],
    streets: [
      "Agbakoro",
      "Akpugo",
      "Amagbia",
      "Enurim",
      "Enya-Gharaigwe",
      "Enyadilogu",
      "Eziga",
      "Ndufu",
      "Odagere",
      "Omaji",
      "Omege",
      "Orogbodo",
      "Orokome"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ezza North .",
    postal_codes: [
      "482118"
    ],
    streets: [
      "Enyim",
      "Ndiaguazu",
      "Oghara Ugo",
      "Okposi"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ikwo",
    postal_codes: [
      "482126"
    ],
    streets: [
      "Akahaufu",
      "Akataka",
      "Amokpo",
      "Ebiem",
      "Ifelemenu",
      "Imabali",
      "Mbada",
      "Ndiechi",
      "Ndioduma"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ikwo",
    postal_codes: [
      "482132"
    ],
    streets: [
      "Aguinyima",
      "Animocha",
      "Enyim",
      "Odeligbo"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ikwo",
    postal_codes: [
      "482136"
    ],
    streets: [
      "Amainyima",
      "Amanguru",
      "Amchara",
      "Inyimagu Amaka",
      "Ndiagu",
      "Ndialegu",
      "Ndioduma",
      "Ndiona",
      "Omege Ameka",
      "Ugbodo-Echialike"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ikwo",
    postal_codes: [
      "482124"
    ],
    streets: [
      "Aguiyima",
      "Echare-Ukwu",
      "Ezeke",
      "Ndigu Umoka",
      "Ndiufu Umuota"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ikwo",
    postal_codes: [
      "482133"
    ],
    streets: [
      "Ndiagu-Enyibichiri",
      "Obeagu-Ndinwese",
      "Obeagu-Ndinwosa",
      "Obuluechi-Ndiechi",
      "Obuluechi-Ndiewese",
      "Obuluechi-Ohatekwe",
      "Ubeagu-Ndiechi"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ikwo",
    postal_codes: [
      "482130"
    ],
    streets: [
      "Ebusieike",
      "Elugu",
      "Imenduru",
      "Ivakpa",
      "Ndiaguazu",
      "Nduku",
      "Nsuba"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ikwo",
    postal_codes: [
      "482127"
    ],
    streets: [
      "Amudo",
      "Imogo",
      "Ishieke",
      "Izo",
      "Ndiofia",
      "Ogagbo",
      "Uduku",
      "Umueh"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ikwo",
    postal_codes: [
      "482134"
    ],
    streets: [
      "Agbaenyim",
      "Akahufu",
      "Akataka",
      "Amuna",
      "Effie Mgbabo",
      "Ibem",
      "Obegu",
      "Ochokwu",
      "Odumowo",
      "Ofenekpa",
      "Oferekpe",
      "Ugwueke",
      "Ukwenyim"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ikwo",
    postal_codes: [
      "482125"
    ],
    streets: [
      "Agubata",
      "Nzeshi Ndiagu",
      "Okpara",
      "Okpotokum",
      "Omege"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ikwo",
    postal_codes: [
      "482128"
    ],
    streets: [
      "Anyagbarigwe",
      "Ekereikwo",
      "Enyigwuchiri",
      "Item Amagu",
      "Ndieke",
      "Nsobo-Okwuenyim",
      "Ochieyin",
      "Orona",
      "Umuomara"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ikwo",
    postal_codes: [
      "482131"
    ],
    streets: [
      "Agalagu",
      "Enyim-Chukwu",
      "Ogidiga",
      "Ohankwu",
      "Onyikwa",
      "Ugwuefor"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ikwo",
    postal_codes: [
      "482123"
    ],
    streets: [
      "Agubata-Ndufu",
      "Ndiagu Umoka",
      "Ndiufu Umuota",
      "Nzashi",
      "Oferekpe Nkalfor",
      "Okpotokum"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ikwo",
    postal_codes: [
      "482129"
    ],
    streets: [
      "Abina",
      "Agalagu",
      "Akunkuna",
      "Iginaledoba",
      "Ndiofoke",
      "Obegu-Ohatekwe"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ikwo",
    postal_codes: [
      "482135"
    ],
    streets: [
      "Bianji",
      "Enukpeofia",
      "Ikpta-Noyo",
      "Ndiechi-Ndiagu",
      "Ndiofia",
      "Ndiogbu",
      "Noyo",
      "Omege",
      "Onuofia-Ndiagu"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ishelu .",
    postal_codes: [
      "481118"
    ],
    streets: [
      "Aba-Ohofia",
      "Achara",
      "Agbaelu",
      "Agbaelu-Aguabonyi",
      "Agu-Ogbugo",
      "Aguachara",
      "Aguedene",
      "Aguefi",
      "Agulime",
      "Agunecheonweya",
      "Aguozu",
      "Akwusakwu",
      "Amachima",
      "Amagu-Agba",
      "Amorie",
      "Ekwetekwe",
      "Igwebuike",
      "Isiagu",
      "Ndiagu",
      "Ohafia",
      "Okwunyionu",
      "Omege",
      "Onueke",
      "Ugbodo"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ishelu .",
    postal_codes: [
      "481121"
    ],
    streets: [
      "Amanankwa",
      "Egedegede",
      "Ishielu",
      "Iyieke",
      "Nkorokpo",
      "Umuonyi",
      "Umuoshim",
      "Wiagu"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ishelu .",
    postal_codes: [
      "481112"
    ],
    streets: [
      "Agugede",
      "Anyima",
      "Azuofia",
      "Ogbogum",
      "Onuoji"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ishelu .",
    postal_codes: [
      "481123"
    ],
    streets: [
      "Ameta",
      "Ikele",
      "Obodoaba"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ishelu .",
    postal_codes: [
      "481122"
    ],
    streets: [
      "Egedegede",
      "Emezu",
      "Obubu"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ishelu .",
    postal_codes: [
      "481120"
    ],
    streets: [
      "Amaegu",
      "Ameta",
      "Amokwe",
      "Amuogu",
      "Azuofia",
      "Azuogbagu",
      "Ebieji",
      "Ebusieike",
      "Edemngwu",
      "Egbelegu",
      "Egwudinagu",
      "Ogboeyim",
      "Onumworie-Azumuru",
      "Onunwafor",
      "Onunwankwo I",
      "Onunwankwo II",
      "Onunweke",
      "Onuoji",
      "Overail"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ishelu .",
    postal_codes: [
      "481111"
    ],
    streets: [
      "Amaleze",
      "Amihu",
      "Amofia",
      "Amorie",
      "Amukpa",
      "Umuakpu",
      "Umuezekoha"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ishelu .",
    postal_codes: [
      "481119"
    ],
    streets: [
      "Agunho",
      "Aguobodo I",
      "Aguobodo II",
      "Amogyi",
      "Ebusike",
      "Isionwa-Miri I",
      "Isonwumiri II",
      "Obodoachi",
      "Ogboji Centre",
      "Ohinya",
      "Ohuhu",
      "Onuebonyi-Onunwankwo",
      "Onunwefor",
      "Onunweke",
      "Ugboenyim"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ishelu .",
    postal_codes: [
      "481115"
    ],
    streets: [
      "Aguonwenkeya",
      "Amagu",
      "Ezza Iyonu",
      "Obeagu",
      "Umuneze",
      "Umuogwa"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ishelu .",
    postal_codes: [
      "481114"
    ],
    streets: [
      "Akiyi",
      "Amanvu",
      "Imoha",
      "Ishiagu",
      "Uwule"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ishelu .",
    postal_codes: [
      "481113"
    ],
    streets: [
      "Amagu",
      "Amaokwe",
      "Amazezegba",
      "Umeleha"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ishelu .",
    postal_codes: [
      "481116"
    ],
    streets: [
      "Ntezi"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ishelu .",
    postal_codes: [
      "481117"
    ],
    streets: [
      "Lobasa",
      "Logbo",
      "Logburegbe",
      "Lokpo",
      "Ndieze"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Izzi .",
    postal_codes: [
      "480113"
    ],
    streets: [
      "Edukpachi",
      "Igbunu Oiuma",
      "Igwekaeyim",
      "Isohumiri",
      "Ndioga",
      "Nuofe",
      "Ohuruekpe",
      "Okpoduma"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Izzi .",
    postal_codes: [
      "480110"
    ],
    streets: [
      "Azuda",
      "Isiege",
      "Ndieze",
      "Ndiezeoke",
      "Oyege"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Izzi .",
    postal_codes: [
      "480109"
    ],
    streets: [
      "Iboko",
      "Ndigwe",
      "Ndinwakpu",
      "Ndiokpoto",
      "Ndiubia",
      "Nwaezariyi"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Izzi .",
    postal_codes: [
      "480112"
    ],
    streets: [
      "Aguegede",
      "Anyima",
      "Azuofia",
      "Ndiebe-Ishiagu",
      "Ndingale",
      "Ndiogwu",
      "Ochebe-Oza",
      "Offia-Okan",
      "Ogbegum",
      "Onuoji"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Izzi .",
    postal_codes: [
      "480111"
    ],
    streets: [
      "Agharaoza",
      "Amaleze",
      "Amihu",
      "Amofia",
      "Amorie",
      "Amukpa",
      "Nwana-Omege",
      "Opaetifia",
      "Oseokwuru",
      "Umuakpu",
      "Umuezekoha"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ohaozra .",
    postal_codes: [
      "491104"
    ],
    streets: [
      "Akaeze Ukwu",
      "Ihenta",
      "Iijioji",
      "Umuobor"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ohaozra .",
    postal_codes: [
      "491105"
    ],
    streets: [
      "Afikpo Road",
      "Amaeke",
      "Amaeze",
      "Amagu",
      "Amaokwe",
      "Amaonye",
      "Amata",
      "Eziato",
      "Ihiali",
      "Ihie I",
      "Ihietutu",
      "Nguogwo",
      "Nzerem",
      "Obinagu",
      "Ogwor",
      "Okue"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ohaozra .",
    postal_codes: [
      "491102"
    ],
    streets: [
      "Amachi",
      "Amelu Agu",
      "Amenu",
      "Anaeko/Mebiokpa",
      "Mebiowa",
      "Mgbom/Achara",
      "Okposi Okwu",
      "Umuekma",
      "Umuka",
      "Umunuka"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ohaozra .",
    postal_codes: [
      "491101"
    ],
    streets: [
      "Amaenu",
      "Amegu",
      "Ihenu",
      "Mgbom",
      "Obiozara",
      "Ogwu",
      "Ubuaba",
      "Umuagwu-Oke",
      "Umuaneketa",
      "Umuanum",
      "Umuchima",
      "Umuobuma",
      "Umuodu-Igbo",
      "Urobo"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ohaozra .",
    postal_codes: [
      "491103"
    ],
    streets: [
      "Amaegudu",
      "Amelu",
      "Amenu",
      "Anata",
      "Mgbom",
      "Ohachara",
      "Ufuezeraku",
      "Ufuovoke",
      "Umuifere",
      "Umuigboke"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ohaukwu .",
    postal_codes: [
      "481104"
    ],
    streets: [
      "Abarigwe",
      "Agu Ugwu",
      "Ekwelekwe",
      "Ishi Agu",
      "Ndiagu Ominyi",
      "Ndiagu Onwe",
      "Ndulor",
      "Ogbu Agu",
      "Okwerike",
      "Onweriji",
      "Otuokpye",
      "Owukpa"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ohaukwu .",
    postal_codes: [
      "481110"
    ],
    streets: [
      "Agenyi",
      "Azuedene",
      "Ekendiagu",
      "Forest-Ibenda",
      "Igbudu-Oke",
      "Imieyom",
      "Inikiri",
      "Lebadongom",
      "Legadi",
      "Ogbodo",
      "Ohage",
      "Okporo",
      "Okposo Iyede",
      "Onuebeta",
      "Onuokporo Okpudu",
      "Onweigwe",
      "Onyirigbo",
      "Ugoeze",
      "Ujulele"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ohaukwu .",
    postal_codes: [
      "481108"
    ],
    streets: [
      "Agugwu",
      "Effia Ule Atani",
      "Ekwashi",
      "Ndiagu Idaja",
      "Ndiagu Obu-",
      "Ndiagu Onwe",
      "Ndiagu Oshisha",
      "Ndiagu-Ndulo-",
      "Ndiagu-Obegu",
      "Ndoke",
      "Ogbeni",
      "Okeali",
      "Okpororo",
      "Okwerike"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ohaukwu .",
    postal_codes: [
      "481101"
    ],
    streets: [
      "Amananta",
      "Amechi",
      "Amike",
      "Amovu",
      "Ezzamagbo",
      "Ndi-Akpu",
      "Ndiagu Ogbodo",
      "Nsulakpa",
      "Umuagara",
      "Umuebe",
      "Umueze"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ohaukwu .",
    postal_codes: [
      "481107"
    ],
    streets: [
      "Agbesha",
      "Amokwo",
      "Igwelede Oha",
      "Ndiagu Ode",
      "Ndiagu Onwe",
      "Ndiagu Ubia",
      "Ndiagu-Ubochi"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ohaukwu .",
    postal_codes: [
      "481105"
    ],
    streets: [
      "Abogodo",
      "Agbaba-Ameffia",
      "Ameffia",
      "Eshi",
      "Inyimagu",
      "Ndiagu Eshi",
      "Ndiagu Obu",
      "Ndiagu Obu Ameffia",
      "Ndiulo",
      "Ndiulo Amefia",
      "Nkwolu",
      "Ojiegbe",
      "Otuokpeye"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ohaukwu .",
    postal_codes: [
      "481109"
    ],
    streets: [
      "Aguachi",
      "Aguorie",
      "Ajilewe",
      "Ndiagu Akparata",
      "Ndiagu Anwu",
      "Ndiagu Eze",
      "Ndiagu Iyiogue",
      "Ndiulo Ukwagba",
      "Obomanagu",
      "Ogbagede",
      "Ogbeda",
      "Okpochiri"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ohaukwu .",
    postal_codes: [
      "481102"
    ],
    streets: [
      "Azu Egu",
      "Ndegu Icha",
      "Ndegu Obashi",
      "Ndiagu Akpu",
      "Ndiagu-Obu",
      "Ndiegu Akparata",
      "Ndiegu Eke-Ochie",
      "Ndiegu-Obuegu",
      "Ndiulo-Umuezeoka",
      "Obodo Eje",
      "Osha Egu"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ohaukwu .",
    postal_codes: [
      "481106"
    ],
    streets: [
      "Akpu",
      "Amakpu",
      "Egwudinagu",
      "Nbiagu Nwite",
      "Ndi Ulo Umugudu-",
      "Ndiagu Agba",
      "Ndiagu Orie",
      "Obodo Ogbeni",
      "Odebeor",
      "Oriaja",
      "Oshia Ituma",
      "Umugudu",
      "Umuimama"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Ohaukwu .",
    postal_codes: [
      "481103"
    ],
    streets: [
      "Abarigwe-Ndiagu",
      "Effia Ulo",
      "Effia-Ulo",
      "Egu Ojo",
      "Egwegwu",
      "Ekweburu",
      "Ndiagu Adsaburu-Ebenyi",
      "Ndiagu Akparata",
      "Ndiagu Udu",
      "Ndiagu-Ugba",
      "Ndiulu Umu-Oshia",
      "Ogwudu Ano",
      "Okorogbata",
      "Osege",
      "Ugum Ngbo"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Onicha .",
    postal_codes: [
      "491110"
    ],
    streets: [
      "Anumocha",
      "Ebusirike",
      "Enyibuchiri",
      "Okaria",
      "Okworike",
      "Omege"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Onicha .",
    postal_codes: [
      "491106"
    ],
    streets: [
      "Agba",
      "Agbabor",
      "Agueke",
      "Amannator",
      "Isu-Achara",
      "Mbala Ukwu",
      "Mgbelaeze",
      "Obeagu",
      "Ojiegbe",
      "Umunika"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Onicha .",
    postal_codes: [
      "491108"
    ],
    streets: [
      "Amainyima I",
      "Amainyima II",
      "Amajo/Ufueze",
      "Amakporor",
      "Amananaator I",
      "Amananator II",
      "Amangwu",
      "Amaokwe",
      "Amata/Omirima",
      "Amutu",
      "Anike I",
      "Anike II",
      "Ezekporoke",
      "Eziga",
      "Isiama I",
      "Isiama II",
      "Ntika/Ntiabor",
      "Ogono-Onmuja",
      "Okuoma",
      "Onyofia/",
      "Ugwudiala",
      "Ugwuenu",
      "Umubo II",
      "Umuezikwu",
      "Umuobo I"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Onicha .",
    postal_codes: [
      "491107"
    ],
    streets: [
      "Agbabi",
      "Amagu",
      "Amankalu",
      "Amaocha",
      "Amaokpara",
      "Isieke",
      "Isinkwor",
      "Iyiazu",
      "Mgoji",
      "Owom",
      "Ufuezokwu",
      "Umuafia",
      "Umuimam",
      "Umumgbala",
      "Umumgboke",
      "Umuorie"
    ]
  },
  {
    state: "Ebonyi",
    lga: "Onicha .",
    postal_codes: [
      "491109"
    ],
    streets: [
      "Amakpuma",
      "Amofia",
      "Azueonyi-Sub-Village",
      "Ebulike",
      "Ishinkwor",
      "Ochege-Sub-Village",
      "Okuzu I",
      "Okuzu II",
      "Okuzu Ngu-Enyi"
    ]
  },
  {
    state: "Enugu",
    lga: "Agwu  Zip Codes",
    postal_codes: [
      "402138"
    ],
    streets: [
      "Akwu",
      "Amofia",
      "Obinagu",
      "Obodoakpu",
      "Odumeagu",
      "Ohameagu",
      "Shukagbom",
      "Uhuamagu",
      "Umuobom",
      "Umuonye"
    ]
  },
  {
    state: "Enugu",
    lga: "Agwu  Zip Codes",
    postal_codes: [
      "402136"
    ],
    streets: [
      "Enugu",
      "Igite",
      "Owellede"
    ]
  },
  {
    state: "Enugu",
    lga: "Agwu  Zip Codes",
    postal_codes: [
      "402124"
    ],
    streets: [
      "Anike",
      "Ifite",
      "Imama",
      "Odume",
      "Ohumagu"
    ]
  },
  {
    state: "Enugu",
    lga: "Agwu  Zip Codes",
    postal_codes: [
      "402120"
    ],
    streets: [
      "Adogba",
      "Agbada",
      "Amiyi",
      "Amovia",
      "Awgu",
      "N. A. Quarters",
      "Obunofia",
      "Ogboli",
      "Ogwumabiri",
      "Ogwunesi",
      "Ohaja",
      "Oluocha",
      "Omokwe",
      "Onoli",
      "Otikwu",
      "Ugwenesi",
      "Ululor",
      "Umuhu"
    ]
  },
  {
    state: "Enugu",
    lga: "Agwu  Zip Codes",
    postal_codes: [
      "402121"
    ],
    streets: [
      "Agbogwu",
      "Akwaka",
      "Amaabo",
      "AWGUNTA",
      "Ihite",
      "Isiama",
      "Ogidi",
      "Umuahiagwu",
      "Umuakpu",
      "Umunam"
    ]
  },
  {
    state: "Enugu",
    lga: "Agwu  Zip Codes",
    postal_codes: [
      "402126"
    ],
    streets: [
      "Achalla",
      "Amaebe",
      "Atta",
      "Ezinaifite-",
      "Isiekwue-",
      "Nkwe",
      "Ugwungwu",
      "Uhuagu",
      "Umuenoem-"
    ]
  },
  {
    state: "Enugu",
    lga: "Agwu  Zip Codes",
    postal_codes: [
      "402135"
    ],
    streets: [
      "Amagu",
      "Awkunano",
      "Enugwu-Agu",
      "Uhueze",
      "Umuanebe",
      "Umuogbe",
      "Umuogodo",
      "Umuonwo",
      "Umuonyia/Umuolu",
      "Umuoriji/Umuebeke",
      "Umushike"
    ]
  },
  {
    state: "Enugu",
    lga: "Agwu  Zip Codes",
    postal_codes: [
      "402137"
    ],
    streets: [
      "Egedo",
      "Enugu Isu",
      "Ezioka-Isu",
      "Umuamunu"
    ]
  },
  {
    state: "Enugu",
    lga: "Agwu  Zip Codes",
    postal_codes: [
      "402139"
    ],
    streets: [
      "Amata",
      "Amokolo",
      "Ofeinyi",
      "Ogwunagbo",
      "Okwenachala",
      "Umukulu",
      "Umunevota",
      "Umuonyiba",
      "Umuowo"
    ]
  },
  {
    state: "Enugu",
    lga: "Agwu  Zip Codes",
    postal_codes: [
      "402128"
    ],
    streets: [
      "Agboneri",
      "Enugu",
      "Enugu-Afam",
      "Eziama",
      "Ezioha",
      "Ifuteo",
      "Otokwo"
    ]
  },
  {
    state: "Enugu",
    lga: "Agwu  Zip Codes",
    postal_codes: [
      "402123"
    ],
    streets: [
      "Adani-Layout",
      "Agbonator-Ogba",
      "Amaorji",
      "Awa-Layout-Ifite",
      "Enugwuife",
      "Eziama",
      "Ezioha",
      "Ifite",
      "Isiyi",
      "Isu-Uga",
      "Mgbidi",
      "Ododa",
      "Oferite",
      "Ogba-Ugwunator",
      "Ogwugwu",
      "Ogwumgbidi",
      "Umuagu",
      "Uwakpu"
    ]
  },
  {
    state: "Enugu",
    lga: "Agwu  Zip Codes",
    postal_codes: [
      "402122"
    ],
    streets: [
      "Alachara",
      "Amata",
      "Ezioha",
      "Ime-Ama",
      "Inyi"
    ]
  },
  {
    state: "Enugu",
    lga: "Agwu  Zip Codes",
    postal_codes: [
      "402125"
    ],
    streets: [
      "Amaebe",
      "Amaeke",
      "Ifite",
      "Obiagu",
      "Ofenugu",
      "Ogbuanywu",
      "Ugwuafor"
    ]
  },
  {
    state: "Enugu",
    lga: "Agwu  Zip Codes",
    postal_codes: [
      "402130"
    ],
    streets: [
      "Abaugwu",
      "Ama",
      "Amagu",
      "Ebenebe",
      "Enugunato",
      "Ndahe",
      "Obuo",
      "Ogwuagbom",
      "Uhueze",
      "Umuabuzoukwu",
      "Umude 25",
      "Umuna",
      "Umuoji/Amabor"
    ]
  },
  {
    state: "Enugu",
    lga: "Agwu  Zip Codes",
    postal_codes: [
      "402132"
    ],
    streets: [
      "Mbio",
      "Odume",
      "Ortor",
      "Umuatubo",
      "Umuawusi",
      "Umuisime",
      "Umuobene"
    ]
  },
  {
    state: "Enugu",
    lga: "Agwu  Zip Codes",
    postal_codes: [
      "402134"
    ],
    streets: [
      "Amabo",
      "Awono",
      "Enugu",
      "Umuhu"
    ]
  },
  {
    state: "Enugu",
    lga: "Agwu  Zip Codes",
    postal_codes: [
      "402133"
    ],
    streets: [
      "Ngne Ugbo",
      "Ogba Ogbase",
      "Oyibo Umu-Onaga",
      "Ugbookpara",
      "Uhu Ome"
    ]
  },
  {
    state: "Enugu",
    lga: "Aninri",
    postal_codes: [
      "402142"
    ],
    streets: [
      "Agu-Enyi",
      "Amachara",
      "Amagu",
      "Obuagu",
      "Obuno"
    ]
  },
  {
    state: "Enugu",
    lga: "Aninri",
    postal_codes: [
      "402141"
    ],
    streets: [
      "Abacheku",
      "Amaeze",
      "Amurure",
      "Azunkwo",
      "Nochele",
      "Over Rail",
      "Uhucheke",
      "Uhungo",
      "Uhuogiri",
      "Umuoma",
      "Umurah"
    ]
  },
  {
    state: "Enugu",
    lga: "Aninri",
    postal_codes: [
      "402140"
    ],
    streets: [
      "Agbada",
      "Amabor",
      "Amagu",
      "Amokwe",
      "Amorji",
      "Emulemoke",
      "Enugunator",
      "Eziecho",
      "Isi-Enyi",
      "Obeagu",
      "Obiofu",
      "Obulorum",
      "Okpome",
      "Okpulo",
      "Ugwuokpa",
      "Umuagam",
      "Umualugwoyi",
      "Umudibo",
      "Umuewo",
      "Umueze",
      "Umulagu",
      "Umulero",
      "Umuobele",
      "Umuola",
      "Umuoriji",
      "Umuovute"
    ]
  },
  {
    state: "Enugu",
    lga: "Aninri",
    postal_codes: [
      "402144"
    ],
    streets: [
      "Amachara-Uka",
      "Amaeke",
      "Amagu",
      "Amakumu",
      "Amanasoto",
      "Amata",
      "Amoji",
      "Amokwe",
      "Amotinite",
      "Anasato",
      "Ezinator",
      "Ezineshi",
      "Igimu",
      "Mmafu",
      "Nanwu/Negba",
      "Negenannata",
      "Ngenanwa",
      "Obeagu",
      "Oduma-Achara",
      "Ohafia",
      "Ukete"
    ]
  },
  {
    state: "Enugu",
    lga: "Aninri",
    postal_codes: [
      "402143"
    ],
    streets: [
      "Amabiriba",
      "Amaete",
      "Amagu",
      "Amaogudu",
      "Ihuezeoke",
      "Ihuibe",
      "Okpu"
    ]
  },
  {
    state: "Enugu",
    lga: "Enugu East",
    postal_codes: [
      "400103"
    ],
    streets: [
      "Agbogazi",
      "Ako",
      "Akpoga",
      "Alulu",
      "Amoji",
      "Amokpo",
      "Azama",
      "Edem",
      "Effokwe",
      "Emene",
      "Ibeagwa",
      "Ije-Amaowelle",
      "Nbulunjodo",
      "Nchetanche",
      "Neke Odenigbo",
      "Nekeuno",
      "Ngwuomu",
      "Nkwubo",
      "Nokpa",
      "Obinagu",
      "Onuogba",
      "Onyohu"
    ]
  },
  {
    state: "Enugu",
    lga: "Enugu East",
    postal_codes: [
      "400104"
    ],
    streets: [
      "Adaeze",
      "Amankpa",
      "Farm Settlements",
      "Obinagu",
      "Ogbodogo",
      "Okpuhu",
      "Ugwunkwo",
      "Umunagbo",
      "Umunnameze",
      "Umunonu",
      "Utazi"
    ]
  },
  {
    state: "Enugu",
    lga: "Enugu North",
    postal_codes: [
      "400102"
    ],
    streets: [
      "Amaigbo",
      "Ihenwuzi",
      "Onueto",
      "Umunevo"
    ]
  },
  {
    state: "Enugu",
    lga: "Enugu South",
    postal_codes: [
      "400107"
    ],
    streets: [
      "Amagu",
      "Atagwu",
      "Okwu/Obeahu",
      "Umuanigu Ugwu",
      "Umuatogbo-Owa"
    ]
  },
  {
    state: "Enugu",
    lga: "Enugu South",
    postal_codes: [
      "400106"
    ],
    streets: [
      "Amagu",
      "Awkunanaw",
      "Isiagu",
      "Iside",
      "Ndiaga",
      "Ndiagbana",
      "Ndiugbo",
      "Sata",
      "Ugwuafa",
      "Ugwuagba",
      "Umuedeachi",
      "Umunugwu",
      "Umuogo"
    ]
  },
  {
    state: "Enugu",
    lga: "Enugu South",
    postal_codes: [
      "400108"
    ],
    streets: [
      "Amagu",
      "Amauzam",
      "Ngine",
      "Nkpofia",
      "Obinagu",
      "Obodou Vulu",
      "Uzamagu",
      "Uzamdun"
    ]
  },
  {
    state: "Enugu",
    lga: "Enugu South",
    postal_codes: [
      "400105"
    ],
    streets: [
      "Amuzam",
      "Isiagu",
      "Ndiaga",
      "Ochufu",
      "Onuba",
      "Ugboba-Ani",
      "Umunnaji Ngene",
      "Umunnaugwu"
    ]
  },
  {
    state: "Enugu",
    lga: "Ezeagu",
    postal_codes: [
      "401127"
    ],
    streets: [
      "Agba",
      "Isiugwu",
      "Ndiagu"
    ]
  },
  {
    state: "Enugu",
    lga: "Ezeagu",
    postal_codes: [
      "401125"
    ],
    streets: [
      "Ezedume",
      "Ezema",
      "IMEZI",
      "Ogwofia",
      "Okunito",
      "Umuaji",
      "Umudim"
    ]
  },
  {
    state: "Enugu",
    lga: "Ezeagu",
    postal_codes: [
      "401130"
    ],
    streets: [
      "Ezema",
      "Ogwofia",
      "Ozom",
      "Umiaji",
      "Umudim"
    ]
  },
  {
    state: "Enugu",
    lga: "Ezeagu",
    postal_codes: [
      "401129"
    ],
    streets: [
      "Idume",
      "Obodo Ngbogbo",
      "Umu-Matu",
      "Umuodama",
      "Umuojor"
    ]
  },
  {
    state: "Enugu",
    lga: "Ezeagu",
    postal_codes: [
      "401141"
    ],
    streets: [
      "Enuguna Agbani",
      "Imama",
      "Isiokwe"
    ]
  },
  {
    state: "Enugu",
    lga: "Ezeagu",
    postal_codes: [
      "401143"
    ],
    streets: [
      "Enugu-Agu",
      "Imezi",
      "Ndiagu"
    ]
  },
  {
    state: "Enugu",
    lga: "Ezeagu",
    postal_codes: [
      "401144"
    ],
    streets: [
      "Amansiode Ndiagu",
      "Amansiodo Imeze",
      "Ihuonyia",
      "Ndibenifi",
      "Ndibinagu Amansiodo",
      "Ndiuno",
      "Ugwuanya",
      "Umugwu Amansiodo"
    ]
  },
  {
    state: "Enugu",
    lga: "Ezeagu",
    postal_codes: [
      "401134"
    ],
    streets: [
      "Akpagbo",
      "Ikenga",
      "Ogwuofia"
    ]
  },
  {
    state: "Enugu",
    lga: "Ezeagu",
    postal_codes: [
      "401133"
    ],
    streets: [
      "Akpagbo",
      "Ikenga",
      "Ogwofia"
    ]
  },
  {
    state: "Enugu",
    lga: "Ezeagu",
    postal_codes: [
      "401139"
    ],
    streets: [
      "Amagu",
      "Enugwu",
      "Ezeonyia",
      "Ndibunagu",
      "Obunagu",
      "Owoloti"
    ]
  },
  {
    state: "Enugu",
    lga: "Ezeagu",
    postal_codes: [
      "401142"
    ],
    streets: [
      "Ajana Egugwu",
      "Enugwu",
      "Imama",
      "Umumechi"
    ]
  },
  {
    state: "Enugu",
    lga: "Ezeagu",
    postal_codes: [
      "401128"
    ],
    streets: [
      "Agulu",
      "Aguoba-Obelagu",
      "Evazu",
      "Okpuata",
      "Okpudo",
      "Omughu",
      "Ozono",
      "Ugwuakulu",
      "Umuagbo",
      "Umuakan",
      "Umuene",
      "Umueze Amaji",
      "Umusulu"
    ]
  },
  {
    state: "Enugu",
    lga: "Ezeagu",
    postal_codes: [
      "401136"
    ],
    streets: [
      "Okposi",
      "Umueze",
      "Umuezeagu",
      "Umuonaga",
      "Unuawo"
    ]
  },
  {
    state: "Enugu",
    lga: "Ezeagu",
    postal_codes: [
      "401135"
    ],
    streets: [
      "Ihuezi",
      "Okposi",
      "Umuawo",
      "Umueze",
      "Umuezeagu",
      "Umuonaga"
    ]
  },
  {
    state: "Enugu",
    lga: "Ezeagu",
    postal_codes: [
      "401132"
    ],
    streets: [
      "Mgbuta",
      "Ukwuagba",
      "Volovolo"
    ]
  },
  {
    state: "Enugu",
    lga: "Ezeagu",
    postal_codes: [
      "401138"
    ],
    streets: [
      "Achara-Owa",
      "Amandim",
      "Ezema",
      "Ibite",
      "Ogulogu"
    ]
  },
  {
    state: "Enugu",
    lga: "Ezeagu",
    postal_codes: [
      "401140"
    ],
    streets: [
      "Amaetiti",
      "Imama",
      "Ndiabo",
      "Obiagu",
      "Umuanaobu",
      "Umuani",
      "Umuohaoku"
    ]
  },
  {
    state: "Enugu",
    lga: "Ezeagu",
    postal_codes: [
      "401137"
    ],
    streets: [
      "Idume",
      "Ogodo-Ngbogbo",
      "Umu-Ulatu",
      "Umuani",
      "Umuavaka",
      "Umuodama",
      "Umuojor"
    ]
  },
  {
    state: "Enugu",
    lga: "Isi-Uzo",
    postal_codes: [
      "412102"
    ],
    streets: [
      "Abor",
      "Agu-Amede",
      "Amede",
      "Ape-Mgbuji",
      "Ihanyi",
      "Isu",
      "Mgbuji",
      "Orokoro",
      "Umuhu",
      "Umujoovu"
    ]
  },
  {
    state: "Enugu",
    lga: "Isi-Uzo",
    postal_codes: [
      "412101"
    ],
    streets: [
      "Abbia",
      "Amu-Aram",
      "Amudam",
      "Iken-Nkwo",
      "Odomogwo",
      "Ogor",
      "Umu-Aja"
    ]
  },
  {
    state: "Enugu",
    lga: "Isi-Uzo",
    postal_codes: [
      "412104"
    ],
    streets: [
      "Mbu-Agu-Udene",
      "Mbu-Ajona",
      "Mbu-Akpoti",
      "Mbu-Akpuoga",
      "Mbu-Amon",
      "Oka-Egbera",
      "Ugwuoke-None"
    ]
  },
  {
    state: "Enugu",
    lga: "Isi-Uzo",
    postal_codes: [
      "412105"
    ],
    streets: [
      "Akpani",
      "Isienu",
      "Neke",
      "Obegu-Aba",
      "Umuegwu",
      "Umugwu"
    ]
  },
  {
    state: "Enugu",
    lga: "Isi-Uzo",
    postal_codes: [
      "412103"
    ],
    streets: [
      "Aliyi",
      "Umu-Idiji",
      "Umuenyi-Ogodo",
      "Umueze-Boko",
      "Umueze-Ogbu"
    ]
  },
  {
    state: "Enugu",
    lga: "lgbo-Etiti",
    postal_codes: [
      "411108"
    ],
    streets: [
      "Amabokwu",
      "Amogwu",
      "Ejuonu",
      "Mgboko",
      "Nua",
      "Obie",
      "Offienyi",
      "Ohemuje",
      "Orda",
      "Oshigo",
      "Ugwuegede",
      "Ugwunani",
      "Umueme",
      "Umuezike",
      "Use"
    ]
  },
  {
    state: "Enugu",
    lga: "lgbo-Etiti",
    postal_codes: [
      "411104"
    ],
    streets: [
      "Agbo",
      "Ndiugwu",
      "Umunashi"
    ]
  },
  {
    state: "Enugu",
    lga: "lgbo-Etiti",
    postal_codes: [
      "411110"
    ],
    streets: [
      "Aguakwegbo",
      "Amandu",
      "Amanonucha",
      "Amaotu",
      "Ohumofia",
      "Ozeachara",
      "Ukopi"
    ]
  },
  {
    state: "Enugu",
    lga: "lgbo-Etiti",
    postal_codes: [
      "411102"
    ],
    streets: [
      "Ameti",
      "Ikoloani",
      "Uhamurodo",
      "Uhanuchu"
    ]
  },
  {
    state: "Enugu",
    lga: "lgbo-Etiti",
    postal_codes: [
      "411101"
    ],
    streets: [
      "Ama Egede",
      "Ezinaibite",
      "Ogbede"
    ]
  },
  {
    state: "Enugu",
    lga: "lgbo-Etiti",
    postal_codes: [
      "411103"
    ],
    streets: [
      "Akaibite",
      "Akutala",
      "Chinwa",
      "Ejuona",
      "Ohodo"
    ]
  },
  {
    state: "Enugu",
    lga: "lgbo-Etiti",
    postal_codes: [
      "411106"
    ],
    streets: [
      "Amabinagu",
      "Amobo",
      "Amoji",
      "Umuozigbo",
      "Umuriko"
    ]
  },
  {
    state: "Enugu",
    lga: "lgbo-Etiti",
    postal_codes: [
      "411109"
    ],
    streets: [
      "Akaibite",
      "Ijo",
      "Ikolo",
      "Isiamelu",
      "Nnaru",
      "Ujoma"
    ]
  },
  {
    state: "Enugu",
    lga: "lgbo-Etiti",
    postal_codes: [
      "411107"
    ],
    streets: [
      "Amaelu",
      "Nkitiba",
      "Uwani"
    ]
  },
  {
    state: "Enugu",
    lga: "lgbo-Etiti",
    postal_codes: [
      "411105"
    ],
    streets: [
      "Akpuato",
      "Amagwu",
      "Amanefi",
      "Idoha",
      "Nkpologwu",
      "Ukwaja",
      "Umudulo",
      "Umufiagu",
      "Umurusi",
      "Uwani Abaka"
    ]
  },
  {
    state: "Enugu",
    lga: "Nkanu East",
    postal_codes: [
      "402117"
    ],
    streets: [
      "Eziama",
      "Uzama"
    ]
  },
  {
    state: "Enugu",
    lga: "Nkanu East",
    postal_codes: [
      "402113"
    ],
    streets: [
      "Amagu",
      "Amaofia",
      "Isiogbo",
      "Umuaja",
      "Umueragu",
      "Umueze",
      "Umuiba",
      "Umuokpalagene"
    ]
  },
  {
    state: "Enugu",
    lga: "Nkanu East",
    postal_codes: [
      "402115"
    ],
    streets: [
      "Akanfu",
      "Amankanu",
      "Emuoku",
      "Ezi Nkerefi",
      "Ezinachu",
      "Ezza Nkerefi",
      "Ihuagbu",
      "Ihuagu",
      "Ihuawako",
      "Ihuokpara",
      "Imeoha",
      "Iruka",
      "Isinga",
      "Mbanaocha",
      "Mburubu",
      "Obodo Agbulu",
      "Obodoukwu",
      "Obunu",
      "Obuoffia",
      "Onueke",
      "Umueze-Awk",
      "Umuezeoche",
      "Umuikan",
      "Umunama",
      "Umuogbui",
      "Umuogodi"
    ]
  },
  {
    state: "Enugu",
    lga: "Nkanu East",
    postal_codes: [
      "402114"
    ],
    streets: [
      "Amaigbo",
      "Amukabi",
      "Imama",
      "Uhuafor",
      "Uhuoji",
      "Umuchukwu"
    ]
  },
  {
    state: "Enugu",
    lga: "Nkanu East",
    postal_codes: [
      "402119"
    ],
    streets: [
      "Ikeokparogba",
      "Ngwubo",
      "Omuno"
    ]
  },
  {
    state: "Enugu",
    lga: "Nkanu East",
    postal_codes: [
      "402116"
    ],
    streets: [
      "Amaeke",
      "Eziobodo",
      "Isiewu",
      "Ndiaguagu",
      "Obinagu",
      "Ohuani"
    ]
  },
  {
    state: "Enugu",
    lga: "Nkanu East",
    postal_codes: [
      "402118"
    ],
    streets: [
      "Asisi",
      "Emene",
      "Isiagu",
      "Ndiagu",
      "Ogala",
      "Ohuani"
    ]
  },
  {
    state: "Enugu",
    lga: "Nsukka",
    postal_codes: [
      "410105"
    ],
    streets: [
      "Ajuona",
      "Amikpo",
      "Ugbene",
      "Uwani"
    ]
  },
  {
    state: "Enugu",
    lga: "Nsukka",
    postal_codes: [
      "410114"
    ],
    streets: [
      "Ajuona",
      "Aka-Utara",
      "Amala",
      "Ukwuokpeye",
      "Umushere"
    ]
  },
  {
    state: "Enugu",
    lga: "Nsukka",
    postal_codes: [
      "410104"
    ],
    streets: [
      "Akpa-Edem",
      "Edem-Ani",
      "Ozzi-Edem"
    ]
  },
  {
    state: "Enugu",
    lga: "Nsukka",
    postal_codes: [
      "410106"
    ],
    streets: [
      "Agbamere",
      "Ama Okpara",
      "Amaechi Elu",
      "Amundi",
      "Eha",
      "Isienu",
      "Ogbodo Elu",
      "Ogbodu Okanya",
      "Ukwuaji",
      "Umude",
      "Uwani"
    ]
  },
  {
    state: "Enugu",
    lga: "Nsukka",
    postal_codes: [
      "410107"
    ],
    streets: [
      "Azuabor",
      "Breme",
      "Etiti-Agu",
      "Ezembunagu",
      "Umabo"
    ]
  },
  {
    state: "Enugu",
    lga: "Nsukka",
    postal_codes: [
      "410109"
    ],
    streets: [
      "Ede-nta",
      "Ede-Ukwu"
    ]
  },
  {
    state: "Enugu",
    lga: "Nsukka",
    postal_codes: [
      "410116"
    ],
    streets: [
      "Acharichankpume",
      "Agudele",
      "Ogwuoroko",
      "Ugwu-ohugu",
      "Uzoanyinya"
    ]
  },
  {
    state: "Enugu",
    lga: "Nsukka",
    postal_codes: [
      "410112"
    ],
    streets: [
      "Ejuona",
      "Omaka",
      "Umani"
    ]
  },
  {
    state: "Enugu",
    lga: "Nsukka",
    postal_codes: [
      "410110"
    ],
    streets: [
      "Akaibite",
      "Ejuona",
      "Umani"
    ]
  },
  {
    state: "Enugu",
    lga: "Nsukka",
    postal_codes: [
      "410101"
    ],
    streets: [
      "Ihe/Owerre",
      "Nkpunano",
      "Nru"
    ]
  },
  {
    state: "Enugu",
    lga: "Nsukka",
    postal_codes: [
      "410102"
    ],
    streets: [
      "Agbo",
      "Ajuona",
      "Akautara",
      "Akpotoro",
      "Eluagu",
      "Ikwoka"
    ]
  },
  {
    state: "Enugu",
    lga: "Nsukka",
    postal_codes: [
      "410113"
    ],
    streets: [
      "Ajuona",
      "Obige",
      "Odim",
      "Ogbeagu",
      "Owerre",
      "Ugokpe"
    ]
  },
  {
    state: "Enugu",
    lga: "Nsukka",
    postal_codes: [
      "410103"
    ],
    streets: [
      "Edemani",
      "Ibeagwa-Aka",
      "Iheaka",
      "Ovoko"
    ]
  },
  {
    state: "Enugu",
    lga: "Nsukka",
    postal_codes: [
      "410111"
    ],
    streets: [
      "Ajuona",
      "Aka-Utara",
      "Akaibite"
    ]
  },
  {
    state: "Enugu",
    lga: "Nsukka",
    postal_codes: [
      "410115"
    ],
    streets: [
      "Achara",
      "Agbo-Enugu",
      "Agbo-Ogazi",
      "Amaogbo",
      "Ohuno",
      "Onene",
      "Ugwaka",
      "Uwani"
    ]
  },
  {
    state: "Enugu",
    lga: "Nsukka",
    postal_codes: [
      "410108"
    ],
    streets: [
      "Ibeku",
      "Idi",
      "Ihiagu",
      "Ogbozala",
      "Opi-Agu"
    ]
  },
  {
    state: "Enugu",
    lga: "Oji River",
    postal_codes: [
      "401147"
    ],
    streets: [
      "Achiagu",
      "Adu",
      "Agbadalna",
      "Ahani",
      "Akwu",
      "Amaetit",
      "Amankpunator",
      "Egwu Achi",
      "Elhuhe",
      "Enugu Achi",
      "Ihe",
      "Isikwe",
      "Nkpokoro",
      "Umumba"
    ]
  },
  {
    state: "Enugu",
    lga: "Oji River",
    postal_codes: [
      "401150"
    ],
    streets: [
      "Abo",
      "Amagu",
      "Egbe-Agu",
      "Ofechem",
      "Ofemili",
      "Umudim",
      "Umuokpara"
    ]
  },
  {
    state: "Enugu",
    lga: "Oji River",
    postal_codes: [
      "401149"
    ],
    streets: [
      "Etiti",
      "Isiama",
      "Nkwuni",
      "Ubahu"
    ]
  },
  {
    state: "Enugu",
    lga: "Oji River",
    postal_codes: [
      "401148"
    ],
    streets: [
      "Agbalidi",
      "Akwu",
      "Alaocha Nkwerre",
      "Alum",
      "Amankwo",
      "Enugu-Inyi",
      "Nkwerri-Inyi",
      "Obune",
      "Umuagu",
      "Umuome"
    ]
  },
  {
    state: "Enugu",
    lga: "Oji River",
    postal_codes: [
      "401145"
    ],
    streets: [
      "Agbalenyi",
      "Agu-Ugwu",
      "Central",
      "Dodo",
      "Ojia-Oyi",
      "Ojinato",
      "Ugwunzu"
    ]
  },
  {
    state: "Enugu",
    lga: "Oji River",
    postal_codes: [
      "401146"
    ],
    streets: [
      "Agolo",
      "Aguabosi",
      "Agungwu",
      "Agunwu-Ogboo",
      "Efulu",
      "Egbeagu",
      "Ezi-Achi",
      "Nkpagu",
      "Obiagu",
      "Ogbudu",
      "Okpudu",
      "Okwe",
      "Uide",
      "Umalu",
      "Umualu",
      "Umuomu",
      "Updata"
    ]
  },
  {
    state: "Enugu",
    lga: "Udi ment",
    postal_codes: [
      "401104"
    ],
    streets: [
      "Amaeti",
      "Awagu",
      "Enugu-Abia",
      "Iseke",
      "Umuma"
    ]
  },
  {
    state: "Enugu",
    lga: "Udi ment",
    postal_codes: [
      "401114"
    ],
    streets: [
      "Amaezike",
      "Amukwu",
      "Dinaigweze",
      "Dinneobe",
      "Ozalla",
      "Ubiakpo",
      "Ugwunani",
      "Umuavulu"
    ]
  },
  {
    state: "Enugu",
    lga: "Udi ment",
    postal_codes: [
      "401119"
    ],
    streets: [
      "Amaozalla",
      "Amofia",
      "Amokwu",
      "Ikono",
      "Inoyi",
      "Obinagu Afia",
      "Ogor",
      "Umukoloma"
    ]
  },
  {
    state: "Enugu",
    lga: "Udi ment",
    postal_codes: [
      "401102"
    ],
    streets: [
      "Amabo",
      "Amukpa",
      "Ibite",
      "Odume",
      "Uzoagbo"
    ]
  },
  {
    state: "Enugu",
    lga: "Udi ment",
    postal_codes: [
      "401123"
    ],
    streets: [
      "Ama-Ave",
      "Amagbo",
      "Amaofue",
      "Amaovellu",
      "Amauzalla",
      "Ogbugo",
      "Umudiekwon",
      "Umuogbo",
      "Umuugwu"
    ]
  },
  {
    state: "Enugu",
    lga: "Udi ment",
    postal_codes: [
      "401103"
    ],
    streets: [
      "Enugu Agu",
      "Ibuzor",
      "Idedu",
      "Obeagu",
      "Orji",
      "Umudim",
      "Umueze",
      "Uwani"
    ]
  },
  {
    state: "Enugu",
    lga: "Udi ment",
    postal_codes: [
      "401113"
    ],
    streets: [
      "Adukwu",
      "Amagu",
      "Eziania",
      "Omadi",
      "Omadi-Umenu",
      "Umavulu",
      "Umuezike"
    ]
  },
  {
    state: "Enugu",
    lga: "Udi ment",
    postal_codes: [
      "401116"
    ],
    streets: [
      "Amaozalla",
      "Anekeneze",
      "Okwum",
      "Umuanum",
      "Umudi",
      "Umuezenevo",
      "Umuokpalla",
      "Umuovu"
    ]
  },
  {
    state: "Enugu",
    lga: "Udi ment",
    postal_codes: [
      "401112"
    ],
    streets: [
      "Amankwo Eke",
      "Enugu-Eke",
      "Ogui Agu Eke",
      "Ogui Eki",
      "Oma Eke"
    ]
  },
  {
    state: "Enugu",
    lga: "Udi ment",
    postal_codes: [
      "401108"
    ],
    streets: [
      "Amagu",
      "Ameke",
      "Okpobueze",
      "Umubo"
    ]
  },
  {
    state: "Enugu",
    lga: "Udi ment",
    postal_codes: [
      "401111"
    ],
    streets: [
      "Amabo",
      "Amachala",
      "Amankwo",
      "Ameke",
      "Enugu",
      "Etiti",
      "Ngwo Uno",
      "Okwojo",
      "Uboji",
      "Ukaka",
      "Umuase"
    ]
  },
  {
    state: "Enugu",
    lga: "Udi ment",
    postal_codes: [
      "401110"
    ],
    streets: [
      "Agagu",
      "Amenyi",
      "Amosuwo",
      "Diakuma",
      "Okpurio",
      "Ugwu-Uto",
      "Ugwuakulu",
      "Umuaka",
      "Umualor",
      "Umuezeani"
    ]
  },
  {
    state: "Enugu",
    lga: "Udi ment",
    postal_codes: [
      "401124"
    ],
    streets: [
      "Agballa",
      "Aguru",
      "Amutu",
      "Ihe",
      "Ihezegwuoke",
      "Ihonze",
      "Ilonze",
      "Isiubo",
      "Ntugevo",
      "Okinigbo",
      "Ujatta"
    ]
  },
  {
    state: "Enugu",
    lga: "Udi ment",
    postal_codes: [
      "401105"
    ],
    streets: [
      "Agbani",
      "Amofia",
      "Okpunyo",
      "Okunator",
      "Owa",
      "Umuaboshi",
      "Umuaneke Agwo",
      "Umuaneke Ugwu",
      "Umudike"
    ]
  },
  {
    state: "Enugu",
    lga: "Udi ment",
    postal_codes: [
      "401109"
    ],
    streets: [
      "Abba",
      "Amachala",
      "Amanwugwo",
      "Ameke",
      "Oluku"
    ]
  },
  {
    state: "Enugu",
    lga: "Udi ment",
    postal_codes: [
      "401122"
    ],
    streets: [
      "Ezama",
      "Oghu"
    ]
  },
  {
    state: "Enugu",
    lga: "Udi ment",
    postal_codes: [
      "401118"
    ],
    streets: [
      "Ama Egbu",
      "Ama-Agu",
      "Amachalla",
      "Amani-Okpatu",
      "Amaonugbu",
      "Amoka",
      "Amukwu",
      "Eziama",
      "Obiagu",
      "Umeneme",
      "Umuchime",
      "Umuene"
    ]
  },
  {
    state: "Enugu",
    lga: "Udi ment",
    postal_codes: [
      "401117"
    ],
    streets: [
      "Ama Azalla",
      "Amabor na Amani",
      "Isiogwu"
    ]
  },
  {
    state: "Enugu",
    lga: "Udi ment",
    postal_codes: [
      "401101"
    ],
    streets: [
      "Amagu",
      "Awkunanaw",
      "Eke Na Ene",
      "Umuezechime",
      "Umuoka"
    ]
  },
  {
    state: "Enugu",
    lga: "Umu-itodo",
    postal_codes: [
      "413106"
    ],
    streets: [
      "Ajuona",
      "Ogbueke",
      "Ovoko",
      "Owerre-Eze",
      "Ubiam-Aye",
      "Umuavulu",
      "Umuegogidaka",
      "Umueko",
      "Umuidu",
      "Umunakata",
      "Umuoroko"
    ]
  },
  {
    state: "Enugu",
    lga: "Umu-itodo",
    postal_codes: [
      "413107"
    ],
    streets: [
      "Aba-Agu",
      "Abaraoji",
      "Aji",
      "Atikor",
      "Ekenya",
      "Ero-Aguafor",
      "Ezenweze",
      "Ezike",
      "Oduma",
      "Oduma Agu",
      "Ogboghinya",
      "Okele-Owo",
      "Okpala-Obaka",
      "Onazi",
      "Onazi-Uno",
      "Onyiro",
      "Oshowu",
      "Oyijerewu",
      "Uda-Enugwu-Ezike",
      "Ugbuagbo-Onyeke",
      "Umuagada",
      "Umuida",
      "Umuogbo-Agu",
      "Umuogbo-Inyi",
      "Umuogbo-Uno",
      "Uroahi Enugwu"
    ]
  },
  {
    state: "Enugu",
    lga: "Umu-itodo",
    postal_codes: [
      "413108"
    ],
    streets: [
      "Amaebo",
      "Amankpu-Ibagwa",
      "Amebi Ndaba",
      "Echezma",
      "Ibagwa",
      "Idi Ibagwa",
      "Ishi-Agu",
      "Ndaoma Ngwunyi",
      "Ndioka",
      "Nsu Ibagwa",
      "Owerri Ibagwa",
      "Umuagru",
      "Umuelo"
    ]
  },
  {
    state: "Enugu",
    lga: "Umu-itodo",
    postal_codes: [
      "413109"
    ],
    streets: [
      "Akyi-Iheaka",
      "Eke Utara-Iheaka",
      "Like Iheaka",
      "Ugo-Iheaka"
    ]
  },
  {
    state: "Enugu",
    lga: "Umu-itodo",
    postal_codes: [
      "413111"
    ],
    streets: [
      "Achebulo-Iheakpu",
      "Amaenyije Iheakpu",
      "Edem Iheakpu",
      "Ngwuola-Iheakpu",
      "Okolo-Iheakpu",
      "Ororu-Iheakpu",
      "Umuata-Iheakpu",
      "Umujoju-Iheakpu",
      "Umunjaba-Iheakpu",
      "Umuokwu-Iheakpu",
      "Umuori-Iheakpu"
    ]
  },
  {
    state: "Enugu",
    lga: "Umu-itodo",
    postal_codes: [
      "413102"
    ],
    streets: [
      "Amakpuru",
      "Amobo",
      "Ejikanaejima",
      "Itchi-Agu",
      "Itchi-Oha",
      "Okan",
      "Umuakaenyi",
      "Umuogbu",
      "Unadu"
    ]
  },
  {
    state: "Enugu",
    lga: "Umu-itodo",
    postal_codes: [
      "413103"
    ],
    streets: [
      "Agbonkuru",
      "Edembekwu",
      "Emoha",
      "Okpaligbo",
      "Ukwu-Okpe"
    ]
  },
  {
    state: "Enugu",
    lga: "Umu-itodo",
    postal_codes: [
      "413110"
    ],
    streets: [
      "Ama Aho Ovoko",
      "Ama-Agu-Ovoko",
      "Ama-Ajim-Ovoko",
      "Amachalla-Ovoko",
      "Amahab -Ovoko",
      "Amaja-Ovoko",
      "Amani-Ovoko",
      "Amaoboada-Ovoko",
      "Amofia-Ovoko",
      "Aza-Ali",
      "Ibeku-Ovoko",
      "Ogbodo-Ukwu",
      "Ogwudo-Ovoko",
      "Ohagu-Ovoko",
      "Udunwagu-Ovoko",
      "Ukwuakpu-Ovoko",
      "Umu-Ezeavlu-Ovoko",
      "Umu-Jumuta-Ovoko",
      "Umu-Ogida-Ovoko",
      "Umu-Oroko-Ovoko",
      "Umu-Shire-Ovoko",
      "Umualiogwu-Ovoko",
      "Umuashi-Ovoko",
      "Umuezeoka-Ovoko",
      "Umugbabo-Ovoko",
      "Umujioha-Ovoko",
      "Umukada-Ovoko",
      "Umuodu-Ovoko",
      "Umuogburu-Ovoko",
      "Umuogbuuru-Ovoko",
      "Umuogene-Ovoko",
      "umuoshigi-Ovoko",
      "Uuuogegwu-Ovoko"
    ]
  },
  {
    state: "Enugu",
    lga: "Umu-itodo",
    postal_codes: [
      "413104"
    ],
    streets: [
      "Achara",
      "Amaekwuru",
      "Amaozu",
      "Amikwo-Ulo",
      "Ete",
      "Ete Nawa",
      "Okajara",
      "Umu-Orogbo",
      "Umuagba-Okazi",
      "Umuagbado",
      "Umuede-Odoga",
      "Umugbado-Odicha",
      "Umuodobo",
      "Umuona"
    ]
  },
  {
    state: "Enugu",
    lga: "Umu-itodo",
    postal_codes: [
      "413105"
    ],
    streets: [
      "Amachall Enugu",
      "Amufie Enugu",
      "Ezike",
      "Igbelle Enugu",
      "Ikpiga Enugu",
      "Imufu Enugu",
      "Olido Enugu",
      "Uda",
      "Uroshi"
    ]
  },
  {
    state: "Enugu",
    lga: "Umu-itodo",
    postal_codes: [
      "413101"
    ],
    streets: [
      "Amaja-Enugwu-Ezike",
      "Ekposhi-Enugu-Ezike",
      "Enugu-Ezike",
      "Enugwu Ezike",
      "Ezillo-Enugwu-Ezike",
      "Ibagwa-Aka Enugwu-Ezike",
      "Igogoro-Enugwu-Ezike",
      "Ikpamodo-Enugwu-Ezike",
      "Mkpamute",
      "Ofodo-Enegwu-Ezike",
      "Ognutee-Enugwu-Ezike",
      "Okpo-Enugwu-Ezike",
      "Onicha",
      "Umuogbo-Ekpshi",
      "Umuopu-Enugu-Ezike"
    ]
  },
  {
    state: "Imo",
    lga: "Aboh mbaise",
    postal_codes: [
      "462108"
    ],
    streets: [
      "Nriukwu",
      "Umuabazu",
      "Umubee",
      "Umuehu",
      "Umueni",
      "Umugberim",
      "Umulolo",
      "Umuodaa",
      "Umuogu"
    ]
  },
  {
    state: "Imo",
    lga: "Aboh mbaise",
    postal_codes: [
      "462109"
    ],
    streets: [
      "Akputu",
      "Akuwa",
      "Amadim",
      "Amaim",
      "Amaishi",
      "Amano",
      "Egbelu",
      "Egwutu",
      "Eziala",
      "Ndi Orji",
      "Ndigbo",
      "Ndiukwu",
      "Ode-Na-Ocham",
      "Okwuta",
      "Ozuzu",
      "Ugwuala",
      "Umoshi",
      "Umuaghara",
      "Umuananmu",
      "Umuaru",
      "Umudinka",
      "Umudiriha",
      "Umuebii",
      "Umueke Ugo",
      "Umueze",
      "Umuguojii",
      "Umuhtte",
      "Umuime",
      "Umuocham",
      "Umuogakwu",
      "Umuogale",
      "Umuoraobara"
    ]
  },
  {
    state: "Imo",
    lga: "Aboh mbaise",
    postal_codes: [
      "462106"
    ],
    streets: [
      "Akwete",
      "Amaetiti",
      "Amangwu",
      "Amoji",
      "Awagu",
      "Ejealolo",
      "Eziala",
      "Ibeku",
      "Lagwa",
      "Ndokwu",
      "Okwuaku",
      "Osi-Na-Ashia",
      "Osina",
      "Ugwuanya",
      "Uloakwo",
      "Umu Nwefor",
      "Umuchoko",
      "Umuckoko",
      "Umueleme",
      "Umueme",
      "Umuezaku",
      "Umueze",
      "Umugba",
      "Umulogho",
      "Umuloke",
      "Umumeka",
      "Umunwaozani",
      "Umuokele",
      "Umuokpo",
      "Umuokwe",
      "Umuolu",
      "Umuonu",
      "Umuoshie"
    ]
  },
  {
    state: "Imo",
    lga: "Aboh mbaise",
    postal_codes: [
      "462107"
    ],
    streets: [
      "Ezi Amata",
      "Eziala",
      "Umu Gana",
      "Umu Osike"
    ]
  },
  {
    state: "Imo",
    lga: "Aboh mbaise",
    postal_codes: [
      "462105"
    ],
    streets: [
      "Amaku",
      "Amoda",
      "Amorji",
      "Egbelubi",
      "Ehere Ukwu",
      "Ihitte Ocha",
      "Obo",
      "Obokwu",
      "Onwuka-Na-Ukpabi",
      "Oreetit",
      "Umuagbara",
      "Umuaham",
      "Umuaku",
      "Umualo",
      "Umubadiloke",
      "Umudaogbor",
      "Umudim",
      "Umuekwene",
      "Umuezee",
      "Umuezele",
      "Umuezeorji",
      "Umugbuakpaka",
      "Umunocha",
      "Umunune",
      "Umuobee",
      "Umuochiedu",
      "Umuogwurukwu",
      "Umuoshielo",
      "Umusiehe",
      "Umusuto",
      "Umuzu"
    ]
  },
  {
    state: "Imo",
    lga: "Aboh mbaise",
    postal_codes: [
      "462103"
    ],
    streets: [
      "Ezialakohu",
      "Ngali",
      "Obokwu",
      "Ofeama",
      "Ogbe",
      "Okori",
      "Uba",
      "Umuaghara",
      "Umuezie",
      "Umuoda"
    ]
  },
  {
    state: "Imo",
    lga: "Aboh mbaise",
    postal_codes: [
      "462104"
    ],
    streets: [
      "Eziala Ogwu",
      "Obeana",
      "Obetiti",
      "Ogbor",
      "Ogwu Okwu/"
    ]
  },
  {
    state: "Imo",
    lga: "Aboh mbaise",
    postal_codes: [
      "462101"
    ],
    streets: [
      "Aboh",
      "Amohuru",
      "Egberede",
      "Eziala",
      "Ezuhu",
      "Nguru Nweke",
      "Okwu",
      "Umaumadi"
    ]
  },
  {
    state: "Imo",
    lga: "Aboh mbaise",
    postal_codes: [
      "462102"
    ],
    streets: [
      "Aja-Na-Agwu",
      "Akabor",
      "Duru Ibekuta",
      "Ebee-Umukabi",
      "Egbelu",
      "Egberekatua",
      "Ezido",
      "Ezuhu",
      "Ihuala",
      "Ihumadi-Umuagwu-",
      "Kwukwa",
      "Ngaragu",
      "Obo",
      "Oborji/Obriji Ukwu",
      "Okinkwa",
      "Okwula",
      "Okwuta-Umuabazu",
      "Omuabazu",
      "Umouguge",
      "Umoukere",
      "Umuba",
      "Umubazu-Eziama",
      "Umumechi-Umukabi",
      "Umunaga",
      "Umunoke",
      "Umunokwu-Amato",
      "Umuobazu",
      "Umuofuga",
      "Umuogwugwo-",
      "Umuojii",
      "Umuokoro",
      "Umuokwu",
      "Umuoshi",
      "Umuosi",
      "Umuwaril-Umabazu"
    ]
  },
  {
    state: "Imo",
    lga: "Ehime Mbano",
    postal_codes: [
      "472109"
    ],
    streets: [
      "Abosi",
      "Dinka",
      "Mgbam",
      "Umuchakwe",
      "Umuduruaro",
      "Umuechele",
      "Umueke",
      "Umuemeke",
      "Umuimo",
      "Umuobia",
      "Umuofa"
    ]
  },
  {
    state: "Imo",
    lga: "Ehime Mbano",
    postal_codes: [
      "472101"
    ],
    streets: [
      "District: Ehime"
    ]
  },
  {
    state: "Imo",
    lga: "Ehime Mbano",
    postal_codes: [
      "472104"
    ],
    streets: [
      "Agbagbara",
      "Ezeoke",
      "Ihitte",
      "Ikpe",
      "Umuakagu",
      "Umuanunu",
      "Umudur",
      "Umuezeala I",
      "Umuezeala II",
      "Umunohu",
      "Umuopale"
    ]
  },
  {
    state: "Imo",
    lga: "Ehime Mbano",
    postal_codes: [
      "472111"
    ],
    streets: [
      "Ikwe I",
      "Ikwe II",
      "Mpam-Ikpem",
      "Njoke-Nzerem",
      "Nnegbe-Ikpem",
      "Nocha-Nzerem",
      "Umuagum-Nzerem",
      "Umueleala I",
      "Umueleala II",
      "Umueleke-Ikpem",
      "Umuobodo",
      "Umuoha-Nzerem",
      "Umuolimokoro-Nzerem",
      "Umuolo-Ikpem",
      "Umuosu-Nzerem"
    ]
  },
  {
    state: "Imo",
    lga: "Ehime Mbano",
    postal_codes: [
      "472108"
    ],
    streets: [
      "Umudibia",
      "Umuihim",
      "Umuonyia",
      "Umuoparalum"
    ]
  },
  {
    state: "Imo",
    lga: "Ehime Mbano",
    postal_codes: [
      "472105"
    ],
    streets: [
      "Umuezeala Ama",
      "Umuopala"
    ]
  },
  {
    state: "Imo",
    lga: "Ehime Mbano",
    postal_codes: [
      "472103"
    ],
    streets: [
      "Umualuwaka",
      "Umuanigo",
      "Umuawuchi",
      "Umuihim",
      "Umunanom",
      "Umuodu"
    ]
  },
  {
    state: "Imo",
    lga: "Ehime Mbano",
    postal_codes: [
      "472102"
    ],
    streets: [
      "Umueleke",
      "Umuike",
      "Umuodara",
      "Umuokwe"
    ]
  },
  {
    state: "Imo",
    lga: "Ehime Mbano",
    postal_codes: [
      "472110"
    ],
    streets: [
      "Ngboroko",
      "Odoli",
      "Umaizi",
      "Umualuwoke",
      "Umuchoko",
      "Umuduru",
      "Umueze",
      "Umuezeala",
      "Umunkwa",
      "Umunwanekwu",
      "Umuodu",
      "Umuowere"
    ]
  },
  {
    state: "Imo",
    lga: "Ehime Mbano",
    postal_codes: [
      "472106"
    ],
    streets: [
      "Amazi",
      "Ezike/Umunagbala",
      "Ofeokwe",
      "Okpaziza",
      "Umuele",
      "Umueli",
      "Umuerim",
      "Umuezeala Ogwara",
      "Umugolo",
      "Umuja",
      "Umuola"
    ]
  },
  {
    state: "Imo",
    lga: "Ehime Mbano",
    postal_codes: [
      "472107"
    ],
    streets: [
      "Eze/Obom",
      "Offor-Ama",
      "Ofo-Owerre",
      "Umuamunu",
      "Umuaro",
      "Umuchima",
      "Umuduruokoro",
      "Umuerir",
      "Umunghala",
      "Umuofeke",
      "Umuogwara",
      "Umuwoshe"
    ]
  },
  {
    state: "Imo",
    lga: "Ezinithitte",
    postal_codes: [
      "462112"
    ],
    streets: [
      "Akpokwu",
      "Amukwu Okoromiri",
      "Amukwu-Okpulor"
    ]
  },
  {
    state: "Imo",
    lga: "Ezinithitte",
    postal_codes: [
      "462111"
    ],
    streets: [
      "Abu",
      "Isiama",
      "Ndem",
      "Obibo",
      "Okeohia",
      "Okpanku",
      "Okwuta",
      "Otutu"
    ]
  },
  {
    state: "Imo",
    lga: "Ezinithitte",
    postal_codes: [
      "462114"
    ],
    streets: [
      "Amakam",
      "Ezeakam-Umuhunaez",
      "Ezikpi-Egberemiri",
      "Umuakan-Umuagu",
      "Umuekwerede-Ekwenenaelochi",
      "Umuhu-Egberemiri",
      "Umuzu"
    ]
  },
  {
    state: "Imo",
    lga: "Ezinithitte",
    postal_codes: [
      "462116"
    ],
    streets: [
      "Nri",
      "Umuoshi"
    ]
  },
  {
    state: "Imo",
    lga: "Ezinithitte",
    postal_codes: [
      "462110"
    ],
    streets: [
      "Achi",
      "Afor/Ocham",
      "Akurubi-Akuru",
      "Anaga",
      "Ekwele",
      "Isu",
      "Ndem",
      "Odo",
      "Oria",
      "Umuagu (Agu O)",
      "Umuakuru",
      "Umuezea (Ezea O)"
    ]
  },
  {
    state: "Imo",
    lga: "Ezinithitte",
    postal_codes: [
      "462122"
    ],
    streets: [
      "(Umuawam)",
      "(Umueluma)",
      "Amaudi",
      "Azuahia",
      "Obokwu",
      "Umuire",
      "Umuosisi"
    ]
  },
  {
    state: "Imo",
    lga: "Ezinithitte",
    postal_codes: [
      "462113"
    ],
    streets: [
      "(Umuafeze)",
      "Chukwuoma",
      "Okpula",
      "Okwu",
      "Okwuaba",
      "Umudinta",
      "Umugadi",
      "Umuime",
      "Umuke",
      "Umuocha",
      "Umuoforikpo"
    ]
  },
  {
    state: "Imo",
    lga: "Ezinithitte",
    postal_codes: [
      "462123"
    ],
    streets: [
      "Eziama",
      "Omukwu",
      "Ubolukam",
      "Umuagbala",
      "Umuekekwene",
      "Umueleagwua",
      "Umuevu",
      "Umuhu",
      "Umuoma"
    ]
  },
  {
    state: "Imo",
    lga: "Ezinithitte",
    postal_codes: [
      "462115"
    ],
    streets: [
      "Amakam",
      "Ezibu",
      "Ikenga",
      "Umuchekua",
      "Umuegwu",
      "Umuezeaku",
      "Umuhunaezikpo",
      "Umulolo",
      "Umunebia"
    ]
  },
  {
    state: "Imo",
    lga: "ldeato North",
    postal_codes: [
      "475107"
    ],
    streets: [
      "Akwu",
      "Owerre-Akokwa",
      "Umuazeaga",
      "Umuokegwu",
      "Umuokwara",
      "Umuopia"
    ]
  },
  {
    state: "Imo",
    lga: "ldeato North",
    postal_codes: [
      "475106"
    ],
    streets: [
      "Isieke",
      "Okpoko"
    ]
  },
  {
    state: "Imo",
    lga: "ldeato North",
    postal_codes: [
      "475105"
    ],
    streets: [
      "Agballa",
      "Bahu",
      "Okwu",
      "Umudunaku",
      "Umueze",
      "Umuishim",
      "Umunkpu"
    ]
  },
  {
    state: "Imo",
    lga: "ldeato North",
    postal_codes: [
      "475104"
    ],
    streets: [
      "Ugbelle",
      "Umuagbo",
      "Umueme",
      "Umunkwukwa",
      "Umunwarahu",
      "Uzubi"
    ]
  },
  {
    state: "Imo",
    lga: "ldeato North",
    postal_codes: [
      "475108"
    ],
    streets: [
      "Abukwa",
      "Akanu",
      "Alaike",
      "Amnagwu",
      "Imenweato",
      "Obinaohia",
      "Obinuhu",
      "Umuikpa"
    ]
  },
  {
    state: "Imo",
    lga: "ldeato North",
    postal_codes: [
      "475101"
    ],
    streets: [
      "Amaokwu",
      "Ezemazi",
      "Ozoakoli",
      "Ozu",
      "Umuturu"
    ]
  },
  {
    state: "Imo",
    lga: "ldeato North",
    postal_codes: [
      "475103"
    ],
    streets: [
      "Abiakanawaegbo",
      "Ezihe",
      "Umudiesie",
      "Umuonuoha"
    ]
  },
  {
    state: "Imo",
    lga: "ldeato South",
    postal_codes: [
      "475111"
    ],
    streets: [
      "Obinugwu",
      "Ogboza",
      "Okoroduruaku",
      "Uhala",
      "Umudurnwaneri",
      "Umuduruonara",
      "Umuefe",
      "Umuelee",
      "Umueze",
      "Umuiokwaranke",
      "Umunobo",
      "Umuokwaraku"
    ]
  },
  {
    state: "Imo",
    lga: "ldeato South",
    postal_codes: [
      "475118"
    ],
    streets: [
      "Ikpeze",
      "Ndiadimoha",
      "Ndiakeme",
      "Ndiakunwanta",
      "Ndiamazu",
      "Ndianichie",
      "Ndianyakie",
      "Ndiawa",
      "Ndiegbuonyeoma",
      "Ndiejezie",
      "Ndimoko",
      "Ndionuoha",
      "Ndiukwu"
    ]
  },
  {
    state: "Imo",
    lga: "ldeato South",
    postal_codes: [
      "475122"
    ],
    streets: [
      "Ndiabo/Umuabe",
      "Okohia/Ndikpa",
      "Okuahu/Umuabe",
      "Umuchoke",
      "Umudike",
      "Umueju",
      "Umufai"
    ]
  },
  {
    state: "Imo",
    lga: "ldeato South",
    postal_codes: [
      "475121"
    ],
    streets: [
      "Awalla",
      "Isieke",
      "Okhia",
      "Umuaghobe",
      "Umudim",
      "Umuojisi"
    ]
  },
  {
    state: "Imo",
    lga: "ldeato South",
    postal_codes: [
      "475120"
    ],
    streets: [
      "Agochia",
      "Amakoham",
      "Amorji",
      "Bianko",
      "Irogbelu",
      "Ndiemenike",
      "Ndiume",
      "Obinikpa",
      "Okoro-Abicha",
      "Okoro-Obumukpabia",
      "Okorobi"
    ]
  },
  {
    state: "Imo",
    lga: "ldeato South",
    postal_codes: [
      "475110"
    ],
    streets: [
      "Durihuaukwa",
      "Ndiokwara",
      "Okorobi",
      "Onere",
      "Uhuaka-Okorobi",
      "Umuakuoma",
      "Umuchinekwe",
      "Umuchunioha",
      "Umuduruehughara",
      "Umuduruiakam",
      "Umueze",
      "Umuohuoba",
      "Umuokwaradim",
      "Umuokwaramire",
      "Umuokwaraozoka"
    ]
  },
  {
    state: "Imo",
    lga: "ldeato South",
    postal_codes: [
      "475105"
    ],
    streets: [
      "Agballa",
      "Bahu",
      "Okwu",
      "Umudunaku",
      "Umueze",
      "Umuishim",
      "Umunkpu"
    ]
  },
  {
    state: "Imo",
    lga: "ldeato South",
    postal_codes: [
      "475113"
    ],
    streets: [
      "Umuakuku",
      "Umudurichi",
      "Umuemumere",
      "Umueze",
      "Umuleke",
      "Umuokwaraodu",
      "Umuonyiri",
      "Umuoriaku"
    ]
  },
  {
    state: "Imo",
    lga: "ldeato South",
    postal_codes: [
      "475109"
    ],
    streets: [
      "Umunaga",
      "Umunanwoke"
    ]
  },
  {
    state: "Imo",
    lga: "ldeato South",
    postal_codes: [
      "475112"
    ],
    streets: [
      "Akeyi Isiaku",
      "Isiogwugwu",
      "Umuebgbu",
      "Umueme",
      "Umuire",
      "Umulebe"
    ]
  },
  {
    state: "Imo",
    lga: "lkeduru",
    postal_codes: [
      "461102"
    ],
    streets: [
      "Abazu",
      "Obinnekel",
      "Umuezekom",
      "Umuiyi",
      "Umuiyi-Ukwa",
      "Umuohia",
      ""
    ]
  },
  {
    state: "Imo",
    lga: "lkeduru",
    postal_codes: [
      "461111"
    ],
    streets: [
      "Amaohiara",
      "Amuzu",
      "Egbelu",
      "Obodo",
      "Umueze",
      "Umuofor",
      "Umuri"
    ]
  },
  {
    state: "Imo",
    lga: "lkeduru",
    postal_codes: [
      "461107"
    ],
    streets: [
      "Amaoba",
      "Amaochari",
      "Ofo-Obodo",
      "Ogwu",
      "Umualumagwa",
      "Umuaririogu",
      "Umuduruoma",
      "Umuechem",
      "Umuelum",
      "Umuezizi",
      "Umugana",
      "Umukebo",
      "Umuobasi",
      "Umuoleru",
      "Umuonunka",
      "Uzoiyi"
    ]
  },
  {
    state: "Imo",
    lga: "lkeduru",
    postal_codes: [
      "461108"
    ],
    streets: [
      "Amachi",
      "Amambara",
      "Ogada",
      "Owuzo",
      "Umuagwu",
      "Umuchime",
      "Umuigwe",
      "Umuopa"
    ]
  },
  {
    state: "Imo",
    lga: "lkeduru",
    postal_codes: [
      "461110"
    ],
    streets: [
      "Amaeke",
      "Amanunu",
      "Okpuala",
      "Umuakpim",
      "Umuawom",
      "Umuokoro",
      "Umuori",
      "Umusi"
    ]
  },
  {
    state: "Imo",
    lga: "lkeduru",
    postal_codes: [
      "461105"
    ],
    streets: [
      "Amaeke",
      "Oziri",
      "Umuoti",
      "Umuoziri"
    ]
  },
  {
    state: "Imo",
    lga: "lkeduru",
    postal_codes: [
      "461106"
    ],
    streets: [
      "Amasa",
      "Ekuem",
      "Ndi-Okwu",
      "Ochicha",
      "Oke-Ikpo",
      "Udor/Ochani",
      "Umuabali",
      "Umuahunanya",
      "Umuaruke",
      "Umuzor"
    ]
  },
  {
    state: "Imo",
    lga: "lkeduru",
    postal_codes: [
      "461112"
    ],
    streets: [
      "Akwuli",
      "Ndioji",
      "Oba",
      "Ofikoche",
      "Ogada",
      "Umuamadi",
      "Umuchime",
      "Umuduruebo",
      "Umuezem",
      "Umumgeke",
      "Umumkpehi",
      "Umunnohu",
      "Umuochem",
      "Umuodom",
      "Umushihie"
    ]
  },
  {
    state: "Imo",
    lga: "lkeduru",
    postal_codes: [
      "461104"
    ],
    streets: [
      "Dimodu",
      "Duruagwu",
      "Duruaro",
      "Durueje",
      "Durueneriji",
      "Duruyeome",
      "Kwagide/Duruebo",
      "Ndama",
      "Ndiokwu",
      "Oparaire",
      "Oree/Oyime",
      "Uhuataowere"
    ]
  },
  {
    state: "Imo",
    lga: "lkeduru",
    postal_codes: [
      "461109"
    ],
    streets: [
      "Abo",
      "Amambar",
      "Obokwe",
      "Umuagwu",
      "Umualumaku",
      "Umuehichie",
      "Umuelumaku",
      "Umueme",
      "Umueze",
      "Umueziogwu",
      "Umunkpeyi",
      "Umuomii"
    ]
  },
  {
    state: "Imo",
    lga: "lsiala mbano",
    postal_codes: [
      "471108"
    ],
    streets: [
      "Orori",
      "Umuelo",
      "Umukaram",
      "Umuobasi",
      "Umuosu"
    ]
  },
  {
    state: "Imo",
    lga: "lsiala mbano",
    postal_codes: [
      "471107"
    ],
    streets: [
      "Amanki so",
      "Amuzor Owerre",
      "Ekwe",
      "Okwile",
      "Okwosu",
      "Umuagwu",
      "Umuchukwu",
      "Umudim",
      "Umuecheri",
      "Umueze Chokocho",
      "Umuezeduru/",
      "Umumpelle",
      "Umunurno"
    ]
  },
  {
    state: "Imo",
    lga: "lsiala mbano",
    postal_codes: [
      "471105"
    ],
    streets: [
      "Aguna",
      "Anara",
      "Dialum",
      "Durunaezike",
      "Idem",
      "Station",
      "Umuagwu",
      "Umuehie",
      "Umuneke",
      "Umuoluwa"
    ]
  },
  {
    state: "Imo",
    lga: "lsiala mbano",
    postal_codes: [
      "471113"
    ],
    streets: [
      "Agwumaeze",
      "Alaude",
      "Amaoji",
      "Oduagwu Na Ireze",
      "Okoroukwu Nodu",
      "Umuoduma",
      "Umuokii",
      "Umuoko",
      "Umuopurum",
      "Umutu"
    ]
  },
  {
    state: "Imo",
    lga: "lsiala mbano",
    postal_codes: [
      "471103"
    ],
    streets: [
      "Ezike Ikpa-Ezike",
      "Obinohuru",
      "Okpeko-Obinohuru",
      "Ugwuala",
      "Ukulu",
      "Umuata",
      "Umuekwara",
      "Umuezeala-Afor-Ezike",
      "Umuikuku-Obinuhuru",
      "Umukala Obinohuru",
      "Umumahia-Obinohuru",
      "Umumkpu",
      "Umunankwo-Ezika"
    ]
  },
  {
    state: "Imo",
    lga: "lsiala mbano",
    postal_codes: [
      "471109"
    ],
    streets: [
      "Alaiyi-Owerre",
      "Alaiyiama\u2019Umuanu",
      "Umuche",
      "Umucheze",
      "Umuikiti",
      "Umukam",
      "Umuoroma",
      "Umuoso",
      "Umuozuama"
    ]
  },
  {
    state: "Imo",
    lga: "lsiala mbano",
    postal_codes: [
      "471111"
    ],
    streets: [
      "Umuagwu",
      "Umuakobia",
      "Umuduruagwu",
      "Umuebinwele",
      "Umuelem",
      "Umunuaku"
    ]
  },
  {
    state: "Imo",
    lga: "lsiala mbano",
    postal_codes: [
      "471114"
    ],
    streets: [
      "Ndiama",
      "Ndibinuhu",
      "Ndikpa",
      "Ndiowerre",
      "Okpala",
      "Umudike",
      "Umuduru-Ire",
      "Umuezeala",
      "Umunoha"
    ]
  },
  {
    state: "Imo",
    lga: "lsiala mbano",
    postal_codes: [
      "471104"
    ],
    streets: [
      "Abaeke",
      "Amaise",
      "Ewuru",
      "Ezi-Eze",
      "Okeri",
      "Okpuala-Umunachi",
      "Umuduru",
      "Umuduru-",
      "Umuduruimo",
      "Umuezeala",
      "Umuezeala-Nyanke",
      "Umulolo",
      "Umunachi-Diewem",
      "Umuoghai",
      "Umuokoro",
      "Umuokpara"
    ]
  },
  {
    state: "Imo",
    lga: "lsiala mbano",
    postal_codes: [
      "471102"
    ],
    streets: [
      "Amaolom",
      "Aro-Naeze",
      "Druire",
      "Eziukwu",
      "Mbara",
      "Obinetiti",
      "Obinetiti Okohia",
      "Odiekiti",
      "Ofeiyi",
      "Opara-Na-Duru-Umuafala",
      "Umuafo",
      "Umuagwu-ukwu",
      "Umuahighi II",
      "Umualighi I",
      "Umuama",
      "Umuama-Umunchi",
      "Umuarusi",
      "Umubo",
      "Umudike",
      "Umudum-Ogwara",
      "Umudurchie",
      "Umuduruele",
      "Umuelemai I",
      "Umueze",
      "Umueze-Abighehie",
      "Umuezeala Okoro",
      "Umuezeala Umunchi",
      "Umuezeala-Oforikpa",
      "Umuezealagwu",
      "Umuezemaire",
      "Umuezike",
      "Umuguma",
      "Umuhim-Okonia-Umulolo",
      "Umukaku Okohia",
      "Umukuju",
      "Umunnum-Okohia",
      "Umunwaoha",
      "Umunwekwe",
      "Umunwiji",
      "Umuogam",
      "Umuogugala",
      "Umuogwaeku",
      "Umuokwaegede",
      "Umuokwaraobi",
      "Umuolu",
      "Umuomagwu",
      "Umuorike",
      "Umuram-Umanchi",
      "Umuzoho"
    ]
  },
  {
    state: "Imo",
    lga: "lsiala mbano",
    postal_codes: [
      "471112"
    ],
    streets: [
      "Amemeka-Umuebie",
      "Awam",
      "Obinatiti-Umuneke",
      "Oparadim-Umuobie",
      "Udubu-Umuopala",
      "Umuduru-Aro",
      "Umuele Ujino",
      "Umueneke-Town",
      "Umuezefeke",
      "Umunaku",
      "Umuopara Agwu"
    ]
  },
  {
    state: "Imo",
    lga: "lsiala mbano",
    postal_codes: [
      "471101"
    ],
    streets: [
      "Ebeokimma-Dibia",
      "Egbe-Owerre",
      "Isiebu",
      "Ukwuakwu",
      "Umuagwunta",
      "Umuagwuukwu",
      "Umuchioma",
      "Umudur",
      "Umuduru-Orji",
      "Umuduru/Nneji",
      "Umueboise",
      "Umuegbe",
      "Umueke",
      "Umuelema",
      "Umuezeala",
      "Umuezeala-Egbema",
      "Umuichie",
      "Umuluwe-Ajirija",
      "Umunwebo",
      "Umuodu",
      "Umuogwuma-Umunwaebo"
    ]
  },
  {
    state: "Imo",
    lga: "lsiala mbano",
    postal_codes: [
      "471110"
    ],
    streets: [
      "Ezunenyi",
      "Ndiowere",
      "Nneato",
      "Umuago",
      "Umuduruebika",
      "Umuizi",
      "Umuonyi",
      "Umuozuga"
    ]
  },
  {
    state: "Imo",
    lga: "lsiala mbano",
    postal_codes: [
      "471106"
    ],
    streets: [
      "Amagwu",
      "Anuma",
      "Chokendau",
      "Dike-Ntako",
      "Dunmoeji",
      "Duruesiketu-Okorokwu",
      "Duruofor Duruolume",
      "Duruofor-Ntako",
      "Emeramnwume",
      "Ezeale-Okorokwu",
      "Ezedim",
      "Iheoma Okorokwu",
      "Ihimduru",
      "Ihu",
      "Odummchi-Duru-Oluwe",
      "Okorokwu",
      "Okpamnne-Duru-Oluewe",
      "Okpamnne-Duru-Oluwe",
      "Oluwe",
      "Omuoma-Okorokwu",
      "Oparaichukwu-Duru",
      "Ukwunyi-Duru",
      "Umulolu-Ahia"
    ]
  },
  {
    state: "Imo",
    lga: "lsu",
    postal_codes: [
      "474120"
    ],
    streets: [
      "AMAN-DUGBA",
      "Duriobi-Umualoma",
      "Durueghuruo-Umualoma",
      "Ndiaba",
      "Ndiuhu-Umuduru",
      "Umudike-Okporo",
      "Umudishi",
      "Umuduruoho",
      "Umuelem",
      "Umueye",
      "Umuezealachukwu",
      "Umuihoma-Umunama",
      "Umununo",
      "Umunwoke \u2013 Umuarisi",
      "Umuogwu",
      "Umuona"
    ]
  },
  {
    state: "Imo",
    lga: "lsu",
    postal_codes: [
      "474122"
    ],
    streets: [
      "Amaeze",
      "Diojiaku",
      "Diokhara",
      "Dioloka",
      "Dioma",
      "Duraji",
      "Durunaoma",
      "Dururaku",
      "Ekilite",
      "Ezisu",
      "Imenyi",
      "Ndiuhu-Uloasa",
      "Nnerim",
      "Obiato",
      "Okporofo",
      "Umuchegba",
      "Umudieke",
      "Umudinre",
      "Umuduruihoma",
      "Umulolo",
      "Umunwankwu",
      "Umunwisi",
      "Umuokwaradum"
    ]
  },
  {
    state: "Imo",
    lga: "lsu",
    postal_codes: [
      "474121"
    ],
    streets: [
      "Amunike",
      "Ebenano",
      "Ebenato",
      "EKWE",
      "Eluama",
      "Eziekwe",
      "Ibeama",
      "Ibenwa",
      "Nduhu",
      "Obara",
      "Odoicheku",
      "Umudibi",
      "Umudim",
      "Umuduru",
      "Umuduru-Ehie",
      "Umuduru-Ewufu",
      "Umuogra",
      "Umuoko Rokoro",
      "Umuokwara"
    ]
  },
  {
    state: "Imo",
    lga: "lsu",
    postal_codes: [
      "474125"
    ],
    streets: [
      "Amagbara-Ezealaire",
      "Amato",
      "Araku",
      "Dimnwanze",
      "Duruaku",
      "Duruaku-Umukpoko",
      "Duruiheneku",
      "Eluokporo",
      "Ezeduru-Okwara",
      "Ihite",
      "Ihokporo",
      "Mbaraonu-Nkwo",
      "Ndinbara",
      "Ndiuhu",
      "Nkahu",
      "Nnato",
      "Nzeneri",
      "Okwara-Nam",
      "Uba",
      "Umorji",
      "Umuchima",
      "Umudim",
      "Umuduru II",
      "Umuezealaibe",
      "Umunwamiri",
      "Umuokwara",
      "Umuokwaraku"
    ]
  },
  {
    state: "Imo",
    lga: "lsu",
    postal_codes: [
      "474119"
    ],
    streets: [
      "Duruaro-Okporo",
      "Durunjaba-Okoro",
      "Umuchoko",
      "Umudigo",
      "Umudike",
      "Umudim",
      "Umudioma-Ezisu",
      "Umuduoma-Nnerim",
      "Umuduru",
      "Umuezeala",
      "Umuezeala-Ezisu",
      "Umuezeala-Nnerim",
      "Umuezealaji-Ororo",
      "Umumkwo",
      "Umunwodo",
      "Umuokebele",
      "Umuokwara",
      "Umuokwara-Dim",
      "Umuokwara-Oha"
    ]
  },
  {
    state: "Imo",
    lga: "Mbaitoli Zip",
    postal_codes: [
      "461121"
    ],
    streets: [
      "Akatta",
      "Amakpu",
      "Amaocha",
      "Ihitte",
      "Obibiokwu",
      "Umuahiaami",
      "Umuezike",
      "Umuokwe"
    ]
  },
  {
    state: "Imo",
    lga: "Mbaitoli Zip",
    postal_codes: [
      "461118"
    ],
    streets: [
      "Obaba",
      "Obuoka",
      "Ogwa",
      "Otura-Amaigbo",
      "Otura-Ukwu",
      "Umuduruafor",
      "Umuekpu",
      "Umuele",
      "Umufere"
    ]
  },
  {
    state: "Imo",
    lga: "Mbaitoli Zip",
    postal_codes: [
      "461114"
    ],
    streets: [
      "Amafor",
      "Nkwesi",
      "Nwaorieubi",
      "Uba/Amazu",
      "Umuagwuoche",
      "Umutaku/Umungwo"
    ]
  },
  {
    state: "Imo",
    lga: "Mbaitoli Zip",
    postal_codes: [
      "461115"
    ],
    streets: [
      "Achi",
      "Amaike",
      "Amankuta",
      "Amaulu",
      "Awo",
      "Azioha",
      "Ebon",
      "Obazu",
      "Obilubi",
      "Obokwe",
      "Ohohia",
      "Ubakwu",
      "Ummomumu",
      "Umuagwu",
      "Umuahii",
      "Umuchoke",
      "Umudagu",
      "Umuduru",
      "Umunjam",
      "Umuobom",
      "Umuodu",
      "Umuonyali"
    ]
  },
  {
    state: "Imo",
    lga: "Mbaitoli Zip",
    postal_codes: [
      "461117"
    ],
    streets: [
      "Amaegbu",
      "Eziome-Ogbaku",
      "Ishokpa-Obibi",
      "Lawa-Ogbaku",
      "Ohobo",
      "Okpuala",
      "Umuabagwo-Obibi",
      "Umuaku",
      "Umuawaka-Okwu",
      "Umudogu",
      "Umueze",
      "Umugama-Ogbaku",
      "Umuokpu",
      "Umuyazi-Nsokpo",
      "Uzele"
    ]
  },
  {
    state: "Imo",
    lga: "Mbaitoli Zip",
    postal_codes: [
      "461122"
    ],
    streets: [
      "Abazu",
      "Amaeke",
      "Amankwo",
      "Ekereazu Ogwa",
      "Idem-Ogwa",
      "Idem-Ukwu I & II",
      "Idune",
      "Igweocha",
      "Ihihe Ogwa",
      "Ndiuhu",
      "Oburo",
      "Ochii",
      "Oluokwu",
      "Umuanu",
      "Umuarisi",
      "Umuaro",
      "Umuarogo",
      "Umueze",
      "Umueze-Alakpa",
      "Umuezealaeze",
      "Uru",
      "Uymuegbu Ogwu"
    ]
  },
  {
    state: "Imo",
    lga: "Mbaitoli Zip",
    postal_codes: [
      "461120"
    ],
    streets: [
      "Ahaba",
      "Amaku",
      "Amaukwu",
      "Eziama",
      "Odumaa",
      "Ofekata",
      "Okwu",
      "Ubaha",
      "Umuonyahu"
    ]
  },
  {
    state: "Imo",
    lga: "Mbaitoli Zip",
    postal_codes: [
      "461116"
    ],
    streets: [
      "Ahana",
      "Amaubulu",
      "Egbeada",
      "Obokpu",
      "Ohuba",
      "Ohum",
      "Umuabali",
      "Umuocha",
      "Umuojinnka"
    ]
  },
  {
    state: "Imo",
    lga: "Mbaitoli Zip",
    postal_codes: [
      "461119"
    ],
    streets: [
      "Emeabiam",
      "Isieke",
      "Umudu",
      "Umudurundom",
      "Umukanama",
      "Umumbala",
      "Umuokparafor",
      "Umuokparaoma"
    ]
  },
  {
    state: "Imo",
    lga: "Ngor/okpala Zip",
    postal_codes: [
      "460132"
    ],
    streets: [
      "Egbelu",
      "Emeke"
    ]
  },
  {
    state: "Imo",
    lga: "Ngor/okpala Zip",
    postal_codes: [
      "460128"
    ],
    streets: [
      "Alatia",
      "Alulu",
      "Elugwu",
      "Ikem",
      "Imekeze",
      "Obokwe",
      "Umuabali",
      "Umuaghara",
      "Umuagwu",
      "Umuaka",
      "Umuakamerim",
      "Umuarii",
      "Umuelemii",
      "Umuemadiukwu",
      "Umuezumezu",
      "Umuims",
      "Umuisu",
      "Umujala",
      "Umuke",
      "Umunebo",
      "Umuokebi",
      "Umuoshi",
      "Umuotu",
      "Umuwadi"
    ]
  },
  {
    state: "Imo",
    lga: "Ngor/okpala Zip",
    postal_codes: [
      "460131"
    ],
    streets: [
      "Mgwoma",
      "Ugakwoche",
      "Umuchoko",
      "Umugaa",
      "Umuokpaa"
    ]
  },
  {
    state: "Imo",
    lga: "Ngor/okpala Zip",
    postal_codes: [
      "460127"
    ],
    streets: [
      "Umuagbara",
      "Umuakiri",
      "Umuechem",
      "Umuiche",
      "Umuoka"
    ]
  },
  {
    state: "Imo",
    lga: "Ngor/okpala Zip",
    postal_codes: [
      "460126"
    ],
    streets: [
      "Egbelubi-Amata",
      "Umuagwu",
      "Umualum",
      "Umuchekwu-Amato",
      "Umuchie",
      "Umuebi",
      "Umuegirige",
      "Umulu",
      "Umuogba",
      "Umuopeke"
    ]
  },
  {
    state: "Imo",
    lga: "Ngor/okpala Zip",
    postal_codes: [
      "460118"
    ],
    streets: [
      "& Umuevo",
      "Ameke",
      "Amuke",
      "Obokwu",
      "Ozara Umukabia",
      "Umuafor",
      "Umuagbom",
      "Umuakali",
      "Umualum",
      "Umuanyika",
      "Umueke",
      "Umuekperechi",
      "Umujioche",
      "Umukabia",
      "Umuochere",
      "Umuodu",
      "Umuogwugwu",
      "Umuohie Ngor",
      "Umuohu",
      "Umuokoche",
      "Uram Nogr"
    ]
  },
  {
    state: "Imo",
    lga: "Ngor/okpala Zip",
    postal_codes: [
      "460120"
    ],
    streets: [
      "Okpala",
      "Umuaku",
      "Umuhita",
      "Umuocham",
      "Umuogba",
      "Umuogbor",
      "Umuokpor",
      "Umuolokochie",
      "Umuoru",
      "Uvuru"
    ]
  },
  {
    state: "Imo",
    lga: "Ngor/okpala Zip",
    postal_codes: [
      "460133"
    ],
    streets: [
      "Awogwu",
      "Eziala",
      "Eziama",
      "Ngali",
      "Obohia",
      "Umuegemolu",
      "Umuekwune",
      "Umuena",
      "Umueze",
      "Umunchi",
      "Umuoghor",
      "Umuokeola",
      "Umuolulu",
      "Umuopara",
      "Umuoronma",
      "Umuwa"
    ]
  },
  {
    state: "Imo",
    lga: "Ngor/okpala Zip",
    postal_codes: [
      "460130"
    ],
    streets: [
      "Amaeze",
      "Amaorie",
      "Emeke",
      "Eziobo",
      "Ogbeke",
      "Okolochi",
      "Umuikea"
    ]
  },
  {
    state: "Imo",
    lga: "Ngor/okpala Zip",
    postal_codes: [
      "460125"
    ],
    streets: [
      "Okpala",
      "Ugwana",
      "Umuagwu",
      "Umubachi",
      "Umudu",
      "Umugakwo",
      "Umugo",
      "Umukabia",
      "Umumahi",
      "Umuoda",
      "Umuogbe",
      "Umuohite"
    ]
  },
  {
    state: "Imo",
    lga: "Ngor/okpala Zip",
    postal_codes: [
      "460119"
    ],
    streets: [
      "Amaedo",
      "Amandara",
      "Amankwu",
      "Egbelu",
      "Mbutu",
      "Mgbuala",
      "Nnabiada",
      "Nnorie",
      "Oda",
      "Ota/Ikaa",
      "Umuahia",
      "Umuakaeshe",
      "Umuarum",
      "Umudim",
      "Umuechem",
      "Umueze",
      "Umuhu",
      "Umunobo",
      "Umuohii",
      "Umuonyike"
    ]
  },
  {
    state: "Imo",
    lga: "Ngor/okpala Zip",
    postal_codes: [
      "460129"
    ],
    streets: [
      "Ekwoke",
      "Eti Oha",
      "Obu",
      "Okechibachi",
      "Okeketa",
      "Opehi",
      "Ovakali",
      "Owu",
      "Umu Ekwune",
      "Umuagwu",
      "Umuanyim",
      "Umuapu",
      "Umucheze",
      "Umuchoko",
      "Umuejechi",
      "Umuejim",
      "Umuevo",
      "Umuezeakali",
      "Umuezom",
      "Umuikoro",
      "Umuimeka",
      "Umunachi",
      "Umunakwo",
      "Umunama",
      "Umuodam",
      "Umuokweke",
      "Uramobo"
    ]
  },
  {
    state: "Imo",
    lga: "Njaba",
    postal_codes: [
      "474127"
    ],
    streets: [
      "Aguwa",
      "Duriaku",
      "Duroboaku",
      "Duruewuru",
      "Duruigwe",
      "Ebeasaa",
      "Ebeise",
      "Eziene",
      "Umuduruoka",
      "Umunudo",
      "Umunzu",
      "Umuokpoko",
      "Umuokwara",
      "Umuoma",
      "Umuorji",
      "Umuzikeabum"
    ]
  },
  {
    state: "Imo",
    lga: "Njaba",
    postal_codes: [
      "474128"
    ],
    streets: [
      "Egwedu",
      "Eziuba",
      "Isiekwe",
      "Ohima",
      "Ubokoro",
      "Ubudom",
      "Ugbele",
      "Umuerim",
      "Umumanu",
      "Umunam",
      "Umuoke"
    ]
  },
  {
    state: "Imo",
    lga: "Njaba",
    postal_codes: [
      "474124"
    ],
    streets: [
      "Abazu",
      "Umuawi",
      "Umudirogha",
      "Umuelem",
      "Umuneke",
      "Umuofeke",
      "Umuokwara",
      "Umuseke"
    ]
  },
  {
    state: "Imo",
    lga: "Njaba",
    postal_codes: [
      "474123"
    ],
    streets: [
      "Achara",
      "Amafor",
      "Amainyi",
      "Amakor",
      "Ibele",
      "Isiozi",
      "Obeakpu",
      "Ogbele",
      "Uba",
      "Umuele"
    ]
  },
  {
    state: "Imo",
    lga: "Nkwere Zip",
    postal_codes: [
      "471118"
    ],
    streets: [
      "Aboh",
      "Umuagali",
      "Umuegbe",
      "Umujisi",
      "Umulo",
      "Umuokwaranyido",
      "Umuonyenwere",
      "Unudei",
      "Uzii-na Ofeafor"
    ]
  },
  {
    state: "Imo",
    lga: "Nkwere Zip",
    postal_codes: [
      "471117"
    ],
    streets: [
      "Amano",
      "Amise"
    ]
  },
  {
    state: "Imo",
    lga: "Nkwere Zip",
    postal_codes: [
      "471115"
    ],
    streets: [
      "Amaigbo",
      "Nnanano",
      "Nnanato",
      "Obinocha",
      "Obinuhu",
      "Onusa",
      "Ugwunagbor",
      "Umugara",
      "Unmuko"
    ]
  },
  {
    state: "Imo",
    lga: "Nkwere Zip",
    postal_codes: [
      "471116"
    ],
    streets: [
      "Amaegbu",
      "Ezeoha",
      "Ishiowerre",
      "Oforie",
      "Okorokparaocha",
      "Uhusieke",
      "Umuibu",
      "Umuoke",
      "Umuoma"
    ]
  },
  {
    state: "Imo",
    lga: "Nkwere Zip",
    postal_codes: [
      "471119"
    ],
    streets: [
      "Agboala",
      "Amaorji",
      "Ekiti",
      "Ndimbara-Umuaro",
      "Ofeiye",
      "Ugwaula",
      "Umuchoke",
      "Umudirimo",
      "Umuduru",
      "Umudurunwaner-o",
      "Umueluweren",
      "Umuezeala",
      "Umunnuhu",
      "Umuokwaraurmu",
      "Umuozu-Umuaro"
    ]
  },
  {
    state: "Imo",
    lga: "Nwangele Zip",
    postal_codes: [
      "471125"
    ],
    streets: [
      "Amadi",
      "Duruiheeko",
      "Ebikpe",
      "Eziosuala",
      "Nkwonyikwu",
      "Odenaguma",
      "Odu",
      "Okwenafa",
      "Umuarawode",
      "Umubenelu",
      "Umudim",
      "Umuduru",
      "Umuduruafo",
      "Umuduruehe",
      "Umuduruire",
      "Umuduruokoro",
      "Umuezeala",
      "Umuezealaeke",
      "Umuezealaihu",
      "Umuezealaofor",
      "Umugwudu",
      "Umuike",
      "Umunabala",
      "Umuocha",
      "Umuohe",
      "Umuokwara",
      "Umuokwaran-Yanwu",
      "Umuokwem",
      "Umuome",
      "Umuonyimo",
      "Umuozuo"
    ]
  },
  {
    state: "Imo",
    lga: "Nwangele Zip",
    postal_codes: [
      "471121"
    ],
    streets: [
      "Amukwe",
      "Mbara",
      "Okwaradimnasu",
      "Okwaradum",
      "Okwesi",
      "Orinaosa",
      "Oteke",
      "Umudim",
      "Umuduruagwu",
      "Umuezealaibe",
      "Umuonuma",
      "Umuotukwu",
      "Umuozuliri"
    ]
  },
  {
    state: "Imo",
    lga: "Nwangele Zip",
    postal_codes: [
      "471124"
    ],
    streets: [
      "Abali/Anyam",
      "Eluowere",
      "Ezealaopi",
      "Ezeobolo",
      "Nduhu",
      "Obodo",
      "Ofeahia",
      "Otunna",
      "Umuagwoke",
      "Umuakwaraofo",
      "Umuanya",
      "Umuba/Umudurule",
      "Umuda",
      "Umudike",
      "Umudim",
      "Umudumagu",
      "Umudurji",
      "Umuduru-Oha",
      "Umuduruagrishi",
      "Umudurueze",
      "Umudurugwonu",
      "Umuduruigwe",
      "Umuduruobi",
      "Umuduruobiaku",
      "Umueze",
      "Umuezealanwoke",
      "Umukabia",
      "Umukwaraoha",
      "Umuleke",
      "Umuode-Umuanu",
      "Umuokwaramadu",
      "Umuruofo",
      "Umuwobube"
    ]
  },
  {
    state: "Imo",
    lga: "Nwangele Zip",
    postal_codes: [
      "471122"
    ],
    streets: [
      "Abbo",
      "Amuziii",
      "Umualaoke Umurlu",
      "Umudiweugo",
      "Umudurioke-Umueze-Umuorlu",
      "Umuezeala",
      "Umuezealaofor",
      "Umuezealarioha-Umugada",
      "Umunabala",
      "Umunnakara",
      "Umuobasi",
      "Umuopara",
      "Umuoparadim",
      "Umuoparaiheoma",
      "Umuora",
      "Umuosbasi"
    ]
  },
  {
    state: "Imo",
    lga: "Nwangele Zip",
    postal_codes: [
      "471123"
    ],
    streets: [
      "Ekifiafor",
      "Umuchoke",
      "Umudurhie/Dureze",
      "Umuokwuome"
    ]
  },
  {
    state: "Imo",
    lga: "Obowu",
    postal_codes: [
      "463105"
    ],
    streets: [
      "Mgboma",
      "Ngali",
      "Owugha-Ohumala",
      "Umuchienwanyi",
      "Umuekwuele",
      "Umukpa-Ohumala",
      "Umukpa-Uhu"
    ]
  },
  {
    state: "Imo",
    lga: "Obowu",
    postal_codes: [
      "463106"
    ],
    streets: [
      "Ndiokwu",
      "Ndiuhu",
      "Umuezigwe",
      "Umulowu",
      "Umuosinta"
    ]
  },
  {
    state: "Imo",
    lga: "Obowu",
    postal_codes: [
      "463103"
    ],
    streets: [
      "Amaeke",
      "Umuada",
      "Umuagagba",
      "Umueshi",
      "Umuifem Umuodinma"
    ]
  },
  {
    state: "Imo",
    lga: "Obowu",
    postal_codes: [
      "463107"
    ],
    streets: [
      "Ndichule",
      "Ndiuhu",
      "Odenkume",
      "Okwuohia",
      "Umuagwu",
      "Umuezealu",
      "Umukwu",
      "Umuosochie"
    ]
  },
  {
    state: "Imo",
    lga: "Obowu",
    postal_codes: [
      "463101"
    ],
    streets: [
      "Ehume Umunachi"
    ]
  },
  {
    state: "Imo",
    lga: "Obowu",
    postal_codes: [
      "463104"
    ],
    streets: [
      "Amagu",
      "Nnachioma",
      "Umuasonye",
      "Umuegele",
      "Umunnebi",
      "Umuokoro"
    ]
  },
  {
    state: "Imo",
    lga: "Obowu",
    postal_codes: [
      "463108"
    ],
    streets: [
      "Amanze",
      "UMUNGWA",
      "Umungwa"
    ]
  },
  {
    state: "Imo",
    lga: "Oguta",
    postal_codes: [
      "464106"
    ],
    streets: [
      "Abiaziam",
      "Akabor",
      "Awa",
      "Ejemekwuru"
    ]
  },
  {
    state: "Imo",
    lga: "Oguta",
    postal_codes: [
      "464105"
    ],
    streets: [
      "Amagu",
      "Aro-Egbu/Ndibwe",
      "Ebenamo",
      "Odode",
      "Okwubarameh",
      "Omadi",
      "Ubahudara",
      "Ugwurugwuala",
      "Umezeala/Umuojinta",
      "Umuadije",
      "Umuamar/Umuereke",
      "Umubwachuwkwu",
      "Umuezeike",
      "Umuezeikegbu",
      "Umuiheala",
      "Umuohuwo",
      "Umuomirima"
    ]
  },
  {
    state: "Imo",
    lga: "Oguta",
    postal_codes: [
      "464103"
    ],
    streets: [
      "Amamputu",
      "Eziama",
      "Ihite-Egwu",
      "Imo",
      "Umuchi"
    ]
  },
  {
    state: "Imo",
    lga: "Oguta",
    postal_codes: [
      "464108"
    ],
    streets: [
      "Umudarakerekp-u",
      "Umundankike"
    ]
  },
  {
    state: "Imo",
    lga: "Oguta",
    postal_codes: [
      "464110"
    ],
    streets: [
      "Amakofia",
      "Ammaudara",
      "Amnkpu",
      "Ezoama",
      "Ndi-Awa",
      "Ndi-Ikwuegbu",
      "Ndiako",
      "Ndionwundele",
      "Okwojo",
      "Okwudo",
      "Orsu",
      "Ugbele",
      "Umakpuruedere",
      "Umuakpa",
      "Umukaghara",
      "Umuoji",
      "Umuokwu",
      "Umuole"
    ]
  },
  {
    state: "Imo",
    lga: "Oguta",
    postal_codes: [
      "464107"
    ],
    streets: [
      "Ndeabiara",
      "Uba",
      "Umuobinihu",
      "Umuudiaba"
    ]
  },
  {
    state: "Imo",
    lga: "Oguta",
    postal_codes: [
      "464109"
    ],
    streets: [
      "Abodinoso",
      "Umudei",
      "Umudike",
      "Umukeli"
    ]
  },
  {
    state: "Imo",
    lga: "Oguta",
    postal_codes: [
      "464104"
    ],
    streets: [
      "Nnebukwu"
    ]
  },
  {
    state: "Imo",
    lga: "Oguta",
    postal_codes: [
      "464101"
    ],
    streets: [
      "Abatu",
      "Amaozua",
      "Enigbo",
      "Government Quarters Ishibe",
      "Kalashi-Beach",
      "Obegwu",
      "Obutu",
      "Ogwunna",
      "Okeichi",
      "Osemotor",
      "Umuajoma",
      "Umuamanu",
      "Umuduru-Owoku",
      "Umukwocha",
      "Umuninnaruku-Umulo",
      "Umunkwokomoshi",
      "Umuogala",
      "Umuopu",
      "Umuorima",
      "Umuorina",
      "Umuosu",
      "Umuosuma",
      "Umusohe"
    ]
  },
  {
    state: "Imo",
    lga: "Oguta",
    postal_codes: [
      "464102"
    ],
    streets: [
      "Igbugankwo",
      "Kalabari-Beach",
      "Mgbabachi",
      "Orsu-Obodo",
      "Umu-akpu",
      "Umu-dei",
      "Umu-eze-aja",
      "Umu-Ifumaezeami-Okiri",
      "Umu-Isoma",
      "Umu-Mbeogeri",
      "Umu-Nnama",
      "Umu-Nwokediukor",
      "Umu-Obike",
      "Umu-Ogbugo",
      "Umu-Omeji",
      "Umu-Onwuka",
      "Umu-Opo",
      "Umu-Udara"
    ]
  },
  {
    state: "Imo",
    lga: "Ohaij Egbema",
    postal_codes: [
      "464115"
    ],
    streets: [
      "Awoma",
      "Idigele",
      "Umugama",
      "Umuikwo",
      "Umuobodo",
      "Umuosu",
      "Uzoara/Mgbirichi"
    ]
  },
  {
    state: "Imo",
    lga: "Ohaij Egbema",
    postal_codes: [
      "464117"
    ],
    streets: [
      "Igburu -Awara",
      "Ikwerrede",
      "Oshia-Awarra"
    ]
  },
  {
    state: "Imo",
    lga: "Ohaij Egbema",
    postal_codes: [
      "464113"
    ],
    streets: [
      "Abaccheka",
      "Abaezi",
      "Aliocha",
      "Ekpe -Oforole",
      "Ekpe -Umudike",
      "Ekpe -Umuoji",
      "Ekpe-Ekugba",
      "Ekpe-Etekwuru",
      "Ekpe-Mbara",
      "Ekpe-Obokofia",
      "Ekugba",
      "Elua",
      "Etekwuru",
      "Isiugbo",
      "Iyika",
      "Mgbara",
      "Mmahu",
      "Nkpataku",
      "Nwaro",
      "Obiakpu",
      "Obibi",
      "Obigbo",
      "Obizi",
      "Obokofia",
      "Obom-Uku",
      "Oborottu",
      "Oforola",
      "Ojiukwu",
      "Opuoma",
      "Ose Abacheke",
      "Ose Orji",
      "Ose-Mmahu",
      "Ubaba",
      "Ubomukwu",
      "Ugada",
      "Ukwugbe",
      "Umuodike",
      "Utu"
    ]
  },
  {
    state: "Imo",
    lga: "Ohaij Egbema",
    postal_codes: [
      "464118"
    ],
    streets: [
      "Abakuru",
      "Amakohia",
      "Amaokwu-Makohia",
      "Umuaro-Mgbirichi"
    ]
  },
  {
    state: "Imo",
    lga: "Ohaij Egbema",
    postal_codes: [
      "464111"
    ],
    streets: [
      "Obeama",
      "Umuakpu",
      "Umukpo",
      "Umuofeke",
      "Umuomi"
    ]
  },
  {
    state: "Imo",
    lga: "Ohaij Egbema",
    postal_codes: [
      "464112"
    ],
    streets: [
      "Aro",
      "Mgbala",
      "Obudi",
      "Uba"
    ]
  },
  {
    state: "Imo",
    lga: "Ohaij Egbema",
    postal_codes: [
      "464114"
    ],
    streets: [
      "Adapalm-settlement",
      "Afor-Amafor",
      "Alake",
      "Amafor-Obokwu",
      "Eziama",
      "Eziobojwe",
      "Ihumuonuma",
      "Obnogwu",
      "Obobi",
      "Obokwu-Amafor",
      "Obora",
      "Ohabele-Ohoba",
      "Umuagwu",
      "Umuerim",
      "Umugologo",
      "Umukpo",
      "Umukpoche",
      "Umuodu",
      "Umuokem",
      "Umuome",
      "Umuoroma-Obosima"
    ]
  },
  {
    state: "Imo",
    lga: "Ohaij Egbema",
    postal_codes: [
      "464119"
    ],
    streets: [
      "Akanu",
      "Azuahia",
      "Ehizaobide",
      "Eveulukwu-Obitti",
      "Ibikiri",
      "Ihieama",
      "Illile-Mgbuisii",
      "Lemeadem-Umuapu",
      "Nguma",
      "Nkarahu",
      "Obitto-Rubber-Est",
      "Oburugo",
      "Odiribo",
      "Ogburu",
      "Ozoma-Ukwu-Umuap",
      "Umagbukiga-Etioha",
      "Umuadu",
      "Umuagu",
      "Umuagwo",
      "Umuagwu-Megbuosii",
      "Umuaku-Etiho",
      "Umuba",
      "Umubowu",
      "Umuchime",
      "Umudako-Umuagho",
      "Umuduko Umuagwo",
      "Umudum",
      "Umuezenworaa",
      "Umuezuta",
      "Umuhaja",
      "Umuheja",
      "Umukene",
      "Umunwauba-Efioha-Effioha",
      "Umuodu-Ono Umuapu",
      "Umuogbuanua \u2013 Umuagwo",
      "Umuokochi \u2013 Umuapu",
      "Umuonu \u2013 Magbisii",
      "Umuosu -Mgbissi",
      "Waterside-Settlement"
    ]
  },
  {
    state: "Imo",
    lga: "Ohaij Egbema",
    postal_codes: [
      "464116"
    ],
    streets: [
      "Orduga",
      "Umuobogwo",
      "Umuokpoke",
      "Umuokuzu",
      "Umuoloo"
    ]
  },
  {
    state: "Imo",
    lga: "Okigwe",
    postal_codes: [
      "470103"
    ],
    streets: [
      "Amuro",
      "Aro-Amuro"
    ]
  },
  {
    state: "Imo",
    lga: "Okigwe",
    postal_codes: [
      "470105"
    ],
    streets: [
      "Agbala",
      "Akpugo",
      "Amagu",
      "Amalator",
      "Amano",
      "Ogube"
    ]
  },
  {
    state: "Imo",
    lga: "Okigwe",
    postal_codes: [
      "470101"
    ],
    streets: [
      "Aro-Okigwe",
      "Aro-Ubaha",
      "Ope",
      "Ubahaa",
      "Umuka",
      "Umuokpara"
    ]
  },
  {
    state: "Imo",
    lga: "Okigwe",
    postal_codes: [
      "470106"
    ],
    streets: [
      "Alaike-Ogwaku",
      "Alaocha-Igwaku",
      "Ihitte",
      "Ihitte-Isiokwe",
      "Ikenga",
      "Ikenga-Isiokwe"
    ]
  },
  {
    state: "Imo",
    lga: "Okigwe",
    postal_codes: [
      "470102"
    ],
    streets: [
      "Amaeze-Ogii",
      "Umuawa-Ogee",
      "Unualumoke"
    ]
  },
  {
    state: "Imo",
    lga: "Okigwe",
    postal_codes: [
      "470104"
    ],
    streets: [
      "Agbobu",
      "Agbuala",
      "Aku (Ihette)",
      "Aku (Ikenga)",
      "Amano",
      "Amaosu",
      "Amasator",
      "Aro-Agbobu",
      "Aro-Umulol (West)",
      "Aro-Umulolo (East)",
      "Ibinta",
      "Ndi-Oji",
      "Ndi-Okoroji",
      "Okanachi",
      "Umuawa-Ibu"
    ]
  },
  {
    state: "Imo",
    lga: "Orlu",
    postal_codes: [
      "473103"
    ],
    streets: [
      "Ajafulem",
      "Amadim",
      "Ihunachi",
      "Okoroemenje",
      "Oleme",
      "Uja",
      "Umucheke",
      "Umudaza",
      "Umuegbe/Umuezihe",
      "Umueze",
      "Umuobom",
      "Umuofeke",
      "Unudu",
      "Unulolo",
      "Unuola"
    ]
  },
  {
    state: "Imo",
    lga: "Orlu",
    postal_codes: [
      "473108"
    ],
    streets: [
      "Eshime",
      "Umudimodu",
      "Umudimoha",
      "Umuduruelem",
      "Umuduruewuru",
      "Umueze",
      "Umuokwaraebike",
      "Umutukutu"
    ]
  },
  {
    state: "Imo",
    lga: "Orlu",
    postal_codes: [
      "473118"
    ],
    streets: [
      "Amano",
      "Amato",
      "Umuduruaku",
      "Umuoba"
    ]
  },
  {
    state: "Imo",
    lga: "Orlu",
    postal_codes: [
      "473104"
    ],
    streets: [
      "Ebenese",
      "Ikwubali",
      "Umuezenachi"
    ]
  },
  {
    state: "Imo",
    lga: "Orlu",
    postal_codes: [
      "473124"
    ],
    streets: [
      "Aboh",
      "Amantor",
      "Obinugwu"
    ]
  },
  {
    state: "Imo",
    lga: "Orlu",
    postal_codes: [
      "473112"
    ],
    streets: [
      "Ozara",
      "Umosshie",
      "Umudara",
      "Umuokwara"
    ]
  },
  {
    state: "Imo",
    lga: "Orlu",
    postal_codes: [
      "473117"
    ],
    streets: [
      "Amihe",
      "Uhuala",
      "Umudim",
      "Umuede",
      "Umuezike",
      "Umuiheanji",
      "Umuomedi"
    ]
  },
  {
    state: "Imo",
    lga: "Orlu",
    postal_codes: [
      "473106"
    ],
    streets: [
      "Eluguwutokpi",
      "Umuadu",
      "Umuawule",
      "Umunume"
    ]
  },
  {
    state: "Imo",
    lga: "Orlu",
    postal_codes: [
      "473110"
    ],
    streets: [
      "Abaha",
      "Abara-Durueze",
      "Akwakuma",
      "Umuchem",
      "Umudaraebike",
      "Umudim-Na-Dara",
      "Umudum-Na-",
      "Umuekee",
      "Umuelele",
      "Umuocham"
    ]
  },
  {
    state: "Imo",
    lga: "Orlu",
    postal_codes: [
      "473101"
    ],
    streets: [
      "Aboh",
      "Aluama",
      "Ndiowerre",
      "Umuafor",
      "Umudiatu",
      "Umudihe",
      "Umuelelke",
      "Umuire",
      "Umundule",
      "Umuokwara"
    ]
  },
  {
    state: "Imo",
    lga: "Orlu",
    postal_codes: [
      "473102"
    ],
    streets: [
      "E/Uama",
      "Ezeakaeke",
      "Ndimbara",
      "Ndiokwu",
      "Okworji",
      "Onyioha",
      "Umuduru",
      "Umueze",
      "Umuokwara",
      "Umuokwu",
      "Umuorekpu"
    ]
  },
  {
    state: "Imo",
    lga: "Orlu",
    postal_codes: [
      "473120"
    ],
    streets: [
      "Aboh",
      "Owerre",
      "Umudim",
      "Umudiokaukua"
    ]
  },
  {
    state: "Imo",
    lga: "Orlu",
    postal_codes: [
      "473107"
    ],
    streets: [
      "Amoji",
      "Ebenato",
      "Umuokware-ikuku",
      "Umusasa"
    ]
  },
  {
    state: "Imo",
    lga: "Orlu",
    postal_codes: [
      "473119"
    ],
    streets: [
      "Ejemewune Umubu",
      "Odielieku Ujah",
      "Okwaraebike",
      "Okwu",
      "Okwuekititi-Umubu",
      "Uhu-Umuba",
      "Umudaduru",
      "Umudilee",
      "Umudim",
      "Umuezikegwu-Ujah",
      "Umuezukwe",
      "Umuogu"
    ]
  },
  {
    state: "Imo",
    lga: "Orlu",
    postal_codes: [
      "473111"
    ],
    streets: [
      "Chioke",
      "Obinator-Obor",
      "Okwuafor",
      "Uba-Na-Okpara",
      "Ubaha-Owerri",
      "Umualum",
      "Umudara",
      "Umunkwu-Umudim"
    ]
  },
  {
    state: "Imo",
    lga: "Orlu",
    postal_codes: [
      "473109"
    ],
    streets: [
      "Umuegbe",
      "Umuezeoma",
      "Umuezurike",
      "Umulolo",
      "Umunkwu",
      "Umuogini",
      "Umuokew",
      "Umuokwaraji"
    ]
  },
  {
    state: "Imo",
    lga: "Orsu .",
    postal_codes: [
      "473123"
    ],
    streets: [
      "Elugwutokpi",
      "Umuada",
      "Umuawula",
      "Umunume"
    ]
  },
  {
    state: "Imo",
    lga: "Orsu .",
    postal_codes: [
      "473116"
    ],
    streets: [
      "Akpiobu",
      "Elugwu-Umuhu",
      "Elugwu-umuoka",
      "Isi-Assah",
      "Okuabasisi",
      "Uhuala-Umuoka",
      "Umucheke",
      "Umuidi"
    ]
  },
  {
    state: "Imo",
    lga: "Orsu .",
    postal_codes: [
      "473114"
    ],
    streets: [
      "Abahb",
      "Amadim",
      "Amaimo",
      "Amaokew",
      "Edenta",
      "Edeukwu",
      "Ezeogwu",
      "Isieke",
      "Obhukabia",
      "Obibi",
      "Ubahaeze-Awo",
      "Ubahaezeleke",
      "Ubahaezike"
    ]
  },
  {
    state: "Imo",
    lga: "Orsu .",
    postal_codes: [
      "473113"
    ],
    streets: [
      "Amaebu",
      "Amaebu Nkwo",
      "Amaranetu",
      "Amazu"
    ]
  },
  {
    state: "Imo",
    lga: "Orsu .",
    postal_codes: [
      "473115"
    ],
    streets: [
      "Akama-Ubaha",
      "Amakpara",
      "Urualla"
    ]
  },
  {
    state: "Imo",
    lga: "Orsu .",
    postal_codes: [
      "473122"
    ],
    streets: [
      "Akama",
      "Amaokpara",
      "Chekenagu",
      "Nansa",
      "Ogum",
      "Ogwugwu-Eyi",
      "Uhuala",
      "Umudiaba",
      "Umudim"
    ]
  },
  {
    state: "Imo",
    lga: "Orsu .",
    postal_codes: [
      "473121"
    ],
    streets: [
      "Amihia",
      "Etiti",
      "Iheteukwu",
      "Okwu",
      "Uda"
    ]
  },
  {
    state: "Imo",
    lga: "Orsu .",
    postal_codes: [
      "473105"
    ],
    streets: [
      "Amaimo",
      "Ofeahia",
      "Ofeke",
      "Okwu",
      "Uhuala",
      "Umuerem",
      "Umunabochi"
    ]
  },
  {
    state: "Imo",
    lga: "Oru East .",
    postal_codes: [
      "474116"
    ],
    streets: [
      "Akwa",
      "Etim",
      "Ibah",
      "Ichina Amaka",
      "Ulahangwu-Nakporo",
      "Ura"
    ]
  },
  {
    state: "Imo",
    lga: "Oru East .",
    postal_codes: [
      "474118"
    ],
    streets: [
      "Abamba Akuma",
      "Ezi Akuma",
      "Ezioha Amagu",
      "Ihitte-Akum",
      "Ihitte-Amagu",
      "Ulabia-Akuma"
    ]
  },
  {
    state: "Imo",
    lga: "Oru East .",
    postal_codes: [
      "474110"
    ],
    streets: [
      "Amokpara-Amiri II",
      "Isioorie Amiri-Isu",
      "Nchoko-Amiri I",
      "Nchoko-Amiri-Isu",
      "Ugbeke-Amiri-Oru I",
      "Umbutu-Amiri-Uru II",
      "Umuduni-Amiri III",
      "Umuduni-Amiri-Ise"
    ]
  },
  {
    state: "Imo",
    lga: "Oru East .",
    postal_codes: [
      "474112"
    ],
    streets: [
      "Isieke",
      "Ubaeze",
      "Umuejike",
      "Umuezukwe"
    ]
  },
  {
    state: "Imo",
    lga: "Oru East .",
    postal_codes: [
      "474111"
    ],
    streets: [
      "Obibi",
      "Ohuba",
      "Omuokwe",
      "Umulu"
    ]
  },
  {
    state: "Imo",
    lga: "Oru East .",
    postal_codes: [
      "474114"
    ],
    streets: [
      "Okwoji",
      "Ubachima",
      "Umubochi",
      "Umueme"
    ]
  },
  {
    state: "Imo",
    lga: "Oru East .",
    postal_codes: [
      "474113"
    ],
    streets: [
      "Ubogwu",
      "Umueme",
      "Umuezeala"
    ]
  },
  {
    state: "Imo",
    lga: "Oru East .",
    postal_codes: [
      "474109"
    ],
    streets: [
      "Abia-Ozuh",
      "Umuhu-Etit"
    ]
  },
  {
    state: "Imo",
    lga: "Oru West",
    postal_codes: [
      "474102"
    ],
    streets: [
      "Abuga-Ezi",
      "Akwada-Ihitte",
      "Amiriaji-Ihitte",
      "Ihitte",
      "Ubahaze-Ijeja"
    ]
  },
  {
    state: "Imo",
    lga: "Oru West",
    postal_codes: [
      "474115"
    ],
    streets: [
      "Amorie",
      "Ebisi",
      "Ubaha",
      "Umuduru"
    ]
  },
  {
    state: "Imo",
    lga: "Oru West",
    postal_codes: [
      "474108"
    ],
    streets: [
      "Ihitte",
      "Umuabiahu",
      "Umuezike",
      "Umuoma"
    ]
  },
  {
    state: "Imo",
    lga: "Oru West",
    postal_codes: [
      "474106"
    ],
    streets: [
      "Amadaba",
      "Aro-Ibiasoegbe",
      "Exiama",
      "Ubahaibi",
      "Umuonicha",
      "Umuorji"
    ]
  },
  {
    state: "Imo",
    lga: "Oru West",
    postal_codes: [
      "474101"
    ],
    streets: [
      "Ezeani",
      "Ihitte",
      "Imeoha",
      "Mgbidi Govt. Station",
      "Ugbele",
      "Umuaboah",
      "Umuehi",
      "Umuekwe/Okwudoe",
      "Umuokpara",
      "Umuorji",
      "Uzinumu"
    ]
  },
  {
    state: "Imo",
    lga: "Oru West",
    postal_codes: [
      "474107"
    ],
    streets: [
      "Ezioha",
      "Ihitte"
    ]
  },
  {
    state: "Imo",
    lga: "Oru West",
    postal_codes: [
      "474105"
    ],
    streets: [
      "Amafor",
      "Aro",
      "Eziukwu",
      "Ikenga",
      "Ubahudara"
    ]
  },
  {
    state: "Imo",
    lga: "Oru West",
    postal_codes: [
      "474103"
    ],
    streets: [
      "Okponsu",
      "Ubahawa",
      "Umueji",
      "Umuezem",
      "Umuhu"
    ]
  },
  {
    state: "Imo",
    lga: "Oru West",
    postal_codes: [
      "474104"
    ],
    streets: [
      "Aboh",
      "Etitilabu",
      "Ngbidi",
      "Ubaha-lanuwon",
      "Umuobioma",
      "Umuogu",
      "Umuokoporoma"
    ]
  },
  {
    state: "Imo",
    lga: "Oru West",
    postal_codes: [
      "474117"
    ],
    streets: [
      "Amadelu",
      "Amaorie",
      "Ezenamba",
      "Eziama",
      "Ubaha",
      "Umuanyachu",
      "Umuchukwu",
      "Umuihejiofor",
      "Umuoleaku",
      "Umuonyeyile",
      "Umuoru"
    ]
  },
  {
    state: "Imo",
    lga: "Owerri North",
    postal_codes: [
      "460105"
    ],
    streets: [
      "Ishiza",
      "Mapna",
      "Ofeuzo",
      "Umuayalu",
      "Umuofor"
    ]
  },
  {
    state: "Imo",
    lga: "Owerri North",
    postal_codes: [
      "460109"
    ],
    streets: [
      "Akalovo",
      "AWAKA 460110",
      "Azara Owale",
      "Azaraegbelu",
      "Azeogba",
      "Ezedibia",
      "Ndi-Egbelu",
      "Okwu-Emeke",
      "Uboegbulu",
      "Ubowala",
      "Umuadu",
      "Umuakuru",
      "Umuocham",
      "Umuzi"
    ]
  },
  {
    state: "Imo",
    lga: "Owerri North",
    postal_codes: [
      "460111"
    ],
    streets: [
      "Emeoha",
      "Eziala",
      "Mgbahiri",
      "Nkepho",
      "Ubah",
      "Umuaawuka",
      "Umudulu",
      "Umuebe",
      "Umuolu",
      "Umuorisha"
    ]
  },
  {
    state: "Imo",
    lga: "Owerri North",
    postal_codes: [
      "460108"
    ],
    streets: [
      "Akwakuma",
      "Amakohia",
      "Ogoloche",
      "Okom",
      "Owaala",
      "Owaelu",
      "Umunahu"
    ]
  },
  {
    state: "Imo",
    lga: "Owerri North",
    postal_codes: [
      "460112"
    ],
    streets: [
      "Ezeakiri",
      "Okpala",
      "Umuakali",
      "Umuezuo",
      "Umuosu",
      "Umurie"
    ]
  },
  {
    state: "Imo",
    lga: "Owerri North",
    postal_codes: [
      "460104"
    ],
    streets: [
      "Okwu",
      "Umualum",
      "Umuobaa",
      "Umuorii"
    ]
  },
  {
    state: "Imo",
    lga: "Owerri North",
    postal_codes: [
      "460103"
    ],
    streets: [
      "Umegowerem",
      "Umekehi",
      "Umuazuonye",
      "Umuchoke-Umuahuh",
      "Umuegii",
      "Umuimeke",
      "Umundula",
      "Umuodu"
    ]
  },
  {
    state: "Imo",
    lga: "Owerri West",
    postal_codes: [
      "460106"
    ],
    streets: [
      "Obokwu",
      "Ogubuosisi",
      "Umuadu",
      "Umuehieta",
      "Umunkwo",
      "Umunwanyi",
      "Umuobia",
      "Umuome"
    ]
  },
  {
    state: "Imo",
    lga: "Owerri West",
    postal_codes: [
      "460114"
    ],
    streets: [
      "Ibuzor",
      "Iriamugo",
      "Mbokwe",
      "Nkaramuche",
      "Umuchima",
      "Umuehum",
      "Umuezeanula",
      "Umuokwo"
    ]
  },
  {
    state: "Imo",
    lga: "Owerri West",
    postal_codes: [
      "460113"
    ],
    streets: [
      "Umualum",
      "Umudibia",
      "Umuoma"
    ]
  },
  {
    state: "Imo",
    lga: "Owerri West",
    postal_codes: [
      "460115"
    ],
    streets: [
      "Umuagam",
      "Umuanunu",
      "Umuebo-Obokwu",
      "Umuezereoche",
      "Umunenje",
      "Umuokuru"
    ]
  },
  {
    state: "Imo",
    lga: "Owerri West",
    postal_codes: [
      "460117"
    ],
    streets: [
      "Amaku",
      "Amaoji",
      "Oboagwu",
      "Umuadu",
      "Umuagubiam",
      "Umueke",
      "Umuezuko",
      "Umuimeka",
      "Umuogide"
    ]
  },
  {
    state: "Imo",
    lga: "Owerri West",
    postal_codes: [
      "460116"
    ],
    streets: [
      "Emeabian",
      "Eziobodo",
      "Okolchi"
    ]
  },
  {
    state: "Imo",
    lga: "Owerri West",
    postal_codes: [
      "460107"
    ],
    streets: [
      "Mgbolo",
      "Obogwu",
      "Uborji",
      "Umuapu"
    ]
  },
  {
    state: "Imo",
    lga: "Owerri West",
    postal_codes: [
      "460102"
    ],
    streets: [
      "Amakoha-Ubi",
      "Irete",
      "Ndegwu",
      "Ohii",
      "Orogwu"
    ]
  },
  {
    state: "Imo",
    lga: "Unuino .",
    postal_codes: [
      "470109"
    ],
    streets: [
      "Alaike",
      "Ofeahia",
      "Oji ama",
      "Oji-Owerre",
      "Okoronkwu",
      "Umoma",
      "Umuagwo",
      "Umudufuebo",
      "Umudumoodu",
      "Umuegwala",
      "Umueze-Owerre",
      "Umuoko",
      "Umuokwara",
      "Umuoram"
    ]
  },
  {
    state: "Imo",
    lga: "Unuino .",
    postal_codes: [
      "470107"
    ],
    streets: [
      "Diakuma",
      "Nzifoke",
      "Uhi"
    ]
  },
  {
    state: "Imo",
    lga: "Unuino .",
    postal_codes: [
      "470110"
    ],
    streets: [
      "Aboh",
      "Aro-Umuduru",
      "Ofahia",
      "Ofeabia",
      "Okohia",
      "Umuanumeze",
      "Umuokpara-Bobo",
      "Umuokparaiye"
    ]
  },
  {
    state: "Imo",
    lga: "Unuino .",
    postal_codes: [
      "470108"
    ],
    streets: [
      "Ezelu",
      "Eziama",
      "Ezoama",
      "Owerre",
      "Umucheke"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ibiono",
    postal_codes: [
      "520115"
    ],
    streets: [
      "Afaha Obio Eno",
      "Ikot Ada Idem",
      "Ikot Akpabio",
      "Ikot Ambang",
      "Ikot Ekpo Obio",
      "Ikot Enyin",
      "Ikot Obio Ama",
      "Ikot Osukpong",
      "Ikot Ukana",
      "Ikot Ukpong",
      "Ikpa Ibiono",
      "Mbiabam Ibiono",
      "Mbiakpan Atan",
      "Miakpan Ikot Edem",
      "Nkin Ibiono",
      "Obio Ibiono",
      "Okobo Ibiono",
      "Use Ikot Ekop"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ibiono",
    postal_codes: [
      "520116"
    ],
    streets: [
      "Ikot Inyang Ekpene"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ibiono",
    postal_codes: [
      "520117"
    ],
    streets: [
      "Ibaiku Ikot-Oku Ekim",
      "Ikot Idem Nten Ebere",
      "Ikot Onwong Ididep",
      "Ikot Ubong Obio Eno",
      "Udioho Ntan Ekere"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ibiono",
    postal_codes: [
      "520119"
    ],
    streets: [
      "Akani Obio",
      "Esit Ikpanya",
      "Ikot Adaha",
      "Ikot Ukobo",
      "Ikpanaya",
      "Mbak Unoh"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ika",
    postal_codes: [
      "532110"
    ],
    streets: [
      "Ikot Akpan Offiong",
      "Nto Ukpong-Otong",
      "Odoro Ikot Esedem",
      "Urua Inyang-(Nisdung)"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ikot Abasi",
    postal_codes: [
      "534104"
    ],
    streets: [
      "Ikot Akpa Enin/Ikot Esang"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ikot Ekpene",
    postal_codes: [
      "530102"
    ],
    streets: [
      "Abiakpan Ikot Irem",
      "Abiakpo Ntak-Inyang",
      "Mbiaso Ikot Uso-udo",
      "Mbiaso Nto-Obio Ekong",
      "Nbo Obodom Ibiaso",
      "Nyara Enyin-Ntong Uno"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ikot Ekpene",
    postal_codes: [
      "530101"
    ],
    streets: [
      "Abiakpo Edem Idim",
      "Abiakpo Ikot Essien",
      "Ibiakpo Edem Idim",
      "Ikot-Ekpene-Village",
      "Itak Ikot Udo-Okop",
      "Nkap Ikot Obio Ebok",
      "Utu Ikot Ekrenyong"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ini/Ikono",
    postal_codes: [
      "531106"
    ],
    streets: [
      "Asanting Ikot Efredie",
      "Asanting Obot-Obom",
      "Itak Ikot Akpan Ndem",
      "Mbio-Oku Ikot-Odung"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ini/Ikono",
    postal_codes: [
      "531112"
    ],
    streets: [
      "Ikot Onwon Ediene"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ini/Ikono",
    postal_codes: [
      "531105"
    ],
    streets: [
      "Mbiabong Ikon-Ekpene-Oton"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ini/Ikono",
    postal_codes: [
      "531113"
    ],
    streets: [
      "Ibakesi Ukpom Unya",
      "Ibakesi-Ikot-Mbiet",
      "Ukpom Ekpene-Inuen",
      "Ukpom Ibakesi-Ikot",
      "Ukpom Ikot Akpakpam",
      "Ukpom Ikot Anwana",
      "Ukpom Ikot Anwana Abasi",
      "Ukpom Ikot Edem Udo",
      "Ukpom Ikot Nyoho",
      "Ukpom Ikot Odung",
      "Ukpom Ikot Udo Nke"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ini/Ikono",
    postal_codes: [
      "531109"
    ],
    streets: [
      "Mbiabet Ikot Udo-Uba"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ini/Ikono",
    postal_codes: [
      "531119"
    ],
    streets: [
      "Afaha Obio-Enwang"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ini/Ikono",
    postal_codes: [
      "531104"
    ],
    streets: [
      "Mbiabong Ikot Akpan",
      "Mbiabong Ikot Etefia",
      "Mbiabong Oku Ikot- Abasi",
      "Mbiabong Ukan Ikot",
      "Mbiabong Ukan Ikot-Nung"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ini/Ikono",
    postal_codes: [
      "531108"
    ],
    streets: [
      "Afaha Ikot Akpan-Edu",
      "Mbiabong Ikot Eminang",
      "Mbiabong Ikot Etim",
      "Mbiabong Ikot Udo",
      "Mbiabong Ikot Udofia",
      "Mbiafun Eyehe Adia",
      "Mbiafun Ikot Abasi",
      "Mbiafun Mmananu"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ini/Ikono",
    postal_codes: [
      "531118"
    ],
    streets: [
      "Ikot Akpa Edet Ndiya",
      "Ikot Akpa Idem Ndiya",
      "Ikot Akpayara Ndiya"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ini/Ikono",
    postal_codes: [
      "531111"
    ],
    streets: [
      "Abak Ikot Akpan-Oduot"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ini/Ikono",
    postal_codes: [
      "531114"
    ],
    streets: [
      "Nung Ukem-Ikot-Udom",
      "Nung Ukim Ikot-Okori",
      "Nung Ukim Ikot-Uko",
      "Nung Ukin Ikot Abia"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ini/Ikono",
    postal_codes: [
      "531103"
    ],
    streets: [
      "Asanting Obot Obom",
      "Ibesikpo Edem Idem"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Itu",
    postal_codes: [
      "520111"
    ],
    streets: [
      "Ikot Akpabio-Ayadehe"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Itu",
    postal_codes: [
      "520112"
    ],
    streets: [
      "Ekritam Akpan Obong"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Itu",
    postal_codes: [
      "520113"
    ],
    streets: [
      "Ekit-Itom Akpan Obong"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Mbo",
    postal_codes: [
      "523113"
    ],
    streets: [
      "Udung Eyo Adaeba"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Mbo",
    postal_codes: [
      "534111"
    ],
    streets: [
      "Ikot Akpabio Ukam"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Mbo",
    postal_codes: [
      "534110"
    ],
    streets: [
      "Ikot Esen Akpan Ntuen"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Mbo",
    postal_codes: [
      "523115"
    ],
    streets: [
      "Udung Eyo Unyenge"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Mbo",
    postal_codes: [
      "534109"
    ],
    streets: [
      "Ibekwe-Akpan Nya",
      "Ikot Ata/Nung Ikono"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Nsit Atai",
    postal_codes: [
      "521108"
    ],
    streets: [
      "Ndon Ikot Itie-Udung"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Nsit Ubium/Nsit Ibom",
    postal_codes: [
      "522110"
    ],
    streets: [
      "Miokporo Obio Nsit"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Nsit Ubium/Nsit Ibom",
    postal_codes: [
      "522108"
    ],
    streets: [
      "Ikot Akpan Ibakpan"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Nsit Ubium/Nsit Ibom",
    postal_codes: [
      "522104"
    ],
    streets: [
      "Ndiya Usung Inyang"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Obot Akara",
    postal_codes: [
      "530104"
    ],
    streets: [
      "Abiakpo Ikot Abasi-Inyang",
      "Ikot Ukpong Ikot Udan"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Obot Akara",
    postal_codes: [
      "530105"
    ],
    streets: [
      "Abiakpo Ikot-Ukam",
      "Edem Idem Okpo Eto",
      "Nto Ide Anwa-Effiat"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Obot Akara",
    postal_codes: [
      "530103"
    ],
    streets: [
      "Abiakpo Ikot-Obio Nting",
      "Ikot Utu Ikot Akpan",
      "Nkpo Nto Nkoboho"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Okobo",
    postal_codes: [
      "521101"
    ],
    streets: [
      "Nung Udom Odobo"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Onna",
    postal_codes: [
      "524107"
    ],
    streets: [
      "Afaha Ikot Idem Udo"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Oron",
    postal_codes: [
      "523101"
    ],
    streets: [
      "Udung Usotaiudung Ekung"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Oron",
    postal_codes: [
      "523121"
    ],
    streets: [
      "Eyo"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Oruk Anam",
    postal_codes: [
      "533114"
    ],
    streets: [
      "Ikot Ukpong-Obiose",
      "Utu Ikot Obio Ekpe"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Oruk Anam",
    postal_codes: [
      "533113"
    ],
    streets: [
      "Ukpom Edem Iyang"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Oruk Anam",
    postal_codes: [
      "533111"
    ],
    streets: [
      "Ndon Ikot"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Oruk Anam",
    postal_codes: [
      "533110"
    ],
    streets: [
      "Ikot Obio Enin Atai",
      "Ikot Obio Enin-Udobia"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Oruk Anam",
    postal_codes: [
      "533107"
    ],
    streets: [
      "Ikot Ukpong Obiokpong"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Udung Uko",
    postal_codes: [
      "523105"
    ],
    streets: [
      "Uboro Isong Inyang"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ukanafan",
    postal_codes: [
      "533105"
    ],
    streets: [
      "ADAT IFANG"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ukanafan",
    postal_codes: [
      "533104"
    ],
    streets: [
      "Ata Essien Afaha-Ntak",
      "Ikot Udo Mbang/Afaha Obo",
      "Nto Okon Ikot Enyiekop",
      "Nto Okon Ikot Okpo",
      "Nto Okon Ikot-Obio"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Ukanafan",
    postal_codes: [
      "533102"
    ],
    streets: [
      "Afaha Ikot Akpa Idem",
      "Afaha Obo Ata Essien",
      "Afaha Obo Ikot Uko",
      "Ikot Anta Eneng-Obum",
      "Ukanafun Ikot-Ekpat"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Uquo Ibeno",
    postal_codes: [
      "524110"
    ],
    streets: [
      "Iwo Okpoma Opolom",
      "Usuk Ikim Ukwaha (Nta Ikang)"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Uruan",
    postal_codes: [
      "520105"
    ],
    streets: [
      "Ifiayong Usuk/Nwaniba"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Urue Offiong",
    postal_codes: [
      "523108"
    ],
    streets: [
      "Oduonim Isong Inyang"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Uyo",
    postal_codes: [
      "520102"
    ],
    streets: [
      "Ifa Ikot Abia Ntuen",
      "Ifa Ikot Akpan Abia",
      "Mbak Akpan Ekpenyong",
      "Mbiabong Anyanya",
      "Mbiabong Ikot Abasi",
      "Mbiabong Ikot-Antem"
    ]
  },
  {
    state: "Akwa Ibom",
    lga: "Uyo",
    postal_codes: [
      "520103"
    ],
    streets: [
      "Nung Edong Ediene",
      "Nung Obio Enang Idoro",
      "Nung Udoe Ediene"
    ]
  },
  {
    state: "Bayelsa",
    lga: "Brass",
    postal_codes: [
      "562101"
    ],
    streets: [
      "Kallah Oroba Island"
    ]
  },
  {
    state: "Bayelsa",
    lga: "Ekeremor",
    postal_codes: [
      "561102"
    ],
    streets: [
      "Toru-Foutorugbene"
    ]
  },
  {
    state: "Bayelsa",
    lga: "Ogbia",
    postal_codes: [
      "156210"
    ],
    streets: [
      "3Otuabula"
    ]
  },
  {
    state: "Bayelsa",
    lga: "Ogbia",
    postal_codes: [
      "115621"
    ],
    streets: [
      "3Otuabula"
    ]
  },
  {
    state: "Bayelsa",
    lga: "Southern Ijaw",
    postal_codes: [
      "560104"
    ],
    streets: [
      "Port-Harcourt-gbene",
      "Rituagbene Saugagbene"
    ]
  },
  {
    state: "Bayelsa",
    lga: "Southern Ijaw",
    postal_codes: [
      "560103"
    ],
    streets: [
      "Erefumakomogbene"
    ]
  },
  {
    state: "Bayelsa",
    lga: "Southern Ijaw",
    postal_codes: [
      "115601"
    ],
    streets: [
      "4Egberime"
    ]
  },
  {
    state: "Cross River",
    lga: "Abi",
    postal_codes: [
      "543106"
    ],
    streets: [
      "Agbobba-Omega",
      "Abokolo",
      "Adadama",
      "Agarabe",
      "Akanefore",
      "Akeraja",
      "Akpoha",
      "Among-Ezeke",
      "Ebalabo",
      "Egberonyi",
      "Ekufe Kunta",
      "Ekuruku-Nta",
      "Ekurukube",
      "Ekweiekwu",
      "Eligene",
      "Emina",
      "Eminekpon",
      "Etani",
      "Ezeke-Emege",
      "Iboiebo",
      "Imikuo",
      "Imino",
      "Itigidi",
      "Letoner",
      "Mbaiebe",
      "Mbaleke",
      "Ngaraba"
    ]
  },
  {
    state: "Cross River",
    lga: "Abi",
    postal_codes: [
      "543103"
    ],
    streets: [
      "AjereAfoafaha",
      "Ajere-Beach",
      "Akugom",
      "Ekori",
      "Epenti-Beach",
      "Kemaniben",
      "Lekpankom",
      "Ntan",
      "Ofrekpe",
      "Okon-Obonogha"
    ]
  },
  {
    state: "Cross River",
    lga: "Abi",
    postal_codes: [
      "543101"
    ],
    streets: [
      "EbomAbegor",
      "Aneja II",
      "Ano-Ikpara",
      "Barbobom",
      "Bikobiko",
      "Egbezum",
      "Emenko",
      "Eno-Evong",
      "Enwetiti",
      "Funaria",
      "Ibenda I",
      "Leboikom",
      "Lekpankom",
      "Lower Igonigoni",
      "Mkpanghi",
      "Ntankpo",
      "Ugep",
      "Upper Ignoigoni",
      "Usumutong",
      "Yenon"
    ]
  },
  {
    state: "Cross River",
    lga: "Abi",
    postal_codes: [
      "543102"
    ],
    streets: [
      "EdibaAfafanyi",
      "Anona",
      "Ediba",
      "Ensuokwe",
      "Enugwema",
      "Epenti",
      "Ezono",
      "Ofrekpe"
    ]
  },
  {
    state: "Cross River",
    lga: "Abi",
    postal_codes: [
      "543105"
    ],
    streets: [
      "IdomiAduma",
      "Agoi Ibomi",
      "Egbezum",
      "Idomi",
      "Ife Agoi",
      "Iyang-Mkpe",
      "Lekpankom",
      "Loseni",
      "Mkpani",
      "Nfakom",
      "Nsobo",
      "Otalosi",
      "Uden-Okota"
    ]
  },
  {
    state: "Cross River",
    lga: "Abi",
    postal_codes: [
      "543107"
    ],
    streets: [
      "IgboAssiga-Beach",
      "Assiga-New Town",
      "Assiga-Old-Town",
      "Ekepoli",
      "Ekunkuna",
      "Igbo Waterside",
      "Inyima",
      "Itakono"
    ]
  },
  {
    state: "Cross River",
    lga: "Abi",
    postal_codes: [
      "543104"
    ],
    streets: [
      "NkpoloA.D.C. Rubber",
      "Abanankpai",
      "Agoi Ekpo",
      "Agoi-Ekpo",
      "Ekamasai",
      "Ekom Agoi",
      "Elige",
      "Ephoho",
      "Lebong",
      "Lokpoi",
      "Mbono I \u2013 III",
      "Mpeni",
      "Nko",
      "Okomasi",
      "Okurika"
    ]
  },
  {
    state: "Cross River",
    lga: "Akampa",
    postal_codes: [
      "542109"
    ],
    streets: [
      "Egup-IpaAbamba",
      "Abaribara",
      "Abini Ajijia",
      "Abrikang",
      "Adim Edodono",
      "Adim Obioko",
      "Agwaguna Egbe",
      "Agwaguna Emo",
      "Ahapai Adom",
      "Ahapia",
      "Akofbenyim",
      "Akparavuni",
      "Akpet Cetral",
      "Akpet I",
      "Akugom",
      "Aradang",
      "Asetoimo",
      "Asoke",
      "Ayimo",
      "Edodiesu",
      "Edodone Aboni",
      "Egip Urom",
      "Ekoho",
      "Epefime",
      "Esuikongo",
      "Etabi",
      "Ibenabang I",
      "Ibenabang II",
      "Igbadara",
      "Ijom Abayong",
      "Imasetbi",
      "Ina Missingo",
      "Itu Agwagune",
      "Okurike",
      "Ugbem",
      "Ukwop-Uyiere",
      "Umari",
      "Unoikengo"
    ]
  },
  {
    state: "Cross River",
    lga: "Akampa",
    postal_codes: [
      "542107"
    ],
    streets: [
      "EhomEhom",
      "Ehom Central",
      "Ekpri",
      "Etono I",
      "Idoma",
      "Iko",
      "Iwuru Obio",
      "Ntan"
    ]
  },
  {
    state: "Cross River",
    lga: "Akampa",
    postal_codes: [
      "542112"
    ],
    streets: [
      "EreiAbanwam",
      "Afono",
      "Edu",
      "Egbor",
      "Etana",
      "Ibini",
      "Ipene",
      "Obani Erei",
      "Umoubon",
      "Urugban"
    ]
  },
  {
    state: "Cross River",
    lga: "Akampa",
    postal_codes: [
      "542105"
    ],
    streets: [
      "Iko Ekpe-RemEkpri Iko",
      "Ibum",
      "Iko Ekperem",
      "Iko Esai",
      "Itokem",
      "Mbenentung",
      "New Ekuri",
      "Obutang",
      "Obutong",
      "Old Ekuri",
      "Owai"
    ]
  },
  {
    state: "Cross River",
    lga: "Akampa",
    postal_codes: [
      "542106"
    ],
    streets: [
      "IkpaiAbatai",
      "Akor",
      "Ekang",
      "Ikpai",
      "Kwa Falls-Aningeje",
      "Mamenyong",
      "Mbeban",
      "Mkpot",
      "Mtabachot",
      "New Ndebeji",
      "Nkame",
      "Ojok",
      "Old Ndebeji",
      "Orem",
      "Owon"
    ]
  },
  {
    state: "Cross River",
    lga: "Akampa",
    postal_codes: [
      "542101"
    ],
    streets: [
      "NetinAkamkpa",
      "Awi",
      "Ibonda",
      "Isong Inyang",
      "Mbarantung",
      "Njagachang",
      "Nsan",
      "Nyaabam",
      "Okom Ita",
      "Old Netim",
      "Onun Mbarakom"
    ]
  },
  {
    state: "Cross River",
    lga: "Akampa",
    postal_codes: [
      "542110"
    ],
    streets: [
      "North West (Ito)Akani Obio I",
      "Asang",
      "Atan Eki",
      "Atan Idere",
      "Atan Onoyom",
      "Ekim Ito",
      "Ekpene Ibiabong-Eki",
      "Enen Ito",
      "Esuk Stan",
      "Ewen",
      "Ibiakpan",
      "Iboho Ito",
      "Idim Atan",
      "Idim Nom Eku",
      "Ikot Eduong",
      "Ikot Offiong Asang",
      "Ikpabio Ito",
      "Isahi",
      "Ito",
      "Mbiabong",
      "Mbiabong Ito",
      "Nipani",
      "Ntan Obu Ukpo Obio",
      "Obiom",
      "Obodio Eno Eki",
      "Obodo Eki",
      "Obot Akpatio",
      "Obot Esu Ito",
      "Obot Udana",
      "Obukwo Esa",
      "Obukwomuno",
      "Odioho Ito",
      "Odot Idere",
      "Okpo",
      "Okube",
      "Ono Ito",
      "Ubem Okon Abia",
      "Ubia Obi o",
      "Ubia Obio II",
      "Ufot Itiat",
      "Ukwa-Mbiwa",
      "Usang Ikpa",
      "Usiere",
      "Utambara Ito"
    ]
  },
  {
    state: "Cross River",
    lga: "Akampa",
    postal_codes: [
      "542102"
    ],
    streets: [
      "ObanAbong",
      "Aking",
      "Ekong",
      "Elae Itokem",
      "Mangor",
      "Mbenentung",
      "Ndip Eranim",
      "Okarara",
      "Osomba"
    ]
  },
  {
    state: "Cross River",
    lga: "Akampa",
    postal_codes: [
      "542103"
    ],
    streets: [
      "OjukAbiati",
      "Aningeje",
      "Ekonganaku",
      "Mbobui",
      "Mfamosing",
      "Ndingane",
      "Oberekai",
      "Okoroba"
    ]
  },
  {
    state: "Cross River",
    lga: "Akampa",
    postal_codes: [
      "542111"
    ],
    streets: [
      "Ubang-HaraAnogbanesu Ikun",
      "Ejoro Okpor",
      "Emokin",
      "Emot Okpar",
      "Emot Okpor",
      "Enidit",
      "Enodakoton",
      "Enougo",
      "Enougo-Ewuruon",
      "Eriget",
      "Etono II",
      "Eweruon",
      "Ewothpo-Ikun",
      "Iboku-Ikun",
      "Igana-Ikun",
      "Igenigba Deogbe",
      "Imieapo",
      "Izu Egwe",
      "Obun-Ikun",
      "Okonta",
      "Okpo",
      "Onba Ikun",
      "Onoronwanza",
      "Oriti Ugom",
      "Owon-Aradun",
      "Ugburugbu",
      "Urambok",
      "Uyor Eyai"
    ]
  },
  {
    state: "Cross River",
    lga: "Akampa",
    postal_codes: [
      "542108"
    ],
    streets: [
      "UmonAbana",
      "Akpasip",
      "Aniyem",
      "Ayaba Oji",
      "Bechei",
      "Berekpe",
      "Biekpe",
      "Bikekpe",
      "Ekot Ewo",
      "Idung Itu",
      "Ikot Abasi",
      "Ikot Obisame",
      "Ikot Oboaama",
      "Ikot Ogbandem",
      "Ikot Ogun",
      "Ikot Okpora",
      "Ikot Utun",
      "Inu-ranu",
      "Utumua"
    ]
  },
  {
    state: "Cross River",
    lga: "Akampa",
    postal_codes: [
      "542104"
    ],
    streets: [
      "UyangaAkwa Ibami",
      "Ekei Ibemi",
      "Ekpri Iwuru",
      "Ewen",
      "Ifumkpa",
      "Igboria",
      "Ikami",
      "Joseph Oyak",
      "Mbarakpa",
      "Ojor Nkonimba",
      "Uwet",
      "Uyanga",
      "Uyanga Abakpa"
    ]
  },
  {
    state: "Cross River",
    lga: "Bakassi",
    postal_codes: [
      "541104"
    ],
    streets: [
      "Atimbo (East)Atimbo (West)Anwa Enang-Edem",
      "Asibang",
      "Atimbo",
      "Edem",
      "Edik Ekpen Eyo",
      "Efanga",
      "Efiom",
      "Ekpeme Ikot Ekpse",
      "Ekpeme Ikot Umo",
      "Ekpene Tete",
      "Ekpri Ikot",
      "Ifondo",
      "Ikot",
      "Ikot Abasi-Archibong",
      "Ikot Anasa Edet",
      "Ikot Asuquo-Edem",
      "Ikot Asuquo-Ukut",
      "Ikot Edem-Ndarake",
      "Ikot Efefiong",
      "Ikot Efio Ayarare",
      "Ikot Efio Enang",
      "Ikot Ekanaem-Nya",
      "Ikot Ekpo Ene",
      "Ikot Ekpri",
      "Ikot Ewa Effiom",
      "Ikot Eyo Abia",
      "Ikot Offiong-Ambai",
      "Ikot Ofiong Owo",
      "Ikot Uba"
    ]
  },
  {
    state: "Cross River",
    lga: "Bakassi",
    postal_codes: [
      "541103"
    ],
    streets: [
      "Atimbo (West)Atim Asan",
      "Duke",
      "Edem",
      "Edet Nsa",
      "Effiong",
      "Esit Ikot Inameti",
      "Esit Ikot-Effanga",
      "Ete Oyo",
      "Eto Mkpa-Archigong",
      "Eto Mkpe Yellow",
      "Eto Mkpe-Edem",
      "Etok Ukana Ikot-Efanga",
      "Iko Ekpo-Ase",
      "Ikot Akwa-Umo",
      "Ikot Efio Okon",
      "Ikot Efiong",
      "Ikot Mkpe Efiom",
      "Ikot Ndarake",
      "Ikot Okon Eniang",
      "Ikot Okpo Ene",
      "Ikot Oyom",
      "Itu Ikot-Efanga",
      "Mbanyok Ikot-Efanga",
      "Mong",
      "Okon Etim",
      "Oton Kwo",
      "Urua Ndung-Ikot-Efanga"
    ]
  },
  {
    state: "Cross River",
    lga: "Bakassi",
    postal_codes: [
      "541106"
    ],
    streets: [
      "IbokuAbayama",
      "Ada Iba",
      "Adana Mbaibo",
      "Adiabo Akani Obio",
      "Adun Mbiabo",
      "Afaha",
      "Akani Obio Ukem",
      "Akpatrefe",
      "Akwa Efe",
      "Akwa Iyoke",
      "Akwa Obio Inwang",
      "Atan Oku",
      "Ebe Akpo",
      "Edik Iko",
      "Edit Iko Ekpo-",
      "Edit Ikpa Eman",
      "Efuk Ifako",
      "Ekong Atan Oku",
      "Ekot Antigha Udo",
      "Ekot Efiok Eyo",
      "Ekpenyang Eyo",
      "Ekpenyong",
      "Ekpri Iyoki",
      "Ekwa Iyoke",
      "Eseku",
      "Esku Ikot Itam",
      "Esuk Akwa Obio",
      "Esuk Obot Inyang",
      "Etak Okono",
      "Ibonda Town",
      "Ibumo",
      "Ifako",
      "Ikiot Offiong Ebe",
      "Ikot Ikang",
      "Ikot Abasi Eyo",
      "Ikot Antigha Ado",
      "Ikot Asako",
      "Ikot Asido Otu",
      "Ikot Aye Eyo",
      "Ikot Efa",
      "Ikot Effiong Otop",
      "Ikot Efiok Eyo",
      "Ikot Efiok-Ekpenyong",
      "Ikot Ekong",
      "Ikot Enembe",
      "Ikot Eneokon",
      "Ikot Eno",
      "Ikot Essien",
      "Ikot Esu",
      "Ikot Etim",
      "Ikot Ewa Otu",
      "Ikot Eyo",
      "Ikot Eyo Abasi Itam",
      "Ikot Eyo Okon",
      "Ikot Ibok Eyo",
      "Ikot Mesembe",
      "Ikot Mfuho",
      "Ikot Mkpanam (Akpane)",
      "Ikot Mkpang",
      "Ikot Nameti Otu",
      "Ikot Ntung",
      "Ikot Obongeno",
      "Ikot Okon Akabom",
      "Ikot Otudor",
      "Ikot Udo",
      "Ikot Ukpa",
      "Ikpet",
      "Inua Akpa",
      "Inwang",
      "Iso Inyang Ikpa",
      "Isong Inyang",
      "Isong Inyang Ene",
      "Isong Inyang Eyo",
      "Isong Inyang Ufak",
      "Isong Inyang-Akpamfrukin",
      "Isong Inynag",
      "Mbambori Ikot Ma",
      "Mbarakom",
      "Mbiabo",
      "Mbiabo Ikoneto",
      "Mbombori",
      "Ndom Itu",
      "Ndom Nyam",
      "Nkitto/Obot Okpo",
      "Nsa",
      "Nta Ikot Offiong Ede",
      "Nta Obo",
      "Nyom Idibi",
      "Obot Akpang",
      "Obot Etubom",
      "Obot Eyho",
      "Obot Eyo",
      "Obot Idim Nyoyok",
      "Obot Inyang",
      "Obot Iyang",
      "Obot Oko",
      "Obot Udo",
      "Obot Urua",
      "Obot Urua Mbiabo",
      "Obufa Obio Ukem",
      "Ofong Okurusa",
      "OKOY-",
      "Okpo Ikpa",
      "Okuruikang",
      "Osak",
      "Ovufa Obio Ukan",
      "Ukem Okoyong-Ekenge",
      "Usang Abani",
      "Usun Akin Akim",
      "Usung Obot",
      "Uyin Ekon"
    ]
  },
  {
    state: "Cross River",
    lga: "Bakassi",
    postal_codes: [
      "541107"
    ],
    streets: [
      "ONG"
    ]
  },
  {
    state: "Cross River",
    lga: "Bakassi",
    postal_codes: [
      "541113"
    ],
    streets: [
      "Ikang NorthAbakpa Efio Ase",
      "Abakpa Ikot-Nkok",
      "Akpap Okon-Ekpriwong",
      "Anie",
      "Edik Okon Idem",
      "Esuk Okon",
      "Esuke Aye",
      "Ifiong Nsung",
      "Ikot Edem Oku",
      "Ikot Eso Odiong Ene",
      "Ikot Iwang Okpo",
      "Ikot Otu",
      "Ofiong Edem Inyang",
      "Osuk Okon",
      "Usung Esuk-Efio-Obori"
    ]
  },
  {
    state: "Cross River",
    lga: "Bakassi",
    postal_codes: [
      "541115"
    ],
    streets: [
      "Ikang SouthAkwaObio Inwang Nsidung",
      "Efute Abua Esighi",
      "Ekpene Esuk Esighi",
      "Esit Ikot Nsa Ewa",
      "Idua Inwang Esighi",
      "Ikot Abasi Ene-Esighi",
      "Ikot Antigha Ene",
      "Ikot Ene Uyi Esighi",
      "Ikot Enene Esighi",
      "Ikot Ikot Antighi",
      "Ikot Inyang Nsidung",
      "Ikot Mkpang Esighi",
      "Nyom Idibi Nsidung",
      "Okukubarakpa-Esighi",
      "Usung Idim Ikot-Antigho"
    ]
  },
  {
    state: "Cross River",
    lga: "Bakassi",
    postal_codes: [
      "541114"
    ],
    streets: [
      "Ikangu CentralAkwa Obutong",
      "Edik Idim Ikot",
      "Ekpri Ikang",
      "Ikang Efio Ekpe",
      "Ikang Town",
      "Ine Akpa Ikang",
      "Ine Effiong",
      "Ine Ibot Owong",
      "Ine Ikong Efanga",
      "Ine Nkene Okure I",
      "Ine Nkene Okure II",
      "Ine Nkoi",
      "Ine Ukpono",
      "Ine Utan",
      "Ine Utan Asukwo"
    ]
  },
  {
    state: "Cross River",
    lga: "Bakassi",
    postal_codes: [
      "541105"
    ],
    streets: [
      "Ikot Edem OdoAkwa Esuk Iyamba",
      "Archibong",
      "Ekakat Iyamba",
      "Ekpene Ikot Edet-Nsa",
      "Ekpene Ikot-Okon",
      "Ekpri Ikot Ene",
      "Ekpri Ikot Umo",
      "Ekpri Nsidung",
      "Enang",
      "Esiene Ufot-Iyanba",
      "Esuk Mba",
      "Esuk Mbat Efio-Edem Efa",
      "Esuk Mbat Umo Edem",
      "Esuk Mbat-Efio Urua",
      "Iboku/Esit/Edik",
      "Idem",
      "Ikot Akpa",
      "Ikot Edem Odo",
      "Ikot Edet",
      "Ikot Efion Eniang",
      "Ikot Ekong",
      "Ikot Ekpo",
      "Ikot Ekpo Udo",
      "Ikot Obo",
      "Ikot Oboko",
      "Ikot Okan Okpo",
      "Ikot Okodiong",
      "Ikot Onono Iba",
      "Ikot Oyo",
      "Ikut Nkok Anie",
      "Nkakat Efiong Essien",
      "Nsa",
      "Usung Idim"
    ]
  },
  {
    state: "Cross River",
    lga: "Bakassi",
    postal_codes: [
      "541111"
    ],
    streets: [
      "Ikot Naka-NdaAbakot Eneyo",
      "Abakpa Etim Ene",
      "Akwa Obio-Inwang-Eneyo",
      "Duke",
      "Ebisa Eneyo",
      "Edem Esa Abakot",
      "Efe Efik Imaha",
      "Ekpo",
      "Ekpri Ikot Eyo-Edem",
      "Esuk Efiom Ikara",
      "Esuk Ewa",
      "Ikot Adiaha Eneyo",
      "Ikot Asuquo-Efiong-Anye",
      "Ikot Edem Ita",
      "Ikot Efiong Etta",
      "Ikot Ekpe",
      "Ikot Etim Inyang",
      "Ikot Inynag Eneyo",
      "Ikot Man Du Eneyo",
      "Ikot Mbakara Eneyo",
      "Ikot Out Abasi",
      "Ikot Uduak Edem",
      "Ikot Umo Edem"
    ]
  },
  {
    state: "Cross River",
    lga: "Bakassi",
    postal_codes: [
      "541112"
    ],
    streets: [
      "Ikot Nakawda (North)Akwa Ikot Eyo Edem",
      "Ekpene Efion Eyo",
      "Esine Ufot Ikot-Edet Nsa",
      "Esit Ikot",
      "Esit Ikot Ede Nsa",
      "Idebe Ikot Essen",
      "Idebe Ikot Essien",
      "Idebe Offiong-Umo",
      "Ikot Akpandem",
      "Ikot Anasua",
      "Ikot Asikpo",
      "Ikot Edem Mtifot",
      "Ikot Efio Enang",
      "Ikot Ekpo Essien",
      "Ikot Ene Edet",
      "Ikot Mbang",
      "Ikot Mkpa",
      "Ikot Nakan de",
      "Ikot Nkese",
      "Ikot Nya Nya",
      "Ikot Okon Mma",
      "Ikot Okor-Ekpenyong",
      "Ikot Otu Namuso",
      "Okon Idem",
      "Okoro Oyo Ita"
    ]
  },
  {
    state: "Cross River",
    lga: "Bakassi",
    postal_codes: [
      "541109"
    ],
    streets: [
      "New NetimNew Etim"
    ]
  },
  {
    state: "Cross River",
    lga: "Bakassi",
    postal_codes: [
      "541110"
    ],
    streets: [
      "Odot EdionAdua",
      "Akpa Ita",
      "Akwa Ekim",
      "Akwa Ikot",
      "Anwa Ibok",
      "Atan Odot",
      "Edem Adua",
      "Efedem",
      "Ekime Mfuk",
      "Ekimi Ebebit",
      "Esit Ikot",
      "Esuk Edem",
      "Esuk Odot",
      "Ndon Nwong",
      "Obio Asim",
      "Obot Inwang",
      "Obot Nunuene",
      "Obot Obio",
      "Obot Obot Eyanba",
      "Odot Uyi",
      "Ottong Ediong",
      "Usung Odot"
    ]
  },
  {
    state: "Cross River",
    lga: "Bakassi",
    postal_codes: [
      "541102"
    ],
    streets: [
      "Odukpani (East)Archibong",
      "Asabanka",
      "Efeta",
      "Enyanghanse",
      "Esin Ufot I",
      "Esin Ufot II",
      "Etantan",
      "Idundu",
      "Ikot Archibong",
      "Ikot Okon",
      "Ikpa",
      "Orok Epong"
    ]
  },
  {
    state: "Cross River",
    lga: "Bakassi",
    postal_codes: [
      "541101"
    ],
    streets: [
      "Odukpani (West)Abiakom",
      "Adiabo Ikot-Otu",
      "Akani Obio-Akim",
      "Akim Akim",
      "Akpong",
      "Anyanghanse",
      "Ediki Okon-Eta",
      "Esuk Adim",
      "Esuk Itiat",
      "Esuk Mbat",
      "Etaa Kpini",
      "Etim Edet",
      "Ibuot",
      "Ikot Agbor",
      "Ikot Ansa Ekpo",
      "Ikot Ayom",
      "Ikot Mesembe",
      "Ikot Offiong",
      "Ikot Okon-Archibong",
      "Ikot Okpo-Umoh",
      "Ikot William-George",
      "Mbat Odukpani",
      "Obot Oyoh",
      "Odukpani Dua",
      "Okong Nte-Okong",
      "Usung Ayom"
    ]
  },
  {
    state: "Cross River",
    lga: "Bakassi",
    postal_codes: [
      "541108"
    ],
    streets: [
      "Okoyong (South)Akapa Uwet",
      "Akpap-Okoyong",
      "Asiaha Obufa Usang",
      "Budeng",
      "Efe Ene",
      "Esine Ufot",
      "Esuk Ekom",
      "Iko",
      "Kaifa",
      "Ndoduo",
      "Nta Inwang",
      "Oboroko",
      "Obot Inyang",
      "Oton Hotoho",
      "Ubanbat",
      "Unyin Akamkpa",
      "Usung Esuk",
      "Usung Idim Usung",
      "Usung Ikoneto",
      "Usung Ura",
      "Utan Okpo"
    ]
  },
  {
    state: "Cross River",
    lga: "Bekwara",
    postal_codes: [
      "550102"
    ],
    streets: [
      "AbuochicheAbube Ukpa",
      "Abuochiche",
      "Agage",
      "Agbagbuna",
      "Akwurinyi",
      "Anyikang",
      "Bekwara",
      "Ebegang-Irihunguchu",
      "Echegang",
      "Etekpa",
      "Eyoediomu-Ijibor-Irihunguchu",
      "Ibiragndi",
      "Ijibor",
      "Ijibor Agana",
      "Ijibor-Ojiji",
      "Ijibor-Oloko",
      "Ikparikobo",
      "Nyanya Ohum",
      "Nyaya Idigwe",
      "Obuachi",
      "Ubekpa",
      "Ububu",
      "Ugboro",
      "Ukpa",
      "Ukpada",
      "Ukpahribo",
      "Ukpat",
      "Unwagba Ukpa",
      "Unwapu",
      "Unwapu Ukpa",
      "Utube Iye",
      "Utukwe",
      "Utukwe-Iye"
    ]
  },
  {
    state: "Cross River",
    lga: "Bekwara",
    postal_codes: [
      "550103"
    ],
    streets: [
      "AfrikeEngland Afrike",
      "Ochagbe",
      "Okpaech"
    ]
  },
  {
    state: "Cross River",
    lga: "Bekwara",
    postal_codes: [
      "550107"
    ],
    streets: [
      "Eastern YalaAbacho Ogugo",
      "Akraha",
      "Echiakpu",
      "Echumofara",
      "Echumogana-Ofiekpa",
      "Edimoga",
      "Ekprinyin",
      "Ibi",
      "Igbekuriko",
      "Ijegu",
      "Ijegu Ogogo",
      "Ijegu Ore",
      "Ijegu Wobu",
      "Ijguonyi",
      "Imaje",
      "Ipude Okuku",
      "Oganiko",
      "Ojebu Oke",
      "Okuku",
      "Okukujin",
      "Oloko",
      "Ugaga",
      "Woda",
      "Yaa"
    ]
  },
  {
    state: "Cross River",
    lga: "Bekwara",
    postal_codes: [
      "550109"
    ],
    streets: [
      "EkajukAbaraku",
      "Abealirin",
      "Abuntak Nwang",
      "Adop",
      "Ajohjah",
      "Akogbe",
      "Akunaye",
      "Ashuk",
      "Asika",
      "Atambong",
      "Atanghol",
      "Atuntak",
      "Awinghi",
      "Bansara-Abakpo-Ntara",
      "Ebinde",
      "Edep",
      "Efut Nsei",
      "Egbong",
      "Eguoh",
      "Eja",
      "Ekagong",
      "Ekpeherongho",
      "Ekpojokown",
      "Ekpokre",
      "Ekuaro",
      "Emandak",
      "Emandok",
      "Emekpo",
      "Enagendak",
      "Enyi",
      "Eyimi",
      "Eyombon",
      "Kaduda",
      "Kpambpa",
      "Kpautra",
      "Leper",
      "Mabuna Fram",
      "Mafung",
      "Mbok",
      "Mfom",
      "Mfom II",
      "Mkpakua",
      "Mojebekabe",
      "Motel",
      "Ndar",
      "Ndubi",
      "Nfanangbe",
      "Ngiti",
      "Ngon",
      "Ngulia",
      "Njokima",
      "Nkamero",
      "Nkpangi",
      "Nnang-Elesi",
      "Nsinjon",
      "Ntak Ekon",
      "Ntara I",
      "Ntara II",
      "Ntara III",
      "Ntara-Ayimaya",
      "Ntingigna",
      "Ntunnop",
      "Nwang",
      "Nyake",
      "Settlement",
      "Ukpagatale",
      "West Nwang"
    ]
  },
  {
    state: "Cross River",
    lga: "Bekwara",
    postal_codes: [
      "550112"
    ],
    streets: [
      "GabuAbioghole",
      "Adikpe Yole",
      "Ega",
      "Gabu",
      "Itekpa",
      "Ogbohi",
      "Opipua",
      "Otukpa",
      "Otunkpa",
      "GakemAkaraba",
      "Akpakpa",
      "Atuana",
      "Ayandie",
      "Betin",
      "Bewo",
      "Gakem",
      "Otukporo",
      "Utugbo"
    ]
  },
  {
    state: "Cross River",
    lga: "Bekwara",
    postal_codes: [
      "550104"
    ],
    streets: [
      "MbubeAbi-Irruan",
      "Abuekpu",
      "Adayom",
      "Akatem",
      "Aragbam",
      "Asaba I",
      "Asaba II",
      "Bansan-Mapan-Atam",
      "Bansara",
      "Binkpe",
      "Edede",
      "Ediba",
      "Egbe Mpi-Iman",
      "Egung",
      "Ekeja",
      "Ekum Tak",
      "Idum",
      "Iloko",
      "Irribekem-Efintak",
      "Jeriko",
      "Kadama",
      "Lagos",
      "London",
      "Mkpar",
      "Mpam-Bentam",
      "Mpambeka",
      "Mpan Ewenken",
      "Mpan-Agabo",
      "Mpan-Amung",
      "Mpan-Bikuel",
      "Mpanbikuel",
      "Mpangbenyi",
      "Mtom",
      "Njukwe",
      "Nkim",
      "Oboso",
      "Ochogbe",
      "Odojie",
      "Ogberia-Ochoro",
      "Ogeria-Ogong",
      "Ojerim",
      "Okumba",
      "Onicha",
      "Orin-Ekpang",
      "Umaji",
      "Zaria"
    ]
  },
  {
    state: "Cross River",
    lga: "Bekwara",
    postal_codes: [
      "550105"
    ],
    streets: [
      "NkumAburumbede",
      "Akpahata",
      "Aladin",
      "Edogo",
      "Eshehge",
      "Ibil",
      "Ikandang",
      "Ikpride",
      "Ikum",
      "Ishindede",
      "Mbenkpin",
      "Mfonju",
      "Mokom",
      "Nkpute Bagidi",
      "Ukpagada",
      "Ukpe"
    ]
  },
  {
    state: "Cross River",
    lga: "Bekwara",
    postal_codes: [
      "550111"
    ],
    streets: [
      "North UkeleAboko",
      "Adomogbe",
      "Agbo",
      "Ajine Adum",
      "Anyogbe",
      "Ayioba-Wankinde",
      "Bikele-Obantagama",
      "Bitol",
      "Ekom",
      "Elakin",
      "Ibenta",
      "Ichojil I",
      "Ichojil II",
      "Igbakobu",
      "Igbeji",
      "Igede",
      "Ika Like",
      "Ikpokpo",
      "Imo",
      "Ishony",
      "Latin",
      "Mgbege",
      "Ngidi Adum",
      "Ogangang",
      "Ogoagam",
      "Ojonyor Esoka",
      "Okon Ogbodo",
      "Okponga",
      "Okpotogom",
      "Olemat",
      "Omoji",
      "Oogbaja Ibom 8a",
      "Opriku",
      "Uhakilu",
      "Ujenyi",
      "Ujokom",
      "Ukinde",
      "Ukolobia",
      "Wamakpe",
      "Wamubu",
      "Wanadon",
      "Wanagina",
      "Wanakandi",
      "Wanakpon",
      "Wanikade",
      "Wanjer Elhen",
      "Wanukande"
    ]
  },
  {
    state: "Cross River",
    lga: "Bekwara",
    postal_codes: [
      "550101"
    ],
    streets: [
      "Ogoja UrbanAminica",
      "Igoli",
      "Ishibori",
      "Leper Settlement",
      "Monaya",
      "Ndok",
      "Njaria",
      "Ogboja",
      "Ogoja",
      "Okendi",
      "Okuku"
    ]
  },
  {
    state: "Cross River",
    lga: "Bekwara",
    postal_codes: [
      "550110"
    ],
    streets: [
      "South UkeleAdums",
      "Benkaba",
      "Bituol",
      "Bitutum",
      "Ezekwe",
      "Idum",
      "Ijigbeji",
      "Ijobolor Odaraka",
      "Ijokom",
      "Ijrogar II",
      "Ikemoho",
      "Imate",
      "Indiegonu",
      "Ipollo",
      "Itigidi",
      "Mbora",
      "Mfum",
      "Mfum Odom",
      "Ndubia",
      "Ndunwankpu",
      "Ngomo",
      "Njimaya",
      "Ntrigom",
      "Ogba",
      "Ogomogoma",
      "Okpodom",
      "Okpodom I",
      "Okpodom II",
      "Okponi",
      "Okumenyi",
      "Olosi",
      "Oshuel",
      "Ujissi-Ekagwu",
      "Ujm",
      "Ukpaka",
      "Wanbiha",
      "Wonudu"
    ]
  },
  {
    state: "Cross River",
    lga: "Bekwara",
    postal_codes: [
      "550106"
    ],
    streets: [
      "Western YalaAbakpa",
      "Abanike",
      "Abatchor",
      "Abiogbole",
      "Achiodoba",
      "Achuoku",
      "Adeni",
      "Adikpe Yohe",
      "Agomeko",
      "Alifokpa",
      "Alonge",
      "Ayokpa",
      "Baraki",
      "Ebaruma",
      "Ebo",
      "Ebor",
      "Echimbong",
      "Ega",
      "Etandare",
      "Gabu",
      "Iboko",
      "Idiku",
      "Igo",
      "Ijegu",
      "Ijema",
      "Inia",
      "Ipuele",
      "Itega",
      "Itega Okpodu",
      "Itege",
      "Itekpa",
      "Jie",
      "Mbuo",
      "Mouye",
      "Oba Okpoma",
      "Ochocho",
      "Ochouge",
      "Ogboli",
      "Okpoma",
      "Okpudu",
      "Olatchor",
      "Opipu",
      "Osina",
      "Ougumaji",
      "Owoleyeche",
      "Uche",
      "Udenyuwa",
      "Ukpauku",
      "Utagba",
      "Utukpa",
      "Utukpo",
      "Wanye",
      "Yahe"
    ]
  },
  {
    state: "Cross River",
    lga: "Bekwara",
    postal_codes: [
      "550113"
    ],
    streets: [
      "YacheAbakpa",
      "Abanike",
      "Achiodoba",
      "Achuoku",
      "Alifokpa",
      "Alonye",
      "Ayuokpa",
      "Ebaruma",
      "Echimbogu",
      "Etandare",
      "Igo",
      "Ijegu",
      "Inia",
      "Ipuele",
      "Jie",
      "Mbuo",
      "Mouye",
      "Ochouge",
      "Osina",
      "Uche",
      "Utagba",
      "Wanye"
    ]
  },
  {
    state: "Cross River",
    lga: "Boki",
    postal_codes: [
      "551109"
    ],
    streets: [
      "Ofonokpan Ejebajor"
    ]
  },
  {
    state: "Cross River",
    lga: "Boki",
    postal_codes: [
      "551108"
    ],
    streets: [
      "Okangha-Njimowan"
    ]
  },
  {
    state: "Cross River",
    lga: "Etung",
    postal_codes: [
      "562251"
    ],
    streets: [
      "Adie Agiopu Rd.",
      "Ogoja Rd.",
      "Port Harcourt Rd.",
      "Udama Ubug St."
    ]
  },
  {
    state: "Cross River",
    lga: "Etung",
    postal_codes: [
      "550281"
    ],
    streets: [
      "Afrike St.",
      "Calabar St.",
      "Ikafor St.",
      "Ikaptan St.",
      "Ikom St.",
      "Ishaduton St.",
      "Iwong Murphy St.",
      "Kaduna St.",
      "Macgetrick St.",
      "Ogon St.",
      "Sarriki Audu St.",
      "Umuraya St."
    ]
  },
  {
    state: "Cross River",
    lga: "Etung",
    postal_codes: [
      "551241"
    ],
    streets: [
      "Agbor Lane Ln.",
      "Asu Egbe St.",
      "Border Rd.",
      "Calabar Rd.",
      "Cocoa Farm Rd Rd.",
      "Custom Check Point",
      "Ediba St.",
      "Etomi Rd.",
      "Filling Statoin",
      "Housing Estate",
      "New bBokomo St.",
      "Oche Odere Lane Ln.",
      "Ogaji Erim St.",
      "Okim Ejifor St.",
      "Paul Close",
      "Rekong Abam Lane Ln."
    ]
  },
  {
    state: "Cross River",
    lga: "Etung",
    postal_codes: [
      "550211"
    ],
    streets: [
      "Agiga Lane Ln.",
      "Bank Rd.",
      "Bekwara St.",
      "Moniaya Rd.",
      "Mount Carmel Lane Ln.",
      "Union Bank"
    ]
  },
  {
    state: "Cross River",
    lga: "Etung",
    postal_codes: [
      "551242"
    ],
    streets: [
      "Agriculture Rd.",
      "Bank Rd.",
      "Convent Rd.",
      "Duro Foam Industry",
      "Hospital Rd.",
      "Local Government Headquarters",
      "Okim Osabor St.",
      "Omudar St.",
      "Post Office",
      "Stadium Rd."
    ]
  },
  {
    state: "Cross River",
    lga: "Etung",
    postal_codes: [
      "562241"
    ],
    streets: [
      "Anderson St.",
      "Atiekpa Rd.",
      "Cameroun St.",
      "Cassablanca Lane Ln.",
      "Ekigem Rd.",
      "Ikwen Ogar St.",
      "Ishamalis Rd.",
      "Ukwel Obudu Rd."
    ]
  },
  {
    state: "Cross River",
    lga: "Etung",
    postal_codes: [
      "551251"
    ],
    streets: [
      "Ani Close Cl.",
      "Ani St.",
      "Church Rd.",
      "Clinic",
      "Cross Line Park",
      "Ekang Ayib St.",
      "Inyang Ette Transport Park",
      "Market Lane",
      "Mission Rd.",
      "N T A Booster Station",
      "Obudu Rd.",
      "Oche Odere St.",
      "Ogoja Rd.",
      "Ojang Onok St.",
      "Uyo St."
    ]
  },
  {
    state: "Cross River",
    lga: "Etung",
    postal_codes: [
      "562261"
    ],
    streets: [
      "Asikung St.",
      "Calabar Rd.",
      "Education Federal College",
      "Hospital Rd.",
      "Main Market Rd."
    ]
  },
  {
    state: "Cross River",
    lga: "Etung",
    postal_codes: [
      "551212"
    ],
    streets: [
      "Asu lane Ln.",
      "Asu St.",
      "Beach Market",
      "Bokomo St.",
      "Comeroun St.",
      "Effa Odu St.",
      "Federal Government Girls Collage",
      "New Port Harcourt St.",
      "Ngbatiti St.",
      "Njar St.",
      "Nkang Abang St.",
      "Nkang Agbor St.",
      "Oben St.",
      "Okim Ojong St.",
      "Rilley St.",
      "Scout lane Ln.",
      "Takon St.",
      "U . A . C Rd.",
      "W E P C O"
    ]
  },
  {
    state: "Cross River",
    lga: "Etung",
    postal_codes: [
      "551211"
    ],
    streets: [
      "Ayak St.",
      "Bisogho St.",
      "Cultural Center",
      "Musa Big Boy St.",
      "Ogor Odey St.",
      "Okim Housing Estate",
      "Okim Osabor",
      "Okun Ofu Rd.",
      "Old Maternity St."
    ]
  },
  {
    state: "Cross River",
    lga: "Etung",
    postal_codes: [
      "550282"
    ],
    streets: [
      "Banbara St.",
      "London Quarters",
      "Okuku Rd.",
      "Stadium Rd."
    ]
  },
  {
    state: "Cross River",
    lga: "Etung",
    postal_codes: [
      "551252"
    ],
    streets: [
      "Barrack Rd.",
      "Fatoki St.",
      "Filling Station",
      "Ndifon Lane Ln.",
      "Ndiforn Odu Rd.",
      "Njang Assima Rd.",
      "Okim Osabor Lane Ln.",
      "Okim Osabor St.",
      "Old Army Barrack"
    ]
  },
  {
    state: "Cross River",
    lga: "Etung",
    postal_codes: [
      "550261"
    ],
    streets: [
      "Barrack Rd.",
      "Ibadan St.",
      "Lagos St.",
      "Nkim St.",
      "Ntol Mgbeje St.",
      "Obubra St.",
      "Obudu St.",
      "Portharcourt St.",
      "Udamongim St.",
      "Yala St."
    ]
  },
  {
    state: "Cross River",
    lga: "Etung",
    postal_codes: [
      "562213"
    ],
    streets: [
      "Bisiri Rd",
      "Girls Secondry Sch.",
      "Obudu Hotels"
    ]
  },
  {
    state: "Cross River",
    lga: "Etung",
    postal_codes: [
      "550241"
    ],
    streets: [
      "Boki Rd.",
      "Fed. Science College Rd.",
      "Filling Station",
      "German St.",
      "Leper Settlement Rd.",
      "Library",
      "Mbube Lane Rd.",
      "Mbube",
      "Met Hotel",
      "Nkum St.",
      "Nneji Abeng St.",
      "Ogboja Rd.",
      "Ogboja Tech. College",
      "Ogoja Council",
      "Post Office",
      "Water Board"
    ]
  },
  {
    state: "Cross River",
    lga: "Etung",
    postal_codes: [
      "562211"
    ],
    streets: [
      "Community Secondary School",
      "Filling Station",
      "Obudu Urban Bank"
    ]
  },
  {
    state: "Cross River",
    lga: "Etung",
    postal_codes: [
      "562212"
    ],
    streets: [
      "Fire Service Office",
      "Forestry Office",
      "Nitel Office",
      "Post Office",
      "Ranch Lane Ln."
    ]
  },
  {
    state: "Cross River",
    lga: "Etung",
    postal_codes: [
      "562221"
    ],
    streets: [
      "Local Government Council Headquarters",
      "Magistrate court",
      "Nigerian Police Station",
      "Nigerian Prisons",
      "Prisons Rd."
    ]
  },
  {
    state: "Cross River",
    lga: "Obubral",
    postal_codes: [
      "551115"
    ],
    streets: [
      "Iyalla-Nkum-Akpambe"
    ]
  },
  {
    state: "Delta",
    lga: "Agbor",
    postal_codes: [
      "321281"
    ],
    streets: [
      "New Benin/Asaba Rd.",
      "Old Lagos/Asaba Rd."
    ]
  },
  {
    state: "Delta",
    lga: "Agbor",
    postal_codes: [
      "321251"
    ],
    streets: [
      "Ugbaja Street (Former Doherty) St."
    ]
  },
  {
    state: "Delta",
    lga: "Agbor",
    postal_codes: [
      "321271"
    ],
    streets: [
      "Old Lagos Asaba Rd."
    ]
  },
  {
    state: "Delta",
    lga: "Asaba",
    postal_codes: [
      "320241"
    ],
    streets: [
      "Benin Asaba Highway",
      "New Secretariat Building",
      "Okpanam Asaba Rd."
    ]
  },
  {
    state: "Delta",
    lga: "Asaba",
    postal_codes: [
      "320212"
    ],
    streets: [
      "Benin Asaba Highway",
      "College of Edu. Rd.",
      "Egbuna Onyuka St.",
      "Leo-Okon Mezie St.",
      "Obi Okido Onwuka St.",
      "Osadenis High Sch. Rd."
    ]
  },
  {
    state: "Delta",
    lga: "Asaba",
    postal_codes: [
      "320232"
    ],
    streets: [
      "Benin Asaba High Way."
    ]
  },
  {
    state: "Delta",
    lga: "Asaba",
    postal_codes: [
      "320242"
    ],
    streets: [
      "Okipanam Asaba Rd.",
      "Shell PDC Mian Office"
    ]
  },
  {
    state: "Delta",
    lga: "Asaba",
    postal_codes: [
      "320233"
    ],
    streets: [
      "Chinedu Eznyin St."
    ]
  },
  {
    state: "Delta",
    lga: "Asaba",
    postal_codes: [
      "320231"
    ],
    streets: [
      "Benin Asaba Highway",
      "Ogboronogo Market"
    ]
  },
  {
    state: "Delta",
    lga: "Asaba",
    postal_codes: [
      "320213"
    ],
    streets: [
      "Isioma Onyeobi Way."
    ]
  },
  {
    state: "Edo",
    lga: "Akoko-Edo",
    postal_codes: [
      "312114"
    ],
    streets: [
      "Akuku",
      "Ewan",
      "Utua-Ufa"
    ]
  },
  {
    state: "Edo",
    lga: "Akoko-Edo",
    postal_codes: [
      "312117"
    ],
    streets: [
      "Aiyegunle",
      "Aiyetoro",
      "Eshawa",
      "Ogbe",
      "Ogugu",
      "Oneme-Nekhua",
      "Onomu",
      "Ugboshi-Afe",
      "Ugoshi-Efi"
    ]
  },
  {
    state: "Edo",
    lga: "Akoko-Edo",
    postal_codes: [
      "312115"
    ],
    streets: [
      "Igarra",
      "Samorika",
      "Sasaro"
    ]
  },
  {
    state: "Edo",
    lga: "Akoko-Edo",
    postal_codes: [
      "312123"
    ],
    streets: [
      "Atte",
      "Egbigere",
      "Ikpeshi"
    ]
  },
  {
    state: "Edo",
    lga: "Akoko-Edo",
    postal_codes: [
      "312121"
    ],
    streets: [
      "Anyanran",
      "Kakumo"
    ]
  },
  {
    state: "Edo",
    lga: "Akoko-Edo",
    postal_codes: [
      "312122"
    ],
    streets: [
      "Ekor",
      "Ekpesa",
      "Ibillo",
      "Ikiran-Oke",
      "Ikiren-Ile"
    ]
  },
  {
    state: "Edo",
    lga: "Akoko-Edo",
    postal_codes: [
      "312120"
    ],
    streets: [
      "Bekuma",
      "Ekpe",
      "Ekpedo",
      "Imorgn",
      "Lampese"
    ]
  },
  {
    state: "Edo",
    lga: "Akoko-Edo",
    postal_codes: [
      "312116"
    ],
    streets: [
      "Ago-Ogbodo",
      "Ijaja",
      "Okpe",
      "Oloma"
    ]
  },
  {
    state: "Edo",
    lga: "Akoko-Edo",
    postal_codes: [
      "312118"
    ],
    streets: [
      "Anyawozo",
      "Dangbale",
      "Erhurun",
      "Ile-Aro",
      "Oja-Sale",
      "Ojirami-Oke",
      "Ojiranu-Petesi",
      "Uneme-Osu"
    ]
  },
  {
    state: "Edo",
    lga: "Akoko-Edo",
    postal_codes: [
      "312119"
    ],
    streets: [
      "Ososo"
    ]
  },
  {
    state: "Edo",
    lga: "Egor",
    postal_codes: [
      "300103"
    ],
    streets: [
      "Agidigbi\u2019s Camp",
      "Egor",
      "Environ Camps",
      "Evbougide",
      "Iguediayi",
      "Iguikpe",
      "Oghedaivbiobaa",
      "Oghokhugbo",
      "Oviasuyi Camp",
      "Ugbighoko",
      "Urunmwon",
      "Uwelu"
    ]
  },
  {
    state: "Edo",
    lga: "Esan Center",
    postal_codes: [
      "310119"
    ],
    streets: [
      "Eguare",
      "Idumowu",
      "Okpujie",
      "Okuta",
      "Ologhe",
      "Owu"
    ]
  },
  {
    state: "Edo",
    lga: "Esan Center",
    postal_codes: [
      "310120"
    ],
    streets: [
      "District: EwossaIdomu-Arebun",
      "Idomu-Iyase",
      "Idumu-Ojewa",
      "Idumu-Oweran"
    ]
  },
  {
    state: "Edo",
    lga: "Esan Center",
    postal_codes: [
      "310113"
    ],
    streets: [
      "District: EwuEguare",
      "Eko-Ojemen",
      "Eko-Ori",
      "Idumuagbodor",
      "Iduwele",
      "Ihanlen",
      "Ihenwen",
      "Ukhiodo",
      "Uzogholo"
    ]
  },
  {
    state: "Edo",
    lga: "Esan Center",
    postal_codes: [
      "310117"
    ],
    streets: [
      "District: IguebenAfuda",
      "Egbeka",
      "Egbesan",
      "Egbiki",
      "Eguare",
      "Ekekhen",
      "Idigun",
      "Idiohon",
      "Idumakpon",
      "Idumedo",
      "Idumegberan",
      "Idumo Oyomon",
      "Idumogbo",
      "Idumoka",
      "Idumomon",
      "Idumudogbor",
      "Idumukebho",
      "Idumuotutu",
      "Iyekogbe",
      "Oke"
    ]
  },
  {
    state: "Edo",
    lga: "Esan Center",
    postal_codes: [
      "310112"
    ],
    streets: [
      "District: IrruaAfuda",
      "Agwa",
      "Akho",
      "Atuagbo",
      "Eguare",
      "Ekillor",
      "Eko-Akhahuabhalu",
      "Eko-Iyobhebhe",
      "Eko-Oguanlen",
      "Eko-Uwaya",
      "Eku-Obhiosa",
      "Ibhiolulu",
      "Ibore",
      "Ididigba",
      "Idinegbon",
      "Idinobi",
      "Idumebo",
      "Idumoza",
      "Idumuoghodo",
      "Ikegogbe",
      "Ikekato",
      "Imaruigho",
      "Kakulu Camp",
      "Ohe",
      "Okhoromi",
      "Otoruwa",
      "Udomi",
      "Udowo",
      "Ugbokhare",
      "Ughalo",
      "Ughenokhua",
      "Uhaekpen",
      "Ujabhole",
      "Uneah",
      "Usenu",
      "Uwessan",
      "Uzebu"
    ]
  },
  {
    state: "Edo",
    lga: "Esan Center",
    postal_codes: [
      "310115"
    ],
    streets: [
      "District: OpojiEguare",
      "Ekhu",
      "Iki",
      "Ikiewanlen",
      "Ikinaogo",
      "Oghagbo",
      "Okohore",
      "Ujosalen",
      "Uzebu"
    ]
  },
  {
    state: "Edo",
    lga: "Esan Center",
    postal_codes: [
      "310116"
    ],
    streets: [
      "District: UgbegunEko-Ariofolo",
      "Eko-Ehonor",
      "Eko-Imolamen",
      "Ididigba",
      "Idumigun",
      "Idumiyasele",
      "Idumoeguole",
      "Idumogo",
      "Idumu-Ohege",
      "Idumuele",
      "Idumuoli",
      "Idumuoma",
      "Iduogbale",
      "Iguizi",
      "Odogbe",
      "Ukekogbe",
      "Ukpabolele"
    ]
  },
  {
    state: "Edo",
    lga: "Esan North East",
    postal_codes: [
      "311115"
    ],
    streets: [
      "Amedokhian",
      "Arue",
      "Awo",
      "Efandion",
      "Egbele",
      "Eguare-Uromi",
      "Eko Ibadin",
      "Eror",
      "Ewoyi",
      "Idumoza",
      "Ivue",
      "Obedu",
      "Onewa",
      "Ubierumu Oke",
      "Udierumu Uwa",
      "Ukoni",
      "Unuwazi",
      "Utako",
      "Uwalo"
    ]
  },
  {
    state: "Edo",
    lga: "Esan North East",
    postal_codes: [
      "311116"
    ],
    streets: [
      "Ebu",
      "Ebule",
      "Ewoiki",
      "Olinlin",
      "Uho"
    ]
  },
  {
    state: "Rivers",
    lga: "Abua/Odual",
    postal_codes: [
      "510102"
    ],
    streets: [
      "Abada",
      "Abual",
      "Agada",
      "Akani",
      "Amalem",
      "Amaraka",
      "Amorota",
      "Aniningboko",
      "Anyu",
      "Arukwo",
      "Dibiriga",
      "Efebiri",
      "Egboama",
      "Egbolom",
      "Egbom",
      "Egunughan",
      "Ekunuga",
      "Elok",
      "Emago",
      "Emeh",
      "Emekesue",
      "Emelego",
      "Emesu",
      "Emilaghan",
      "Emirikpoko",
      "Emon-Ema Emabu",
      "Engeni",
      "Esala",
      "Esidia-Ogbema",
      "Forest-Reserve",
      "Iyak",
      "Kola-Ogbogbo",
      "Lower Orashi River",
      "Obaranyi",
      "Odaga",
      "Odedum",
      "Ogbema",
      "Ogbema Koku",
      "Ogbokuma",
      "Ogbologbo Plantain",
      "Ogboloma",
      "Oghora",
      "Okana",
      "Okoboh",
      "Okomade",
      "Okpedem",
      "Omokwa",
      "Opikiri",
      "Opu-Ogbogbo",
      "Oruama",
      "Otabha",
      "Otari",
      "Owerewere",
      "Plantains",
      "Serebia"
    ]
  },
  {
    state: "Rivers",
    lga: "Akuru Toru",
    postal_codes: [
      "504103"
    ],
    streets: [
      "Abissa",
      "Abonnema",
      "Elem Sangama",
      "Idama",
      "Kula",
      "Obonoma",
      "Oru-Sangama",
      "Soku"
    ]
  },
  {
    state: "Rivers",
    lga: "Andoni",
    postal_codes: [
      "503102"
    ],
    streets: [
      "Aam-Ekut",
      "Aama-Runner",
      "Afradiki",
      "Aganna",
      "Aganofor",
      "Agbachichama",
      "Agbadama",
      "Agbadem",
      "Agbakoroma",
      "Agwut Obolo",
      "Ama Sunday",
      "Amanku",
      "Amansa",
      "Amaoke",
      "Amatamuno",
      "Anyama",
      "Anyama-Aganna",
      "Anyamaboko",
      "Asakokola",
      "Asakokolo",
      "Asarama",
      "Asuk-Ama",
      "Asuk-Oyet",
      "Asurubaa",
      "Ataba",
      "Aturube",
      "Ayama",
      "Darile",
      "Dema",
      "Dimama",
      "Ebon-Okolo",
      "Ebuguma",
      "Echitcham",
      "Egbomu",
      "Egbormu",
      "Egwede",
      "Ekede",
      "Friday",
      "Glilea",
      "Ibotobom",
      "Ibotokpon",
      "Ichama",
      "Igbanga",
      "Ikuru",
      "Inyoukpo",
      "Isidum",
      "Isioke",
      "Isiokwan",
      "Iwo",
      "Iwoogone",
      "Kapamant",
      "Kwake",
      "Mertege",
      "Muma",
      "Nchiama",
      "Ngo",
      "Obiama",
      "Obot-Usut",
      "Obukolum",
      "Ogbidim",
      "Okokiri",
      "Okoro Iro",
      "Okorolo",
      "Okukpoi",
      "Okwaniok",
      "Oloma",
      "Otak",
      "Otiga",
      "Otuafik",
      "Otudon",
      "Otugan",
      "Oyookoto",
      "Samanga",
      "Uyeada",
      "Uyengala",
      "Weret"
    ]
  },
  {
    state: "Rivers",
    lga: "Bonny",
    postal_codes: [
      "503101"
    ],
    streets: [
      "Adamakiri",
      "Agbala",
      "Akpakpasu",
      "Alaasiakiri",
      "Amanadama",
      "Angalabie",
      "Asaramatoru",
      "Atabakiri",
      "Bartholomy",
      "Beregade",
      "Biemekiri",
      "Bilemekiri",
      "Binye",
      "Birayekiri",
      "Boloba",
      "Bonny",
      "Bony-Onwon",
      "Charuama",
      "Crutoru",
      "Dokubotorughia",
      "Eferewari",
      "Fakpa",
      "Febiri",
      "Gbolokiri",
      "Georgekiri",
      "Green",
      "Greenkiri",
      "Ibiribiri",
      "Ijanikwe",
      "Inawanacha",
      "Iwoama",
      "Iwoama-Kuruama",
      "Jackmay",
      "Kalabiama",
      "Kuruama",
      "Kuruma",
      "Ligakiri",
      "Magbegbekiri",
      "Mbikiri",
      "Mbisu",
      "Namabie",
      "Nenekin",
      "Nwachu",
      "Obetene",
      "Ogbomumo",
      "Ogbuluama",
      "Ogidigba",
      "Ogumabie",
      "Okolobie",
      "Okoloma-Iwoma",
      "Okolomable",
      "Okpomadapa",
      "Oloma",
      "Olomabia",
      "Omubiokolo",
      "Onwonwokiri",
      "Opiriafan",
      "Opo",
      "Oporbakiri",
      "Opukiri",
      "Orutoru",
      "Otokolomabie",
      "Otukpo",
      "Otutunbi",
      "Owaopiri",
      "Owuopili",
      "Perside",
      "Pondomakiri",
      "Samai",
      "Samgama",
      "Sampite",
      "Sombiekiri",
      "Tumbikulu",
      "Wasakiri",
      "Wastom"
    ]
  },
  {
    state: "Rivers",
    lga: "Degema",
    postal_codes: [
      "504102"
    ],
    streets: [
      "Bille",
      "Bokana",
      "Bukuma",
      "Consulale",
      "Degema",
      "Elem Ama",
      "Ke",
      "Obuama",
      "Old Bokana",
      "Tombia",
      "Usokun"
    ]
  },
  {
    state: "Rivers",
    lga: "Eleme",
    postal_codes: [
      "501101"
    ],
    streets: [
      "Aabon",
      "Agbeta",
      "Agbnchia",
      "Agrete",
      "Akpajo",
      "Alejoh",
      "Alese",
      "Aleto",
      "Alode",
      "Ebubu",
      "Egalor",
      "Ejama",
      "Ekara",
      "Eteo",
      "Eyaa",
      "Kalenbon",
      "Nichia-Eleme",
      "Nonwakebara",
      "Norkpo",
      "Obolo",
      "Ogale",
      "Onne"
    ]
  },
  {
    state: "Rivers",
    lga: "Emohua",
    postal_codes: [
      "511102"
    ],
    streets: [
      "Mgbuohia",
      "Mgbuokporo",
      "Mgbuomohia",
      "Mgbuwoke",
      "Ndele",
      "Ngbere",
      "Ngbereka",
      "Ngbuobogizi",
      "Nkpob",
      "Nmehielle",
      "Obelle",
      "Obohia",
      "Obugner-Unimini",
      "Odegu",
      "Odoha",
      "Ogbakiri",
      "Ogbelegba",
      "Ogbola",
      "Ohamyim",
      "Ohioomuigwuemi",
      "Oluonugbuda",
      "Omaibo",
      "Omeke",
      "Omeneta",
      "Omi Dikenuaji",
      "Omohia",
      "Omokpiriku",
      "Omorihuru",
      "Omota",
      "Omu Agala",
      "Omu Agiri",
      "Omu Amah",
      "Omu chip",
      "Omu Eechi",
      "Omu Ibah",
      "Omu Ikea",
      "Omu Isuea",
      "Omu Mbom",
      "Omu Noro-Omue",
      "Omu Nwenea",
      "Omu Nwibike",
      "Omu Ocham",
      "Omu Sukuta",
      "Omu Woka",
      "Omu-Didenuaji",
      "Omuabali",
      "Omuade",
      "Omuagbaoke",
      "Omuagula",
      "Omuali",
      "Omuama Omuanaa",
      "Omuaza",
      "Omuchioha",
      "Omuchiou",
      "Omudede",
      "Omueti",
      "Omueze",
      "Omuika",
      "Omuikea",
      "Omuishioha",
      "Omukoro",
      "Omumonyor",
      "Omuoda",
      "Omuogboi",
      "Omuoji",
      "Omuokiedinma",
      "Omuokpata",
      "Omuordm",
      "Omuordu",
      "Omuorupu",
      "Omuosa",
      "Omuosu",
      "Omuotam",
      "Omuovona",
      "Omuse/Omusemgbe-Lela",
      "Onimini",
      "Onimuli",
      "Onimuli-Oji",
      "Orlu-Igbaa",
      "Osa",
      "Ovogo",
      "Rumeeleni",
      "Rumeoro",
      "Rumewhor",
      "Rumiji",
      "Rumodogo",
      "Rumou Kparae Kah",
      "Rumuagwor",
      "Rumuebagwor",
      "Rumuekpe",
      "Rumuigbaa",
      "Rumuigwenya",
      "Rumukani",
      "Rumuohe",
      "Rumuokwu",
      "Ubimini",
      "Udoha",
      "Ukaeli",
      "Ukwu Waterside",
      "Umudioga",
      "Agbandele",
      "Ahi Ogbakiri",
      "Ahia Wokoma",
      "Akpabu",
      "Amapa",
      "Bundele",
      "Chio",
      "Chiwokanwere",
      "Egamini",
      "Egbeda",
      "Egbelu",
      "Ehio",
      "Ehioprada",
      "Ekunchara",
      "Elele Alimni",
      "Emohua",
      "Ereku",
      "Eza-Nkpokwu",
      "Hiamali",
      "Ibaa",
      "Ibomimere",
      "Ikungachinwo",
      "Imere",
      "Isiodu",
      "Itu",
      "Izuoya",
      "Mbuama",
      "Mbuegizi",
      "Mechiemechi",
      "Mgbu Ehinmi",
      "Mgbu Igobo",
      "Mgbu Ika",
      "Mgbu Ogbakiri",
      "Mgbuajah",
      "Mgbuakni",
      "Mgbuateta",
      "Mgbuayim",
      "Mgbuealalu",
      "Mgbuedah",
      "Mgbuelia",
      "Mgbuemnubade",
      "Mgbueto",
      "Mgbuikor",
      "Mgbuitanwos",
      "Mgbuogbakiri"
    ]
  },
  {
    state: "Rivers",
    lga: "Obio/Akpo",
    postal_codes: [
      "500102"
    ],
    streets: [
      "Alakahia",
      "Atali",
      "Cheba",
      "Egbelu",
      "Elelenwe",
      "Elimgbu",
      "Eliozu",
      "Elipparanwo",
      "Eneka",
      "Iriebe",
      "Iwofe",
      "Megbuesilaru",
      "Mgbuoba",
      "Mpakurche",
      "Nkpa",
      "Nkpelu-p",
      "Ogbogoro",
      "Oginigba",
      "Ore- Igwe",
      "Rukpokwo",
      "Rukpolu -Obio",
      "Rumolumeni",
      "Rumu -okwurusi",
      "Rumuadaolu",
      "Rumuahalu",
      "Rumuchiorlu",
      "Rumudogo",
      "Rumuegba",
      "Rumuekini",
      "Rumuekwe",
      "Rumueme",
      "Rumuepirieli",
      "Rumuepirikom",
      "Rumuewhara",
      "Rumuibekwe",
      "Rumuigbo",
      "Rumumduru",
      "Rumuodara",
      "Rumuodomaya",
      "Rumuoji",
      "Rumuokoro",
      "Rumuokro",
      "Rumuokwachi",
      "Rumuokwuota",
      "Rumuokwurusi",
      "Rumuola",
      "Rumuolukwu",
      "Rumuomasi",
      "Rumuomoi",
      "Rumuosi",
      "Rumuoto",
      "Rumurolu",
      "Rumusara",
      "Rumuwaji",
      "Rumuwegwu",
      "Runuobiakani",
      "Uzuoba",
      "Woji"
    ]
  },
  {
    state: "Rivers",
    lga: "Ogba Egbema Ndoni",
    postal_codes: [
      "510104"
    ],
    streets: [
      "Adiai \uFFFD Obiofu",
      "Agwe",
      "Amuajie",
      "Ase \uFFFD Imonita",
      "Ase-Azaga",
      "Isara",
      "Isiukwa",
      "Ndoni",
      "Oboaso",
      "Odugili",
      "Ogbeogene",
      "Ogu",
      "Oniku",
      "Owajinobia",
      "Ugbaja",
      "Umuigwe",
      "Umuorieke",
      "Utu"
    ]
  },
  {
    state: "Rivers",
    lga: "Ogba Egbema Ndoni",
    postal_codes: [
      "510103"
    ],
    streets: [
      "Ikiri",
      "Itu",
      "Kreigani",
      "Mgbede",
      "Obagi",
      "Obakata",
      "Obidi",
      "Obiebe",
      "Obieti",
      "Obigbo",
      "Obihuru",
      "Obiozumini/Obukegi",
      "Obite",
      "Oboh",
      "Obokroha",
      "Obosi",
      "Obrikom",
      "Obuburu",
      "Ogbogu",
      "Ohali-Elu",
      "Ohali-Usomini",
      "Ohiauga",
      "Okansu",
      "Okposi",
      "Okpurukpula",
      "Okuku",
      "Okwuzu",
      "Omoku",
      "Onuesi -Ogu",
      "Osiakpu",
      "Uju",
      "Ukpazi",
      "Usomini",
      "Agah",
      "Akabuka",
      "Akputa Waterside",
      "Alinso -Okenu",
      "Ama",
      "Eboaha",
      "Ede",
      "Egbema",
      "Egboda",
      "Egita-Akabuta",
      "Ekpe -Aggah",
      "Ekpe -Mgbede",
      "Elehia",
      "Elieta",
      "Erema",
      "Ibewa"
    ]
  },
  {
    state: "Rivers",
    lga: "Ogu / Obolo",
    postal_codes: [
      "500104"
    ],
    streets: [
      "Bolo",
      "Ele",
      "Ogu"
    ]
  },
  {
    state: "Rivers",
    lga: "Okrika",
    postal_codes: [
      "500103"
    ],
    streets: [
      "Abam Ama II",
      "Abioboama",
      "Agbkien- Ama",
      "Andikiri",
      "Asemeningolike",
      "Dankiri",
      "Dikiboama",
      "Ekerekana",
      "George -Ama",
      "Ibaka",
      "Ibuluy-Dikiboama",
      "Ikirikoama",
      "Ikpokiri Ama II",
      "Isaka",
      "Iwokiri Ama",
      "Iyokiri",
      "Kalio -Ama",
      "Mbikiri",
      "Ndubusiama",
      "Ngbagbebokoama",
      "Ngololo",
      "Oba Ama",
      "Obiarime -Ama",
      "Odokorobie",
      "Ogan-Ama",
      "Ogbogbo",
      "Ogoloma",
      "Okirika",
      "Okochiri",
      "Okujagu Ama",
      "Okumgba -Ama",
      "Omoaobi",
      "Omodere -Ama",
      "Opuada -Ama",
      "Oraberekiri -Ama",
      "Otobipi",
      "Owuogonoama",
      "Sara -Ama",
      "Semembiri -Ama",
      "Teriapu Kiriama"
    ]
  },
  {
    state: "Rivers",
    lga: "Omuma",
    postal_codes: [
      "512102"
    ],
    streets: [
      "Eberi",
      "Egbelu",
      "Umerim",
      "Umuabali",
      "Umuagwa",
      "Umuakali",
      "Umudik",
      "Umudou",
      "Umukamanu",
      "Umunachi",
      "Umuokwa",
      "Umuolilo",
      "Umuoyoro",
      "Umuroke",
      "Umusu",
      "Umuwa"
    ]
  },
  {
    state: "Rivers",
    lga: "Opobo/Nkoro",
    postal_codes: [
      "503103"
    ],
    streets: [
      "Epelema",
      "Ikwata",
      "Iloma",
      "Iwoama",
      "Job-Ama",
      "Kalaibiama",
      "Kalasunju",
      "Minima",
      "Nkoro",
      "Obo- Town",
      "Okorobo -Ile",
      "Olam Nkoro",
      "Olum",
      "Opum",
      "Queens Town"
    ]
  },
  {
    state: "Rivers",
    lga: "Oyigbo",
    postal_codes: [
      "502104"
    ],
    streets: [
      "Afa Uku",
      "Afam",
      "Afam Nta",
      "Azusogu",
      "Egberu",
      "Mgboji",
      "Mrihu",
      "Obeakpu",
      "Obeta",
      "Obumku",
      "Okoloma",
      "Okponta",
      "Umuagbai",
      "Umuosi"
    ]
  },
  {
    state: "Rivers",
    lga: "Oyigbo",
    postal_codes: [
      "502103"
    ],
    streets: [
      "Asa",
      "Komkom",
      "Obeama",
      "Oyigbo"
    ]
  },
  {
    state: "Ogun",
    lga: "Abeokuta North/South",
    postal_codes: [
      "110101"
    ],
    streets: [
      "Isagbesan",
      "Ita \uFFFD Kinoshi",
      "Ita Balogun",
      "Ita Iyalode",
      "Ita Morin",
      "Ita Oje, Oke Iddo",
      "Ita Oshin",
      "Itaka, Ajitadun",
      "Iyalo Iliewo Oke",
      "Iyaye Obirintin,",
      "Jagbadarigi",
      "Jebode",
      "Kanuko",
      "Keere",
      "Kipe",
      "Km 3 (mile 2 -a Stream)",
      "Kobiti",
      "Kogo",
      "Kojola",
      "Koosa Kerere",
      "Koosa Nla",
      "Kukudi",
      "Kumapayi",
      "Kurere",
      "Lafenwa",
      "Layeni",
      "Leper colony",
      "Loki",
      "Luhami",
      "Lukosi",
      "Lupona",
      "Madi",
      "Makinde",
      "Malomo",
      "Mulero",
      "Nageke",
      "Obada",
      "Obada Market",
      "Obalakun",
      "Obangeri",
      "Odi Ori",
      "Ogbe",
      "Ogbodo",
      "Ogboye",
      "Ogongo",
      "Ogun (Adedotun)",
      "Ogungbade",
      "Ojangangagan",
      "Ojibo-Alade",
      "Ojokodo/Ijaye",
      "Oke",
      "Oke Ata Housing Est.",
      "Oke Oko",
      "Oke Pape",
      "Oke Sokori",
      "Olomore Village",
      "Olorogun",
      "Olorogun Village",
      "Olose",
      "Olowo",
      "Olowo Odunjo",
      "Olowo Papa",
      "Olubo",
      "Oluwanfere",
      "Oluwo Ikije",
      "Onipako",
      "Oniyanrin village",
      "Onju",
      "Ontoye",
      "Oogidan",
      "Ope Oluwa Village",
      "Ori Okuta",
      "Orun",
      "Osho",
      "Osieke",
      "Osun Lafunke",
      "Owode",
      "Owu Olubode",
      "Owu Tuntun",
      "Padiku",
      "Ponkuku",
      "Sala Ayiinla",
      "Salu",
      "Sangote",
      "Sapon",
      "Sariki",
      "Siga Mayero",
      "Sodeke/Oko",
      "Sodipe",
      "Solosun",
      "Surulere Area Ita",
      "Taiwo",
      "Telefun",
      "Temidire off Sabo/Abule",
      "Tolato",
      "Toroto/African",
      "Township",
      "Yagi",
      "Yagofijo",
      "Yogun",
      "2nd Ogun River Bridge",
      "Abese",
      "Abesin Isale",
      "Abesin Oke",
      "Abomolaso",
      "Abule \uFFFD Aje",
      "Abule -Oke Sabo Area",
      "Abule Adelanwa",
      "Abule Nla",
      "Abule odunjo",
      "Abule Ohori",
      "Abule Oko",
      "Abule Olowojo",
      "Abule Olowun",
      "Abule Owe",
      "Abule Titun Village",
      "Adeku",
      "Adeleye",
      "Adeotan",
      "Adeyori",
      "Afagba",
      "Afonja",
      "Agarawu",
      "Agbanla",
      "Agbawo",
      "Ago \uFFFD Odo",
      "Ago \uFFFD Owu",
      "Ago-Ika, oja Agbo",
      "Agunmona",
      "Ajana",
      "Ajegunle",
      "Akala",
      "Akere",
      "Akin olugbade",
      "Akinmade Oloro",
      "Akinwunmi",
      "Akiode",
      "Akomoje",
      "Alamaa",
      "Alamala Barrack",
      "Alapako Idi-Emi",
      "Alapo",
      "Alaru",
      "Amoror N.T.A",
      "Amukankan",
      "Anifa",
      "Anigbagbo",
      "Anima-Saun",
      "Animale",
      "Apana",
      "Apapa oluwa",
      "Apo-Owu",
      "Araromi \uFFFD Aiyetoro",
      "Aro Hospital",
      "Aro village",
      "Asani",
      "Aseeso",
      "Asipa Ijeja",
      "Ata",
      "Atapa Ikoyi",
      "Atapa Ishaga",
      "Ate",
      "Babalogun",
      "Banjoko",
      "Base",
      "Base Olodi",
      "Bembe",
      "Bosero",
      "Church",
      "Daga",
      "Dasogunjo",
      "Dega",
      "Denro",
      "Ekefun",
      "Ekerin",
      "Eko",
      "Elega",
      "Elepo",
      "Elewuro",
      "Eruku",
      "Erunbe",
      "Fafunke",
      "Fagbenro",
      "Falano",
      "GAA",
      "Garage Area",
      "Gbengeri",
      "Gbolaku",
      "Gbomolese",
      "Gbopa",
      "Housing Elega",
      "Ibara Orile",
      "Ibaro",
      "Iberekodo",
      "Idan, Iwo, ijaye",
      "Idere",
      "Idi emi",
      "Idi Emo",
      "Idi Igba",
      "Idi Ori",
      "Idi-Iya/Onisasa",
      "Idiro Lanlowo",
      "Idiroko",
      "Idofin",
      "Idomapa",
      "Igbeyin",
      "Igbo \uFFFD Aje",
      "Igbo Egun",
      "Igbogbede",
      "Igosun",
      "Ija Ofa,Ikeye",
      "Ijaaye Onipepeye",
      "Ijaiye Deyorin",
      "Ijaje Road",
      "Ijako",
      "Ijemo",
      "Ijesha",
      "Ijeun",
      "Ika Ajibefun",
      "Ika Oloba",
      "Ikerek",
      "Ikereku",
      "Ikereku Idan",
      "Ikija",
      "Ila -Olona",
      "Ilakan",
      "Ilawo",
      "Ilewo",
      "Ilewo Township",
      "Ilugun",
      "Ilugun Agunrin (Mokola)",
      "Ilugun Isale",
      "Ilugun Itun Oluwo",
      "Imala",
      "Ind. Est. (Idi-Ori",
      "Ipaya Akintunde",
      "Isaga Orile",
      "Isaga Township"
    ]
  },
  {
    state: "Ogun",
    lga: "Abeokuta North/South",
    postal_codes: [
      "110103"
    ],
    streets: [
      "Abayawo",
      "Abule Egba",
      "Abule Oba",
      "Abule Ojo",
      "Abule Seriki",
      "Adelabu",
      "Adimo",
      "Agba",
      "Ajegunle",
      "Akala",
      "Akere",
      "Akiegun",
      "Akinniyi",
      "Alagbagba",
      "Alagbede",
      "Alagogo",
      "Alamola",
      "Aleelo",
      "Alowo Esin",
      "Anigbado",
      "Apasi",
      "Apata",
      "Apata-Oke odo",
      "Aragba",
      "Aragudu",
      "Are Elebute",
      "Arobajo",
      "Asanusi",
      "Aseso",
      "Asipa",
      "Ategbe",
      "Atoku",
      "Ayo",
      "Baala",
      "Baale",
      "Baba Ellegun",
      "Bamajo",
      "Begbinlawo",
      "Dasofunjo",
      "Elemugbarade",
      "Eleyoiju",
      "Fagbenro",
      "Falekan",
      "Fapota",
      "Fookusewa",
      "Iajiye",
      "Idera",
      "Idi Ori",
      "Idiata",
      "Idiemi",
      "Idiya",
      "Ijaiye orike",
      "Ijala Orile",
      "Ijala Papa",
      "Ijaye Oke Odo",
      "Ikereku",
      "Ilala",
      "Ileniku",
      "Ilugun Orile",
      "Imala Town",
      "Inawole",
      "Ipaya",
      "Isaka",
      "Iwelode",
      "Iwofin",
      "Iyalode",
      "Iyalode Tibo",
      "Jaarija",
      "Kesan",
      "Kesan Orile",
      "Ketu",
      "Kojala",
      "Laluwe",
      "Moloso",
      "Mulero",
      "Odango",
      "Ogbaagba",
      "Ogbon Elegba",
      "Ogboye",
      "Ogenne",
      "Ogunola",
      "Ogunte",
      "Oje",
      "Ojo",
      "Ojokodo",
      "Ojubo Lade",
      "Ojubu Akinwande",
      "Ojubu Latilewa",
      "Ojugbele",
      "Ojumo",
      "Okooko",
      "Oloko",
      "Olorunda Market",
      "Olowu",
      "Olukosi",
      "Omilende",
      "Onlado",
      "Orunto",
      "Oyan Lawn",
      "Remilekun",
      "Sangowole",
      "Tibo",
      "Tim",
      "Tofi",
      "Yagi",
      "Yawo"
    ]
  },
  {
    state: "Ogun",
    lga: "Ado-Odo/Otta",
    postal_codes: [
      "112103"
    ],
    streets: [
      "Abule Kukoyi",
      "Adegbite",
      "Adigbon",
      "Agbojedo",
      "Agboku Agosu",
      "Ago potefa",
      "Aisunle",
      "Aisunle Alaagba",
      "Akasun",
      "Aksun Araromi",
      "Alapoti",
      "Aragba Arubielu",
      "Aromokala",
      "Asipa",
      "Asokere",
      "Dodo",
      "Edu Sangoyomi",
      "Ejigbo",
      "Ere Oke",
      "Eruku",
      "Gbago",
      "Gbekan",
      "Gboje",
      "Gunuko",
      "Ibeku Papasa",
      "Iberese",
      "Idi Ope",
      "Idi Orogbo",
      "Idi ota",
      "Idiafa",
      "Idijigan",
      "Idofe",
      "Idolehin",
      "Idopbaarun Idosaba",
      "Ifako Ajogbedo",
      "Ifako igbegu",
      "Ifako Imasgai",
      "Igbeji",
      "Igbekan",
      "Igbogbo",
      "Igbojo",
      "Igborisa",
      "Igesu",
      "Igounu",
      "Ihundo",
      "Ijako",
      "Ijana",
      "Ijegbe Inawole",
      "Ijegemo",
      "Ijomu",
      "Ikoga bamalu",
      "Ikogale",
      "Ileji",
      "Iloro",
      "Imeiade onilogbo",
      "Inisa",
      "Isalu",
      "Ishapa",
      "Isogo",
      "Itiri",
      "Jagbaru",
      "Kento",
      "Kofelerin",
      "Kosomi",
      "Morekete",
      "Oba",
      "Obekobe",
      "Odan ijako",
      "Oju Iroko",
      "Ojuroko Olorunsogo",
      "Okanran Centre",
      "Okanran Ifelodun",
      "Oke Okuta Oko",
      "Okkusu",
      "Olokuta",
      "Oloparun",
      "Olorunleke",
      "Onantan Tafin",
      "Onilogbo",
      "Oniniosalasi",
      "Onlogbo",
      "Sagbamu",
      "Seje",
      "Soki Ere",
      "Tepo",
      "Tokemi"
    ]
  },
  {
    state: "Ogun",
    lga: "Ado-Odo/Otta",
    postal_codes: [
      "112102"
    ],
    streets: [
      "Ijako Petedo",
      "Ijaliye Akosile",
      "Iju",
      "Ikogbo",
      "Ikumapayi",
      "Ilamiro",
      "Ilemijan",
      "Ilewo Alaga",
      "Iludun Attanimose",
      "Imuta",
      "Imutum",
      "Ipatira",
      "Iperun Odubule",
      "Irebale",
      "Isaga",
      "Isaga Onlado",
      "Isaka Sango",
      "Isanyin Baale",
      "Isorosi Abeokuta Road",
      "Itekun",
      "Iyana Ilogbo",
      "Joga Owode",
      "Jogbo",
      "Kajola Abanise",
      "Ketu Adie Owe",
      "Koko",
      "Konifewo",
      "Korogboji",
      "Kuku Oluyomi",
      "Kuoye",
      "Liasun Baligun",
      "Maku",
      "Messau",
      "Mew",
      "Mosufejo",
      "Obaraja",
      "Odan Abuja",
      "Odan Abuja Sule",
      "Odan Agbara",
      "Odan Odunsi",
      "Odugie Adie Ome",
      "Oke \uFFFD Osa",
      "Oke Ilewo",
      "Oke Oki",
      "Oke ore",
      "Olanisa",
      "Ologir",
      "Olokopupo",
      "Olorunda Oke Ore",
      "Olorunlekan",
      "Olorunsogo",
      "Omiata",
      "Onibisere",
      "Onigbogbo",
      "Onse Agbedi",
      "Onse Olose",
      "Onse Orita",
      "Opaaga",
      "Ore-Akinde",
      "Orente Abeokuta",
      "Oresa",
      "Owode Centre",
      "Owode Titun",
      "Paramoele",
      "Petedo",
      "Raod Ilogbo",
      "Sari",
      "Temidire",
      "Tigbolu",
      "Titilayo",
      "Totowu",
      "Wasimi Ajibawo",
      "Whedaum",
      "Wonwo",
      "Aaaago",
      "Abatabutu",
      "Abisoye",
      "Abule Akapo",
      "Abule tisa",
      "Adekoyemi",
      "Aduloju",
      "Agana Idi Agbon",
      "Agana Olorunda",
      "Agbajowo Agoro",
      "Agbara",
      "Agboloye",
      "Ago Attan",
      "Ago Egan",
      "Ago Iboro",
      "Ago Imuse",
      "Ago Iso",
      "Ago Joyi",
      "Ago Titun",
      "Aiku",
      "Ajerogun",
      "Ajibode",
      "Ajilete",
      "Akinleye",
      "Akinwunmi",
      "Akoore",
      "Aladie",
      "Aladura",
      "Alagbado",
      "Alasia",
      "Alogi",
      "Anuoluwapo Ijolo",
      "Araro",
      "Arigba",
      "Arigbawonwo",
      "Arikewuyo",
      "Arobi Eye",
      "Attan",
      "Atuko",
      "Ayigboyi",
      "Edu Baale",
      "Edu Sangoyomi",
      "Egando Ailigun",
      "Egando Akinbo",
      "Egando Alagba",
      "Egudu Baale",
      "Egudu Adesi",
      "Egudu Agbogun",
      "Egudu Lele",
      "Eguntedo",
      "Eleru",
      "Erinlr",
      "Ewuoe Ajasa",
      "Ewutagbe",
      "Fagbohun",
      "Faluyu",
      "Gboko Lusada",
      "Gbongbona",
      "Hunsa",
      "Iboro",
      "Idanyin Isaga",
      "Idanyin Mosafeso",
      "Idanyin Okepen",
      "Idanyin Orokogodo",
      "Idayin Petu",
      "Idi Araba",
      "Idi Ope",
      "Idologbo",
      "Idoye",
      "Idoye Aladura",
      "Ifelagba \uFFFD Ijoko",
      "Igabehinadun",
      "Igbala Sango",
      "Igbekotin",
      "Igbele Fagbir",
      "Igbele Tella",
      "Igbesa",
      "Igbo Odo",
      "Igbo Ota",
      "Igere"
    ]
  },
  {
    state: "Ogun",
    lga: "Ado-Odo/Otta",
    postal_codes: [
      "112101"
    ],
    streets: [
      "Abgoju",
      "Abiola",
      "Aboyade",
      "Abule Abudu",
      "Abule Alimi",
      "Abule Egun",
      "Abule Fatorisa",
      "Abule Ijana",
      "Abule Iroko",
      "Abule Ologege",
      "Adalemo",
      "Ado _odo",
      "Afobaje",
      "Agbajowo",
      "Aiflodun Area",
      "Ajambata",
      "Ajegunle",
      "Ajerogun",
      "Ajuwose",
      "Akintole",
      "Akosile",
      "Alagba",
      "Alasia",
      "Araromi",
      "Araromi I",
      "Araromi Ifelodun",
      "Araromi II",
      "Araromi Orita",
      "Arijelowo",
      "Arinko",
      "Asore",
      "Atan Otta",
      "Ayetoro",
      "Balogun",
      "Egbatedo",
      "Ejigbo Baale",
      "Ekoledo",
      "Elemoki",
      "Erin",
      "Eriwo _Ejigbo Titun",
      "Ewupe",
      "Fabgayi",
      "Faluyi",
      "Farm Settlement",
      "Feru",
      "G.R.A",
      "G.R.A Extention",
      "Gateway",
      "Gbodojego",
      "Idesemo",
      "Idiagbon Agonna",
      "Idimu",
      "Idoleyin",
      "Ifedagba Surulere",
      "Ifedara",
      "Ifesowapo",
      "Igbawo",
      "Igbele Tela",
      "Igbogbo",
      "Igi Agbode",
      "Ignele Ajana",
      "Ilo Ifako",
      "Ijaba",
      "Ijako",
      "Ijamido",
      "Ijegemo Seto",
      "Ijofin",
      "Ijoko",
      "Ijoko Titun",
      "Iju Otta",
      "Ilasa",
      "Ilogbo",
      "Iloye I",
      "Ilugbemi",
      "Ilupeju",
      "Ilupeju iloye",
      "Ilupeju Owoye",
      "Ilupeju Temidire",
      "Imupi",
      "Ipamesan/Lereulist",
      "Ire Akari",
      "Irewolede",
      "Irofoko Aparadija",
      "Iropodun Morcas",
      "Isie",
      "Isimu",
      "Isokun",
      "Ita Mosa",
      "Itele",
      "Itori",
      "Iwaya",
      "Iwaye",
      "Iyana Arobieye",
      "Iyauru Titun",
      "Iyedi Titun",
      "Jibowi Isokan",
      "Joju Area Sango",
      "Kajola",
      "Ketere",
      "Keti Ohuyomi",
      "Kogi",
      "Lafenwa",
      "Lemomu",
      "Lesi",
      "Mabaodu",
      "Madojutimi",
      "Mopin",
      "Ntabo",
      "Obere",
      "Odewale",
      "Odun-otun",
      "Ogo Oluwa",
      "Ogun Gbade",
      "Oguntedo",
      "Oke Ola",
      "Oke Ola Otun",
      "Oke Suna",
      "Olainukan",
      "Olokunla",
      "Olorunda",
      "Olorunde Aguna",
      "Olorunkemi",
      "Olorunsogo",
      "Olugbode",
      "Olukoko Pupo",
      "Olunloye Ilufun",
      "Onifade",
      "Onipanu",
      "Onitoki",
      "Ore \uFFFD Ajubde",
      "Orente",
      "Orile Iloye",
      "Oruba",
      "Ose Agbedi",
      "Osimeta",
      "Osuya",
      "Otun",
      "Otunlagba",
      "Oyede",
      "Oyero",
      "Oyewole",
      "Saka",
      "Sekoji",
      "Sokenu",
      "Surulere"
    ]
  },
  {
    state: "Ogun",
    lga: "Ifo",
    postal_codes: [
      "112107"
    ],
    streets: [
      "Aboro",
      "Aboro Town",
      "Adalemo Ope-Ilu",
      "Adiyan",
      "Adubaleja Ojuelegba",
      "Agbado Railway Station",
      "Ago Alagbede",
      "Enilolobo",
      "Folarin Olaore",
      "Ibaragun",
      "Ikuponiyi Afonta",
      "Isaga Town",
      "Isale",
      "Itoki",
      "Kongo",
      "Obafewmi",
      "Oke-Aro",
      "Ope-Ilu",
      "Oredegbe",
      "Ota",
      "Owonikoko",
      "Powerline",
      "Robiyan",
      "Sango"
    ]
  },
  {
    state: "Ogun",
    lga: "Ifo",
    postal_codes: [
      "112104"
    ],
    streets: [
      "Abekoko \uFFFD Ifo Town",
      "Abeloju",
      "Abepaki",
      "Abudu",
      "Abule Ogun",
      "Adegbite",
      "Aderenle Town",
      "Agbegise",
      "Akinhami",
      "Akinside",
      "Alapako Oke",
      "Alapako Sogunje",
      "Alapoti",
      "Araromi Quqters",
      "Asagun",
      "Asani",
      "Awe Akinde",
      "Awe Alapapo",
      "Awe-nla",
      "Ayede",
      "Baamu",
      "Balogun",
      "Bungalo \uFFFD Ifo",
      "Coker Town",
      "Ebiti",
      "Ekundayo",
      "Epoto",
      "Ibgun Oderinlo",
      "Ibogun Akinode",
      "Ibogun Adina",
      "Ibogun Balogun",
      "Ibogun Egbeda",
      "Ibogun Fasina",
      "Ibogun Fayolu",
      "Ibogun Giwa",
      "Ibogun llugboro",
      "Ibogun Odejimi",
      "Ibogun Odeyemi",
      "Ibogun Olaogun",
      "Ibogun Sowunmi",
      "Ibogun Sunlola",
      "Ifote",
      "Igbogun",
      "Iiepa",
      "Inogun Olaoparun",
      "Inogun Osugboye",
      "Jagunna",
      "Janbu",
      "Kajola",
      "Kajola Railway Station",
      "Lerin",
      "Oba Oseni",
      "Obasa",
      "Ojusango Town",
      "Okenla",
      "Olomu",
      "Oloparun",
      "Olorunsogo",
      "Olose",
      "Olowo",
      "Oluomo",
      "Omitoro Balogun",
      "Onihale",
      "Oniyamo",
      "Opo",
      "Orile Ifo Town",
      "Osoba",
      "Ososun",
      "Pakoto",
      "Power line",
      "Saw-Mill",
      "Senokan",
      "Seriki",
      "Sogunle",
      "Solu",
      "Sonde",
      "Soyinka Alaga",
      "Tigbo-Ogun Town"
    ]
  },
  {
    state: "Ogun",
    lga: "Ifo",
    postal_codes: [
      "112105"
    ],
    streets: [
      "Adigboloya",
      "Ishan-Olofin",
      "Mowere Town",
      "Ojoolu Abiodum Town",
      "Ojoolu Abiodun Town",
      "Wanwa",
      "Yakoyo"
    ]
  },
  {
    state: "Ogun",
    lga: "Ijebu East",
    postal_codes: [
      "122102"
    ],
    streets: [
      "Denuren",
      "Ebuite Imobi",
      "Fetedo",
      "Fowoseje",
      "Iba",
      "Ija Gba",
      "Ijebu Ife",
      "Imodi",
      "Itapampa",
      "Itasin",
      "Luwako",
      "Malara",
      "Mofowoku",
      "Oke Mayar",
      "Oke Tonigbo",
      "Oki Aroromi",
      "Oki Ggbode",
      "Okomokun",
      "Taliwo",
      "Tekule",
      "Terelu",
      "Togunsilu",
      "Totoruubesan",
      "Tozsiwotoga",
      "Tutunba"
    ]
  },
  {
    state: "Ogun",
    lga: "Ijebu East",
    postal_codes: [
      "122101"
    ],
    streets: [
      "Abapawa",
      "Ago Ajebe",
      "Ago Alafia",
      "Ago Ikale",
      "Ago Isoko",
      "Ago Oloja",
      "Ajage",
      "Aje Bandele",
      "Ajepodo",
      "Araromi Balogun",
      "Atayo",
      "Bolorunduro",
      "Dopamu",
      "Esure",
      "Ewuren",
      "Idono",
      "Ifodo",
      "Igan Arin",
      "Igan Nla",
      "Iiodo",
      "Ijebu-Imushin",
      "Ikala",
      "Imarere",
      "Imogun",
      "Imuwen",
      "Isire",
      "Itamarun",
      "Itamogiri",
      "Itele",
      "Iwaya",
      "Kojola",
      "Lagun",
      "Lagunjo",
      "Lawiwi",
      "Lumafon",
      "Lumugo Akande",
      "Mafowokun",
      "Odo Aseri",
      "Odolameso",
      "Odomagbo",
      "Odometi",
      "Oke Ogbe",
      "Okenla",
      "Okeyinbo",
      "Onipetesi",
      "Orisombare",
      "Orita Imobi",
      "Temidire"
    ]
  },
  {
    state: "Ogun",
    lga: "Ijebu East",
    postal_codes: [
      "122103"
    ],
    streets: [
      "Ala Camp",
      "Ebidagba",
      "Erigun",
      "Idofe",
      "Igbo Mokun",
      "Igode",
      "Ijebu -Ife",
      "Odoladalepo",
      "Okeliwo",
      "Tajala",
      "Tedesia",
      "Timorowo",
      "Tirosogun"
    ]
  },
  {
    state: "Ogun",
    lga: "Ijebu North East",
    postal_codes: [
      "120102"
    ],
    streets: [
      "Eti Oba",
      "Gbawojo",
      "Hausa Community",
      "Ibada -Ijebu",
      "Ibido",
      "Ibido Okesaga",
      "Idagunke",
      "Idaguren",
      "Idile",
      "Idode",
      "Idomila",
      "Idomowo",
      "Idona",
      "Idoro",
      "Idorunwon",
      "Idosen",
      "Idotun",
      "Ifodo",
      "Igabsa",
      "Igbeba",
      "Igede",
      "Ijari",
      "Iken",
      "Ilefon",
      "Ilese",
      "Ilodu",
      "Ilone",
      "Iloti",
      "Ilumerin",
      "Ilupa",
      "Imafon",
      "Imagbon",
      "Imaka",
      "Imedu",
      "Imewuro",
      "Imomo",
      "Imoro",
      "Imuku",
      "Imuroko",
      "Ipabi",
      "Ipari -Oke",
      "Irawo",
      "Irewon",
      "Isade",
      "Isaki",
      "Isoya",
      "Isoyin",
      "Itamarun",
      "Itawo",
      "Itowo",
      "Iwaye",
      "Iwesi",
      "Iworo",
      "Iyamarun",
      "Iyawe",
      "Latibigun",
      "Leoro -Musum",
      "Lonawa",
      "Muku",
      "Ode Aje",
      "Odesenlu",
      "Odo \uFFFD Aye",
      "Odo Apejegi",
      "Odo Asonyin",
      "Ododeyo",
      "Odogbolu",
      "Odogogo",
      "Odokalaba",
      "Odoladenusi",
      "Odolagaye",
      "Odolayanra",
      "Odole",
      "Odolegan",
      "Odolemere",
      "Odolewu",
      "Odolewunren",
      "Odomulasa",
      "Odopotu",
      "Odoregbe",
      "Odosenbora",
      "Odosengolu",
      "Odosenneiwa",
      "Odosima Degun",
      "Odosinonade",
      "Odotu",
      "Odusubugbowa",
      "Ogbogbo",
      "Ogidi",
      "Ogojore",
      "Oju -Ona",
      "Oke \uFFFD Ako",
      "Oke Beku",
      "Oke Eri",
      "Oke Jagun",
      "Oke Jara",
      "Oke Kegbo -Gbun",
      "Oke Lapenni",
      "Oke Lejo",
      "Oke Lewu",
      "Oke Ola",
      "Okelisa",
      "Okemedu",
      "Okemeji",
      "Okemoyin",
      "Oketi",
      "Okeware",
      "Okeyejo",
      "Omugbawojo",
      "Omutedo",
      "Onirugba",
      "Opanla",
      "Oriwu",
      "Orunwa",
      "Rasonwa",
      "Subugbawa",
      "Tan",
      "Tiradona",
      "Yemoji",
      "Abarika",
      "Agun Bode",
      "Akitipa",
      "Alemafo",
      "Army Barrack",
      "Atagure",
      "Atata",
      "Dela",
      "Egan Otunba",
      "Eganlogi",
      "Egbenolu",
      "Egunsen",
      "Eri -Oburo",
      "Eriji",
      "Eriwu",
      "Erofo",
      "Eruwon",
      "Esuru"
    ]
  },
  {
    state: "Ogun",
    lga: "Ijebu North",
    postal_codes: [
      "120107"
    ],
    streets: [
      "Aajugunle",
      "Aba Abekok",
      "Aba Atala",
      "Aba kaka",
      "Aba Mosemi",
      "Aba Nene",
      "Aba Oke",
      "Aba Panu",
      "Aba Tedu",
      "Aba Togungbe",
      "Abekoko",
      "Agbanje",
      "Aityetutu",
      "Aiyere",
      "Ajalorun",
      "Aje-Bandele",
      "Ako Alasala",
      "Ako Gelete",
      "Ako Oladere",
      "Ako Olojimbo",
      "Ako Onigbagbo",
      "Aladie",
      "Alebiosu",
      "Aledis",
      "Alesinloye",
      "Animasaun",
      "Araromi",
      "Aredi",
      "Badaru",
      "Dako",
      "Dehinsilu",
      "Ebidagba",
      "Ehin Etiri",
      "Elega",
      "Elegun Mesan",
      "Erapo",
      "Eri Oke",
      "Erilobi",
      "Erin Somibare",
      "Erubudo",
      "Esenale",
      "Fifipon",
      "Idarika",
      "Idesan",
      "Idi Ewere",
      "Idi Orombo",
      "Idiomo",
      "Igbodu Oloja",
      "Ilemo",
      "Imobido",
      "Imosu -Nla",
      "Ipakodo",
      "Isanmuro Alelo",
      "Isiye",
      "Itamo",
      "Labagidi",
      "Laboye",
      "Laguntan",
      "Lasan",
      "Latutbu",
      "Legan Onigbagbo",
      "Lokota Orile",
      "Lukoti",
      "Lumasa",
      "Mamu",
      "Masawun",
      "Mobido",
      "Mosimi",
      "Ogunsanya",
      "Oke Eri",
      "Ologundudu",
      "Olojowo",
      "Omi Gbogbongbo",
      "Osuu Budepo",
      "Tako",
      "Talagbe",
      "Tomoloju"
    ]
  },
  {
    state: "Ogun",
    lga: "Ijebu North",
    postal_codes: [
      "120105"
    ],
    streets: [
      "Aba Afon",
      "Aba Alaga",
      "Aba Makoli",
      "Aba Titun",
      "Abaliwo",
      "Abidepe",
      "Abude",
      "Afolabi",
      "Agbowa",
      "Agunboye",
      "Aiyesan Agoke",
      "Aiyesan Gboko",
      "Aiyesna Soyemi",
      "Ajebandele",
      "Ajebo",
      "Ajede Koleti",
      "Ajegunle",
      "Alabameta",
      "Alakiya",
      "Alakosu",
      "Alasodudu",
      "Aparaki Isale",
      "Araromi",
      "Araromi (R.H. S.)",
      "Araromi Balogun",
      "Araromi Liji",
      "Arowontaba Alimi",
      "Balore",
      "Balufon",
      "Basele",
      "Bojowa",
      "Dagbplo",
      "Danloro",
      "Egan Elagbawa",
      "Egbe",
      "Eleiyele",
      "Elewudu",
      "Enigbowa",
      "Eresun",
      "Erilope",
      "Erineke",
      "Eringbala",
      "Erinla",
      "Erinlogun",
      "Erinwodo",
      "Etiale",
      "Etikiji",
      "Falafumu",
      "Feoseje",
      "Feyifitan",
      "Fowosere",
      "Gbedesre",
      "Idi Oparun",
      "Idi-Orogbo",
      "Idiomo",
      "Idofe",
      "Igaran isale",
      "Igaran Oke",
      "Ijbu igbo",
      "Iloren",
      "Imaagbon",
      "Imope",
      "Iyaniwura",
      "Jibowu",
      "Kajola",
      "Kujera",
      "Laosi",
      "Lapekun",
      "Lojota",
      "Lumogede",
      "Moborade",
      "Mosimi Awa",
      "Motokan",
      "Munira",
      "Obisesan",
      "Odeko",
      "Odiolowo",
      "Odo Alamo",
      "Odo Osun",
      "Ogbeluja",
      "Ogunbela",
      "Ogundugbo",
      "Ogunligba",
      "Oke Oliwo",
      "Oke Orowa",
      "Oke-Owa",
      "Oligbo",
      "Olkuwa Oke",
      "Oloba Loke",
      "Olokuta",
      "Olriwo Olotun",
      "Oni Digbolu",
      "Onigbo- Tunije",
      "Orimogunye",
      "Orisunbare",
      "Owode Awa",
      "Pamipola",
      "Patugi",
      "Sebiotimo",
      "Tagbejade",
      "Tagidi",
      "Takemo",
      "Telu Bomi",
      "Timogun",
      "Togunberu",
      "Tokinowo",
      "Towotunsen",
      "Yesufu"
    ]
  },
  {
    state: "Ogun",
    lga: "Ijebu North",
    postal_codes: [
      "120106"
    ],
    streets: [
      "Gbogiri",
      "Gbokutaru",
      "Gboro",
      "Ibakan Isale",
      "Ibakan Oke",
      "Idagbolu",
      "Idi Ewere",
      "Idi-Egun",
      "Idofe",
      "Ikan-Ide",
      "Imosu Daniel",
      "Ipakado",
      "Ipeja",
      "Isiye",
      "Ita Erikekere",
      "Ita-Arapa",
      "Ita-Egba",
      "Italiwo",
      "Iworo",
      "Lagan",
      "Lajao",
      "Lijota",
      "Lokoti",
      "Lugbangidi",
      "Lugbowo",
      "Masawun",
      "Moborode Sanni",
      "Mope",
      "Mosimi",
      "Muren",
      "Odo-Ekerin",
      "Odosenbora",
      "Odosubugbawa",
      "Odoye",
      "Ogun Sanya",
      "Ogundugba",
      "Ohun",
      "Ojobaloke",
      "Oke- Eraye",
      "Oke- Eri",
      "Oke- Odo",
      "Oke- Ogbe",
      "Oke- Oliwo",
      "Oke- Owa",
      "Oke-Efon",
      "Ologunduu",
      "Oloje",
      "Olojowo",
      "Olowa",
      "Olugba",
      "Oluwo _Olotun",
      "Omi Gbogbongbo",
      "Omo Ogunarun",
      "Omu Gbawojo",
      "Oni Dagbolu",
      "Osun Budepo",
      "Owode Agbatioro",
      "Papa Bale",
      "Reseyin",
      "Samore",
      "Sigunsin",
      "Sunbare",
      "Tako",
      "Talagbe",
      "Tekubomi",
      "Tekule Oga",
      "Tijagun",
      "Titlina",
      "Todu",
      "Togedengbe",
      "Tologunduro",
      "Tomoloju",
      "Totunba",
      "Towolo",
      "Towonla",
      "Aba Iiepe",
      "Aba Laiwo",
      "Aba Merin",
      "Abata",
      "Abekoko",
      "Abeku",
      "Abobi",
      "Adaran",
      "Adegba",
      "Adegorusen",
      "Ademowo",
      "Agbowa",
      "Aiyesan",
      "Ajebandele Nugba",
      "Ajere",
      "Ajeregun",
      "Akinlade",
      "Alagunatan",
      "Alakija",
      "Alaporu",
      "Alasodudu",
      "Alesin Loye",
      "Amula",
      "Animasaun",
      "Apoje",
      "Aredi",
      "Ariye",
      "Arowa",
      "Arowasun",
      "Asigidi",
      "Awe",
      "Awori",
      "Baba Egbe",
      "Badaru",
      "Bale",
      "Balogun",
      "Bobale",
      "Dinagbodo",
      "Egan Moro",
      "Egan Saba",
      "Egan-Giwa",
      "Egudugba",
      "Egunango",
      "Eredo",
      "Eredo Siwonku",
      "Eresu",
      "Erigboro",
      "Erikurudu",
      "Eril Somibare",
      "Erilamo",
      "Eriloke",
      "Erubodo",
      "Etikiriji",
      "Etitiale",
      "Eyin-Erejun",
      "Eyinobo",
      "Eyioke"
    ]
  },
  {
    state: "Ogun",
    lga: "Ijebu Ode",
    postal_codes: [
      "120101"
    ],
    streets: [
      "Abapawa",
      "Agbowa",
      "Agoro",
      "Akata",
      "Asenba",
      "Atakobo",
      "Atiba",
      "Egba",
      "Ereji",
      "Erigo",
      "Erinlu",
      "Esuru",
      "Gbawojo",
      "Idi Mmango",
      "Idona",
      "Ifido",
      "Iganke",
      "Igara",
      "Igasa Odo",
      "Igbeba",
      "Igbogun",
      "Igbokutu",
      "Iillses",
      "Ijebu -Ode",
      "Ikangba",
      "Ikoto",
      "Ilone",
      "Iloti",
      "Imagbonlmegun",
      "Imodi",
      "Imosan",
      "Imowe",
      "Imowo",
      "Iperin",
      "Irawon",
      "Isade",
      "Isiwo",
      "Itabu",
      "Itamarun",
      "Iwesi",
      "Lapara",
      "Latugun",
      "Maraika",
      "Mobalufon",
      "Odo \uFFFD Ajatun",
      "Odo \uFFFD Ladenusi",
      "Odo -Deyo Isiwo",
      "Odo Epo",
      "Odo Lataye",
      "Odo- Akata",
      "Odoaiye",
      "Odokobiara",
      "Odolayanra",
      "Odolewu",
      "Odomolasa",
      "Odonoko",
      "Odosengbu Ajano",
      "Odosenlu",
      "Oke \uFFFD Owe",
      "Oke -Oke",
      "Oke Eri",
      "Oke Lifete",
      "Okemoyin",
      "Omidudu",
      "Omodo",
      "Onala -Odoasonyin",
      "Ososa"
    ]
  },
  {
    state: "Ogun",
    lga: "Ikenne",
    postal_codes: [
      "121103"
    ],
    streets: [
      "Dumez Staff",
      "Idarika",
      "Idenna",
      "Iditun",
      "Ikenne",
      "Ilishan",
      "Iperu",
      "Irepodun",
      "Irolu",
      "Ogere"
    ]
  },
  {
    state: "Ogun",
    lga: "Imeko-Afon",
    postal_codes: [
      "111104"
    ],
    streets: [
      "Ilegbe",
      "Ilese",
      "Ilubo",
      "Imule",
      "Iropo",
      "Ita Egbe",
      "Ita ige",
      "Kajola",
      "Koko",
      "Lukosi",
      "Mede",
      "Modoga",
      "Mogbara",
      "Ogosa",
      "Oju-Igo",
      "Oke Eye",
      "Oke Iwo",
      "Oke Ojomo",
      "Okere",
      "Onibgedu",
      "Orisada-Eyo",
      "Osooro",
      "Osoro",
      "Owotedo",
      "Saaraa",
      "Wasimi-Korodu",
      "Aferiku",
      "Afuye",
      "Ajegunle-Twon",
      "Ajelande",
      "Akojapa",
      "Akopin",
      "Alari",
      "Araromi",
      "Asipa",
      "Atan-Otta",
      "Ayetoro",
      "Bantepa",
      "Idiroko",
      "Idoforo",
      "Idologun -Araromi",
      "Idomogun",
      "Ifeyintedo",
      "Iganmi",
      "Igbo Egun",
      "Igbo-Atan",
      "Igbodo",
      "Igborddo",
      "Igboso",
      "Ihunbo",
      "Iledu"
    ]
  },
  {
    state: "Ogun",
    lga: "Imeko-Afon",
    postal_codes: [
      "111107"
    ],
    streets: [
      "Abojupa",
      "Abule Baba-Kerere",
      "Abule Iboro",
      "Abule Idogun",
      "Abule Olupe",
      "Adanmaye",
      "Adegolu",
      "Adimarum",
      "Afame",
      "Afannji -Oke",
      "Afon",
      "Agada",
      "Aganmaden",
      "Aganmathen",
      "Agbenodo",
      "Agbogbe",
      "Agbojedo",
      "Agoegun",
      "Agosasa",
      "Aholome",
      "Ahovo",
      "Ajana",
      "Ajekora",
      "Akere",
      "Alagangan",
      "Alagba Gba",
      "Alagban",
      "Alagbomejo",
      "Anagunji",
      "Apata",
      "Araromi",
      "Araromi Onfo",
      "Arogo",
      "Aruwa Aboloko",
      "Aseko",
      "Asere",
      "Asipa",
      "Atapele",
      "Atupa",
      "Aworo",
      "Ayedire",
      "Bejeri",
      "Bilafon",
      "Bode -Ashe",
      "Daramola",
      "Elemo jogga",
      "Falegbe",
      "Fanji Whegbe",
      "Gbadata",
      "Gbegodo",
      "Gbodojego",
      "Gbonje",
      "Ibadan",
      "Ibetefui",
      "Idabata",
      "Idaoka",
      "Idaoku",
      "Idaro",
      "Idetefin",
      "Idijoriidiku",
      "Idimarun",
      "Idofa",
      "Idolirosa",
      "Idomafe",
      "Idopetu",
      "Idosa",
      "Idosemo Village",
      "Igada",
      "Iganun",
      "Igate",
      "Igbao",
      "Igbeko-Akapo",
      "Igbekon",
      "Igbo-Irin",
      "Igesu",
      "Ighodoroju",
      "Igu",
      "Igudafin",
      "Igude",
      "Igun",
      "Igunnu",
      "Igunu",
      "Ijofin Town",
      "Ilara",
      "Ilero",
      "Ileshi- Isale",
      "Ileshi-Oke",
      "Ilewe",
      "Ilotin",
      "Ilufe",
      "Ilusi",
      "Imeko",
      "Imeri",
      "Inuka",
      "Inuya",
      "Ipinle-Aga",
      "Ipinle-Otho",
      "Ipokia"
    ]
  },
  {
    state: "Ogun",
    lga: "Imeko-Afon",
    postal_codes: [
      "111103"
    ],
    streets: [
      "Ishaka",
      "Isii",
      "Isuku",
      "Ita Agboyinu",
      "Iwoye",
      "Iwuka",
      "Iwuka Gbodo",
      "Iyesi",
      "Izigi",
      "Jihome",
      "Kajola",
      "Kate Seje",
      "Keguta",
      "Kobejo",
      "Kogo",
      "Koriwi",
      "Kosomi",
      "Mafor",
      "Magunta",
      "Matale",
      "Maun Isale",
      "Maun Oke",
      "Maunseje",
      "Modo",
      "Moriwo",
      "Mosifa",
      "Obada",
      "Obalaja-Isale",
      "Obaningbe Oke",
      "Obolo",
      "Odan Ijaye",
      "Odan Ipopo",
      "Odofin Folashade",
      "Ojubu-Alade",
      "Okere",
      "Okuta",
      "Ologede",
      "Oloruntedo",
      "Onimowo",
      "Oniro",
      "Orisade",
      "Osibadan-Isale",
      "Osibadan-Oke",
      "Owode-Idi-Ayin",
      "Pao",
      "Sakome",
      "Seje",
      "Soka",
      "Soke Topota",
      "Tapa",
      "Tobolo",
      "Togbowa",
      "Tongeji",
      "Tube Poye",
      "Tube-Twon",
      "Vahe-Ajanukome",
      "Vahwe Tafa",
      "Vawhe -Pevi",
      "Vawhe-Hundo",
      "Vawhe-Tukuru",
      "Vitapa",
      "Whekan",
      "Wheke",
      "Zekanme"
    ]
  },
  {
    state: "Ogun",
    lga: "Odeda",
    postal_codes: [
      "110123"
    ],
    streets: [
      "Abakuyamo",
      "Akia",
      "Alagbagba",
      "Amini Awo",
      "Araromi",
      "Baba- Pupa",
      "Balogun \uFFFD Ilawo",
      "Elegunmefa",
      "Ijemo -Fadipe",
      "Ikija",
      "Itesi Lijigun",
      "Itoku",
      "Lersin \uFFFD Olorode",
      "Ntoji",
      "Odebo",
      "Ogundipe",
      "Ojebiyi",
      "Ola",
      "Owu"
    ]
  },
  {
    state: "Ogun",
    lga: "Odeda",
    postal_codes: [
      "110124"
    ],
    streets: [
      "Abidogun",
      "Adao",
      "Agurodo",
      "Ajilete",
      "Alabata",
      "Baka",
      "Balekan",
      "Court",
      "Egbeda",
      "Erinle",
      "Fagbohun",
      "Famii",
      "Imala",
      "Oba",
      "Odunbaku",
      "omitogun",
      "Oota",
      "Seriki",
      "Tejoun"
    ]
  },
  {
    state: "Ogun",
    lga: "Odeda",
    postal_codes: [
      "110111"
    ],
    streets: [
      "Adedapo",
      "Adewusi",
      "Ajagbe",
      "Ajobo",
      "Akonko",
      "Alaghaa",
      "Daodu",
      "Efon",
      "Fadipe",
      "Ilugun",
      "Kila",
      "Kugba",
      "Ladipo",
      "Oguntolu",
      "Okiriojule",
      "Olofin",
      "Olokemeji",
      "Olokun",
      "Olowo",
      "Onireke",
      "Oniyanrin",
      "Yisa"
    ]
  },
  {
    state: "Ogun",
    lga: "Odeda",
    postal_codes: [
      "110120"
    ],
    streets: [
      "Aderupoko",
      "Aganrere",
      "Anifamu",
      "Apena Kemta",
      "Araomi",
      "Awowo",
      "Balogun",
      "bantun",
      "Edila",
      "Emulu",
      "Ese Oke",
      "Iyanbu",
      "Kebo",
      "Keere",
      "Lalemi",
      "Ntoji",
      "Odelaitan",
      "Ogunda",
      "Olori",
      "Papa \uFFFD Oja",
      "Segile",
      "Yakoyo"
    ]
  },
  {
    state: "Ogun",
    lga: "Odeda",
    postal_codes: [
      "110121"
    ],
    streets: [
      "Aaya",
      "Akingbade",
      "Anigilaje",
      "Apena",
      "Aregbe",
      "Eleweran",
      "Ijebu",
      "Iligun",
      "Ilupapu \uFFFD Alagbede",
      "Iyanbu",
      "Kangudu",
      "Lakiri",
      "Legua",
      "Leso",
      "Morekete",
      "Obaasa",
      "Obantoko",
      "Olubo",
      "Sobeyi",
      "Tirinmi"
    ]
  },
  {
    state: "Ogun",
    lga: "Odeda",
    postal_codes: [
      "110125"
    ],
    streets: [
      "Adebori",
      "Ajuba",
      "Apojola",
      "Arikola",
      "Ariwo",
      "Asipa",
      "Ayoyo",
      "Bonuola",
      "Idi Emi",
      "Ihokoko",
      "Ijape",
      "Luhani",
      "Obete",
      "Odo \uFFFD Erin",
      "Ogunmola",
      "Okedi",
      "Orile Abaaka",
      "Oyan Dam",
      "Sikiru"
    ]
  },
  {
    state: "Ogun",
    lga: "Odeda",
    postal_codes: [
      "110109"
    ],
    streets: [
      "Agboke",
      "Akogun",
      "Alayin",
      "Anipupo",
      "Arege",
      "Eweje",
      "Idi -Obi",
      "Ilagbe",
      "Ile \uFFFD Olu",
      "Itoko Elemide",
      "Lugbose",
      "Makuleri",
      "Oboskoto",
      "Odeda",
      "Ogboye",
      "Ogeleje",
      "Ogunbayo",
      "Oluga",
      "Olugbo",
      "Rogun Rogun",
      "Sokan"
    ]
  },
  {
    state: "Ogun",
    lga: "Odeda",
    postal_codes: [
      "110122"
    ],
    streets: [
      "Agbe",
      "Baagbon",
      "Bangboye",
      "Ego",
      "Fagbemi",
      "Ikija",
      "Ipora Oga",
      "Kereku",
      "Kesinro",
      "Ladojo",
      "Loosi",
      "Obo_ogunsola",
      "Oju -Ogun",
      "Olodo",
      "Olori",
      "Oluwa Kessi",
      "Otere Ogunkola"
    ]
  },
  {
    state: "Ogun",
    lga: "Odeda",
    postal_codes: [
      "110110"
    ],
    streets: [
      "Adako",
      "Adebori",
      "Ajaro",
      "Amoje",
      "Asipa",
      "Fadage",
      "Gbotikale",
      "Idi Emi",
      "Ijo Agbe",
      "Ilawo",
      "Isope",
      "Kajola",
      "Lemo",
      "Mawuko",
      "Obe",
      "Olajogun",
      "Onigbogbo",
      "Oniyanrin",
      "Opeji"
    ]
  },
  {
    state: "Ogun",
    lga: "Odeda",
    postal_codes: [
      "110119"
    ],
    streets: [
      "Ajan",
      "Alabata Solotan",
      "Apakila",
      "Apena",
      "Are",
      "Atepa",
      "Camp",
      "Egunre",
      "Idera",
      "Idi Aka",
      "Iporo Pooopla",
      "Isolu",
      "Itoko Ajegunle",
      "Iwo Ali",
      "Jagun Akinfenwa",
      "Odogba",
      "Ogboja",
      "Osiele",
      "Owe",
      "Tesi Ajegunle"
    ]
  },
  {
    state: "Ogun",
    lga: "Odogbolu",
    postal_codes: [
      "120104"
    ],
    streets: [
      "Adofe",
      "Aiyepe",
      "Araromi",
      "Eyinwa",
      "Ijesa Ijebu",
      "Isaye",
      "Itamerin",
      "Moloko",
      "Odogbolu",
      "Ogoji",
      "Ogudu",
      "Okunowa",
      "Omju Warun",
      "Owoyade"
    ]
  },
  {
    state: "Ogun",
    lga: "Odogbolu",
    postal_codes: [
      "120103"
    ],
    streets: [
      "Imagbon",
      "Imaka",
      "Imaweje",
      "Imodi ijasi",
      "Imodi Ijebu",
      "Imoro",
      "Imoru",
      "Imosan",
      "Iperin",
      "Irete",
      "Isanyin ogbo",
      "Ita  Epo",
      "Itanrin",
      "Ite Merin",
      "Jobore",
      "Larowo Ogbo",
      "Latotun",
      "Maraika",
      "Moloko",
      "Odo Agameji",
      "Odo Alumapebi",
      "Odo Epo",
      "Odo Oba",
      "Odo Sikanwa",
      "Odoja",
      "Odoragba",
      "Odosenlu",
      "Ogbo",
      "Oke Lamuren",
      "Oke Orundun",
      "Omu",
      "Ososa",
      "Shibadewa",
      "Ababa",
      "Abapawa",
      "Abatiwa",
      "Adofe",
      "Agoro",
      "Aiyepe",
      "Akio",
      "Ala",
      "Ebute Odo",
      "Egb-Imosu",
      "Egbe",
      "Emuren",
      "Erinlu",
      "Eriwe",
      "Eyinwa",
      "Ibefun",
      "Ibido",
      "Ibido Omu",
      "Idido Ogbo",
      "Idiru",
      "Idotun",
      "Idowa",
      "Iganke",
      "Igbile",
      "Igbomowo",
      "Ijagun",
      "Ijele",
      "Ijesa -Ijebu",
      "Ikangba",
      "Ikise",
      "Ikoto",
      "Ikoto -Ogbo",
      "Ilado",
      "Ilado ogbo",
      "Ilawe Ogbo"
    ]
  },
  {
    state: "Ogun",
    lga: "Ogun Waterside",
    postal_codes: [
      "122104"
    ],
    streets: [
      "Abigi",
      "Agbede",
      "Agbure",
      "Agerige",
      "Agilla",
      "Agodo",
      "Aiyede",
      "Aiyesan",
      "Ajegunle",
      "Apata",
      "Araromi Odo",
      "Araromi Oke",
      "Arokola",
      "Ayetunmara",
      "Bolorun Duro",
      "Efire",
      "Gbagi Market",
      "Ibide",
      "Ibu",
      "Igbafo",
      "Ijebu",
      "Ilusin",
      "Isekun",
      "Ita Ogun",
      "Ita Out",
      "Itabaiye Itatufolu",
      "Italugade",
      "Itebu",
      "Kesumeta",
      "Leren",
      "Logbosere",
      "Logede",
      "Lokula",
      "Lomiro",
      "Lukugbe",
      "Makun",
      "Moba",
      "Oka",
      "Okakota",
      "Ologbu",
      "Oruiye",
      "Ranger",
      "Sunbare",
      "Tagbu Nrin",
      "Tayoku",
      "Tibada",
      "Tigara",
      "Tilagbe",
      "Toga",
      "Togunren",
      "Toso",
      "Urhobo",
      "Yemoje",
      "Zion"
    ]
  },
  {
    state: "Ogun",
    lga: "Ogun Waterside",
    postal_codes: [
      "122107"
    ],
    streets: [
      "Iteju Elero",
      "Lofoluwa",
      "Logbosere",
      "Momiro",
      "More",
      "Okebi",
      "Ajegunle",
      "Araromi",
      "Araromi Obu",
      "Arijan",
      "Ayede",
      "Ayila",
      "Batedo",
      "Edunola Igodankuda",
      "Gbaragada Ibu",
      "Idobilayo",
      "Igbo Ala",
      "Ijako",
      "Ijebu Manuwa",
      "Ipakemore"
    ]
  },
  {
    state: "Ogun",
    lga: "Ogun Waterside",
    postal_codes: [
      "122106"
    ],
    streets: [
      "Ajelanwa",
      "Alo",
      "Demolu",
      "Ebute Oni",
      "Idata Akila",
      "Igele",
      "Imeki",
      "Itomosafeso",
      "Iwopin",
      "Lumuganran",
      "Molofe",
      "Molopope",
      "Ologbun Orita Omo",
      "Olojumeta",
      "Oni Shalu",
      "Oribu",
      "Oriegbe",
      "Oriyanrin",
      "Sumoge"
    ]
  },
  {
    state: "Ogun",
    lga: "Ogun Waterside",
    postal_codes: [
      "122105"
    ],
    streets: [
      "Aba J.K",
      "Aba Olori",
      "Abusoro",
      "Agbala Irokun",
      "Ago Ariye",
      "Ajimo",
      "Akede II",
      "Awodikora Iganla",
      "Awodikora Osa",
      "Awodikora Seafu",
      "Eba Igboedu",
      "Ebute Okun",
      "Ibodu",
      "Igbo Edun",
      "Irokun",
      "Ito Aro",
      "Itomowa-I Tolabase",
      "Liyewu",
      "Makun Omi",
      "Mofere",
      "Moha",
      "Mosefejo",
      "Obimilehin",
      "Ode Omi",
      "Okun Akede",
      "Okun Awodikora",
      "Okun Elufon",
      "Okun Igbosere",
      "Okun Ilete",
      "Olokun Olosumeta"
    ]
  },
  {
    state: "Ogun",
    lga: "Remo North",
    postal_codes: [
      "121104"
    ],
    streets: [
      "Aba James",
      "Adegbolu",
      "Adeyoruna",
      "Afofu",
      "Agbala",
      "Aja Gba",
      "Ajade",
      "Ajana",
      "Ajanaku",
      "Ajayi",
      "Ajayi Egba",
      "Ajegunle",
      "Akabiti",
      "Akaka",
      "Akofa",
      "Alafoh",
      "Alamure",
      "Alara",
      "Alebiosu",
      "Alegbo",
      "Aro",
      "Arukuyan",
      "Asanre",
      "Asiru",
      "Asonre",
      "Atoba",
      "Bada",
      "Baiyede",
      "Balogun",
      "Bamigbopa",
      "Banmu",
      "Bata",
      "Dawara",
      "Eboda",
      "Ebugan",
      "Egua",
      "Egundebi",
      "Egunfoye",
      "Ekuku",
      "Eleruja",
      "Eluju",
      "Ewo",
      "Fayemi",
      "Gbasemo",
      "Gbolujo",
      "Gboyegsa",
      "Giwa",
      "Gomina",
      "Idi Osan",
      "Igbore Ajanaku",
      "Ige",
      "Ilara",
      "Imagbo",
      "Imo",
      "Ipara",
      "Iraye",
      "Iresi",
      "Isan _Araromi",
      "Isara",
      "Itakete",
      "Itoku Oloruntedo",
      "Iya Orisa",
      "Jagun",
      "John-Egbedele",
      "Jowoje",
      "Jowoje -Nla",
      "Kajola",
      "Kayero",
      "Koko",
      "Kokoro",
      "Kura",
      "Ladunke",
      "Lagbana",
      "Lapeni",
      "Layungbo",
      "Lere",
      "Lokuta",
      "Lokuta Nla",
      "Loluta",
      "Mope",
      "Oba",
      "Ode Remo",
      "Odo Nla",
      "Odofin",
      "Odokekere",
      "Ogedengbe",
      "Ogunbi",
      "Ogunbodo",
      "Ogunleye",
      "Ogunmuyiwa",
      "Ogunsina",
      "Ogunti",
      "Ojikoredun",
      "Oke \uFFFD Delokun",
      "Oke Eri",
      "Ologuro",
      "Oloro",
      "Oluwo",
      "Ori Egaun",
      "Ori Eta",
      "Orile Oke",
      "Ososile",
      "Otete",
      "Oyedele",
      "Peteku \uFFFD Awowo",
      "Peteku Sokabi",
      "Petekun Darawa",
      "Piti",
      "Sapade",
      "Sasawo",
      "Shofidipe",
      "Silalu",
      "Singuru",
      "Sisalu",
      "Sisawo",
      "Sobowale -Oba",
      "Sodipe",
      "Sodipe II",
      "Sofidipe",
      "Sofolabo",
      "Soka",
      "Sokabi",
      "Sokita",
      "Sontere",
      "Sore",
      "Sotayo",
      "Sotobi",
      "Sotunbe",
      "Tesi"
    ]
  },
  {
    state: "Ogun",
    lga: "Sagamu",
    postal_codes: [
      "121102"
    ],
    streets: [
      "Ajeregn",
      "Ewo Oliwo",
      "Ewu -Lemo",
      "Ewu Dihomey",
      "Gbaga",
      "Gunsemade",
      "Lemo",
      "Ode -Lemo"
    ]
  },
  {
    state: "Ogun",
    lga: "Sagamu",
    postal_codes: [
      "121101"
    ],
    streets: [
      "Ijoko",
      "Ijokun",
      "Ilara",
      "Ilesun",
      "Imagbon",
      "Imogun",
      "Imoro",
      "Imusin",
      "Imute",
      "Ipa",
      "Iraye",
      "Isaga",
      "Ita Arogun",
      "Ita Sanni",
      "Itailein",
      "Itamerin",
      "Iwelepe",
      "Jabulu",
      "Kanuyi",
      "Kayoju",
      "Kereru",
      "Koe-imaso",
      "Kojola",
      "Kujore",
      "Ladegbuwa",
      "Ladesura",
      "Ladi",
      "Latoro",
      "Lenuwa",
      "Likosi",
      "Lisa",
      "Losi",
      "Loyo",
      "Makun",
      "Mayungbo",
      "Mede",
      "Memigba",
      "Molakori",
      "Molatu",
      "Moro",
      "Mosimi",
      "Negbuwa",
      "Ode Kesiro",
      "Odogboro",
      "Odojobe",
      "Odu Gboro",
      "Oduyamo",
      "Ogijo",
      "Ogundipe",
      "Ogunlogun",
      "Ogunmogbo",
      "Ok Esalu",
      "Oke Agbala",
      "Oke Ariko",
      "Oke Ate Fumuyiwa",
      "Oke-Odo",
      "Okelupa",
      "Okerala Apena",
      "Okerere Itamerin",
      "Oko Oba",
      "Oko Ojugbo",
      "Okoe Imaso",
      "Okoto Ajegunle",
      "Ologbun",
      "Olojaolokiti",
      "Olowojobi",
      "Onimale",
      "Onisope",
      "Ori Okuta",
      "Orile Ado",
      "Orita Atoyo",
      "Orita odo",
      "Osile",
      "Oso",
      "Osopo",
      "Ososo",
      "Ota",
      "Otuyelu",
      "Out \uFFFD Bakoga",
      "Oyegbami",
      "Oyeleke",
      "Pofuwa",
      "Radelu",
      "Ranadu",
      "Rasupi",
      "Ritamerin",
      "Rofo Agbele",
      "Simawa",
      "Sogbadun",
      "Somisire",
      "Soso",
      "Sotubo",
      "Sowo",
      "Aberebi",
      "Agabala",
      "Agbagbonyin",
      "Agbere Sowo",
      "Agbonmagbe",
      "Agbowo",
      "Agbowu",
      "Aguntoye",
      "Aiyetoro",
      "Ajebandele",
      "Ajebo",
      "Ajegunle",
      "Ajeregun",
      "Ajiyan",
      "Akarigbo",
      "Alagbe",
      "Alase Araromi",
      "Alupape",
      "Amiteku",
      "Apara",
      "Apele Suberu",
      "Araromi",
      "Arigbabu",
      "Arobo",
      "Aroyi Ajegunle",
      "Asipa",
      "Balugun",
      "Dakole",
      "Dodfin",
      "Ebinpejo",
      "Edina",
      "Elepetu",
      "Emure",
      "Ereku",
      "Erin Igbo",
      "Erinle",
      "Eriyo Ga",
      "Ewa Oluwa",
      "Ewa Solaja",
      "Ewu Ajeinfunja",
      "Ewu Ena",
      "Ewu Ode",
      "Ewu Ogun",
      "Ewu Oloja",
      "Ewu Olopo",
      "Eyin Odan",
      "Eyita",
      "Fajege",
      "Fakale",
      "Gbadamo",
      "Gbaga",
      "Gbara",
      "Gbasepo",
      "Gbomo",
      "Ibelefun",
      "Iboriade",
      "Igbafa",
      "Igbogbo",
      "Igboke",
      "Igbololo",
      "Igbosoro",
      "Igode",
      "Ijagun",
      "Ijemo"
    ]
  },
  {
    state: "Ondo",
    lga: "Ose",
    postal_codes: [
      "341116"
    ],
    streets: [
      "Anade",
      "Araromi",
      "Atiba",
      "Igbodu",
      "Iwoye",
      "Jaipe",
      "Ohin",
      "Ugbetere",
      "Ugboka"
    ]
  },
  {
    state: "Ondo",
    lga: "Ose",
    postal_codes: [
      "341118"
    ],
    streets: [
      "Ugboke Ikare"
    ]
  },
  {
    state: "Ondo",
    lga: "Ose",
    postal_codes: [
      "341115"
    ],
    streets: [
      "Ago Alamasi",
      "Baale Village",
      "Igbo Otagbe",
      "Igbogburu",
      "Kajola",
      "Kekeri",
      "Odoro",
      "Ofunrun",
      "Ogege Camp",
      "Okikanmi",
      "Olagbe",
      "Omi Adun",
      "Omireke",
      "Osan Daji Camp",
      "Otagboosa",
      "Otalere",
      "Otaloro",
      "Sekere",
      "Soleh Boneh"
    ]
  },
  {
    state: "Ondo",
    lga: "Ose",
    postal_codes: [
      "341114"
    ],
    streets: [
      "Ago",
      "Ago Egbira",
      "Ago Erukuyeye",
      "Ago Raji",
      "Aherebe",
      "Kekeri",
      "Ogege Camp",
      "Okin Kanmi",
      "Olageke Camp",
      "Ota Igbeera"
    ]
  },
  {
    state: "Ondo",
    lga: "Ose",
    postal_codes: [
      "341109"
    ],
    streets: [
      "Abusoro",
      "Ago A1sabare",
      "Agric Settlement",
      "Arepa",
      "Elegbeka",
      "Iju Agborin",
      "Okitiofa",
      "Omi Alafia",
      "Ori-Ohin",
      "Oruju",
      "Ugbo Oke",
      "Ugbonia"
    ]
  },
  {
    state: "Ondo",
    lga: "Ose",
    postal_codes: [
      "341112"
    ],
    streets: [
      "Akori",
      "Amian",
      "Apokorobi",
      "Eze",
      "Ezeje II",
      "Itutuwa",
      "Odibiade I& II",
      "Odikahor",
      "Tode Camp",
      "Tutu Kuru",
      "Ugbogoro"
    ]
  },
  {
    state: "Ondo",
    lga: "Ose",
    postal_codes: [
      "341110"
    ],
    streets: [
      "Araromi",
      "Ikaro",
      "Odotori",
      "Uguru",
      "Ulema"
    ]
  },
  {
    state: "Ondo",
    lga: "Ose",
    postal_codes: [
      "341117"
    ],
    streets: [
      "Kajola",
      "Okeloro"
    ]
  },
  {
    state: "Ondo",
    lga: "Ose",
    postal_codes: [
      "341111"
    ],
    streets: [
      "Ago Aruwajoye",
      "Ago Ikare",
      "Ago Oyinbo",
      "Ago-Owadana",
      "Akemiri Camps",
      "Eleninla",
      "Omiobi",
      "Tebe",
      "Ugbooke Ikare"
    ]
  },
  {
    state: "Ondo",
    lga: "Ose",
    postal_codes: [
      "341113"
    ],
    streets: [
      "Abuja Mile-2 Camp & 4 Camp",
      "Ago Omoba",
      "Aminu Camp",
      "Apololo",
      "Ariyan Mile",
      "Mokoko",
      "Ogbese Falodun",
      "Oluse Camp",
      "Omolege",
      "Omonuogbe Camp",
      "Omosule",
      "Ute"
    ]
  },
  {
    state: "Ondo",
    lga: "Ose",
    postal_codes: [
      "341119"
    ],
    streets: [
      "Arijonpeye",
      "Aso-Finch",
      "Ero",
      "Owajalaye",
      "Sanusi"
    ]
  },
  {
    state: "Ondo",
    lga: "Akoko Northwest/Northeast",
    postal_codes: [
      "342105"
    ],
    streets: [
      "Ajowa",
      "Eriti",
      "Gedegede",
      "Igasi",
      "Oge",
      "Oyin"
    ]
  },
  {
    state: "Ondo",
    lga: "Akoko Northwest/Northeast",
    postal_codes: [
      "342102"
    ],
    streets: [
      "Arigidi",
      "Iye"
    ]
  },
  {
    state: "Ondo",
    lga: "Akoko Northwest/Northeast",
    postal_codes: [
      "342101"
    ],
    streets: [
      "Ikare",
      "Ugbe"
    ]
  },
  {
    state: "Ondo",
    lga: "Akoko Northwest/Northeast",
    postal_codes: [
      "342103"
    ],
    streets: [
      "Ese",
      "Igbooji",
      "Irun",
      "Italeto",
      "Kajola Camp",
      "Ogbagi",
      "Ojeka",
      "Surulere"
    ]
  },
  {
    state: "Ondo",
    lga: "Akoko Northwest/Northeast",
    postal_codes: [
      "342104"
    ],
    streets: [
      "Afa",
      "Afin",
      "Aje",
      "Ase",
      "Erusu",
      "Ibaram",
      "Ido",
      "Ikaram",
      "Iyani",
      "Oke-Agbe",
      "Oye",
      "Oyin"
    ]
  },
  {
    state: "Ondo",
    lga: "Akoko SouthEast/SouthWest",
    postal_codes: [
      "342111"
    ],
    streets: [
      "Akunagba -Akoko",
      "Etroro"
    ]
  },
  {
    state: "Ondo",
    lga: "Akoko SouthEast/SouthWest",
    postal_codes: [
      "342106"
    ],
    streets: [
      "Akunnu",
      "Auga",
      "Iboropa",
      "Ikakumo",
      "Ise"
    ]
  },
  {
    state: "Ondo",
    lga: "Akoko SouthEast/SouthWest",
    postal_codes: [
      "342108"
    ],
    streets: [
      "Epinmi-Akoko"
    ]
  },
  {
    state: "Ondo",
    lga: "Akoko SouthEast/SouthWest",
    postal_codes: [
      "342115"
    ],
    streets: [
      "Ayegunle",
      "Ikun-Akoko"
    ]
  },
  {
    state: "Ondo",
    lga: "Akoko SouthEast/SouthWest",
    postal_codes: [
      "342109"
    ],
    streets: [
      "Isua-Akoko"
    ]
  },
  {
    state: "Ondo",
    lga: "Akoko SouthEast/SouthWest",
    postal_codes: [
      "342116"
    ],
    streets: [
      "Ago Ajayi",
      "Ago Ojo",
      "Ago Oka",
      "Ose-Oba"
    ]
  },
  {
    state: "Ondo",
    lga: "Akoko SouthEast/SouthWest",
    postal_codes: [
      "342107"
    ],
    streets: [
      "Alegunle",
      "Iwaro",
      "Oka-Akoko"
    ]
  },
  {
    state: "Ondo",
    lga: "Akoko SouthEast/SouthWest",
    postal_codes: [
      "342113"
    ],
    streets: [
      "Sosan-Akoko"
    ]
  },
  {
    state: "Ondo",
    lga: "Ese Ondo",
    postal_codes: [
      "352107"
    ],
    streets: [
      "Abedingo",
      "Abere",
      "Adanu-Gbini",
      "Adoloseimo I",
      "Adoloseimo IV",
      "Adoloseimo V",
      "Agadagba Obon",
      "Agbedigbalan",
      "Ainromozion",
      "Ajapa Community",
      "Akonkotughu",
      "Akpata",
      "Amalaita Zion",
      "Amatibo Zion",
      "Asenebuboghoana Zion",
      "Ashingbene",
      "Asigborodo",
      "Bobougbini Okegbini",
      "Bolowoghu Community",
      "Community",
      "Dababulebu",
      "Dababulebu Zion",
      "Damugbene",
      "Dedobogha-Zion",
      "Dibigbini",
      "Ebibotei Zion",
      "Ebiwegboni",
      "Egbeghebini",
      "Fiyebrasinitei",
      "Gbarangbini",
      "Gbiniweigbin",
      "Igaligangbo",
      "Iganbo",
      "Ijoujou Kubu",
      "Ipiteikiri",
      "Itaita Igbin",
      "Itebuagbini",
      "Itekungbin",
      "Jabegbini",
      "Janegbini",
      "Jeribeni",
      "Karagbini",
      "Karigbin",
      "Keribeni",
      "Kokotoru",
      "Latalie",
      "Lupougbo",
      "Mobiremigbini",
      "New Ajapa",
      "Oboroghini Amelica",
      "Ogbnogologbini",
      "Ogidigba I",
      "Ogidigba II",
      "Ogokiri Zion",
      "Okaminiwei",
      "Okegbini",
      "Okorobobigbini",
      "Opuba Community",
      "Opugbini",
      "Osaki",
      "Otuwokubu",
      "Pankuno",
      "Pelebosou",
      "Pinaama Zion",
      "Pubalebu",
      "Pububogho Zion",
      "Pubulebu",
      "S.K. Zionimi",
      "Tamalaubotei Zion",
      "Temesokogbini",
      "Tolu-Kiribo",
      "Tuwegbini",
      "Ugbobeimo",
      "Upe Community",
      "Urousoama",
      "Uyakumogbini",
      "Wotimigbinin",
      "Zion"
    ]
  },
  {
    state: "Ondo",
    lga: "Ese Ondo",
    postal_codes: [
      "352109"
    ],
    streets: [
      "Adoloseimo II",
      "Adoloseimo III",
      "Adumu-Uba",
      "Agbedigbaran",
      "Aserejugbini",
      "Biagbini",
      "Gboinbo",
      "Itaita",
      "Kurukurugbini",
      "Lalatie",
      "Ogidigba",
      "Okorobobi",
      "Pankumo",
      "Ugbobeimo"
    ]
  },
  {
    state: "Ondo",
    lga: "Ese Ondo",
    postal_codes: [
      "352114"
    ],
    streets: [
      "Obadiah Camp",
      "Obakaako",
      "Obasemo (Oberemo)",
      "Ofineme",
      "Oginiji",
      "Okorogbhene",
      "Omi Pupuru",
      "Omisesi",
      "Pateko",
      "Rujere",
      "Sabomi",
      "Yerighebe",
      "Ajagba Village",
      "Ajalere",
      "Akpoweri",
      "Anthony",
      "Araromi",
      "Augustine Camp",
      "Benjamin",
      "Calabar Camp",
      "Christopher",
      "David",
      "Ehin Ofe",
      "Emomo",
      "Eyo",
      "Ezekiel Camp",
      "French Village",
      "Friday Camp",
      "Giwa",
      "Hitler Camp",
      "House of God",
      "Idiatala",
      "Idogho",
      "Igberaja Camp",
      "Igirikile",
      "Igwe Camp",
      "Johnson",
      "Joseph Camp",
      "Karimu Camp",
      "Katangar camp",
      "Korefe",
      "Matulu",
      "Memigbere",
      "Memorigha",
      "Mukoro Osanyin"
    ]
  },
  {
    state: "Ondo",
    lga: "Ese Ondo",
    postal_codes: [
      "352110"
    ],
    streets: [
      "Abadi Pekagha",
      "Abariko",
      "Aghaje(Aghejo/Akaba)",
      "Aghansue",
      "Ago Eyin",
      "Ago Lagos",
      "Ago Moses Isiaka",
      "Ago Oghebor",
      "Ago Thompson",
      "Akorin",
      "Aluju Ibila Camp",
      "Arulewo",
      "Bannard Umokoro Camp",
      "Butoru",
      "Dele Richard Camp",
      "Emewu Camp",
      "Falomo/Labour Camp/Bejowa",
      "Gbafenfen",
      "Igangbo",
      "Igbekebo",
      "James Umiaghe Camp",
      "James Umokoro Camp",
      "Kajola",
      "Kateri (Katuru)",
      "Kelekele",
      "Kosoko",
      "Lupogbo",
      "Mete Joseph Camp",
      "Metiala",
      "Micheal Edo Camp",
      "Mogboju",
      "Mrs Iji Camp",
      "Niwari",
      "Noble Camp",
      "Oba Egbukuyomi Camp",
      "Obateru Camp",
      "Ojarigho Camp",
      "Okoloko",
      "Okoto Lekki",
      "Olisa (Oliseh)",
      "Olorugun",
      "Orita Joseph",
      "Oruda",
      "Osari",
      "Pa Emi",
      "Tamuke",
      "Teji Sheile Camp",
      "Uba",
      "Ugbo Yagha",
      "Ugbonla Zion Igbekebo",
      "White Sand Zion Igbekebo"
    ]
  },
  {
    state: "Ondo",
    lga: "Ese Ondo",
    postal_codes: [
      "352112"
    ],
    streets: [
      "Dina Camp",
      "Dododo",
      "Doro",
      "Ebiniza",
      "Epin Camp",
      "Fia",
      "Gbenebo",
      "Igbekeji",
      "Igbini Omi (Igbene Omi) Camp",
      "Inikorogha",
      "Kurughene",
      "Maseye",
      "Okoro Camp",
      "Okuleluju",
      "Olorunleke",
      "Omiyetuse",
      "Orita Thompson",
      "Osobu",
      "Suopopagha",
      "Thompson Camp",
      "Torukoba Camp",
      "Yanyanghan"
    ]
  },
  {
    state: "Ondo",
    lga: "Ese Ondo",
    postal_codes: [
      "352115"
    ],
    streets: [
      "Ago Alaguntan",
      "Ago Gee",
      "Ago Gee Akubo",
      "Ago Ogunmahin",
      "Ago Rowolo",
      "Ago Williams",
      "Akaraba",
      "Akporido",
      "Aphiande",
      "Apogidi",
      "Aye Abasa",
      "Bintolu",
      "Ekpu Camp",
      "Ekundayo I",
      "Ekundayo II",
      "Gbeleju Ode",
      "Gbeleju Oke",
      "Gege",
      "George",
      "Gurame",
      "Ibugbe Alafian",
      "Ikusedun",
      "Ishiekuene",
      "Ita Ibale",
      "Iwanefun",
      "Jegun Camp",
      "John Jele",
      "Kalariju",
      "Kasipere",
      "Kemere",
      "Kiribo",
      "Leven",
      "Lupogbo Kiribo",
      "Mabene",
      "Maclean",
      "Mawanami",
      "Mene Bambe",
      "Moju",
      "Monebi",
      "Oburuku",
      "Ogundowo",
      "Ogunye I",
      "Ogunyo II",
      "Oharisi",
      "Ojigbegbini",
      "Okerojaye",
      "Okoko",
      "Olaposi",
      "Oluku",
      "Omefon",
      "Omenigho II",
      "Omonigho II",
      "Omonira",
      "Opotuo",
      "Oronla",
      "Orunde",
      "Polugbene Ogun",
      "Sea Camp",
      "Senghemi",
      "Tebuju",
      "Yasere"
    ]
  },
  {
    state: "Ondo",
    lga: "Ese Ondo",
    postal_codes: [
      "352111"
    ],
    streets: [
      "Adebayo Camp",
      "Ago Kusedun",
      "Ago Weghan",
      "Anifowose",
      "Calabar Camp I-V",
      "Igo Ilaje",
      "Ita Oluwa Camp",
      "Ita Opoto",
      "Jinrongho",
      "Lapomu Camp",
      "Nanahan (Nanaghan)",
      "Ojuala",
      "Ojuala Mill",
      "Okitigerege I & II",
      "Olomitutu I & II",
      "Omiorisa",
      "Ugbogi Camp"
    ]
  },
  {
    state: "Ondo",
    lga: "Ese Ondo",
    postal_codes: [
      "352108"
    ],
    streets: [
      "Agalabotiye",
      "Agalakiri Community",
      "Ajapa-Bilebu",
      "Alagba",
      "Amadumo-Opuba",
      "Arukarabou",
      "Beleu-Amah",
      "Bojito Zion",
      "Dabiyotuboghu",
      "Diadara",
      "Difidinogho",
      "Ebibotei Zion-Opuba",
      "Eere Community",
      "Ekpetonron",
      "Ibakelele Zion",
      "Ishmeal Zion",
      "Majebi Camp",
      "Ojudou-Ama Zion",
      "Oke Oba-Igbo",
      "Okosi-Igbo",
      "Opu-Akpatakubu",
      "Opu-Olubo",
      "Opuba-Igbobemo",
      "Opuba-Kalatubu",
      "Opuba-Ofoghuba",
      "Ori-Oke Zion",
      "Otumara",
      "Sea-water",
      "Songhoron Community",
      "Tabamotimi Camp",
      "Tububiri",
      "Ugobubogho Zion"
    ]
  },
  {
    state: "Ondo",
    lga: "Ese Ondo",
    postal_codes: [
      "352106"
    ],
    streets: [
      "Ajakirigbene",
      "Akina Zion",
      "Asere",
      "Baikiri",
      "Bibokepiri",
      "Demiyen-Gbene",
      "Dinokumo",
      "Epemubou",
      "Gbagi-Gbini",
      "Iyorubugbini",
      "Jongha-Gbini",
      "Katewei-Gbini",
      "Kurukuru-Gbini",
      "Morogbini",
      "Odugba-Gbini",
      "Ogono-Ama Zion",
      "Okirigbo",
      "Opubobuibogho",
      "Opukutugbune",
      "Seisuwogha",
      "Seitipa-Gbini",
      "Sisegbin",
      "Torugbini",
      "Ukpetubu",
      "Yala-Bou"
    ]
  },
  {
    state: "Ondo",
    lga: "Idare .",
    postal_codes: [
      "340109"
    ],
    streets: [
      "Aboekan",
      "Akindana",
      "Aponmu-Lona",
      "Aseigbo",
      "Geberiwojo",
      "Ikako",
      "Imolumo/Iloro",
      "Ipinlerere",
      "Ipoba 1 & II",
      "Ipoba-Jomu",
      "Itaidorun",
      "Lafere",
      "Lokuta",
      "Meromi",
      "Oike-Anifor",
      "Owena-Ayetoro",
      "Sama",
      "Tejugbola"
    ]
  },
  {
    state: "Ondo",
    lga: "Idare .",
    postal_codes: [
      "340108"
    ],
    streets: [
      "Abababubu",
      "Abalaka",
      "Ago-Joshua",
      "Ajagbusi",
      "Ajebamidele",
      "Ajegunle-Orunbato",
      "Ajipowo Cims &",
      "Akinmoji",
      "Ala-Elefosan",
      "Ala-Goke",
      "Ala-Omiliyan",
      "Aladura",
      "Anukansugba",
      "Apefon",
      "Arapa",
      "Aribigbola",
      "Arisin I & II",
      "Arun",
      "Atosin",
      "Ayede",
      "Ayefemi",
      "Baale Ojumu",
      "Bajare",
      "Daralode",
      "Eripose",
      "Fayomi",
      "Gbalegi",
      "Ido Oshinle",
      "Igbolowowa",
      "Ijama",
      "Iramuji/Agbaje",
      "Ironwon Igbatayo",
      "Irowo-Sasere",
      "Isan Jigbokin",
      "Isurin",
      "Itanarowa/Asoko",
      "Itogun-Adaja",
      "Iwonja",
      "Jingbe",
      "Labuwa",
      "Lisagba",
      "Loagbo",
      "Malan",
      "Meth. High School",
      "Obatedo/Bamotula",
      "Odeja",
      "Odeja Orts II",
      "Odele",
      "Odo-Ewu",
      "Odo-Orisa",
      "Ojadale",
      "Oke-Ala",
      "Okedo -Manare",
      "Omilade-Januyi",
      "Omilifon 1 & 2",
      "Opa/Omiolosun",
      "Owo",
      "Owomofewa",
      "Teniola",
      "Ubi 1 & II",
      "Ugbepo"
    ]
  },
  {
    state: "Ondo",
    lga: "Idare .",
    postal_codes: [
      "340107"
    ],
    streets: [
      "Apomu",
      "Elebiseghe",
      "Erijo",
      "Esale",
      "Farm Settlement Poun",
      "Jingbe",
      "Jonibola",
      "Ofosu",
      "Oke-Idanre",
      "Omifunfun",
      "Onisere"
    ]
  },
  {
    state: "Ondo",
    lga: "Ifedore",
    postal_codes: [
      "340113"
    ],
    streets: [
      "Amaye",
      "Asae",
      "Ilero",
      "Imokuti",
      "Odo-Oja"
    ]
  },
  {
    state: "Ondo",
    lga: "Ifedore",
    postal_codes: [
      "340111"
    ],
    streets: [
      "Ayetoro",
      "Odo-Esi",
      "Ogbontitun",
      "Otalo-Gboido",
      "Post Office Are",
      "Ugoba",
      "Uye"
    ]
  },
  {
    state: "Ondo",
    lga: "Ifedore",
    postal_codes: [
      "340112"
    ],
    streets: [
      "Igbehin",
      "Iro",
      "Lare",
      "Odofin"
    ]
  },
  {
    state: "Ondo",
    lga: "Ifedore",
    postal_codes: [
      "340110"
    ],
    streets: [
      "Aaye",
      "Eti Oreseun",
      "Ibule",
      "Ikota",
      "Ipon",
      "Irese",
      "Obo",
      "Ologorere"
    ]
  },
  {
    state: "Ondo",
    lga: "Ijale",
    postal_codes: [
      "352119"
    ],
    streets: [
      "Agbala Obi",
      "Agbala Olope Meji",
      "Agerige Zion",
      "Aheri Camp",
      "Ajebamidele",
      "Akata",
      "Ako Ira-Oba",
      "Alape Junction",
      "Araromi Sea-side",
      "Enu-Ama",
      "Idegbele",
      "Idigbengbin",
      "Igogun",
      "Ihapen",
      "Ilefunfun",
      "Ipare",
      "Ipepe",
      "Mofehintokun",
      "Okesiri",
      "Olopo",
      "Temidire",
      "Ubalogun",
      "Zion pepe"
    ]
  },
  {
    state: "Ondo",
    lga: "Ijale",
    postal_codes: [
      "352118"
    ],
    streets: [
      "Agba Gana",
      "Ago Apeja",
      "Ago Buli",
      "Ago Egun",
      "Ago Festus",
      "Ago Gbobaniyi",
      "Ago Ijebu",
      "Ago Ikumapayi",
      "Ago Iwabi",
      "Ago Lubi",
      "Ago Oluji",
      "Aiyetitun",
      "Araromi Etikan",
      "Igbobi",
      "Ikaji Etikan",
      "Moborode",
      "Obalende Etikan",
      "Ode Etikan",
      "Oja Igo Etikan",
      "Oja oje",
      "Oja Osho",
      "Oja Temidire",
      "Oke Harama",
      "Okonla",
      "Okun Eikan",
      "Ramasilo Etikan",
      "Uba Agba",
      "Uba Akobi",
      "Uba Domi",
      "Uba Etikan",
      "Uba Kalebari",
      "Uba Oke Kelian",
      "Uba Ropeda",
      "Uba Yellow"
    ]
  },
  {
    state: "Ondo",
    lga: "Ijale",
    postal_codes: [
      "352120"
    ],
    streets: [
      "Igbolani-Arubenghan",
      "Aboromeji",
      "Aboto Camp",
      "Ago",
      "Ago-Ogele",
      "Ago-Yellow",
      "Amayetigba",
      "Araromi",
      "Arigbe Camp",
      "Baale Camp",
      "Bisewe Golote",
      "Ebidlo",
      "Ekohebo Camp",
      "Enikorogha",
      "Epewe",
      "Eredase Camp",
      "Esenoko Camp",
      "Gbabijo",
      "Gunmagun Camp",
      "Hamidifa",
      "Idigba Camp",
      "Igbebomi Iyara",
      "Igbobini",
      "Igbotu",
      "Igbotu-Atijo",
      "Igbotu-Gbaluwe",
      "Igbotu-Zion",
      "Igirikile",
      "Imobi",
      "Itebetabe Camp",
      "Iyara",
      "Kafawe",
      "Kitikoro",
      "Kolodi Camp",
      "Kurugbene",
      "Lagereke",
      "Laporen Camp",
      "Lobele Camp",
      "Logede",
      "Lumoko Camp",
      "Moboro Village",
      "Odibo",
      "Ogbeni Camp",
      "Ogunmade",
      "Okoro",
      "Okorogbene",
      "Okuru Camp",
      "Olorunsola Camp",
      "Olowo Camp",
      "Oluagbo",
      "Omukoro Camp",
      "Onipanu Ago Bagi",
      "Onisosi",
      "Otarogbene Camp",
      "Pee Camp",
      "Pghono Camp",
      "Piria",
      "Sabomi Babomi",
      "Sogbo Camp",
      "Surulere",
      "Yogha",
      "Zion"
    ]
  },
  {
    state: "Ondo",
    lga: "Ijale",
    postal_codes: [
      "352117"
    ],
    streets: [
      "Abealala",
      "Abereke",
      "Aboto",
      "Ago Doroh",
      "Ago Ikuebolati",
      "Ago Lulu",
      "Ago Olomidegun",
      "Akata",
      "Alagbede",
      "Aruwayo",
      "Asisa",
      "Atijere",
      "Betiegbofo",
      "Broke Camp",
      "Ebute Ipare",
      "Ehin",
      "Elegboro",
      "Ereke",
      "Ereke Majofodun",
      "Ereke Makuleyi",
      "Etigho",
      "Gbabijo",
      "Ibila",
      "Idigho",
      "Igbegunrin",
      "Igbo",
      "Igbobi",
      "Igbokoda",
      "Igbolomi",
      "Ikale Camp",
      "Iloro",
      "Ilu Sosi",
      "Imoluwa",
      "Ita",
      "Italita Camp",
      "Itebukunmi",
      "Job Camp",
      "Korolo",
      "Kugbonre",
      "Kurugbene",
      "Legha",
      "Lerenren",
      "Logede Camp",
      "Madagbayi",
      "Magbehinwa",
      "Magbojuri",
      "Mahin",
      "Mahintedo",
      "Maran",
      "Moferere",
      "Mogunyanje",
      "Motiala",
      "Motoro",
      "Odun Oloja",
      "Odun Oluma",
      "Odun Oroyo",
      "Odunmogun",
      "Ogorogo",
      "Ohaketa Camp",
      "Ojan",
      "Oke Etigho",
      "Okishilo",
      "Okoga",
      "Okunniyi",
      "Olosunmeta",
      "Opolo",
      "Orere",
      "Oribero",
      "Orimoloye",
      "Orioke Iwamimo",
      "Oriranyin",
      "Orofin Camp",
      "Oropo Zion",
      "Oroyomi",
      "Pete-Inu",
      "Piawo",
      "Ramasilo",
      "Seja Odo",
      "Seja Oke",
      "Seluwa",
      "Tedo Camp",
      "Tomoloju",
      "Tomoloju Camp",
      "Ugbaha",
      "Zion Gbabijo",
      "Zion Igbokoda",
      "Zion Mahintedo",
      "Zion Ogogoro"
    ]
  },
  {
    state: "Ondo",
    lga: "Ijale",
    postal_codes: [
      "352116"
    ],
    streets: [
      "Ubale nla",
      "Ugbage",
      "Ugbo",
      "Ugbonla",
      "Womi Tearen",
      "Yaye",
      "Zion Ikerigho",
      "Zion Iluabo",
      "Ilowo ogunsemore",
      "Abetobo zion",
      "Abokiti",
      "Ago Alufa",
      "Ago nati",
      "Ajegunle",
      "Alagbom zion",
      "Alagbon",
      "Amehin",
      "Apata ilaje",
      "Asumaga",
      "Awoye",
      "Ayetoro",
      "Bijimi",
      "Bowoto",
      "Eke atiye",
      "Eke baale",
      "Eke didi",
      "Eke ilutitun",
      "Eke itiola",
      "Eke moki",
      "Eke nla",
      "Eke ofolajetan",
      "Eke yonren",
      "Ernna ogbeni",
      "Erunna",
      "Erunna lagbe",
      "Gbagara",
      "Idogun",
      "Idogun ayadi",
      "Idogun ehinmore",
      "Ikorigho",
      "Ilepete",
      "Ilowo",
      "Ilowo ayetoro",
      "Ilowo Nla",
      "Iluabo",
      "Imoluwa",
      "Jirinwo",
      "Lepe",
      "Molutehin",
      "Obe Adun",
      "Obe akingboye",
      "Obe apata",
      "Obe Arenewo",
      "Obe Dapo",
      "Obe Enikanselu",
      "Obe ifenla",
      "Obe Iji",
      "Obe Jedo",
      "Obe Magbe",
      "Obe Nla",
      "Obe Ogbaro",
      "Obe Olomore",
      "Obe Orisabinone",
      "Obe Rebimino",
      "Obe Rewoye",
      "Obe Sedara",
      "Odofado",
      "Odonla",
      "Odonla meduoye",
      "Odun Ogungbeje",
      "Odun ojabireni",
      "Odun oriretan",
      "Odun Oyinbo",
      "Odun Yonren",
      "Ogbongboro",
      "Ogboti",
      "Oghoye",
      "Ojumole",
      "Okun ipin",
      "Olotu",
      "Olotu kuwo",
      "Olotu wiye",
      "Olotu yara",
      "Orioke Harama",
      "Oroto",
      "Otumara",
      "Otumare se- side",
      "Owoleba",
      "Saheyi",
      "Uba Korigho",
      "Ubale",
      "Ubale kekere"
    ]
  },
  {
    state: "Ondo",
    lga: "Ile-Oluji/okeigbo",
    postal_codes: [
      "351110"
    ],
    streets: [
      "Agbabakawodi Club 71"
    ]
  },
  {
    state: "Ondo",
    lga: "Ile-Oluji/okeigbo",
    postal_codes: [
      "351108"
    ],
    streets: [
      "Aba Ojoja Aba Panu",
      "Igbo Oiodumare 11"
    ]
  },
  {
    state: "Ondo",
    lga: "Odigbo",
    postal_codes: [
      "350102"
    ],
    streets: [
      "Abojupa I",
      "Abojupa II",
      "Adeogun",
      "Adigbolu",
      "Agbirigidi",
      "Agunla",
      "Ajebamidele",
      "Ajebamidele Daodu",
      "Ajegunle Elepa",
      "Alagbo",
      "Alayumire",
      "Araromi",
      "Arato Ologo",
      "Arowole",
      "Asana akinyemi",
      "Asana Famule",
      "Asana Fatanmi",
      "Asana Kode",
      "Asana Pakoyi",
      "Atari-Oke I&II",
      "Atototan",
      "Ayedarade",
      "Ayede Adeboyeku",
      "Ayue",
      "Balagbe",
      "Balewa",
      "Bolorunduro Idi Osan",
      "Bolorunduro Sanni",
      "Fasawe",
      "Gbamrinlegi",
      "Ibasayin",
      "Irowa",
      "Ita Efun",
      "Joseye",
      "Karimu",
      "Kokumo",
      "Kolawole",
      "Laleipa",
      "Ologunba",
      "Olojo Faguwa",
      "Olorunkemi",
      "Oloyede",
      "Omoboyewa",
      "Omogunsoye",
      "Omoyoge",
      "Orisa Egbe",
      "Rubber Para",
      "Seriki",
      "Sokoto",
      "Sopotosepete",
      "Wasini-Odunwo"
    ]
  },
  {
    state: "Ondo",
    lga: "Odigbo",
    postal_codes: [
      "350103"
    ],
    streets: [
      "Adejayan",
      "Adewakun",
      "Agba",
      "Ajebamibo",
      "Akinkuhinmi",
      "Akinladenu",
      "Akinpeloye",
      "Awawye",
      "Edinmolota",
      "Fawehinmi",
      "Kajola",
      "Lipepeye",
      "Lota Adegasoye",
      "Lota-Akinseye",
      "Lota-Gbaje",
      "oloronbo",
      "Olorunsogo",
      "Olowosunmoye",
      "Shendurowo"
    ]
  },
  {
    state: "Ondo",
    lga: "Odigbo",
    postal_codes: [
      "350106"
    ],
    streets: [
      "Aba-Panu",
      "Ago Alane",
      "Ago-Alaye",
      "Ago-Baale",
      "Ago-Ibadan",
      "Ago-Jeremiah",
      "Ago-Paul",
      "Agrifon Village",
      "Ajebanbo",
      "Ajebandele",
      "Araromi-obu",
      "Aujeseun",
      "Ayesan",
      "Ayetimbo",
      "Bakuo",
      "Basola",
      "Bolorunduro",
      "Erinjomo",
      "Gbegude",
      "Gbogi",
      "Good Luck",
      "Ifara",
      "Igo Village",
      "Imorun",
      "Kangidi Camp",
      "Leege",
      "Lisagbede",
      "Nursery",
      "Ogunlepa",
      "Oil Palm Camp",
      "Okefare",
      "Olaibon",
      "Olomiro",
      "Oloruntedo",
      "Oloruntedo I",
      "Oluwa Forest Reserve",
      "Onipaanu",
      "Oniparaga",
      "Orisunbare",
      "Paranta",
      "Raphael",
      "Saba"
    ]
  },
  {
    state: "Ondo",
    lga: "Odigbo",
    postal_codes: [
      "350107"
    ],
    streets: [
      "Aba Alafia",
      "Aba Ilaje",
      "Aba Jimoh",
      "Aba Raphael",
      "Aba Roder",
      "Aba Wole",
      "Abapanu",
      "Aforestation Project",
      "Ajebanbo",
      "Ajebandele",
      "Badee",
      "Bolomudureo II",
      "Bolorunduro I",
      "Jagiodo",
      "Kajola",
      "Komowa Camp",
      "Kosem",
      "Labon Camp",
      "Lalepa",
      "Lisa",
      "Makinde",
      "Obadore",
      "Olokuta I",
      "Oloruntedo",
      "Olotua II",
      "Onipetes",
      "Onitea",
      "Orita Ajebanbo",
      "Sakoto I",
      "Sakoto II",
      "Temidire"
    ]
  },
  {
    state: "Ondo",
    lga: "Odigbo",
    postal_codes: [
      "350101"
    ],
    streets: [
      "Aba Eire Lucas",
      "Aba Fasu",
      "Aba James",
      "Aba-Ojoja",
      "Aba-Panu",
      "Abagun",
      "Aiyede",
      "Ajegunle",
      "Ajeloro",
      "Alarere",
      "Arato Ologo",
      "Awo-Odekunle",
      "Awopeju",
      "Ayede Adeboyegun",
      "Azan Fatanmi",
      "Erin Titun",
      "Idi-Asan",
      "Igbo Olodumare I",
      "Igbo-Olodumare II",
      "Ode- Okuta",
      "Ode-Alafia I",
      "Ode-Alafia II",
      "Omilaje",
      "Omoyogba",
      "Orisumbare",
      "Temidire"
    ]
  },
  {
    state: "Ondo",
    lga: "Oktipupa",
    postal_codes: [
      "350104"
    ],
    streets: [
      "Abisoro Camp",
      "Abogedegbe",
      "Adegoju Camp",
      "Aduwo Camp",
      "Agbere",
      "Ago Akerun Camp",
      "Ago Gbagudu",
      "Ago Taiwo",
      "Ajana Camp",
      "Akinbulure Camp",
      "Awolowo Camp",
      "Calabar Camp Idepe",
      "Dugbolu",
      "Egure Jomo",
      "Farm-Settlement",
      "Herbert Camp",
      "Igborogbo"
    ]
  },
  {
    state: "Ondo",
    lga: "Ondo West/East",
    postal_codes: [
      "351104"
    ],
    streets: [
      "Aboba",
      "Adeoye",
      "Ajaba-Alafia",
      "Ajegunle",
      "Akinyosoye",
      "Aratu-Olojo",
      "Aratundin",
      "Ayetimbo",
      "Ayetoro",
      "Fadani",
      "Gbaghengha",
      "Gbagia-Ile",
      "Gbagia-Oja",
      "Gbengbo",
      "Gbokuta",
      "Ilutitun",
      "Irowa",
      "Laje",
      "Lijoka",
      "Losan I",
      "Losan II",
      "Losare",
      "Obado",
      "Oigbe",
      "Oluwabasiri",
      "Onisoosi",
      "Orisunmi",
      "Ounkeko",
      "Temidire"
    ]
  },
  {
    state: "Ondo",
    lga: "Ondo West/East",
    postal_codes: [
      "351106"
    ],
    streets: [
      "Ajebamo",
      "Ayikun",
      "Dudu",
      "Ita Oba",
      "Laagba",
      "Leruku",
      "Leutu",
      "Lolorunranmilowo",
      "Olorunsefunmi",
      "Ugbo"
    ]
  },
  {
    state: "Ondo",
    lga: "Ondo West/East",
    postal_codes: [
      "351102"
    ],
    streets: [
      "Aleru",
      "Araromi",
      "Baikin",
      "Bolorunduro",
      "Igba",
      "Igbo-Oja",
      "Ireje",
      "Kayola",
      "Laworo",
      "Lodasa",
      "Logara",
      "Lomoso",
      "Mobire",
      "Obun-Ewi",
      "Obun-Ondo",
      "Omiluri",
      "Ulasimi"
    ]
  },
  {
    state: "Ondo",
    lga: "Ondo West/East",
    postal_codes: [
      "351101"
    ],
    streets: [
      "Abusoro",
      "Ajebambo",
      "Ajebamidele",
      "Apaja",
      "Araromi-Oke",
      "Ayesanmi",
      "Basola",
      "Gbokufa",
      "Igbo-Ake",
      "Ikunja",
      "Ironsi",
      "Itagbogi",
      "Lapawe",
      "Lasoro",
      "Lugbogi",
      "Masole",
      "Mobayode",
      "Modeboayo",
      "Moferere",
      "Mojolu",
      "Motadale",
      "Orisunmibare",
      "Sasere"
    ]
  },
  {
    state: "Ondo",
    lga: "Ondo West/East",
    postal_codes: [
      "351103"
    ],
    streets: [
      "Aba-Ikirun",
      "Adaja",
      "Adeyanju",
      "Aiyetoro",
      "Akintewe",
      "Anigbogi",
      "Aponla",
      "Apurere",
      "Augusts",
      "Bagbe",
      "Doherty",
      "Epe",
      "Erinla",
      "Gbandan",
      "Igbindo",
      "Iguusin",
      "Ilunla",
      "Jegunle",
      "Kolawole",
      "Komowa",
      "Labosipo",
      "Lafiaji",
      "Lamu",
      "Leepo",
      "Leku",
      "Lemoso",
      "Leyowo",
      "Lipepeye",
      "Litetu",
      "Lobi",
      "Logaara",
      "Lomututu",
      "Lotgbo",
      "Mobolade",
      "Modebiayo",
      "Number",
      "Obada",
      "Obadere",
      "Obuakekere",
      "Odowo",
      "Ogho",
      "Ogundele",
      "Oju-Oluwa",
      "Oke-Alafia",
      "Okekun",
      "Okeruku",
      "Oladapo",
      "Olorun Sogo",
      "Olorun-Gbadurami",
      "Olorunsefunmi",
      "Oloruntedo",
      "Orisunmibare",
      "Orunbato",
      "Osun",
      "Otokola",
      "Owoele",
      "Sade",
      "Sasere",
      "Sokoto",
      "Solo",
      "Sopotospete",
      "Temidire",
      "Tokunbo",
      "Tolagbola",
      "Urore",
      "Yeu"
    ]
  },
  {
    state: "Ondo",
    lga: "Ondo West/East",
    postal_codes: [
      "351105"
    ],
    streets: [
      "Ajabamboorin",
      "Asantan-Fbe",
      "Asantan-Oja",
      "Awaye I & II",
      "Awoduyi",
      "Ayadi",
      "Ayetoro",
      "Baipie",
      "Ebunla",
      "Elikenah",
      "Fagbo",
      "Fagbo-Centre",
      "Gbolagun",
      "Ighori",
      "Jeun",
      "Kooni",
      "Loka",
      "Losare",
      "Moraje",
      "Oke-Opa",
      "Oke-Oya",
      "Okegegere",
      "Omifunfun",
      "Omunutun",
      "Osun",
      "Otalupe",
      "Owena-Tepo",
      "Owomamowo",
      "Sasere",
      "Soko",
      "Tepo"
    ]
  },
  {
    state: "Ondo",
    lga: "Owo",
    postal_codes: [
      "341104"
    ],
    streets: [
      "Amirin",
      "Ijegunmon",
      "Ilale",
      "Ilema",
      "Isijogun",
      "Keji",
      "Ogain"
    ]
  },
  {
    state: "Ondo",
    lga: "Owo",
    postal_codes: [
      "341107"
    ],
    streets: [
      "Eporo",
      "Gbadegun",
      "Oke-Camp",
      "Ulura"
    ]
  },
  {
    state: "Ondo",
    lga: "Owo",
    postal_codes: [
      "341103"
    ],
    streets: [
      "Ago Oloko",
      "Aladie Ofi",
      "Alo",
      "Molege",
      "Okiti Ota",
      "Pole",
      "Uwese Omosule"
    ]
  },
  {
    state: "Ondo",
    lga: "Owo",
    postal_codes: [
      "341105"
    ],
    streets: [
      "Igbo-Oke",
      "Obaso Oto",
      "Odo",
      "Riya",
      "Sasore"
    ]
  },
  {
    state: "Ondo",
    lga: "Owo",
    postal_codes: [
      "341102"
    ],
    streets: [
      "Igbe",
      "Ijelu",
      "Oyoyo",
      "Umoje",
      "Upo"
    ]
  },
  {
    state: "Ondo",
    lga: "Owo",
    postal_codes: [
      "341101"
    ],
    streets: [
      "Amehinti",
      "Ijebu Owo",
      "Obaseto",
      "Ojana",
      "Ugbeta",
      "Ugbo-Agbo"
    ]
  },
  {
    state: "Ondo",
    lga: "Owo",
    postal_codes: [
      "341106"
    ],
    streets: [
      "Ago",
      "Ago-Paanu",
      "Ose Ohere",
      "Yeye"
    ]
  },
  {
    state: "Ondo",
    lga: "Owo",
    postal_codes: [
      "341108"
    ],
    streets: [
      "Aruwajoye",
      "Asolo",
      "Kajola-Ode",
      "Odofin",
      "Oke Odo"
    ]
  },
  {
    state: "Osun",
    lga: "Ose",
    postal_codes: [
      "341116"
    ],
    streets: [
      "Anade",
      "Araromi",
      "Atiba",
      "Igbodu",
      "Iwoye",
      "Jaipe",
      "Ohin",
      "Ugbetere",
      "Ugboka"
    ]
  },
  {
    state: "Osun",
    lga: "Ose",
    postal_codes: [
      "341118"
    ],
    streets: [
      "Ugboke Ikare"
    ]
  },
  {
    state: "Osun",
    lga: "Ose",
    postal_codes: [
      "341115"
    ],
    streets: [
      "Ago Alamasi",
      "Baale Village",
      "Igbo Otagbe",
      "Igbogburu",
      "Kajola",
      "Kekeri",
      "Odoro",
      "Ofunrun",
      "Ogege Camp",
      "Okikanmi",
      "Olagbe",
      "Omi Adun",
      "Omireke",
      "Osan Daji Camp",
      "Otagboosa",
      "Otalere",
      "Otaloro",
      "Sekere",
      "Soleh Boneh"
    ]
  },
  {
    state: "Osun",
    lga: "Ose",
    postal_codes: [
      "341114"
    ],
    streets: [
      "Ago",
      "Ago Egbira",
      "Ago Erukuyeye",
      "Ago Raji",
      "Aherebe",
      "Kekeri",
      "Ogege Camp",
      "Okin Kanmi",
      "Olageke Camp",
      "Ota Igbeera"
    ]
  },
  {
    state: "Osun",
    lga: "Ose",
    postal_codes: [
      "341109"
    ],
    streets: [
      "Abusoro",
      "Ago A1sabare",
      "Agric Settlement",
      "Arepa",
      "Elegbeka",
      "Iju Agborin",
      "Okitiofa",
      "Omi Alafia",
      "Ori-Ohin",
      "Oruju",
      "Ugbo Oke",
      "Ugbonia"
    ]
  },
  {
    state: "Osun",
    lga: "Ose",
    postal_codes: [
      "341112"
    ],
    streets: [
      "Akori",
      "Amian",
      "Apokorobi",
      "Eze",
      "Ezeje II",
      "Itutuwa",
      "Odibiade I& II",
      "Odikahor",
      "Tode Camp",
      "Tutu Kuru",
      "Ugbogoro"
    ]
  },
  {
    state: "Osun",
    lga: "Ose",
    postal_codes: [
      "341110"
    ],
    streets: [
      "Araromi",
      "Ikaro",
      "Odotori",
      "Uguru",
      "Ulema"
    ]
  },
  {
    state: "Osun",
    lga: "Ose",
    postal_codes: [
      "341117"
    ],
    streets: [
      "Kajola",
      "Okeloro"
    ]
  },
  {
    state: "Osun",
    lga: "Ose",
    postal_codes: [
      "341111"
    ],
    streets: [
      "Ago Aruwajoye",
      "Ago Ikare",
      "Ago Oyinbo",
      "Ago-Owadana",
      "Akemiri Camps",
      "Eleninla",
      "Omiobi",
      "Tebe",
      "Ugbooke Ikare"
    ]
  },
  {
    state: "Osun",
    lga: "Ose",
    postal_codes: [
      "341113"
    ],
    streets: [
      "Abuja Mile-2 Camp & 4 Camp",
      "Ago Omoba",
      "Aminu Camp",
      "Apololo",
      "Ariyan Mile",
      "Mokoko",
      "Ogbese Falodun",
      "Oluse Camp",
      "Omolege",
      "Omonuogbe Camp",
      "Omosule",
      "Ute"
    ]
  },
  {
    state: "Osun",
    lga: "Ose",
    postal_codes: [
      "341119"
    ],
    streets: [
      "Arijonpeye",
      "Aso-Finch",
      "Ero",
      "Owajalaye",
      "Sanusi"
    ]
  },
  {
    state: "Osun",
    lga: "Akoko Northwest/Northeast",
    postal_codes: [
      "342105"
    ],
    streets: [
      "Ajowa",
      "Eriti",
      "Gedegede",
      "Igasi",
      "Oge",
      "Oyin"
    ]
  },
  {
    state: "Osun",
    lga: "Akoko Northwest/Northeast",
    postal_codes: [
      "342102"
    ],
    streets: [
      "Arigidi",
      "Iye"
    ]
  },
  {
    state: "Osun",
    lga: "Akoko Northwest/Northeast",
    postal_codes: [
      "342101"
    ],
    streets: [
      "Ikare",
      "Ugbe"
    ]
  },
  {
    state: "Osun",
    lga: "Akoko Northwest/Northeast",
    postal_codes: [
      "342103"
    ],
    streets: [
      "Ese",
      "Igbooji",
      "Irun",
      "Italeto",
      "Kajola Camp",
      "Ogbagi",
      "Ojeka",
      "Surulere"
    ]
  },
  {
    state: "Osun",
    lga: "Akoko Northwest/Northeast",
    postal_codes: [
      "342104"
    ],
    streets: [
      "Afa",
      "Afin",
      "Aje",
      "Ase",
      "Erusu",
      "Ibaram",
      "Ido",
      "Ikaram",
      "Iyani",
      "Oke-Agbe",
      "Oye",
      "Oyin"
    ]
  },
  {
    state: "Osun",
    lga: "Akoko SouthEast/SouthWest",
    postal_codes: [
      "342111"
    ],
    streets: [
      "Akunagba -Akoko",
      "Etroro"
    ]
  },
  {
    state: "Osun",
    lga: "Akoko SouthEast/SouthWest",
    postal_codes: [
      "342106"
    ],
    streets: [
      "Akunnu",
      "Auga",
      "Iboropa",
      "Ikakumo",
      "Ise"
    ]
  },
  {
    state: "Osun",
    lga: "Akoko SouthEast/SouthWest",
    postal_codes: [
      "342108"
    ],
    streets: [
      "Epinmi-Akoko"
    ]
  },
  {
    state: "Osun",
    lga: "Akoko SouthEast/SouthWest",
    postal_codes: [
      "342115"
    ],
    streets: [
      "Ayegunle",
      "Ikun-Akoko"
    ]
  },
  {
    state: "Osun",
    lga: "Akoko SouthEast/SouthWest",
    postal_codes: [
      "342109"
    ],
    streets: [
      "Isua-Akoko"
    ]
  },
  {
    state: "Osun",
    lga: "Akoko SouthEast/SouthWest",
    postal_codes: [
      "342116"
    ],
    streets: [
      "Ago Ajayi",
      "Ago Ojo",
      "Ago Oka",
      "Ose-Oba"
    ]
  },
  {
    state: "Osun",
    lga: "Akoko SouthEast/SouthWest",
    postal_codes: [
      "342107"
    ],
    streets: [
      "Alegunle",
      "Iwaro",
      "Oka-Akoko"
    ]
  },
  {
    state: "Osun",
    lga: "Akoko SouthEast/SouthWest",
    postal_codes: [
      "342113"
    ],
    streets: [
      "Sosan-Akoko"
    ]
  },
  {
    state: "Osun",
    lga: "Ese Ondo",
    postal_codes: [
      "352107"
    ],
    streets: [
      "Abedingo",
      "Abere",
      "Adanu-Gbini",
      "Adoloseimo I",
      "Adoloseimo IV",
      "Adoloseimo V",
      "Agadagba Obon",
      "Agbedigbalan",
      "Ainromozion",
      "Ajapa Community",
      "Akonkotughu",
      "Akpata",
      "Amalaita Zion",
      "Amatibo Zion",
      "Asenebuboghoana Zion",
      "Ashingbene",
      "Asigborodo",
      "Bobougbini Okegbini",
      "Bolowoghu Community",
      "Community",
      "Dababulebu",
      "Dababulebu Zion",
      "Damugbene",
      "Dedobogha-Zion",
      "Dibigbini",
      "Ebibotei Zion",
      "Ebiwegboni",
      "Egbeghebini",
      "Fiyebrasinitei",
      "Gbarangbini",
      "Gbiniweigbin",
      "Igaligangbo",
      "Iganbo",
      "Ijoujou Kubu",
      "Ipiteikiri",
      "Itaita Igbin",
      "Itebuagbini",
      "Itekungbin",
      "Jabegbini",
      "Janegbini",
      "Jeribeni",
      "Karagbini",
      "Karigbin",
      "Keribeni",
      "Kokotoru",
      "Latalie",
      "Lupougbo",
      "Mobiremigbini",
      "New Ajapa",
      "Oboroghini Amelica",
      "Ogbnogologbini",
      "Ogidigba I",
      "Ogidigba II",
      "Ogokiri Zion",
      "Okaminiwei",
      "Okegbini",
      "Okorobobigbini",
      "Opuba Community",
      "Opugbini",
      "Osaki",
      "Otuwokubu",
      "Pankuno",
      "Pelebosou",
      "Pinaama Zion",
      "Pubalebu",
      "Pububogho Zion",
      "Pubulebu",
      "S.K. Zionimi",
      "Tamalaubotei Zion",
      "Temesokogbini",
      "Tolu-Kiribo",
      "Tuwegbini",
      "Ugbobeimo",
      "Upe Community",
      "Urousoama",
      "Uyakumogbini",
      "Wotimigbinin",
      "Zion"
    ]
  },
  {
    state: "Osun",
    lga: "Ese Ondo",
    postal_codes: [
      "352109"
    ],
    streets: [
      "Adoloseimo II",
      "Adoloseimo III",
      "Adumu-Uba",
      "Agbedigbaran",
      "Aserejugbini",
      "Biagbini",
      "Gboinbo",
      "Itaita",
      "Kurukurugbini",
      "Lalatie",
      "Ogidigba",
      "Okorobobi",
      "Pankumo",
      "Ugbobeimo"
    ]
  },
  {
    state: "Osun",
    lga: "Ese Ondo",
    postal_codes: [
      "352114"
    ],
    streets: [
      "Obadiah Camp",
      "Obakaako",
      "Obasemo (Oberemo)",
      "Ofineme",
      "Oginiji",
      "Okorogbhene",
      "Omi Pupuru",
      "Omisesi",
      "Pateko",
      "Rujere",
      "Sabomi",
      "Yerighebe",
      "Ajagba Village",
      "Ajalere",
      "Akpoweri",
      "Anthony",
      "Araromi",
      "Augustine Camp",
      "Benjamin",
      "Calabar Camp",
      "Christopher",
      "David",
      "Ehin Ofe",
      "Emomo",
      "Eyo",
      "Ezekiel Camp",
      "French Village",
      "Friday Camp",
      "Giwa",
      "Hitler Camp",
      "House of God",
      "Idiatala",
      "Idogho",
      "Igberaja Camp",
      "Igirikile",
      "Igwe Camp",
      "Johnson",
      "Joseph Camp",
      "Karimu Camp",
      "Katangar camp",
      "Korefe",
      "Matulu",
      "Memigbere",
      "Memorigha",
      "Mukoro Osanyin"
    ]
  },
  {
    state: "Osun",
    lga: "Ese Ondo",
    postal_codes: [
      "352110"
    ],
    streets: [
      "Abadi Pekagha",
      "Abariko",
      "Aghaje(Aghejo/Akaba)",
      "Aghansue",
      "Ago Eyin",
      "Ago Lagos",
      "Ago Moses Isiaka",
      "Ago Oghebor",
      "Ago Thompson",
      "Akorin",
      "Aluju Ibila Camp",
      "Arulewo",
      "Bannard Umokoro Camp",
      "Butoru",
      "Dele Richard Camp",
      "Emewu Camp",
      "Falomo/Labour Camp/Bejowa",
      "Gbafenfen",
      "Igangbo",
      "Igbekebo",
      "James Umiaghe Camp",
      "James Umokoro Camp",
      "Kajola",
      "Kateri (Katuru)",
      "Kelekele",
      "Kosoko",
      "Lupogbo",
      "Mete Joseph Camp",
      "Metiala",
      "Micheal Edo Camp",
      "Mogboju",
      "Mrs Iji Camp",
      "Niwari",
      "Noble Camp",
      "Oba Egbukuyomi Camp",
      "Obateru Camp",
      "Ojarigho Camp",
      "Okoloko",
      "Okoto Lekki",
      "Olisa (Oliseh)",
      "Olorugun",
      "Orita Joseph",
      "Oruda",
      "Osari",
      "Pa Emi",
      "Tamuke",
      "Teji Sheile Camp",
      "Uba",
      "Ugbo Yagha",
      "Ugbonla Zion Igbekebo",
      "White Sand Zion Igbekebo"
    ]
  },
  {
    state: "Osun",
    lga: "Ese Ondo",
    postal_codes: [
      "352112"
    ],
    streets: [
      "Dina Camp",
      "Dododo",
      "Doro",
      "Ebiniza",
      "Epin Camp",
      "Fia",
      "Gbenebo",
      "Igbekeji",
      "Igbini Omi (Igbene Omi) Camp",
      "Inikorogha",
      "Kurughene",
      "Maseye",
      "Okoro Camp",
      "Okuleluju",
      "Olorunleke",
      "Omiyetuse",
      "Orita Thompson",
      "Osobu",
      "Suopopagha",
      "Thompson Camp",
      "Torukoba Camp",
      "Yanyanghan"
    ]
  },
  {
    state: "Osun",
    lga: "Ese Ondo",
    postal_codes: [
      "352115"
    ],
    streets: [
      "Ago Alaguntan",
      "Ago Gee",
      "Ago Gee Akubo",
      "Ago Ogunmahin",
      "Ago Rowolo",
      "Ago Williams",
      "Akaraba",
      "Akporido",
      "Aphiande",
      "Apogidi",
      "Aye Abasa",
      "Bintolu",
      "Ekpu Camp",
      "Ekundayo I",
      "Ekundayo II",
      "Gbeleju Ode",
      "Gbeleju Oke",
      "Gege",
      "George",
      "Gurame",
      "Ibugbe Alafian",
      "Ikusedun",
      "Ishiekuene",
      "Ita Ibale",
      "Iwanefun",
      "Jegun Camp",
      "John Jele",
      "Kalariju",
      "Kasipere",
      "Kemere",
      "Kiribo",
      "Leven",
      "Lupogbo Kiribo",
      "Mabene",
      "Maclean",
      "Mawanami",
      "Mene Bambe",
      "Moju",
      "Monebi",
      "Oburuku",
      "Ogundowo",
      "Ogunye I",
      "Ogunyo II",
      "Oharisi",
      "Ojigbegbini",
      "Okerojaye",
      "Okoko",
      "Olaposi",
      "Oluku",
      "Omefon",
      "Omenigho II",
      "Omonigho II",
      "Omonira",
      "Opotuo",
      "Oronla",
      "Orunde",
      "Polugbene Ogun",
      "Sea Camp",
      "Senghemi",
      "Tebuju",
      "Yasere"
    ]
  },
  {
    state: "Osun",
    lga: "Ese Ondo",
    postal_codes: [
      "352111"
    ],
    streets: [
      "Adebayo Camp",
      "Ago Kusedun",
      "Ago Weghan",
      "Anifowose",
      "Calabar Camp I-V",
      "Igo Ilaje",
      "Ita Oluwa Camp",
      "Ita Opoto",
      "Jinrongho",
      "Lapomu Camp",
      "Nanahan (Nanaghan)",
      "Ojuala",
      "Ojuala Mill",
      "Okitigerege I & II",
      "Olomitutu I & II",
      "Omiorisa",
      "Ugbogi Camp"
    ]
  },
  {
    state: "Osun",
    lga: "Ese Ondo",
    postal_codes: [
      "352108"
    ],
    streets: [
      "Agalabotiye",
      "Agalakiri Community",
      "Ajapa-Bilebu",
      "Alagba",
      "Amadumo-Opuba",
      "Arukarabou",
      "Beleu-Amah",
      "Bojito Zion",
      "Dabiyotuboghu",
      "Diadara",
      "Difidinogho",
      "Ebibotei Zion-Opuba",
      "Eere Community",
      "Ekpetonron",
      "Ibakelele Zion",
      "Ishmeal Zion",
      "Majebi Camp",
      "Ojudou-Ama Zion",
      "Oke Oba-Igbo",
      "Okosi-Igbo",
      "Opu-Akpatakubu",
      "Opu-Olubo",
      "Opuba-Igbobemo",
      "Opuba-Kalatubu",
      "Opuba-Ofoghuba",
      "Ori-Oke Zion",
      "Otumara",
      "Sea-water",
      "Songhoron Community",
      "Tabamotimi Camp",
      "Tububiri",
      "Ugobubogho Zion"
    ]
  },
  {
    state: "Osun",
    lga: "Ese Ondo",
    postal_codes: [
      "352106"
    ],
    streets: [
      "Ajakirigbene",
      "Akina Zion",
      "Asere",
      "Baikiri",
      "Bibokepiri",
      "Demiyen-Gbene",
      "Dinokumo",
      "Epemubou",
      "Gbagi-Gbini",
      "Iyorubugbini",
      "Jongha-Gbini",
      "Katewei-Gbini",
      "Kurukuru-Gbini",
      "Morogbini",
      "Odugba-Gbini",
      "Ogono-Ama Zion",
      "Okirigbo",
      "Opubobuibogho",
      "Opukutugbune",
      "Seisuwogha",
      "Seitipa-Gbini",
      "Sisegbin",
      "Torugbini",
      "Ukpetubu",
      "Yala-Bou"
    ]
  },
  {
    state: "Osun",
    lga: "Idare .",
    postal_codes: [
      "340109"
    ],
    streets: [
      "Aboekan",
      "Akindana",
      "Aponmu-Lona",
      "Aseigbo",
      "Geberiwojo",
      "Ikako",
      "Imolumo/Iloro",
      "Ipinlerere",
      "Ipoba 1 & II",
      "Ipoba-Jomu",
      "Itaidorun",
      "Lafere",
      "Lokuta",
      "Meromi",
      "Oike-Anifor",
      "Owena-Ayetoro",
      "Sama",
      "Tejugbola"
    ]
  },
  {
    state: "Osun",
    lga: "Idare .",
    postal_codes: [
      "340108"
    ],
    streets: [
      "Abababubu",
      "Abalaka",
      "Ago-Joshua",
      "Ajagbusi",
      "Ajebamidele",
      "Ajegunle-Orunbato",
      "Ajipowo Cims &",
      "Akinmoji",
      "Ala-Elefosan",
      "Ala-Goke",
      "Ala-Omiliyan",
      "Aladura",
      "Anukansugba",
      "Apefon",
      "Arapa",
      "Aribigbola",
      "Arisin I & II",
      "Arun",
      "Atosin",
      "Ayede",
      "Ayefemi",
      "Baale Ojumu",
      "Bajare",
      "Daralode",
      "Eripose",
      "Fayomi",
      "Gbalegi",
      "Ido Oshinle",
      "Igbolowowa",
      "Ijama",
      "Iramuji/Agbaje",
      "Ironwon Igbatayo",
      "Irowo-Sasere",
      "Isan Jigbokin",
      "Isurin",
      "Itanarowa/Asoko",
      "Itogun-Adaja",
      "Iwonja",
      "Jingbe",
      "Labuwa",
      "Lisagba",
      "Loagbo",
      "Malan",
      "Meth. High School",
      "Obatedo/Bamotula",
      "Odeja",
      "Odeja Orts II",
      "Odele",
      "Odo-Ewu",
      "Odo-Orisa",
      "Ojadale",
      "Oke-Ala",
      "Okedo -Manare",
      "Omilade-Januyi",
      "Omilifon 1 & 2",
      "Opa/Omiolosun",
      "Owo",
      "Owomofewa",
      "Teniola",
      "Ubi 1 & II",
      "Ugbepo"
    ]
  },
  {
    state: "Osun",
    lga: "Idare .",
    postal_codes: [
      "340107"
    ],
    streets: [
      "Apomu",
      "Elebiseghe",
      "Erijo",
      "Esale",
      "Farm Settlement Poun",
      "Jingbe",
      "Jonibola",
      "Ofosu",
      "Oke-Idanre",
      "Omifunfun",
      "Onisere"
    ]
  },
  {
    state: "Osun",
    lga: "Ifedore",
    postal_codes: [
      "340113"
    ],
    streets: [
      "Amaye",
      "Asae",
      "Ilero",
      "Imokuti",
      "Odo-Oja"
    ]
  },
  {
    state: "Osun",
    lga: "Ifedore",
    postal_codes: [
      "340111"
    ],
    streets: [
      "Ayetoro",
      "Odo-Esi",
      "Ogbontitun",
      "Otalo-Gboido",
      "Post Office Are",
      "Ugoba",
      "Uye"
    ]
  },
  {
    state: "Osun",
    lga: "Ifedore",
    postal_codes: [
      "340112"
    ],
    streets: [
      "Igbehin",
      "Iro",
      "Lare",
      "Odofin"
    ]
  },
  {
    state: "Osun",
    lga: "Ifedore",
    postal_codes: [
      "340110"
    ],
    streets: [
      "Aaye",
      "Eti Oreseun",
      "Ibule",
      "Ikota",
      "Ipon",
      "Irese",
      "Obo",
      "Ologorere"
    ]
  },
  {
    state: "Osun",
    lga: "Ijale",
    postal_codes: [
      "352119"
    ],
    streets: [
      "Agbala Obi",
      "Agbala Olope Meji",
      "Agerige Zion",
      "Aheri Camp",
      "Ajebamidele",
      "Akata",
      "Ako Ira-Oba",
      "Alape Junction",
      "Araromi Sea-side",
      "Enu-Ama",
      "Idegbele",
      "Idigbengbin",
      "Igogun",
      "Ihapen",
      "Ilefunfun",
      "Ipare",
      "Ipepe",
      "Mofehintokun",
      "Okesiri",
      "Olopo",
      "Temidire",
      "Ubalogun",
      "Zion pepe"
    ]
  },
  {
    state: "Osun",
    lga: "Ijale",
    postal_codes: [
      "352118"
    ],
    streets: [
      "Agba Gana",
      "Ago Apeja",
      "Ago Buli",
      "Ago Egun",
      "Ago Festus",
      "Ago Gbobaniyi",
      "Ago Ijebu",
      "Ago Ikumapayi",
      "Ago Iwabi",
      "Ago Lubi",
      "Ago Oluji",
      "Aiyetitun",
      "Araromi Etikan",
      "Igbobi",
      "Ikaji Etikan",
      "Moborode",
      "Obalende Etikan",
      "Ode Etikan",
      "Oja Igo Etikan",
      "Oja oje",
      "Oja Osho",
      "Oja Temidire",
      "Oke Harama",
      "Okonla",
      "Okun Eikan",
      "Ramasilo Etikan",
      "Uba Agba",
      "Uba Akobi",
      "Uba Domi",
      "Uba Etikan",
      "Uba Kalebari",
      "Uba Oke Kelian",
      "Uba Ropeda",
      "Uba Yellow"
    ]
  },
  {
    state: "Osun",
    lga: "Ijale",
    postal_codes: [
      "352120"
    ],
    streets: [
      "Igbolani-Arubenghan",
      "Aboromeji",
      "Aboto Camp",
      "Ago",
      "Ago-Ogele",
      "Ago-Yellow",
      "Amayetigba",
      "Araromi",
      "Arigbe Camp",
      "Baale Camp",
      "Bisewe Golote",
      "Ebidlo",
      "Ekohebo Camp",
      "Enikorogha",
      "Epewe",
      "Eredase Camp",
      "Esenoko Camp",
      "Gbabijo",
      "Gunmagun Camp",
      "Hamidifa",
      "Idigba Camp",
      "Igbebomi Iyara",
      "Igbobini",
      "Igbotu",
      "Igbotu-Atijo",
      "Igbotu-Gbaluwe",
      "Igbotu-Zion",
      "Igirikile",
      "Imobi",
      "Itebetabe Camp",
      "Iyara",
      "Kafawe",
      "Kitikoro",
      "Kolodi Camp",
      "Kurugbene",
      "Lagereke",
      "Laporen Camp",
      "Lobele Camp",
      "Logede",
      "Lumoko Camp",
      "Moboro Village",
      "Odibo",
      "Ogbeni Camp",
      "Ogunmade",
      "Okoro",
      "Okorogbene",
      "Okuru Camp",
      "Olorunsola Camp",
      "Olowo Camp",
      "Oluagbo",
      "Omukoro Camp",
      "Onipanu Ago Bagi",
      "Onisosi",
      "Otarogbene Camp",
      "Pee Camp",
      "Pghono Camp",
      "Piria",
      "Sabomi Babomi",
      "Sogbo Camp",
      "Surulere",
      "Yogha",
      "Zion"
    ]
  },
  {
    state: "Osun",
    lga: "Ijale",
    postal_codes: [
      "352117"
    ],
    streets: [
      "Abealala",
      "Abereke",
      "Aboto",
      "Ago Doroh",
      "Ago Ikuebolati",
      "Ago Lulu",
      "Ago Olomidegun",
      "Akata",
      "Alagbede",
      "Aruwayo",
      "Asisa",
      "Atijere",
      "Betiegbofo",
      "Broke Camp",
      "Ebute Ipare",
      "Ehin",
      "Elegboro",
      "Ereke",
      "Ereke Majofodun",
      "Ereke Makuleyi",
      "Etigho",
      "Gbabijo",
      "Ibila",
      "Idigho",
      "Igbegunrin",
      "Igbo",
      "Igbobi",
      "Igbokoda",
      "Igbolomi",
      "Ikale Camp",
      "Iloro",
      "Ilu Sosi",
      "Imoluwa",
      "Ita",
      "Italita Camp",
      "Itebukunmi",
      "Job Camp",
      "Korolo",
      "Kugbonre",
      "Kurugbene",
      "Legha",
      "Lerenren",
      "Logede Camp",
      "Madagbayi",
      "Magbehinwa",
      "Magbojuri",
      "Mahin",
      "Mahintedo",
      "Maran",
      "Moferere",
      "Mogunyanje",
      "Motiala",
      "Motoro",
      "Odun Oloja",
      "Odun Oluma",
      "Odun Oroyo",
      "Odunmogun",
      "Ogorogo",
      "Ohaketa Camp",
      "Ojan",
      "Oke Etigho",
      "Okishilo",
      "Okoga",
      "Okunniyi",
      "Olosunmeta",
      "Opolo",
      "Orere",
      "Oribero",
      "Orimoloye",
      "Orioke Iwamimo",
      "Oriranyin",
      "Orofin Camp",
      "Oropo Zion",
      "Oroyomi",
      "Pete-Inu",
      "Piawo",
      "Ramasilo",
      "Seja Odo",
      "Seja Oke",
      "Seluwa",
      "Tedo Camp",
      "Tomoloju",
      "Tomoloju Camp",
      "Ugbaha",
      "Zion Gbabijo",
      "Zion Igbokoda",
      "Zion Mahintedo",
      "Zion Ogogoro"
    ]
  },
  {
    state: "Osun",
    lga: "Ijale",
    postal_codes: [
      "352116"
    ],
    streets: [
      "Ubale nla",
      "Ugbage",
      "Ugbo",
      "Ugbonla",
      "Womi Tearen",
      "Yaye",
      "Zion Ikerigho",
      "Zion Iluabo",
      "Ilowo ogunsemore",
      "Abetobo zion",
      "Abokiti",
      "Ago Alufa",
      "Ago nati",
      "Ajegunle",
      "Alagbom zion",
      "Alagbon",
      "Amehin",
      "Apata ilaje",
      "Asumaga",
      "Awoye",
      "Ayetoro",
      "Bijimi",
      "Bowoto",
      "Eke atiye",
      "Eke baale",
      "Eke didi",
      "Eke ilutitun",
      "Eke itiola",
      "Eke moki",
      "Eke nla",
      "Eke ofolajetan",
      "Eke yonren",
      "Ernna ogbeni",
      "Erunna",
      "Erunna lagbe",
      "Gbagara",
      "Idogun",
      "Idogun ayadi",
      "Idogun ehinmore",
      "Ikorigho",
      "Ilepete",
      "Ilowo",
      "Ilowo ayetoro",
      "Ilowo Nla",
      "Iluabo",
      "Imoluwa",
      "Jirinwo",
      "Lepe",
      "Molutehin",
      "Obe Adun",
      "Obe akingboye",
      "Obe apata",
      "Obe Arenewo",
      "Obe Dapo",
      "Obe Enikanselu",
      "Obe ifenla",
      "Obe Iji",
      "Obe Jedo",
      "Obe Magbe",
      "Obe Nla",
      "Obe Ogbaro",
      "Obe Olomore",
      "Obe Orisabinone",
      "Obe Rebimino",
      "Obe Rewoye",
      "Obe Sedara",
      "Odofado",
      "Odonla",
      "Odonla meduoye",
      "Odun Ogungbeje",
      "Odun ojabireni",
      "Odun oriretan",
      "Odun Oyinbo",
      "Odun Yonren",
      "Ogbongboro",
      "Ogboti",
      "Oghoye",
      "Ojumole",
      "Okun ipin",
      "Olotu",
      "Olotu kuwo",
      "Olotu wiye",
      "Olotu yara",
      "Orioke Harama",
      "Oroto",
      "Otumara",
      "Otumare se- side",
      "Owoleba",
      "Saheyi",
      "Uba Korigho",
      "Ubale",
      "Ubale kekere"
    ]
  },
  {
    state: "Osun",
    lga: "Ile-Oluji/okeigbo",
    postal_codes: [
      "351110"
    ],
    streets: [
      "Agbabakawodi Club 71"
    ]
  },
  {
    state: "Osun",
    lga: "Ile-Oluji/okeigbo",
    postal_codes: [
      "351108"
    ],
    streets: [
      "Aba Ojoja Aba Panu",
      "Igbo Oiodumare 11"
    ]
  },
  {
    state: "Osun",
    lga: "Odigbo",
    postal_codes: [
      "350102"
    ],
    streets: [
      "Abojupa I",
      "Abojupa II",
      "Adeogun",
      "Adigbolu",
      "Agbirigidi",
      "Agunla",
      "Ajebamidele",
      "Ajebamidele Daodu",
      "Ajegunle Elepa",
      "Alagbo",
      "Alayumire",
      "Araromi",
      "Arato Ologo",
      "Arowole",
      "Asana akinyemi",
      "Asana Famule",
      "Asana Fatanmi",
      "Asana Kode",
      "Asana Pakoyi",
      "Atari-Oke I&II",
      "Atototan",
      "Ayedarade",
      "Ayede Adeboyeku",
      "Ayue",
      "Balagbe",
      "Balewa",
      "Bolorunduro Idi Osan",
      "Bolorunduro Sanni",
      "Fasawe",
      "Gbamrinlegi",
      "Ibasayin",
      "Irowa",
      "Ita Efun",
      "Joseye",
      "Karimu",
      "Kokumo",
      "Kolawole",
      "Laleipa",
      "Ologunba",
      "Olojo Faguwa",
      "Olorunkemi",
      "Oloyede",
      "Omoboyewa",
      "Omogunsoye",
      "Omoyoge",
      "Orisa Egbe",
      "Rubber Para",
      "Seriki",
      "Sokoto",
      "Sopotosepete",
      "Wasini-Odunwo"
    ]
  },
  {
    state: "Osun",
    lga: "Odigbo",
    postal_codes: [
      "350103"
    ],
    streets: [
      "Adejayan",
      "Adewakun",
      "Agba",
      "Ajebamibo",
      "Akinkuhinmi",
      "Akinladenu",
      "Akinpeloye",
      "Awawye",
      "Edinmolota",
      "Fawehinmi",
      "Kajola",
      "Lipepeye",
      "Lota Adegasoye",
      "Lota-Akinseye",
      "Lota-Gbaje",
      "oloronbo",
      "Olorunsogo",
      "Olowosunmoye",
      "Shendurowo"
    ]
  },
  {
    state: "Osun",
    lga: "Odigbo",
    postal_codes: [
      "350106"
    ],
    streets: [
      "Aba-Panu",
      "Ago Alane",
      "Ago-Alaye",
      "Ago-Baale",
      "Ago-Ibadan",
      "Ago-Jeremiah",
      "Ago-Paul",
      "Agrifon Village",
      "Ajebanbo",
      "Ajebandele",
      "Araromi-obu",
      "Aujeseun",
      "Ayesan",
      "Ayetimbo",
      "Bakuo",
      "Basola",
      "Bolorunduro",
      "Erinjomo",
      "Gbegude",
      "Gbogi",
      "Good Luck",
      "Ifara",
      "Igo Village",
      "Imorun",
      "Kangidi Camp",
      "Leege",
      "Lisagbede",
      "Nursery",
      "Ogunlepa",
      "Oil Palm Camp",
      "Okefare",
      "Olaibon",
      "Olomiro",
      "Oloruntedo",
      "Oloruntedo I",
      "Oluwa Forest Reserve",
      "Onipaanu",
      "Oniparaga",
      "Orisunbare",
      "Paranta",
      "Raphael",
      "Saba"
    ]
  },
  {
    state: "Osun",
    lga: "Odigbo",
    postal_codes: [
      "350107"
    ],
    streets: [
      "Aba Alafia",
      "Aba Ilaje",
      "Aba Jimoh",
      "Aba Raphael",
      "Aba Roder",
      "Aba Wole",
      "Abapanu",
      "Aforestation Project",
      "Ajebanbo",
      "Ajebandele",
      "Badee",
      "Bolomudureo II",
      "Bolorunduro I",
      "Jagiodo",
      "Kajola",
      "Komowa Camp",
      "Kosem",
      "Labon Camp",
      "Lalepa",
      "Lisa",
      "Makinde",
      "Obadore",
      "Olokuta I",
      "Oloruntedo",
      "Olotua II",
      "Onipetes",
      "Onitea",
      "Orita Ajebanbo",
      "Sakoto I",
      "Sakoto II",
      "Temidire"
    ]
  },
  {
    state: "Osun",
    lga: "Odigbo",
    postal_codes: [
      "350101"
    ],
    streets: [
      "Aba Eire Lucas",
      "Aba Fasu",
      "Aba James",
      "Aba-Ojoja",
      "Aba-Panu",
      "Abagun",
      "Aiyede",
      "Ajegunle",
      "Ajeloro",
      "Alarere",
      "Arato Ologo",
      "Awo-Odekunle",
      "Awopeju",
      "Ayede Adeboyegun",
      "Azan Fatanmi",
      "Erin Titun",
      "Idi-Asan",
      "Igbo Olodumare I",
      "Igbo-Olodumare II",
      "Ode- Okuta",
      "Ode-Alafia I",
      "Ode-Alafia II",
      "Omilaje",
      "Omoyogba",
      "Orisumbare",
      "Temidire"
    ]
  },
  {
    state: "Osun",
    lga: "Oktipupa",
    postal_codes: [
      "350104"
    ],
    streets: [
      "Abisoro Camp",
      "Abogedegbe",
      "Adegoju Camp",
      "Aduwo Camp",
      "Agbere",
      "Ago Akerun Camp",
      "Ago Gbagudu",
      "Ago Taiwo",
      "Ajana Camp",
      "Akinbulure Camp",
      "Awolowo Camp",
      "Calabar Camp Idepe",
      "Dugbolu",
      "Egure Jomo",
      "Farm-Settlement",
      "Herbert Camp",
      "Igborogbo"
    ]
  },
  {
    state: "Osun",
    lga: "Ondo West/East",
    postal_codes: [
      "351104"
    ],
    streets: [
      "Aboba",
      "Adeoye",
      "Ajaba-Alafia",
      "Ajegunle",
      "Akinyosoye",
      "Aratu-Olojo",
      "Aratundin",
      "Ayetimbo",
      "Ayetoro",
      "Fadani",
      "Gbaghengha",
      "Gbagia-Ile",
      "Gbagia-Oja",
      "Gbengbo",
      "Gbokuta",
      "Ilutitun",
      "Irowa",
      "Laje",
      "Lijoka",
      "Losan I",
      "Losan II",
      "Losare",
      "Obado",
      "Oigbe",
      "Oluwabasiri",
      "Onisoosi",
      "Orisunmi",
      "Ounkeko",
      "Temidire"
    ]
  },
  {
    state: "Osun",
    lga: "Ondo West/East",
    postal_codes: [
      "351106"
    ],
    streets: [
      "Ajebamo",
      "Ayikun",
      "Dudu",
      "Ita Oba",
      "Laagba",
      "Leruku",
      "Leutu",
      "Lolorunranmilowo",
      "Olorunsefunmi",
      "Ugbo"
    ]
  },
  {
    state: "Osun",
    lga: "Ondo West/East",
    postal_codes: [
      "351102"
    ],
    streets: [
      "Aleru",
      "Araromi",
      "Baikin",
      "Bolorunduro",
      "Igba",
      "Igbo-Oja",
      "Ireje",
      "Kayola",
      "Laworo",
      "Lodasa",
      "Logara",
      "Lomoso",
      "Mobire",
      "Obun-Ewi",
      "Obun-Ondo",
      "Omiluri",
      "Ulasimi"
    ]
  },
  {
    state: "Osun",
    lga: "Ondo West/East",
    postal_codes: [
      "351101"
    ],
    streets: [
      "Abusoro",
      "Ajebambo",
      "Ajebamidele",
      "Apaja",
      "Araromi-Oke",
      "Ayesanmi",
      "Basola",
      "Gbokufa",
      "Igbo-Ake",
      "Ikunja",
      "Ironsi",
      "Itagbogi",
      "Lapawe",
      "Lasoro",
      "Lugbogi",
      "Masole",
      "Mobayode",
      "Modeboayo",
      "Moferere",
      "Mojolu",
      "Motadale",
      "Orisunmibare",
      "Sasere"
    ]
  },
  {
    state: "Osun",
    lga: "Ondo West/East",
    postal_codes: [
      "351103"
    ],
    streets: [
      "Aba-Ikirun",
      "Adaja",
      "Adeyanju",
      "Aiyetoro",
      "Akintewe",
      "Anigbogi",
      "Aponla",
      "Apurere",
      "Augusts",
      "Bagbe",
      "Doherty",
      "Epe",
      "Erinla",
      "Gbandan",
      "Igbindo",
      "Iguusin",
      "Ilunla",
      "Jegunle",
      "Kolawole",
      "Komowa",
      "Labosipo",
      "Lafiaji",
      "Lamu",
      "Leepo",
      "Leku",
      "Lemoso",
      "Leyowo",
      "Lipepeye",
      "Litetu",
      "Lobi",
      "Logaara",
      "Lomututu",
      "Lotgbo",
      "Mobolade",
      "Modebiayo",
      "Number",
      "Obada",
      "Obadere",
      "Obuakekere",
      "Odowo",
      "Ogho",
      "Ogundele",
      "Oju-Oluwa",
      "Oke-Alafia",
      "Okekun",
      "Okeruku",
      "Oladapo",
      "Olorun Sogo",
      "Olorun-Gbadurami",
      "Olorunsefunmi",
      "Oloruntedo",
      "Orisunmibare",
      "Orunbato",
      "Osun",
      "Otokola",
      "Owoele",
      "Sade",
      "Sasere",
      "Sokoto",
      "Solo",
      "Sopotospete",
      "Temidire",
      "Tokunbo",
      "Tolagbola",
      "Urore",
      "Yeu"
    ]
  },
  {
    state: "Osun",
    lga: "Ondo West/East",
    postal_codes: [
      "351105"
    ],
    streets: [
      "Ajabamboorin",
      "Asantan-Fbe",
      "Asantan-Oja",
      "Awaye I & II",
      "Awoduyi",
      "Ayadi",
      "Ayetoro",
      "Baipie",
      "Ebunla",
      "Elikenah",
      "Fagbo",
      "Fagbo-Centre",
      "Gbolagun",
      "Ighori",
      "Jeun",
      "Kooni",
      "Loka",
      "Losare",
      "Moraje",
      "Oke-Opa",
      "Oke-Oya",
      "Okegegere",
      "Omifunfun",
      "Omunutun",
      "Osun",
      "Otalupe",
      "Owena-Tepo",
      "Owomamowo",
      "Sasere",
      "Soko",
      "Tepo"
    ]
  },
  {
    state: "Osun",
    lga: "Owo",
    postal_codes: [
      "341104"
    ],
    streets: [
      "Amirin",
      "Ijegunmon",
      "Ilale",
      "Ilema",
      "Isijogun",
      "Keji",
      "Ogain"
    ]
  },
  {
    state: "Osun",
    lga: "Owo",
    postal_codes: [
      "341107"
    ],
    streets: [
      "Eporo",
      "Gbadegun",
      "Oke-Camp",
      "Ulura"
    ]
  },
  {
    state: "Osun",
    lga: "Owo",
    postal_codes: [
      "341103"
    ],
    streets: [
      "Ago Oloko",
      "Aladie Ofi",
      "Alo",
      "Molege",
      "Okiti Ota",
      "Pole",
      "Uwese Omosule"
    ]
  },
  {
    state: "Osun",
    lga: "Owo",
    postal_codes: [
      "341105"
    ],
    streets: [
      "Igbo-Oke",
      "Obaso Oto",
      "Odo",
      "Riya",
      "Sasore"
    ]
  },
  {
    state: "Osun",
    lga: "Owo",
    postal_codes: [
      "341102"
    ],
    streets: [
      "Igbe",
      "Ijelu",
      "Oyoyo",
      "Umoje",
      "Upo"
    ]
  },
  {
    state: "Osun",
    lga: "Owo",
    postal_codes: [
      "341101"
    ],
    streets: [
      "Amehinti",
      "Ijebu Owo",
      "Obaseto",
      "Ojana",
      "Ugbeta",
      "Ugbo-Agbo"
    ]
  },
  {
    state: "Osun",
    lga: "Owo",
    postal_codes: [
      "341106"
    ],
    streets: [
      "Ago",
      "Ago-Paanu",
      "Ose Ohere",
      "Yeye"
    ]
  },
  {
    state: "Osun",
    lga: "Owo",
    postal_codes: [
      "341108"
    ],
    streets: [
      "Aruwajoye",
      "Asolo",
      "Kajola-Ode",
      "Odofin",
      "Oke Odo"
    ]
  },
  {
    state: "Oyo",
    lga: "Afijio",
    postal_codes: [
      "211102"
    ],
    streets: [
      "Aba Ibadan",
      "Aba Kasia",
      "Akinmorin",
      "Alapadi",
      "Anfelerin",
      "Bali",
      "Basi",
      "Ekewa",
      "Eleko",
      "Elepe",
      "Elesu",
      "Elewebe",
      "Fadare",
      "Idiito",
      "Ijefon",
      "Ile Olufi",
      "Imeleke",
      "Iseke",
      "Jagun",
      "Jobele",
      "Jokan",
      "Kolobo",
      "Lanipekun",
      "Lapiti",
      "Oke",
      "Olokiti",
      "Oniyanrin",
      "Sulu"
    ]
  },
  {
    state: "Oyo",
    lga: "Afijio",
    postal_codes: [
      "211106"
    ],
    streets: [
      "Aba Bara",
      "Aba Ogunremi",
      "Aba Olori",
      "Aiyekale",
      "Ajegunle",
      "Apaara",
      "Asipa",
      "Awe",
      "Emiabata",
      "Idi Agbon",
      "Idi Orpa",
      "Idimangoro",
      "Ijado",
      "Isale Apata",
      "Jabata",
      "Kiyesemi",
      "Kosobo",
      "Laraniyi",
      "Moromipin",
      "Olukolu",
      "Oluode",
      "Onfunfun"
    ]
  },
  {
    state: "Oyo",
    lga: "Afijio",
    postal_codes: [
      "211104"
    ],
    streets: [
      "Adekunfe",
      "Agbaakin",
      "Bello",
      "Dakeja",
      "Egbejoda",
      "Fiditi",
      "Idowu Oko",
      "Ijaiye Ojutaye",
      "Irepodun Village",
      "Modeni"
    ]
  },
  {
    state: "Oyo",
    lga: "Afijio",
    postal_codes: [
      "211105"
    ],
    streets: [
      "Abeodo",
      "Aburumaku",
      "Agbonrin",
      "Ago Fulani",
      "Agunbiade",
      "Ajuwon",
      "Akee",
      "Akesapon",
      "Akinpelu",
      "Akodudu",
      "Akuo",
      "Alapinni",
      "Alawusa",
      "Anti",
      "Aribambo",
      "Aridiogo",
      "Arin",
      "Eleekara",
      "Eleyele",
      "Fadari",
      "Ilora",
      "Obananko",
      "Obanlete",
      "Ogunwemimo",
      "Ojutaye",
      "Olorieru",
      "Olukosolu",
      "Olukotun",
      "Oluwatedo",
      "Onikoko",
      "Oniluru",
      "Sakutu",
      "Temidire Farm Sett."
    ]
  },
  {
    state: "Oyo",
    lga: "Afijio",
    postal_codes: [
      "211107"
    ],
    streets: [
      "Agoyo",
      "Ajana",
      "Ajobo",
      "Arulogun",
      "Atan",
      "Atente",
      "Hosi",
      "Ilu Aje",
      "Imini",
      "Isioye",
      "Japeta",
      "Lakanpa",
      "Ojerinde",
      "Okelagun",
      "Olounde",
      "Olowa",
      "Waya"
    ]
  },
  {
    state: "Oyo",
    lga: "Afijio",
    postal_codes: [
      "211103"
    ],
    streets: [
      "Aba Jagun",
      "Ajayi",
      "Akinola",
      "Iware",
      "Labe",
      "Molade",
      "Ogunkanmi",
      "Ojerinde",
      "Sekeseke"
    ]
  },
  {
    state: "Oyo",
    lga: "Akinyle",
    postal_codes: [
      "200135"
    ],
    streets: [
      "Agbedo",
      "Ajibade",
      "Akingbala",
      "Alabata",
      "Alagbaa",
      "Balogun",
      "Dabadango",
      "Elekuru",
      "Lakeye",
      "Olode",
      "Olorisa",
      "Onibon-Nla"
    ]
  },
  {
    state: "Oyo",
    lga: "Akinyle",
    postal_codes: [
      "200136"
    ],
    streets: [
      "Agbirigidi",
      "Ajobo",
      "Akingbala",
      "Akinjero 1 & II",
      "Akinyele",
      "Alagbaa",
      "Babalawo",
      "Iba",
      "Irepodun",
      "Isabiyi",
      "Solalu"
    ]
  },
  {
    state: "Oyo",
    lga: "Akinyle",
    postal_codes: [
      "200134"
    ],
    streets: [
      "Adebayo",
      "Agbongun",
      "Ajobo",
      "Akinaje",
      "Akinode",
      "Aroro",
      "Arulogun",
      "Atere",
      "Balogun",
      "Eniosa",
      "Igboloyin",
      "Ogunranti",
      "Olanla",
      "Oluwo",
      "Salako"
    ]
  },
  {
    state: "Oyo",
    lga: "Akinyle",
    postal_codes: [
      "200137"
    ],
    streets: [
      "Agbonrin",
      "Ajibode",
      "Atan Ojedele",
      "Atan-Nla",
      "Bamidele",
      "Fagbenro",
      "Fagunwa",
      "Idi-Aayan",
      "Ijaye Ajeja",
      "Iware",
      "Lalare",
      "Odunewu",
      "Ojedeji",
      "Olonitutu",
      "Saanu",
      "Sangobon",
      "Tola larumo"
    ]
  },
  {
    state: "Oyo",
    lga: "Akinyle",
    postal_codes: [
      "200139"
    ],
    streets: [
      "Agbagi",
      "Alade",
      "Alasoosun",
      "Atapa",
      "Ayepola",
      "Ekefa",
      "Elepo",
      "Faleye",
      "Idiapa",
      "Ikereku",
      "Ileyioku",
      "Labode",
      "Morowonaa",
      "Obada",
      "Ogbongari",
      "Ogunjinmi",
      "Ogunjinmi Egan",
      "Olanla",
      "Olunlosin",
      "Onikarahun",
      "Osayindeyi",
      "Oyada"
    ]
  },
  {
    state: "Oyo",
    lga: "Akinyle",
    postal_codes: [
      "200140"
    ],
    streets: [
      "Akinwumi",
      "Arikanki",
      "Fakore",
      "Igbagbo",
      "Iroko",
      "Motunde",
      "Olowogbo",
      "Onisigun",
      "Oretu",
      "Taiwo"
    ]
  },
  {
    state: "Oyo",
    lga: "Akinyle",
    postal_codes: [
      "200132"
    ],
    streets: [
      "Adeosun",
      "Ajibode",
      "Akobo",
      "Apapa",
      "Dabir",
      "Idi Ose",
      "Idi-Iroko",
      "Kajorepo",
      "Kakun",
      "Lanibe",
      "Mokankan",
      "Moniya",
      "Odogbo",
      "Ojoo",
      "Okeona",
      "Olomo",
      "Olugbode",
      "Onilabu",
      "Orogun",
      "Oyatola",
      "Sada",
      "Sasa"
    ]
  },
  {
    state: "Oyo",
    lga: "Akinyle",
    postal_codes: [
      "200138"
    ],
    streets: [
      "Abatan",
      "Adeogun",
      "Adifa",
      "Amosun",
      "Asania",
      "Idi Ori",
      "Ileba",
      "Ojerinde",
      "Olode",
      "Onidundu",
      "Onigbongbo",
      "Salako",
      "Togiri"
    ]
  },
  {
    state: "Oyo",
    lga: "Akinyle",
    postal_codes: [
      "200133"
    ],
    streets: [
      "Anisere",
      "Asani",
      "Ejitolu",
      "Elewintan",
      "Folarin",
      "Idi-Odan",
      "Mele",
      "Molarere",
      "Okegbemi",
      "Olorisaoko",
      "Oyodo"
    ]
  },
  {
    state: "Oyo",
    lga: "Atiba",
    postal_codes: [
      "211108"
    ],
    streets: [
      "Aaatan",
      "Abolupe",
      "Afonja",
      "Agbaa",
      "Agbaakin",
      "Agbaka",
      "Agbalowo-Asa",
      "Agberinde",
      "Agunpopo",
      "Ajalaruru",
      "Ajegunle",
      "Ajikobi",
      "Akaparo",
      "Akinku",
      "Alaafin Palace",
      "Alubata",
      "Alusekere",
      "Are-Eromasanyin",
      "Aremo Area",
      "Asanminu",
      "Ashamu",
      "Ashipa",
      "Ayetoro",
      "Baago",
      "Balogun Maje",
      "Bangudu",
      "Basorun",
      "Ekesan",
      "Eleke",
      "Elerinle",
      "Elewi",
      "Gaa Bale Fulani",
      "Gbangba Taylor",
      "Gbanta",
      "Ijawaya",
      "Ikolaba",
      "Ile-Ewe",
      "Ilowagbade",
      "Ilusinmi",
      "Iyalamu",
      "Jowo Ese",
      "Keeto",
      "Koloko",
      "Koso",
      "Lagbondoko Area",
      "Latula",
      "Obagbori",
      "Ode Moje",
      "Ofa-Meta",
      "Ogbegbe",
      "Oke Oloola Area",
      "Oke-Afin Area",
      "Olokun Esin",
      "Olugbile",
      "Ona-Aka",
      "Onireko",
      "Onre Bare",
      "Oota",
      "Oridota",
      "Origbemidele",
      "Orokoroko",
      "Otefon",
      "Saakin",
      "Saamu",
      "Sabo",
      "Sangolokeke",
      "Sarumi",
      "St. Andrews Area",
      "Tak"
    ]
  },
  {
    state: "Oyo",
    lga: "Egbeda",
    postal_codes: [
      "200114"
    ],
    streets: [
      "Adeyadi",
      "Alagbo",
      "Ayede",
      "Buramo",
      "Fatade",
      "Fayo",
      "Koloko"
    ]
  },
  {
    state: "Oyo",
    lga: "Egbeda",
    postal_codes: [
      "200109"
    ],
    streets: [
      "Lamuregun",
      "Mapo-Egbeda",
      "Molade Ayedaade",
      "Mosafejo",
      "New Gbagi",
      "Nigeria Breweries",
      "Olo",
      "Olodi",
      "Olopo Metta",
      "Olorisaoko",
      "Olowo",
      "Oloya",
      "Olugbojo",
      "Onipepeye",
      "Onisade",
      "Oremeji",
      "Reji Sekere",
      "Sawmill",
      "Tanmo",
      "Abepe",
      "Adegbayi",
      "Adekola",
      "Adelabu",
      "Adogba",
      "Agbowo Village",
      "Agoro",
      "Ajia",
      "Ajule-Alagbaa",
      "Alakia",
      "Alarere",
      "Alarobo",
      "Apete",
      "Apoku",
      "Arolu",
      "Asaju",
      "Ayepe",
      "Bole Village",
      "Egbalekan",
      "Egbeda",
      "Idi-Mango",
      "Jagun",
      "Koroboto"
    ]
  },
  {
    state: "Oyo",
    lga: "Egbeda",
    postal_codes: [
      "200113"
    ],
    streets: [
      "Adeleye",
      "Afinti",
      "Ajia",
      "Ajiwogbo",
      "Akinlomo",
      "Aloba",
      "Ataari",
      "Gberinmi",
      "Jooda",
      "Kolayan",
      "Moje",
      "Olodan",
      "Olokeke",
      "Oloro",
      "Olosun",
      "Onibata",
      "Pagun",
      "Solowojaiye"
    ]
  },
  {
    state: "Oyo",
    lga: "Egbeda",
    postal_codes: [
      "200111"
    ],
    streets: [
      "Aba Igbo",
      "Ajo",
      "Akinluwo",
      "Akorede",
      "Aloko",
      "Egbe",
      "Elesan",
      "Gbenku",
      "Idi Osan",
      "Jeriyin",
      "Koloko",
      "Kumapayi",
      "Maje",
      "Odan",
      "Ogaala",
      "Ogan-Ango",
      "Ojujinle",
      "Ojuolape",
      "Oki",
      "Oko",
      "Oko-Omi",
      "Olodo",
      "Olukunle",
      "Wakajaiye",
      "Wofun"
    ]
  },
  {
    state: "Oyo",
    lga: "Egbeda",
    postal_codes: [
      "200110"
    ],
    streets: [
      "Awaye",
      "Awowo",
      "Erinmi",
      "Idogo",
      "Ilaro I & II",
      "Olumakun",
      "Osegere"
    ]
  },
  {
    state: "Oyo",
    lga: "Egbeda",
    postal_codes: [
      "200112"
    ],
    streets: [
      "Alagbede",
      "Alaikola",
      "Apaso",
      "Apoku",
      "Efunwole",
      "Gidigidi",
      "Ibiti",
      "Kasumu",
      "Odode",
      "Ore I,",
      "Ore II",
      "Owebaale",
      "Yati"
    ]
  },
  {
    state: "Oyo",
    lga: "Ibarapa North",
    postal_codes: [
      "201105"
    ],
    streets: [
      "AgunOjekunle",
      "Aiyete",
      "Ajelanwa",
      "Akowe",
      "Alagbaa",
      "Alapala",
      "Apagbo",
      "Elewure",
      "Gbodiko",
      "Gboko",
      "Iki",
      "KajolaKajola Shipa",
      "Oba",
      "Ojekinde",
      "Okugba",
      "Onipede",
      "Opomu",
      "Tobalogun",
      "Ture Origi"
    ]
  },
  {
    state: "Oyo",
    lga: "Ibarapa North",
    postal_codes: [
      "201007"
    ],
    streets: [
      "Ajegunle",
      "Akoya",
      "Asunnara",
      "Egbe Omo",
      "Elegbeda",
      "Idiope",
      "Igangan",
      "Olokete",
      "Owode"
    ]
  },
  {
    state: "Oyo",
    lga: "Ibarapa North",
    postal_codes: [
      "201106"
    ],
    streets: [
      "Adeagbo",
      "Ahoro",
      "Ajegunle",
      "Ajelanwa",
      "Alaparun",
      "Gbelckale",
      "Itumeta",
      "Kongo",
      "Oyee",
      "Tapa"
    ]
  },
  {
    state: "Oyo",
    lga: "Ido",
    postal_codes: [
      "200130"
    ],
    streets: [
      "Abaoko Esu",
      "Abigbinde",
      "Adegbite",
      "Agubi",
      "Ajibade",
      "Akindele",
      "Akinware",
      "Akinware/Asoju Sangote",
      "Akinyanran",
      "Akufo",
      "Alajata",
      "Alapata",
      "Alarabo",
      "Aleeyan",
      "Apata",
      "Araromi",
      "Batake",
      "Eboade",
      "Elesinfunfun",
      "Fagbogo",
      "Idi Oro",
      "Idiya",
      "Ile Tuntun",
      "Ladimeji",
      "Ladunni",
      "Latayo",
      "Morakinyo",
      "Ojeniran",
      "Okedina",
      "Okeowo",
      "Okunsinde Otun",
      "Olawoyin",
      "Olokogboro",
      "Olonwe",
      "Oloode",
      "Omojoro",
      "Onigbinde",
      "Onikonko",
      "Onisago",
      "Opaeye",
      "Owolabi",
      "Oyawole",
      "Pakuru",
      "Tokan",
      "Yidi"
    ]
  },
  {
    state: "Oyo",
    lga: "Ido",
    postal_codes: [
      "200129"
    ],
    streets: [
      "Aba Emo",
      "Aba Oke",
      "Adelogun",
      "Adesekun",
      "Akerele",
      "Akilo",
      "Akindeji",
      "Akowooloti",
      "Alako",
      "Apete",
      "Awotan",
      "Ayegun",
      "Baale",
      "Dada",
      "Elere",
      "Eleyele",
      "Erinwusi",
      "Fasan",
      "Iddo",
      "Idi-Amu",
      "Idi-Igbaro",
      "Idi-Oro Elewa",
      "Ijaybbawo",
      "Ilaju",
      "Keeditan",
      "Koguo",
      "Langbin",
      "Latunji",
      "Odebode",
      "Oderemi",
      "Odetola",
      "Ogunrinde",
      "Oguo",
      "Okunnawo",
      "Oloro",
      "Onigbodogi",
      "Onikanga",
      "Onikede",
      "Oniuu",
      "Saliu",
      "Sango",
      "Sinko"
    ]
  },
  {
    state: "Oyo",
    lga: "Ido",
    postal_codes: [
      "200131"
    ],
    streets: [
      "Aba Araba",
      "Abidogun",
      "Abiona",
      "Agbopo",
      "Ajobo",
      "Akankan",
      "Alade",
      "Alakoso",
      "Ami Adio",
      "Anisere",
      "Apaoyin",
      "Atere",
      "Baako",
      "Bakatari",
      "Balogun Alawusa",
      "Bode-gbo",
      "Egannarin",
      "Elenusonso",
      "Eleso",
      "Faleye",
      "Falogun",
      "Fenwa",
      "Idi-Ahouna",
      "Kuye",
      "Lasokun/Araromi",
      "Odo-Ona",
      "Odufemi",
      "Oganla",
      "Ogundele-Alaho",
      "Oke-Alaro",
      "Oloka",
      "Oloko",
      "Oloya",
      "Oloye-Oyekan",
      "Oloyo",
      "Omowunmi",
      "Onidoko",
      "Onigbagbo",
      "Salako",
      "Siba",
      "Tade"
    ]
  },
  {
    state: "Oyo",
    lga: "Irepo",
    postal_codes: [
      "212101"
    ],
    streets: [
      "Alagbon",
      "Alegongo",
      "Amuda Aro",
      "Apata",
      "Arogbe",
      "Atipa",
      "Ayifo",
      "Ayola",
      "Baale Ajila",
      "Baba Ilorin",
      "Barunganma",
      "Budo Ibadan",
      "Budo Abu",
      "Budo Ago",
      "Budo Aifo",
      "Budo Diedie",
      "Budo Fatowa",
      "Budo Gesi",
      "Budo Ibariba",
      "Budo Ido Akun",
      "Budo Igboho",
      "Budo Iseyi",
      "Budo Jagun",
      "Budo Kilani",
      "Budo Moradesa",
      "Budo Mujemi",
      "Budo Mushi",
      "Budo Nla",
      "Budo Sabi",
      "Budo Sule",
      "Budo Suru",
      "Budo Woru",
      "Elerin",
      "Gaa Adu",
      "Gaa Apata",
      "Gaa Asapa",
      "Gaa Baale",
      "Gaa Gudu",
      "Gaa Idi",
      "Gaa Kumosa",
      "Gaa Momodu",
      "Gaa Sanni",
      "Gaa Tunku",
      "Gaa Umoru",
      "Iba",
      "Ibudo Adeigba",
      "Ibudo Ado",
      "Igbo Elemi",
      "Igboroko",
      "Iyayoyin",
      "Joore",
      "Kishi Township",
      "Kumbi",
      "Laha",
      "Odo Igbo",
      "Ojetete",
      "Ojo Aro",
      "Oko Oba",
      "Olokoto",
      "Onipako",
      "Oniyo",
      "Osalakin",
      "Sangoleye",
      "Seibu",
      "Sise Olowo",
      "Tesi",
      "Tesi-Idi Ero",
      "Wole Wole",
      "Yakubu",
      "Yerepe",
      "Aawe",
      "Abanla Agunla",
      "Adagbangba",
      "Agunbebe",
      "Aiyekale",
      "Ajanaa",
      "Ajetowa"
    ]
  },
  {
    state: "Oyo",
    lga: "Iseyin",
    postal_codes: [
      "202102"
    ],
    streets: [
      "Aagba",
      "Aba Nla",
      "Aba Tapa",
      "Abapan",
      "Abidioki",
      "Aboriso",
      "Abule Nla.",
      "Abule Oloola",
      "Adeagbo",
      "Adegbola",
      "Adekola",
      "Adeniji",
      "Ado",
      "Ajagbeegun",
      "Akoda",
      "Aladere",
      "Aladura",
      "Alagbede",
      "Amolegbe",
      "Anko",
      "Atapa",
      "Atunwa",
      "Aweye",
      "Awolese",
      "Ayanbule",
      "Baba Sango",
      "Balogun",
      "Egbebi",
      "Elekule",
      "Elewele",
      "Elewuro",
      "Eleyele",
      "Esinjowo",
      "Ewetunde",
      "Ireso",
      "Iserin",
      "Joloko",
      "Maya Oke",
      "Oba",
      "Obanase",
      "Odo Ogun",
      "Ogbigbi",
      "Olose Onike",
      "Olukela",
      "Onire",
      "Samson",
      "Tabiti",
      "Wasinmi"
    ]
  },
  {
    state: "Oyo",
    lga: "Iseyin",
    postal_codes: [
      "202101"
    ],
    streets: [
      "Aaba Titun",
      "Aba Ibadan",
      "Aba Sule",
      "Abugaga",
      "Abule Odo",
      "Adewuyi",
      "Adodo",
      "Afonja",
      "Ajagbadi.",
      "Ajofin",
      "Ajokete",
      "Akan",
      "Alagbede",
      "Alayan",
      "Alayin",
      "Aleshinloye",
      "Apata",
      "Apata Olodo",
      "Apenpe",
      "Asba Titun",
      "Asesu",
      "Asheru",
      "Baba Isale",
      "Balelayo",
      "Dokun",
      "Gboro",
      "Idi Emi",
      "Idi Igba",
      "Igbo Oloro",
      "Igbokandi",
      "Igbomara",
      "Igboro",
      "Igunrin",
      "Ikere",
      "Iseyin Township",
      "Itagbe",
      "Kajola",
      "Lokodu",
      "Odoomu",
      "Odooto",
      "Ogungbe",
      "Oke Edu",
      "Okese",
      "Olode",
      "Olode Olokosuru",
      "Olofin",
      "Olokolo",
      "Olokosun",
      "Olugbade",
      "Orita Merin",
      "Osantu",
      "Otiri Alagbado",
      "Pago"
    ]
  },
  {
    state: "Oyo",
    lga: "Iseyin",
    postal_codes: [
      "202103"
    ],
    streets: [
      "Aba Agba",
      "Aba Paanu",
      "Adebisi",
      "Adekola",
      "Afoyasoro",
      "Agelu",
      "Ago Olosun",
      "Ahiyangan",
      "Ajiyo",
      "Akinlabi",
      "Akinwumi",
      "Akiti Ponpo",
      "Alapako",
      "Alaro",
      "Alawure",
      "Apapasana",
      "Araromi",
      "Ayantade",
      "Budo Agba",
      "Dananu",
      "Daripapa",
      "Epipi",
      "Fidayi Papa",
      "Goke Sago",
      "Igbodudu",
      "Jagun Sagbo",
      "Maya",
      "Odo Ogba",
      "Ogbo Ilasa",
      "Ogboolasa",
      "Ogodu I",
      "Ogodu II",
      "Ogundipe",
      "Oguntunji",
      "Olohunde",
      "Oloje",
      "Olose",
      "Onikaninkanin",
      "Osogun",
      "Owonitola",
      "Sagbo Ile",
      "Salami",
      "Sekelade",
      "Temidire"
    ]
  },
  {
    state: "Oyo",
    lga: "Itesiwaju",
    postal_codes: [
      "202104"
    ],
    streets: [
      "Abugaga",
      "Alagbede",
      "Amuda Egunsola",
      "Ariyo",
      "Aroje",
      "Ayodele",
      "Baba Sango",
      "Balelayo",
      "Elekuku",
      "Hagbe",
      "Igboro",
      "Ipapo",
      "Isemi",
      "Kasia",
      "Oke Amu",
      "Okebi",
      "Okose",
      "Onisau",
      "Owode",
      "Panla"
    ]
  },
  {
    state: "Oyo",
    lga: "Itesiwaju",
    postal_codes: [
      "202106"
    ],
    streets: [
      "Ilaji",
      "Kajola",
      "Komu",
      "Kujifi",
      "Monmon",
      "Ogodu",
      "Ojurepepe",
      "Olekete",
      "Olukotun",
      "Olunlade",
      "Omopupa",
      "Orisunbare",
      "Oroki",
      "Aba Ogbomoso",
      "Adenle",
      "Adeta",
      "Agba",
      "Agbaruru",
      "Ago Fulani",
      "Ajibija.",
      "Akinsapon",
      "Amaja",
      "Amosun",
      "Apo Wuku",
      "Arigidana Isale",
      "Arigidana Oke",
      "Arikuyeri",
      "Asaja",
      "Baba Ode",
      "Bale Agbe",
      "Ehito",
      "Gelede",
      "Igbojaye",
      "Ijasan"
    ]
  },
  {
    state: "Oyo",
    lga: "Itesiwaju",
    postal_codes: [
      "202105"
    ],
    streets: [
      "Aba Paha",
      "Abidogun",
      "Ahere",
      "Alaga",
      "Apa Funwonleta",
      "Arogede",
      "Asaju Onileku",
      "Egbedoyin",
      "Okaka",
      "Onijokun",
      "Suberu"
    ]
  },
  {
    state: "Oyo",
    lga: "Iwajowa",
    postal_codes: [
      "202112"
    ],
    streets: [
      "Aiyegun",
      "Border Area",
      "Oha Village",
      "Wasinmi"
    ]
  },
  {
    state: "Oyo",
    lga: "Iwajowa",
    postal_codes: [
      "202114"
    ],
    streets: [
      "Aba Akinsapon",
      "Aba Ayetoro-Ile",
      "Aba Ifo Ere",
      "Aba Obelu",
      "Aba Oko Aje",
      "Aba Oloje",
      "Agbeji Village",
      "Alapa Village",
      "Asefisun Village I",
      "Asefisun village II",
      "Ayetoro Ile",
      "Dauda Village",
      "Ehinke",
      "Gaa Arole",
      "Gaa Arubiewe",
      "Gaa Atiku",
      "Gaa Saliu",
      "Gbedu Village",
      "Idiko-Ago",
      "Idogun Oko Oloti",
      "Igbole",
      "Iseni",
      "Itasa",
      "Keun II",
      "Madi Village",
      "Okan Village",
      "Oke Aba Village",
      "Ologbo",
      "Olopele",
      "Onipako Village",
      "Oyan",
      "Sabeleke"
    ]
  },
  {
    state: "Oyo",
    lga: "Iwajowa",
    postal_codes: [
      "202116"
    ],
    streets: [
      "Aba Jagba",
      "Aba Lamidi",
      "Alaidan",
      "Forekemi I",
      "Forekemi II",
      "Forekemi III",
      "Gaa Irete",
      "Idiko-Ile",
      "Igbo Ikun",
      "Igbo Olesin",
      "Igbo Olubi",
      "Igbodo",
      "Konkonbido",
      "LFI Farm Area",
      "Okola",
      "Omo Odo Oyinbo Village"
    ]
  },
  {
    state: "Oyo",
    lga: "Iwajowa",
    postal_codes: [
      "202110"
    ],
    streets: [
      "Otubu",
      "Saaki",
      "Sonson",
      "Temidire",
      "Tudi",
      "Igbo Eleeru",
      "Aba Aladura I",
      "Aba Alapinni",
      "Aba Arugbo Oto",
      "Aba Dabaru",
      "Aba Gbelekale",
      "Aba Makurdi",
      "Aba Okeho",
      "Aba Olokunola",
      "Aba Omodudu",
      "Aba Ontanyin",
      "Aba Soonsi",
      "Aba Tapa",
      "Abowoyagba",
      "Abule baba Isale",
      "Abule Lemomu",
      "Agba",
      "Agbaakin",
      "Agbegilori",
      "Ago",
      "Ajase",
      "Ajimati Village",
      "Akaparo Village",
      "Akinniku",
      "Alokolodo Village",
      "Apaobe",
      "Apata Ibadan",
      "Arigbejo",
      "Arole Ikoko",
      "Ayede",
      "Baba Igbagbo Village",
      "Baba Mogba",
      "Balogun Ofeefun",
      "Basipa",
      "Budo Iseyin",
      "Dango",
      "Eeri",
      "Eesunla",
      "Efunwumi",
      "Eleeru",
      "Elekokan",
      "Fedegbo",
      "Idi Ose",
      "Idi Kasia",
      "Idi Oro",
      "Igbanna",
      "Igbo Ako",
      "Igbo Odan",
      "Igbo Odun",
      "Ikia",
      "Imode",
      "Inamere",
      "Isagbon",
      "Jagun Leeri",
      "Joloko",
      "Karimu",
      "Lapaho",
      "Mogoji",
      "Odedudu",
      "Ofeegun",
      "Ofiki",
      "Ogbu I",
      "Ogbu II",
      "Ogbua",
      "Ojapa",
      "Oke Ago",
      "Okesu",
      "Olomopupo",
      "Olorunda",
      "Olosan",
      "Olowokese",
      "Olukoti",
      "Onikoro",
      "Oobo"
    ]
  },
  {
    state: "Oyo",
    lga: "Iwajowa",
    postal_codes: [
      "202113"
    ],
    streets: [
      "Abafon",
      "Alajuba",
      "Alapa",
      "Baba Jugu",
      "Ijio",
      "Laafin",
      "Ohori",
      "Okooko",
      "Oloro",
      "Pele",
      "Samo",
      "Yellow"
    ]
  },
  {
    state: "Oyo",
    lga: "Iwajowa",
    postal_codes: [
      "202115"
    ],
    streets: [
      "Aaapa",
      "Aba Aladura II",
      "Aba Fulani",
      "Aba Iteku",
      "Aba Josiah",
      "Aba Ogunlade",
      "Alaje",
      "Apara",
      "Apinni",
      "Ede",
      "Eyinke",
      "Igbogaa",
      "Ilaji-Ile",
      "Itee I",
      "Itee II",
      "Ogbere I",
      "Ogbere II",
      "Ogbere III",
      "Oke- Oyan",
      "Oke-Itunu",
      "Osofa",
      "Osuuru",
      "Tubu"
    ]
  },
  {
    state: "Oyo",
    lga: "Iwajowa",
    postal_codes: [
      "202111"
    ],
    streets: [
      "Aba Baba Sango",
      "Aba Adeniran",
      "Aba Alado",
      "Aba Alaye",
      "Aba Ayoola",
      "Aba Baba",
      "Aba Bamikarere \uFFFD Alajuba",
      "Aba Egbeda",
      "Aba Ele",
      "Aba Esudele",
      "Aba Ibadan I",
      "Aba Ibasun",
      "Aba Idi Igba",
      "Aba Igbo- Elewuro",
      "Aba Ilaji",
      "Aba Iseyin",
      "Aba kobinu",
      "Aba Kokumo",
      "Aba Odo Dudu",
      "Aba Okoro",
      "Aba Onigilori/Adesina",
      "Aba Osi",
      "Aba Saminu Ladele",
      "Adesina",
      "Agbaruru",
      "Agbonla/Tafa Village",
      "Aiyetoro Ile",
      "Ajekigbe Village",
      "Akoda",
      "Alahji Aibina Vill.",
      "Alajuba",
      "Alaraba Village",
      "Alugben",
      "Apakolo",
      "Apata",
      "Asipa",
      "Balu Village",
      "Eeye Village",
      "Egbedeyi",
      "Egideeye Village",
      "Elewuro",
      "Epo Village",
      "Falana",
      "Gaa Alhaji Dankaso",
      "Gaa Alhaji Diko",
      "Gaa Alhaji Gwani",
      "Gaa Gooro-Belu Village",
      "Gaa Idi-Igba",
      "Gaa Momodu",
      "Gaa Sanbo",
      "Gaa Sunmonu",
      "Galajimo",
      "Gbendeke",
      "Ibudo Oko Agbede",
      "Idi \uFFFD Iroko",
      "Idi Ero Village",
      "Idogun",
      "Iwa",
      "Iwere Ile",
      "Jalepi",
      "Kete",
      "Keun I Village",
      "Ogundeji",
      "Ogungbenle",
      "Ohori I Village",
      "Ohori II Village",
      "Oje Village",
      "Olomu",
      "Olurepepe",
      "Onigbongbo Village",
      "Owode",
      "Owure",
      "Sonyin",
      "Sooso I Village",
      "Sooso II Village",
      "Tafa Village",
      "Wayin"
    ]
  },
  {
    state: "Oyo",
    lga: "Ogbomoso South",
    postal_codes: [
      "210101"
    ],
    streets: [
      "Abepe Area",
      "Adeogun Area",
      "Agbede Ologbo",
      "Ahoyaya",
      "Aiyegun",
      "Akata",
      "Akunko Area",
      "Alafia Oluwa Area",
      "Alapata",
      "Arendala Area",
      "Arinkinkin",
      "Arowomole",
      "Garage Alaseju Area",
      "Ibapon",
      "Idi Isin",
      "Idi Ogbaa",
      "Idi Oro",
      "Igboyi",
      "Ijeru",
      "Ikeyinsi",
      "Ile Alagunmu",
      "Ilogbo",
      "Isapa",
      "Isoko",
      "Ita Olola",
      "Kolara Area",
      "Lagbedu",
      "Leper Colony",
      "Molete",
      "Odokoto Area",
      "Ogunbado",
      "Oguro",
      "Ojude Ajaawa Area",
      "Oke Alapata",
      "Oke Ijeru",
      "Oke-Oba Area",
      "Olodan",
      "Ologede",
      "Olope Marun",
      "Ore-Merin Area",
      "Otitoju",
      "Owolaake",
      "Petuo Area",
      "Seventh Day Adventist Area"
    ]
  },
  {
    state: "Oyo",
    lga: "Orelope",
    postal_codes: [
      "212104"
    ],
    streets: [
      "Aba Woru",
      "Aba Yekini",
      "Abo Mango",
      "Aboni Ayo",
      "Abule Soro",
      "Adefi",
      "Adenko",
      "Adeta",
      "Afun",
      "Agunla",
      "Ahoro Adan",
      "Ajagba",
      "Akingbasa",
      "Alaba",
      "Alagbon",
      "Alaguntan",
      "Alahji Beliki",
      "Alarode",
      "Amoke",
      "Apata Alaje",
      "Asode",
      "Ate",
      "Baaru",
      "Baba Aladura",
      "Baba Ogudu",
      "Baba Pupa Yaaye",
      "Baba Sango",
      "Budo Idoro",
      "Budo Igbetti",
      "Budo Ilorin",
      "Budo Iya Wule",
      "Budo Nla",
      "Budo Olowo",
      "Budo Otun",
      "Budo Oyo",
      "Budo Sika",
      "Budo Sule",
      "Dede",
      "Dogo",
      "Dongari",
      "Eesomi",
      "Eleja",
      "Faruku",
      "Fomu",
      "Gaa Baba Pupa",
      "Gaa Lagbanda",
      "Gaa Lambuo",
      "Gaa Musa Fulani",
      "Gaa Peepee",
      "Gaa Yellow",
      "Gaa Yisa Fulani",
      "Gbadegun",
      "Gungumi",
      "Igbonla",
      "Jagun",
      "Jegede",
      "Kaabi",
      "Kajola",
      "Kansa",
      "Kujifi",
      "Kunbi",
      "Lasebu",
      "Loko",
      "Lube",
      "Odo Ogun",
      "Odo Oloko",
      "Odo Owo",
      "Odujin",
      "Ogbora",
      "Ogun Agbede",
      "Ogunniyi",
      "Oke Aran",
      "Oke Bukun",
      "Ologede",
      "Olomoba",
      "Olose",
      "Oluwoko",
      "Onigbaa",
      "Onile-Aro",
      "Onipako",
      "Onsile Oyo",
      "Opoo",
      "Ori Oke",
      "Salu I",
      "Salu II",
      "Sooro",
      "Yaaye Bunmi",
      "Yewere"
    ]
  },
  {
    state: "Oyo",
    lga: "Orelope",
    postal_codes: [
      "212103"
    ],
    streets: [
      "Bonni",
      "Igbope",
      "Jakuta",
      "Modeke",
      "Obaago",
      "Oke Afin",
      "Oke Igboho"
    ]
  },
  {
    state: "Oyo",
    lga: "Orire",
    postal_codes: [
      "210115"
    ],
    streets: [
      "Abaja",
      "Abeabaja",
      "Acute",
      "Afekulu",
      "Afun",
      "Afun Ile",
      "Afun-Iju",
      "Agbeni",
      "Agidi",
      "Ago Fulani",
      "Aiyetoro",
      "Ajegunle",
      "Ajegunle Gbola",
      "Ajibowu",
      "Ajinopa",
      "Akute",
      "Aladie-Ile",
      "Alagogo",
      "Alapamowo",
      "Alapere",
      "Alatori",
      "Alawodi",
      "Alayan",
      "Alfa Iwo",
      "Alugbede",
      "Aribaba",
      "Arigidana",
      "Arijo",
      "Arungboogbin",
      "Aselebe",
      "Atunkumi",
      "Baba Eko",
      "Berekodo Dongari",
      "Bootin",
      "Budo Adu",
      "Budo Akin",
      "Budo Alade Atu",
      "Budo Biyayin",
      "Budo Igbo",
      "Budo Musa",
      "Budo Ode",
      "Budo Ode Ajado",
      "Dogo Oke",
      "Egbejoda",
      "Elebe",
      "Elebenla",
      "Elega",
      "Elekulu",
      "Elelu",
      "Elemibo",
      "Elerufila Ile",
      "Elewure",
      "Fowomole",
      "Gaa Ahingba",
      "Gani Iju",
      "Gani Oja",
      "Gote",
      "Ibadi Ori",
      "Idi Apa",
      "Idi Eji",
      "Idi Emi",
      "Igbo Elemi",
      "Igbo Kekere",
      "Igbo Onito",
      "Igbo-Eleru",
      "Igboayin",
      "Igbona",
      "Igbori Ile",
      "Igboroko",
      "Ijana Yeye",
      "Ilutitun",
      "Ipata Oguri",
      "Jegede",
      "Keredolu",
      "Ketere",
      "Ketu",
      "Kojete",
      "Lahese",
      "Mesunmoje",
      "Mosadi Olorun",
      "Mosumoje",
      "Odesanwo",
      "Ojatitun",
      "Oke Bola",
      "Okodudu",
      "Olodan",
      "Oloje",
      "Olokiti",
      "Olokoto-Iju",
      "Olomopupo",
      "Olopoto",
      "Olorulekan",
      "Olowo Iju",
      "Olowo Oko Boro",
      "Olugbejo",
      "Omidoyin",
      "Omo Erin",
      "Onigarawa",
      "Onigba",
      "Onigbin",
      "Oniguguru",
      "Onikaraun",
      "Onikolobo",
      "Onilali",
      "Onimangoro",
      "Ori Okuta",
      "Osarokun",
      "Osowuelegan",
      "Saako",
      "Sarayi",
      "Somodero",
      "Tewure Iju",
      "Tewure Ile",
      "Wusa",
      "Yakoyo"
    ]
  },
  {
    state: "Oyo",
    lga: "Orire",
    postal_codes: [
      "210111"
    ],
    streets: [
      "Aba-Oba",
      "Aba-Oyo",
      "Abikehin",
      "Adesehin",
      "Agbalesun",
      "Agbelepo",
      "Ahere-Abata",
      "Ahoro Esinele Ogbomoso",
      "Ahoro Oko",
      "Ajombadi-Idiayin",
      "Alabidun",
      "Alagbayun",
      "Alagbede-Faji",
      "Alahusa",
      "Alakasu",
      "Alamola",
      "Alaropo Kekere",
      "Alokomanro",
      "Arohunpe",
      "Awaye",
      "Aweran Kale",
      "Baba Sale",
      "Balosa",
      "Bosa",
      "Bosunla",
      "Dananu",
      "Elegungun",
      "Elesu Adeosun",
      "Emi Abata",
      "Gbemiro",
      "Idi Emi",
      "Idiamu",
      "Igbo Alaye",
      "Ikolaba",
      "Ilekunkun",
      "Ipeba",
      "Isale-Oba",
      "Itamaya",
      "Koro",
      "Lapalapa",
      "Moleyo",
      "Mosunmade",
      "Moyin Moyin",
      "Odogbo",
      "Ogunniran",
      "Ojelabi",
      "Oke-Are",
      "Oke-Awoni",
      "Oke-Oba",
      "Okedoyin",
      "Okesubu",
      "Olojiji",
      "Olokemeji",
      "Olokiti",
      "Olomoleyin",
      "Olugbile",
      "Onalemole",
      "Onisakada",
      "Oolo and Villages",
      "Opeola",
      "Samo",
      "Sorotan",
      "Tapa",
      "Yawuyi"
    ]
  },
  {
    state: "Oyo",
    lga: "Oyo / East / West",
    postal_codes: [
      "211101"
    ],
    streets: [
      "Oyo Villages"
    ]
  },
  {
    state: "Oyo",
    lga: "Saki East",
    postal_codes: [
      "203108"
    ],
    streets: [
      "Aba Alade",
      "Aba Daniel",
      "Aba Dika",
      "Aba Ilero",
      "Aba Kutuwenji",
      "Aba Laisi",
      "Aba Panu",
      "Aba Sango",
      "Aba Sidi",
      "Abakoko",
      "Adekoroku",
      "Adeseun",
      "Agbokeke",
      "Agbokele",
      "Agbonle",
      "Agunla",
      "Alajuba",
      "Alasan",
      "Amukooko",
      "Apata",
      "Arikewuyo",
      "Aromole",
      "Babadele",
      "Bole",
      "Budo Apata",
      "Budo Ayedun",
      "Budo Lorin",
      "Dogo",
      "Egede",
      "Egunla",
      "Elepo",
      "Igbo Eleni",
      "Ijana",
      "Ikoko",
      "Ilado",
      "Kajola",
      "Kebiewu",
      "Laimo",
      "Laniyan",
      "Musa",
      "Odo Oba",
      "Oja Iya",
      "Okutalogun",
      "Olojola",
      "Olomometa",
      "Olugbemi",
      "Onikanga",
      "Onikosa",
      "Onise Oyo",
      "Osoko",
      "Saafu",
      "Saaka",
      "Yie"
    ]
  },
  {
    state: "Oyo",
    lga: "Saki East",
    postal_codes: [
      "203103"
    ],
    streets: [
      "Aba Obi",
      "Abuja",
      "Adaku",
      "Adeaga",
      "Adeduntan",
      "Agbagba",
      "Ago Amodu",
      "Ajaku",
      "Alade",
      "Aladura",
      "Alakuko",
      "Alesinloye",
      "Apata",
      "Apo",
      "Arogede",
      "Bada",
      "Balelayo",
      "Balogun",
      "Erin",
      "Ga Akani",
      "Ga Amuda",
      "Ikeeja",
      "Ipade",
      "Joseph",
      "Jowuro",
      "Koko",
      "Lukutu",
      "Makudi",
      "Mangoro",
      "Mayegun",
      "Ogunlere",
      "Old Oyo National Park",
      "Ololu",
      "Paanu",
      "Pele",
      "Sando",
      "Sango",
      "Tupuru"
    ]
  },
  {
    state: "Oyo",
    lga: "Saki East",
    postal_codes: [
      "203107"
    ],
    streets: [
      "Afa",
      "Ago",
      "Ajandoku",
      "Aketepe",
      "Alakia",
      "Alapo",
      "Alfa",
      "Amutiti",
      "Baba Abudu",
      "Basiru",
      "Budo Gomina",
      "Budo Kudoro",
      "Budo Nla",
      "Budo-Dele",
      "Elera",
      "Ikolaba",
      "Komi",
      "Kota I",
      "Kota II",
      "Lati",
      "Layipapa",
      "Makudi",
      "Mofowure",
      "Mogaji",
      "Mojidi",
      "Ogboro",
      "Oge",
      "Ojumokan",
      "Olosekan",
      "Paul",
      "Pius Simoni",
      "Sabata",
      "Sala",
      "Samari",
      "Yawale",
      "Yikiyiki",
      "Zakare"
    ]
  },
  {
    state: "Oyo",
    lga: "Saki East",
    postal_codes: [
      "203109"
    ],
    streets: [
      "Abu",
      "Afa",
      "Alade",
      "Alapata",
      "Alasan",
      "Budo Bank",
      "Budo musa",
      "Egede",
      "Erinoti",
      "Ga",
      "Ga Adamu",
      "Ga Ake",
      "Ga Oke-Owu",
      "Ibilekan",
      "Maye",
      "Oje owode",
      "Tiv",
      "Yakuata"
    ]
  },
  {
    state: "Oyo",
    lga: "Saki East",
    postal_codes: [
      "203102"
    ],
    streets: [
      "Aba Dodo",
      "Aba Nla",
      "Adamu",
      "Agbago",
      "Agbedegun",
      "Aho",
      "Ajiromi",
      "Ajirowo",
      "Alapata",
      "Aloba",
      "Alota",
      "Amolese",
      "Awolere",
      "Baba Ajoke",
      "Baba Ijesa",
      "Baba Ilorin",
      "Bada",
      "Bada Beji Makudi",
      "Bado Monmo",
      "Budo Akeem",
      "Budo Akewe",
      "Budo Karimu",
      "Budo Monday",
      "Dansafi",
      "Disu",
      "Egede",
      "Eleja",
      "Elepo",
      "Godi",
      "Ikupola",
      "Imodi",
      "Iworu",
      "Iyake",
      "James",
      "Kanga",
      "Kewu-lere",
      "Kosobo",
      "Kujifi",
      "Mathew",
      "Ode Ajayi",
      "Odo-Owo",
      "Odogodo",
      "Ogunsipe",
      "Oke Odo",
      "Onikosa",
      "Onisile",
      "Peter",
      "Sepeteri",
      "Soho",
      "Sule",
      "Tankari",
      "Temidire",
      "Welewele",
      "Yakubu",
      "Yellow Egede"
    ]
  },
  {
    state: "Oyo",
    lga: "Surulere",
    postal_codes: [
      "210105"
    ],
    streets: [
      "Aba Kae",
      "Abewo",
      "Abogunde",
      "Abuduka",
      "Ajase",
      "Alate",
      "Aresejowi",
      "Asileke",
      "Baya Oje",
      "Biro",
      "Egbeda",
      "Gambari",
      "Gbede",
      "Igbon",
      "Iyelu",
      "Jabata",
      "Kangi",
      "Mumuni",
      "Olooye",
      "Oloya",
      "Paasi",
      "Patiko Oloya"
    ]
  },
  {
    state: "Oyo",
    lga: "Surulere",
    postal_codes: [
      "210102"
    ],
    streets: [
      "Adudu",
      "Aganyan",
      "Alagbede",
      "Alayin-Elebekebe",
      "Arolu",
      "Ayetoro",
      "Baasa",
      "Baba Egbe",
      "Elesinmeta",
      "Fasina",
      "Gbena",
      "Idi Opele",
      "Idi oro",
      "Idi-ori",
      "Igboile",
      "Ikle Odu",
      "Ikunsin",
      "Ilosin",
      "Iranyin",
      "Iregba",
      "Iregba Bankole",
      "Iresaapa",
      "Iresadu",
      "Kulodi",
      "Labanju",
      "Labode",
      "Lekewogbe",
      "Maya",
      "Ogala",
      "Ojo",
      "Okiti",
      "Olowosoke",
      "Olukosi",
      "Omonijuku",
      "Pooro",
      "Sadiwin",
      "Sapati",
      "Yakoyo"
    ]
  },
  {
    state: "Oyo",
    lga: "Surulere",
    postal_codes: [
      "210104"
    ],
    streets: [
      "Aba Araoye",
      "Ajegunle",
      "Alayin",
      "Bagbaji",
      "Budo Oni Eran",
      "Igbo-Ile",
      "Iwofin",
      "Oke-Asaa",
      "Olorombo",
      "Onisa",
      "Oniyeya",
      "Opatoyin",
      "Owode",
      "Temidire"
    ]
  },
  {
    state: "Oyo",
    lga: "Surulere",
    postal_codes: [
      "210103"
    ],
    streets: [
      "Aserawo",
      "Bale Oba",
      "Ebila-Temidire",
      "Ikolo",
      "Ilajue",
      "Ilogbo",
      "Ipasa",
      "Iware",
      "Laege",
      "Mayin",
      "Mumi",
      "Odanbon-Adare",
      "Ogede",
      "Oko",
      "Okolo",
      "Onikeke",
      "Oosu",
      "Origi",
      "Owoaso",
      "Panda",
      "Aagba Ijado",
      "Ajagunsi"
    ]
  },
  {
    state: "Lagos",
    lga: "Agege",
    postal_codes: [
      "100283"
    ],
    streets: []
  },
  {
    state: "Lagos",
    lga: "Ajeromi-Ifelodun",
    postal_codes: [
      "102103"
    ],
    streets: []
  },
  {
    state: "Lagos",
    lga: "Alimosho",
    postal_codes: [
      "100275"
    ],
    streets: []
  },
  {
    state: "Lagos",
    lga: "Amuwo-Odofin",
    postal_codes: [
      "102102"
    ],
    streets: []
  },
  {
    state: "Lagos",
    lga: "Apapa",
    postal_codes: [
      "101251"
    ],
    streets: []
  },
  {
    state: "Lagos",
    lga: "Badagry",
    postal_codes: [
      "103101"
    ],
    streets: []
  },
  {
    state: "Lagos",
    lga: "Epe",
    postal_codes: [
      "106101"
    ],
    streets: []
  },
  {
    state: "Lagos",
    lga: "Eti-Osa",
    postal_codes: [
      "101233"
    ],
    streets: []
  },
  {
    state: "Lagos",
    lga: "Ibeju-Lekki",
    postal_codes: [
      "105101"
    ],
    streets: []
  },
  {
    state: "Lagos",
    lga: "Ifako-Ijaiye",
    postal_codes: [
      "100215"
    ],
    streets: []
  },
  {
    state: "Lagos",
    lga: "Ikeja",
    postal_codes: [
      "100271"
    ],
    streets: []
  },
  {
    state: "Lagos",
    lga: "Ikorodu",
    postal_codes: [
      "104101"
    ],
    streets: []
  },
  {
    state: "Lagos",
    lga: "Kosofe",
    postal_codes: [
      "100246"
    ],
    streets: []
  },
  {
    state: "Lagos",
    lga: "Lagos Island",
    postal_codes: [
      "101223"
    ],
    streets: []
  },
  {
    state: "Lagos",
    lga: "Lagos Mainland",
    postal_codes: [
      "101212"
    ],
    streets: []
  },
  {
    state: "Lagos",
    lga: "Mushin",
    postal_codes: [
      "100253"
    ],
    streets: []
  },
  {
    state: "Lagos",
    lga: "Ojo",
    postal_codes: [
      "102101"
    ],
    streets: []
  },
  {
    state: "Lagos",
    lga: "Oshodi-Isolo",
    postal_codes: [
      "100261"
    ],
    streets: []
  },
  {
    state: "Lagos",
    lga: "Shomolu",
    postal_codes: [
      "100235"
    ],
    streets: []
  },
  {
    state: "Lagos",
    lga: "Surulere",
    postal_codes: [
      "101283"
    ],
    streets: []
  }
];

// src/index.ts
var nigeriaData = nigeria_postal_codes_default.default || nigeria_postal_codes_default;
function getStates() {
  return Array.from(new Set(nigeriaData.map((r) => r.state))).sort((a, b) => a.localeCompare(b));
}
function getLgasByState(state) {
  const lgas = nigeriaData.filter((r) => r.state.toLowerCase() === state.toLowerCase()).map((r) => r.lga);
  return Array.from(new Set(lgas)).sort((a, b) => a.localeCompare(b));
}
function getStreetsByLga(state, lga) {
  const records = nigeriaData.filter(
    (r) => r.state.toLowerCase() === state.toLowerCase() && r.lga.toLowerCase() === lga.toLowerCase()
  );
  const streets = /* @__PURE__ */ new Set();
  records.forEach((r) => {
    r.streets.forEach((s) => streets.add(s));
  });
  return Array.from(streets).sort((a, b) => a.localeCompare(b));
}
function getStreetsByState(state) {
  const records = nigeriaData.filter(
    (r) => r.state.toLowerCase() === state.toLowerCase()
  );
  const streets = /* @__PURE__ */ new Set();
  records.forEach((r) => {
    r.streets.forEach((s) => streets.add(s));
  });
  return Array.from(streets).sort((a, b) => a.localeCompare(b));
}
function findLocationByPostcode(postcode) {
  const record = nigeriaData.find((r) => r.postal_codes.includes(postcode));
  if (record) {
    return { state: record.state, lga: record.lga };
  }
  return null;
}
function getLgaByPostcode(postcode) {
  const location = findLocationByPostcode(postcode);
  return location ? location.lga : null;
}
function getStateByPostcode(postcode) {
  const location = findLocationByPostcode(postcode);
  return location ? location.state : null;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  findLocationByPostcode,
  getLgaByPostcode,
  getLgasByState,
  getStateByPostcode,
  getStates,
  getStreetsByLga,
  getStreetsByState
});
