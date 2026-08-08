import heroDog from "@/assets/hero-dog.jpg";
import clinic from "@/assets/clinic-interior.jpg";
import cat from "@/assets/cat.jpg";
import puppy from "@/assets/puppy.jpg";
import shopImg from "@/assets/shop.jpg";
import strays from "@/assets/strays.jpg";

export const clinicInfo = {
  name: "Oriental Pets Clinic",
  phone: "+92 306 0221162",
  phoneHref: "tel:+923060221162",
  address:
    "Ali Plaza, Range Rd, near Western Union, opposite Educators School, Shalley Valley, Rawalpindi 46000",
  hours: "Open daily · closes 10:00 PM",
  instagram: "https://instagram.com/orientalpetclinic",
  facebook: "https://facebook.com/orientalpetclinic",
  rating: "4.4",
  reviewCount: 78,
};

export const images = { heroDog, clinic, cat, puppy, shopImg, strays };

export type Service = {
  slug: string;
  title: string;
  icon: string;
  blurb: string;
  expect: string[];
};

export const services: Service[] = [
  {
    slug: "general-checkup",
    title: "General Checkup",
    icon: "stethoscope",
    blurb: "Nose-to-tail wellness exams that catch small things early.",
    expect: ["Full physical exam", "Weight & diet check", "Clear written summary"],
  },
  {
    slug: "vaccination",
    title: "Vaccination",
    icon: "syringe",
    blurb: "Core and seasonal shots on a schedule we track for you.",
    expect: ["Vaccine record card", "Reminder call before due date", "Gentle handling"],
  },
  {
    slug: "surgery",
    title: "Surgery",
    icon: "scissors",
    blurb: "Neutering and soft-tissue procedures with careful aftercare.",
    expect: ["Pre-op screening", "Upfront cost estimate", "Follow-up visit included"],
  },
  {
    slug: "grooming",
    title: "Grooming",
    icon: "sparkles",
    blurb: "Baths, trims and nail care that pets actually tolerate.",
    expect: ["Coat & skin check", "Warm-water bath", "Nail and ear care"],
  },
  {
    slug: "dental-care",
    title: "Dental Care",
    icon: "smile",
    blurb: "Scaling and dental checks for fresher breath and less pain.",
    expect: ["Oral exam", "Scaling & polish", "Home care plan"],
  },
  {
    slug: "emergency-care",
    title: "Emergency Care",
    icon: "siren",
    blurb: "Late-hour help for accidents, poisoning and sudden illness.",
    expect: ["Call ahead any day", "Immediate triage", "Open until 10 PM"],
  },
];

export type Vet = {
  slug: string;
  name: string;
  role: string;
  specialties: string[];
  bio: string;
  reviews: { name: string; text: string }[];
};

export const vets: Vet[] = [
  {
    slug: "dr-zohaib",
    name: "Dr. Zohaib",
    role: "Lead Veterinarian",
    specialties: ["General medicine", "Surgery", "Stray & rescue care"],
    bio: "Dr. Zohaib leads Oriental Pets Clinic with a calm, unhurried approach. Pet parents in Rawalpindi know him for explaining every step, handling anxious animals gently, and never letting a tight budget stand between an animal and treatment.",
    reviews: [
      { name: "Hamza", text: "He sat on the floor with my terrified cat until she calmed down." },
      { name: "Ayesha", text: "Explained the treatment plan twice, without rushing me." },
    ],
  },
  {
    slug: "dr-sana",
    name: "Dr. Sana",
    role: "Small Animal Vet",
    specialties: ["Feline medicine", "Vaccination", "Nutrition"],
    bio: "Dr. Sana focuses on cats and small companions, with a special interest in nutrition plans and stress-free vaccination visits.",
    reviews: [{ name: "Bilal", text: "My kitten barely noticed the injection." }],
  },
  {
    slug: "dr-usman",
    name: "Dr. Usman",
    role: "Surgery & Dental",
    specialties: ["Soft-tissue surgery", "Dental scaling", "Diagnostics"],
    bio: "Dr. Usman handles surgical and dental cases, and is the person to ask about lab work, imaging and DNA testing.",
    reviews: [{ name: "Nida", text: "Post-surgery follow-up was thorough and reassuring." }],
  },
];

export const trustItems = [
  { icon: "award", label: "Experienced Vets" },
  { icon: "wallet", label: "Affordable Care" },
  { icon: "siren", label: "Emergency Support" },
  { icon: "heart", label: "Loved by Pet Parents" },
];

export const testimonials = [
  { name: "Hamza", rating: 5, text: "Gentle with my nervous cat and honest about what she needed." },
  { name: "Ayesha", rating: 5, text: "He treated our rescue pup and barely charged us anything." },
  { name: "Bilal", rating: 4, text: "Clean clinic, calm staff, and no rushing you out the door." },
  { name: "Maryam", rating: 5, text: "The only vet my dog walks into happily." },
  { name: "Nida", rating: 4, text: "Late hours saved us during a midnight emergency." },
  { name: "Faisal", rating: 5, text: "They look after neighbourhood strays like family pets." },
  { name: "Zainab", rating: 4, text: "Straight answers about cost before anything was done." },
  { name: "Omar", rating: 5, text: "Patient with my kids' endless questions about the puppy." },
];

export type Product = {
  slug: string;
  name: string;
  price: number;
  category: "Food" | "Accessories" | "Medicine" | "Grooming";
  image: string;
  description: string;
};

export const products: Product[] = [
  {
    slug: "adult-dog-food",
    name: "Adult Dog Dry Food 3kg",
    price: 3200,
    category: "Food",
    image: shopImg,
    description: "Balanced daily kibble with real chicken protein for adult dogs.",
  },
  {
    slug: "kitten-food",
    name: "Kitten Growth Food 1.5kg",
    price: 2400,
    category: "Food",
    image: cat,
    description: "High-calorie formula for kittens up to 12 months.",
  },
  {
    slug: "padded-collar",
    name: "Padded Collar & Leash Set",
    price: 1450,
    category: "Accessories",
    image: puppy,
    description: "Soft-lined collar with matching leash, adjustable for growing pets.",
  },
  {
    slug: "tick-spot-on",
    name: "Tick & Flea Spot-On",
    price: 900,
    category: "Medicine",
    image: shopImg,
    description: "Monthly topical treatment against ticks and fleas.",
  },
  {
    slug: "dewormer-tablets",
    name: "Broad Spectrum Dewormer",
    price: 650,
    category: "Medicine",
    image: shopImg,
    description: "Vet-approved deworming tablets for cats and dogs.",
  },
  {
    slug: "gentle-shampoo",
    name: "Gentle Coat Shampoo",
    price: 780,
    category: "Grooming",
    image: shopImg,
    description: "Tear-free shampoo for sensitive skin and shiny coats.",
  },
  {
    slug: "grooming-brush",
    name: "Deshedding Brush",
    price: 950,
    category: "Grooming",
    image: shopImg,
    description: "Removes loose hair without pulling on the undercoat.",
  },
  {
    slug: "ceramic-bowl",
    name: "Non-Slip Ceramic Bowl",
    price: 1100,
    category: "Accessories",
    image: shopImg,
    description: "Heavy ceramic bowl that stays put during enthusiastic meals.",
  },
];

export const pharmacyItems = [
  { name: "Amoxicillin Suspension", type: "Prescription", use: "Bacterial infections", price: 850 },
  { name: "Meloxicam Drops", type: "Prescription", use: "Pain & inflammation", price: 1200 },
  { name: "Tick & Flea Spot-On", type: "Over the counter", use: "Parasite control", price: 900 },
  { name: "Broad Spectrum Dewormer", type: "Over the counter", use: "Worm treatment", price: 650 },
  { name: "Eye Lubricant Drops", type: "Over the counter", use: "Dry or irritated eyes", price: 520 },
  { name: "Multivitamin Syrup", type: "Over the counter", use: "Recovery & appetite", price: 700 },
  { name: "Ear Cleaning Solution", type: "Over the counter", use: "Ear hygiene", price: 640 },
  { name: "Anti-Emetic Tablets", type: "Prescription", use: "Vomiting & nausea", price: 980 },
];

export const specialtyServices = [
  { title: "Canine & Feline DNA Testing", note: "Breed and hereditary screening, results in 2–3 weeks." },
  { title: "Lab Diagnostics", note: "Blood work, urinalysis and skin cytology in-house." },
  { title: "Prescription Refills", note: "Call ahead and collect the same day." },
];

export const pricing = [
  {
    group: "Consultation",
    items: [
      { name: "General consultation", price: "PKR 800" },
      { name: "Follow-up visit (within 7 days)", price: "PKR 400" },
      { name: "Emergency after 8 PM", price: "PKR 1,500" },
    ],
  },
  {
    group: "Preventive Care",
    items: [
      { name: "Core vaccination (per shot)", price: "PKR 1,200" },
      { name: "Anti-rabies vaccine", price: "PKR 1,000" },
      { name: "Deworming", price: "PKR 600" },
    ],
  },
  {
    group: "Procedures",
    items: [
      { name: "Neutering (cat)", price: "PKR 6,000 – 8,000" },
      { name: "Neutering (dog)", price: "PKR 9,000 – 14,000" },
      { name: "Dental scaling", price: "PKR 5,000" },
    ],
  },
  {
    group: "Grooming",
    items: [
      { name: "Bath & blow dry", price: "PKR 1,500" },
      { name: "Full groom & trim", price: "PKR 3,000" },
      { name: "Nail clipping", price: "PKR 400" },
    ],
  },
];

export const blogPosts = [
  {
    slug: "monsoon-tick-season",
    title: "Monsoon Means Ticks: A 5-Minute Weekly Check",
    excerpt: "Where ticks hide on your dog, and the quick routine that keeps them off.",
    image: puppy,
    tag: "Seasonal",
  },
  {
    slug: "cat-hydration",
    title: "Why Your Cat Isn't Drinking Enough Water",
    excerpt: "Small changes to bowls and feeding that prevent urinary trouble.",
    image: cat,
    tag: "Cats",
  },
  {
    slug: "first-vet-visit",
    title: "Your Puppy's First Vet Visit, Step by Step",
    excerpt: "What we check, what it costs, and how to keep the visit calm.",
    image: heroDog,
    tag: "Puppies",
  },
  {
    slug: "feeding-strays",
    title: "Helping Neighbourhood Strays Without Harming Them",
    excerpt: "Safe feeding, when to intervene, and how to bring one in.",
    image: strays,
    tag: "Community",
  },
  {
    slug: "summer-heat",
    title: "Heatstroke Signs Every Pet Parent Should Know",
    excerpt: "Rawalpindi summers are rough on flat-faced breeds. Here's the checklist.",
    image: clinic,
    tag: "Seasonal",
  },
  {
    slug: "dental-home-care",
    title: "Brushing Teeth Without a Wrestling Match",
    excerpt: "A gradual routine that most dogs accept within two weeks.",
    image: heroDog,
    tag: "Dental",
  },
];

export const faqs = [
  {
    q: "How do I book an appointment?",
    a: "Use the Book Appointment form on this site or call us directly. Walk-ins are welcome too, though booked slots are seen first.",
  },
  {
    q: "Will I know the cost before treatment?",
    a: "Yes. Our Pricing page lists standard fees, and for anything beyond a routine visit we give you a written estimate before we begin.",
  },
  {
    q: "Do you give printed bills?",
    a: "Every visit ends with a clear, printed itemised receipt — no guesswork and no handwritten scribbles.",
  },
  {
    q: "What if it's an emergency at night?",
    a: "We're open every day until 10 PM. Call ahead so a vet is ready when you arrive.",
  },
  {
    q: "Do you treat stray animals?",
    a: "We do. Rescued and community animals are treated at reduced cost, and we help arrange care for stray cats brought in by neighbours.",
  },
  {
    q: "Do you offer DNA testing?",
    a: "Yes, breed and hereditary DNA testing is available through our pharmacy and diagnostics desk.",
  },
];
