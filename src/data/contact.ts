export const CONTACT_INFO = {
  company: {
    en: "Al Hoot Motors",
    ar: "الحوت موتورز",
  },
  fullTitle: {
    en: "Al Hoot Motors — Luxury & Exotic Automotive Showroom",
    ar: "معرض الحوت موتورز للسيارات الفاخرة والنادرة",
  },
  address: {
    en: "Showrooms No. 58 & 244, Souq Al Haraj, Sharjah, UAE",
    ar: "معرض رقم 58 و 244، سوق الحراج، الشارقة، الإمارات",
  },
  whatsappNumber: "971561800013",
  phones: {
    primarySales: {
      display: "+971 56 180 0013",
      href: "tel:+971561800013",
    },
    secondarySales: {
      display: "+971 54 589 9094",
      href: "tel:+971545899094",
    },
  },
  emails: ["mostafasaied33@gmail.com"],
  instagram: {
    handle: "@alhootmotors",
    url: "https://instagram.com/alhootmotors",
  },
  hours: {
    en: [
      {
        days: "Sat–Thu",
        time: "9:00 AM – 10:00 PM",
      },
      {
        days: "Fri",
        time: "4:00 PM – 10:00 PM",
      },
    ],
    ar: [
      {
        days: "السبت – الخميس",
        time: "9:00 صباحاً – 10:00 مساءً",
      },
      {
        days: "الجمعة",
        time: "4:00 عصراً – 10:00 مساءً",
      },
    ],
  },
  maps: {
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Al+Hoot+Motors+Souq+Al+Haraj+Sharjah+UAE",
    embedUrl:
      "https://www.google.com/maps?q=Al+Hoot+Motors,+Souq+Al+Haraj,+Sharjah,+UAE&z=16&output=embed",
  },
} as const;
