export const CONTACT_INFO = {
  company: {
    en: "Ratwah Motors",
    ar: "رتوة موتورز",
  },
  fullTitle: {
    en: "Ratwah Motors — Luxury & Exotic Automotive Showroom",
    ar: "معرض رتوة للسيارات / رتوة موتورز",
  },
  address: {
    en: "Al Urubah Rd, Al Raed, Riyadh 12351, Saudi Arabia",
    ar: "طريق العروبة، حي الرائد، الرياض 12351، المملكة العربية السعودية",
  },
  whatsappNumber: "966544888419",
  phones: {
    primarySales: {
      display: "+966 54 488 8419",
      href: "tel:+966544888419",
    },
    secondarySales: {
      display: "+966 53 154 4378",
      href: "tel:+966531544378",
    },
    management: {
      display: "+966 59 788 8888",
      href: "tel:+966597888888",
    },
  },
  emails: ["Bader@ratwah.net", "info@ratwah.net"],
  instagram: {
    handle: "@ratwahmotors",
    url: "https://instagram.com/ratwahmotors",
  },
  hours: {
    en: [
      {
        days: "Sunday – Thursday",
        time: "10:00 AM – 1:00 PM & 4:30 PM – 10:00 PM",
      },
      {
        days: "Saturday",
        time: "4:30 PM – 10:00 PM",
      },
      {
        days: "Friday",
        time: "Closed",
      },
    ],
    ar: [
      {
        days: "الأحد – الخميس",
        time: "10:00 صباحاً – 1:00 ظهراً و 4:30 عصراً – 10:00 مساءً",
      },
      {
        days: "السبت",
        time: "4:30 عصراً – 10:00 مساءً",
      },
      {
        days: "الجمعة",
        time: "مغلق",
      },
    ],
  },
  maps: {
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Ratwah+Motors+Al+Urubah+Rd+Al+Raed+Riyadh+12351",
    embedUrl:
      "https://www.google.com/maps?q=Ratwah+Motors,+Al+Urubah+Rd,+Al+Raed,+Riyadh+12351&output=embed",
  },
} as const;
