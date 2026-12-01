export interface Product {
  id: number;
  name: string;
  tamilName: string;
  category: string;
  craftNote: string;
  description: string;
  features: string[];
  image: string;
  badge?: string;
  popular?: boolean;
}

export interface Service {
  id: number;
  image: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
  initial: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Plain Ekaandam Veena",
    tamilName: "தனி ஏகாண்டம் வீணை",
    category: "Classical",
    craftNote: "Single-Piece Seasoned Jackwood",
    description:
      "The classic Thanjavur Saraswati Veena with a smooth, natural finish. Hand-crafted from seasoned jackwood by our master luthiers, this instrument produces the authentic, resonant tone prized by classical musicians.",
    features: ["Seasoned Jackwood", "Handcrafted", "24 Frets", "Lifetime Support"],
    image: "/images/veena-plain-ekaandam.jpg",
    badge: "Bestseller",
    popular: true,
  },
  {
    id: 2,
    name: "Light-Carved Ekaandam Veena",
    tamilName: "இலகு செதுக்கல் வீணை",
    category: "Classical",
    craftNote: "Hand-Carved Floral Motifs",
    description:
      "Elegant light floral carvings adorn the body of this Veena, adding traditional beauty without sacrificing acoustic quality. Perfect for performances and home practice.",
    features: ["Floral Carvings", "Polished Finish", "Superior Tone", "Hard Wax Option"],
    image: "/images/veena-light-carved.jpg",
    badge: "Popular",
    popular: true,
  },
  {
    id: 3,
    name: "Full Deep-Carved Veena",
    tamilName: "முழு செதுக்கல் வீணை",
    category: "Premium",
    craftNote: "Museum-Grade Deep Carving",
    description:
      "Our finest masterpiece — deeply carved all over with intricate mythological motifs. Each piece is unique and takes weeks of skilled artisanal work. A collector's treasure and a musician's pride.",
    features: ["Deep Mythological Carving", "Museum Quality", "Single-Piece Wood", "Certificate of Authenticity"],
    image: "/images/veena-deep-carved.jpg",
    badge: "Premium",
  },
  {
    id: 4,
    name: "Joint / Travel Veena",
    tamilName: "இணைப்பு / பயண வீணை",
    category: "Travel",
    craftNote: "2-Piece Dismantlable Design",
    description:
      "Designed for the travelling artist, this Veena can be dismantled into two parts for easy transport. Same quality and tone as a full instrument, with the convenience of portability.",
    features: ["Dismantles into 2 Parts", "Lightweight", "Full Concert Tone", "Carry Bag Included"],
    image: "/images/veena-travel-joint.jpg",
    badge: "New",
  },
  {
    id: 5,
    name: "Madhura Veena",
    tamilName: "மதுர வீணை",
    category: "Special",
    craftNote: "Concert-Grade Sweet Resonance",
    description:
      "A specially designed Veena with a unique resonator configuration that produces an exceptionally sweet and mellow tone — 'Madhura' meaning sweet in Sanskrit. Favoured by concert artists.",
    features: ["Sweet Tone Quality", "Special Resonator", "Concert Grade", "Custom Strings"],
    image: "/images/veena-madhura.jpg",
    popular: true,
  },
];

export const services: Service[] = [
  {
    id: 1,
    image: "/images/service-repair.jpg",
    title: "Repair & Restoration",
    description:
      "Expert repair and full restoration of antique and modern Veenas. We preserve the instrument's original voice while restoring its structural integrity.",
  },
  {
    id: 2,
    image: "/images/service-tuning.jpg",
    title: "Tuning & Setup",
    description:
      "Professional tuning and bridge setup for optimal playability and tone. Our experts ensure your Veena responds perfectly to your playing style.",
  },
  {
    id: 3,
    image: "/images/service-carving.jpg",
    title: "Custom Carving",
    description:
      "Commission bespoke carved designs — deity motifs, floral patterns, or geometric art. Each carving is hand-done by our master craftsmen.",
  },
  {
    id: 5,
    image: "/images/service-shipping.jpg",
    title: "Worldwide Shipping",
    description:
      "We carefully package and ship Veenas worldwide. Custom wooden flight cases available. Tracking provided for every shipment.",
  },
  {
    id: 6,
    image: "/images/veena-plain-ekaandam.jpg",
    title: "Spare Parts & Strings",
    description:
      "Authentic Veena strings, frets, bridges, and wooden cases sourced directly from Thanjavur artisans. Genuine parts for authentic tone.",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Dr. Meenakshi Sundaram",
    location: "Chennai",
    rating: 5,
    text: "I purchased a full deep-carved Veena three years ago and it remains the finest instrument I have owned. The craftsmanship is extraordinary, and the tone has only improved with age. Truly a heritage piece.",
    initial: "M",
  },
  {
    id: 2,
    name: "Rajalakshmi Krishnamurthy",
    location: "Singapore",
    rating: 5,
    text: "Ordering from Singapore was seamless. The Veena arrived perfectly packed and in pristine condition. The instrument exceeded every expectation — my students cannot stop admiring it.",
    initial: "R",
  },
  {
    id: 3,
    name: "Priya Venkataraman",
    location: "USA",
    rating: 5,
    text: "The travel Veena is a game changer for performing artists abroad. Excellent build quality, easy to assemble, and the tone is indistinguishable from a full instrument. Truly remarkable craftsmanship!",
    initial: "P",
  },
  {
    id: 4,
    name: "Srinivasan Iyer",
    location: "Bengaluru",
    rating: 5,
    text: "Three generations of my family have been playing Veena, and this shop continues the tradition with unmatched quality. The repair service restored my grandfather's 70-year-old instrument beautifully.",
    initial: "S",
  },
];
