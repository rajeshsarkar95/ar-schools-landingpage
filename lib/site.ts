/**
 * Every school-specific fact lives here. Empty strings / empty arrays mean
 * "not verified yet": the page shows an honest placeholder instead of a guess.
 */
export const site = {
  name: "A.R. Public School",
  url: "https://www.arpublicschool.in",
  session: "2026–27",
  logo: "", // e.g. "/images/logo.png" (square). Empty = monogram.

  // To use real photos: drop them in public/images and change the paths (and alt text) here
  // and in stages/facilities below. Remove "Illustration" wording once they are photos.
  images: {
    hero: { src: "/images/school-building.jpg", alt: "A.R. Public School building" },
    about: { src: "/images/classroom.svg", alt: "Illustration of a teacher leading a classroom" },
    aboutInset: { src: "/images/study.svg", alt: "Illustration of an open book" },
  },

  gallery: [
    { title: "Classroom Activities", image: "/images/g-classroom.svg", alt: "Illustration of classroom activities" },
    { title: "Sports Events", image: "/images/g-sports.svg", alt: "Illustration of sports events" },
    { title: "Cultural Celebrations", image: "/images/g-culture.svg", alt: "Illustration of cultural celebrations" },
    { title: "Annual Functions", image: "/images/g-annual.svg", alt: "Illustration of annual functions" },
    { title: "Student Achievements", image: "/images/g-achieve-wide.svg", alt: "Illustration of student achievements" },
  ],

  contact: {
    phone: "",     // "+91 XXXXX XXXXX"
    whatsapp: "",  // digits with country code, e.g. "91XXXXXXXXXX"
    email: "",
    address: "",   // full postal address; also drives the Google map
    hours: "",
    mapQuery: "",  // optional: exact Google Maps search text
  },

  social: { facebook: "", instagram: "", youtube: "" },

  stats: [
    { label: "Years of educational excellence", value: "" },
    { label: "Students enrolled", value: "" },
    { label: "Qualified teachers", value: "" },
    { label: "Academic programmes", value: "" },
  ],

  // Set offered:false to remove a stage the school does not run; verified:true once confirmed.
  stages: [
    { name: "Primary", classes: "Classes I–V", offered: true, verified: false, image: "/images/primary.svg", alt: "Illustration of building blocks and an open book",
      text: "Reading, number sense and curiosity, built through patient daily practice and plenty of doing." },
    { name: "Middle School", classes: "Classes VI–VIII", offered: true, verified: false, image: "/images/middle.svg", alt: "Illustration of a globe and drawing tools",
      text: "Subjects deepen. Students learn to question, explain their reasoning and work with others." },
    { name: "Secondary", classes: "Classes IX–X", offered: true, verified: false, image: "/images/secondary.svg", alt: "Illustration of laboratory glassware",
      text: "Focused preparation, steady feedback and the study habits that board examinations ask for." },
    { name: "Senior Secondary", classes: "Classes XI–XII", offered: true, verified: false, image: "/images/senior.svg", alt: "Illustration of a graduation cap on a stack of books",
      text: "Deeper subject study, and guidance on the choices that come after school." },
  ],

  // Set verified:true once confirmed; unverified items carry a visible note.
  facilities: [
    { name: "Smart classrooms", image: "/images/smart.svg", verified: false },
    { name: "Computer lab", image: "/images/computer.svg", verified: false },
    { name: "Science lab", image: "/images/science.svg", verified: false },
    { name: "Library", image: "/images/library.svg", verified: false },
    { name: "Sports and activities", image: "/images/sports.svg", verified: false },
    { name: "Transportation", image: "/images/transport-wide.svg", verified: false },
  ],

  // Genuine parent reviews only: { quote, parent, studentClass }
  testimonials: [] as { quote: string; parent: string; studentClass: string }[],
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Academics", href: "#academics" },
  { label: "Facilities", href: "#facilities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];
