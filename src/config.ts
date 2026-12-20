import type { SiteConfig } from "@/types/site";

/**
 * This is the live site config. Every name, text, price, colour, photo,
 * link and hour the site shows comes from here. Edit this file (and the
 * images in public/images/) to turn the template into a client's site —
 * nothing else should need to change.
 */
const config: SiteConfig = {
  business: {
    name: "Siam Lotus Massage",
    tagline: "Traditional Thai massage in the heart of Newcastle",
    usp: "Authentic techniques from Thai-trained therapists, in a calm studio just off Northumberland Street.",
    established: 2014,
    logo: "/images/logo.png",
  },

  theme: {
    primary: "#0f5c56",
    accent: "#b5693f",
    bg: "#faf7f2",
    font: "elegant",
  },

  sections: [
    { type: "hero", variant: "default" },
    { type: "about", variant: "default" },
    { type: "treatments", variant: "default" },
    { type: "reviews", variant: "default" },
    { type: "gallery", variant: "default" },
    { type: "vouchers", variant: "default" },
    { type: "faq", variant: "default" },
    { type: "contact", variant: "default" },
  ],

  treatments: [
    {
      name: "Traditional Thai Massage",
      description:
        "A full-body massage using acupressure and assisted stretching to ease tension and improve flexibility.",
      options: [
        { duration: 60, price: 45 },
        { duration: 90, price: 62 },
      ],
    },
    {
      name: "Thai Oil Massage",
      description:
        "A slower, flowing massage with warmed oil, blending Thai techniques with Swedish strokes to relax tired muscles.",
      options: [
        { duration: 60, price: 50 },
        { duration: 90, price: 68 },
      ],
    },
    {
      name: "Foot & Leg Massage",
      description:
        "Targeted pressure-point work on the feet and lower legs, ideal after a long day on your feet.",
      options: [
        { duration: 30, price: 28 },
        { duration: 45, price: 38 },
      ],
    },
    {
      name: "Back, Neck & Shoulder",
      description:
        "A focused treatment releasing tension in the areas most affected by desk work and travel.",
      options: [{ duration: 30, price: 30 }],
    },
  ],

  reviews: {
    rating: 4.9,
    count: 187,
    source: "Google Reviews",
    items: [
      {
        name: "Sarah T.",
        text: "Best massage I've had in Newcastle. The therapists really know what they're doing and the studio is so calming.",
        rating: 5,
      },
      {
        name: "James M.",
        text: "Came in with a stiff back from working at home and left feeling like a new person. Will be back monthly.",
        rating: 5,
      },
      {
        name: "Priya K.",
        text: "Authentic Thai massage, properly firm pressure when you ask for it. Easy to book online too.",
        rating: 5,
      },
      {
        name: "Daniel W.",
        text: "Lovely little studio, friendly staff, and the foot massage is unreal after a day of walking the city.",
        rating: 4,
      },
    ],
  },

  contact: {
    phone: "0191 496 0123",
    email: "hello@siamlotusmassage.co.uk",
    address: "14 Grainger Street, Newcastle upon Tyne, NE1 5JG",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2258.0!2d-1.6178!3d54.9738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTTCsDU4JzI1LjciTiAxwrAzNycwNC4xIlc!5e0!3m2!1sen!2suk!4v0000000000000",
    mapsLink: "https://maps.google.com/?q=14+Grainger+Street+Newcastle+upon+Tyne+NE1+5JG",
    bookingUrl: "https://booking.example.com/siam-lotus-massage",
    instagram: "https://instagram.com/siamlotusmassage",
    facebook: "https://facebook.com/siamlotusmassage",
  },

  hours: {
    mon: "10:00–20:00",
    tue: "10:00–20:00",
    wed: "10:00–20:00",
    thu: "10:00–20:00",
    fri: "10:00–20:00",
    sat: "10:00–18:00",
    sun: "Closed",
  },

  seo: {
    title: "Siam Lotus Massage — Traditional Thai Massage in Newcastle",
    description:
      "Authentic Thai massage in Newcastle city centre. Traditional, oil and foot massage from Thai-trained therapists. Book online today.",
  },

  noindex: false,

  faq: [
    {
      q: "Do I need to book in advance?",
      a: "We recommend booking online, especially for evenings and weekends, but walk-ins are welcome if we have availability.",
    },
    {
      q: "What should I wear?",
      a: "Loose, comfortable clothing is provided for traditional Thai massage. For oil massage, you'll undress to your comfort level and be fully draped with towels throughout.",
    },
    {
      q: "Is the pressure very firm?",
      a: "Traditional Thai massage can be as firm or gentle as you like — just let your therapist know at the start of your session.",
    },
    {
      q: "Do you offer gift vouchers?",
      a: "Yes — gift vouchers are available for any treatment and can be bought online or in the studio.",
    },
  ],

  vouchers: {
    text: "Treat someone to a Thai massage. Gift vouchers available for any treatment, delivered by email in minutes.",
    url: "https://booking.example.com/siam-lotus-massage/vouchers",
  },

  gallery: [
    "gallery-1.jpg",
    "gallery-2.jpg",
    "gallery-3.jpg",
    "gallery-4.jpg",
    "gallery-5.jpg",
    "gallery-6.jpg",
    "gallery-7.jpg",
    "gallery-8.jpg",
  ],
};

export default config;
