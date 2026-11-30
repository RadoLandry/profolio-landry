import IconeAdress from "./Icones/IconeAdress";
import PhoneIcone from "./Icones/PhoneIcone";


const contactInfos = [
  {
    icon: PhoneIcone,
    title: "Contact",
    details: [
      { text: "Mobile : +261 32 44 752 98", href: "tel:+261324475298" },
      { text: "Mobile : +261 33 14 414 28", href: "tel:+261331441428" },
      { text: "Mail : randriaradolandry@gmail.com", href: "mailto:randriaradolandry@gmail.com" },
    ],
  },
  {
    icon: IconeAdress,
    title: "Adresse",
    details: [
      { text: "Lot près VB 72 Bis SA Ambatoroka" },
      { text: "Antananarivo, Madagascar" },
    ],
  },
];

export default contactInfos;
