// CENTRAL CONTACT CONFIG — replace every placeholder value below with real
// business details before launch (email, phone, WhatsApp number, address,
// hours, and social links).

export const SITE = {
  email: "hello@protouchwebsiteservices.com",
  phone: "+234 902 008 4552",
  phoneHref: "tel:+2349020084552",
  whatsappNumber: "2349020084552",
  address:
    "240 Iwofe Road, By Cicilia Bus-Stop, Rumuolumini, Port Harcourt, Rivers State, Nigeria",
  hours: [
    { day: "Monday – Friday", time: "9:00 AM – 6:00 PM" },
    { day: "Saturday", time: "10:00 AM – 2:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  bookingUrl: "/booking",
  // Public Cal.com booking link (e.g. "your-username/15min") — NOT an API
  // key. Used to embed the public scheduling widget on /booking. Do not put
  // API keys here or anywhere in client-side code.
  calLink: "protouchng",
  socials: {
    facebook: "https://web.facebook.com/share/p/1Em7NzUqiV/",
    instagram: "https://www.instagram.com/protouch_website_services",
    linkedin: "https://www.linkedin.com/company/protouchng-com/",
  },
};

export function whatsappLink(message = "Hi ProTouch, I'd like to talk about a project.") {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
