import type { Product, Service } from './types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Radiance C Serum',
    category: 'Serums',
    subCategory: 'Brightening • Antioxidant',
    price: 120,
    rating: 4.9,
    reviewsCount: 124,
    description: 'A potent daily serum formulated with 15% pure Vitamin C and Ferulic Acid. Dramatically brightens dark spots, evens skin tone, and provides robust defense against environmental stressors.',
    image: '/images/product_serum.jpg',
    features: [
      '15% L-Ascorbic Acid (Vitamin C)',
      'Improves skin luminosity',
      'Boosts collagen production',
      'Protects against UV radical damage'
    ]
  },
  {
    id: '2',
    name: 'Peptide Night Cream',
    category: 'Moisturizers',
    subCategory: 'Repair • Hydrating',
    price: 85,
    rating: 4.8,
    reviewsCount: 98,
    description: 'An ultra-nourishing nocturnal treatment infused with multi-peptides and bio-ceramides. Restores the skin barrier, reduces the appearance of fine lines, and delivers intensive hydration while you sleep.',
    image: '/images/product_cream.jpg',
    features: [
      'Hexapeptide complex to smooth expression lines',
      'Ceramides to lock in essential moisture',
      'Rich, melting glassmorphic texture',
      'Hypoallergenic and non-comedogenic'
    ]
  },
  {
    id: '3',
    name: 'Botanical Cleanser',
    category: 'Cleansers',
    subCategory: 'Soothing • Daily Use',
    price: 45,
    rating: 4.7,
    reviewsCount: 142,
    description: 'A gentle, pH-balanced gel cleanser enriched with Chamomile, Aloe Vera, and Green Tea extract. Melts away makeup and impurities without stripping natural moisture.',
    image: '/images/product_cleanser.jpg',
    features: [
      'Calming botanical formulation',
      'Sulfate-free, non-stripping lather',
      'Removes stubborn impurities and pollution',
      'Perfect for sensitive skin types'
    ]
  },
  {
    id: '4',
    name: 'Mineral Sheer SPF 50',
    category: 'Protection',
    subCategory: 'Sun Protection • Tinted',
    price: 65,
    rating: 4.9,
    reviewsCount: 180,
    description: 'A lightweight, 100% mineral sunscreen offering broad-spectrum UVA/UVB protection. Feathery texture with a universal sheer tint that leaves a dewy, non-greasy glow.',
    image: '/images/product_spf.jpg',
    features: [
      'Zinc Oxide and Titanium Dioxide minerals',
      'Universal sheer tint prevents white cast',
      'Enriched with antioxidants',
      'Water-resistant up to 80 minutes'
    ]
  },
  {
    id: '5',
    name: 'Retinol Renewal',
    category: 'Serums',
    subCategory: 'Anti-Aging • Resurfacing',
    price: 110,
    rating: 4.8,
    reviewsCount: 85,
    description: 'A micro-encapsulated 0.5% pure Retinol treatment designed for optimal cellular turnover with minimal irritation. Smooths fine lines, refines pores, and improves overall texture.',
    image: 'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?q=80&w=600&auto=format&fit=crop',
    features: [
      '0.5% encapsulated slow-release Retinol',
      'Hyaluronic Acid and Bisabolol buffer irritation',
      'Accelerates cellular renewal',
      'Improves skin density and texture'
    ]
  },
  {
    id: '6',
    name: 'Hydra-Glow Eye Serum',
    category: 'Moisturizers',
    subCategory: 'Depuffing • Brightening',
    price: 75,
    rating: 4.6,
    reviewsCount: 64,
    description: 'A cooling, lightweight peptide eye serum designed with a metal rollerball applicator. Targets under-eye bags, dark circles, and fatigue for a bright, rested appearance.',
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=600&auto=format&fit=crop',
    features: [
      'Caffeine to reduce puffiness and stimulate microcirculation',
      'Hyaluronic Acid spheres to instantly plump fine lines',
      'Cooling massage applicator tip',
      'Safe for sensitive orbital areas'
    ]
  },
  {
    id: '7',
    name: 'Peptide Lip Plump',
    category: 'Protection',
    subCategory: 'Hydrating • Volumizing',
    price: 35,
    rating: 4.8,
    reviewsCount: 112,
    description: 'A nourishing lip treatment that hydrates and enhances volume naturally. Formulated with key peptides and moisture-locking botanical oils for an instant glass-like shine.',
    image: 'https://images.unsplash.com/photo-1556228851-80b6e5eeff06?q=80&w=600&auto=format&fit=crop',
    features: [
      'Palmitoyl Tripeptide stimulates natural volume',
      'Avocado oil and Shea Butter condition lips',
      'Slight minty tingle',
      'Glossy, non-sticky finish'
    ]
  },
  {
    id: '8',
    name: 'Micro-Polish Scrub',
    category: 'Cleansers',
    subCategory: 'Exfoliating • Smoothing',
    price: 55,
    rating: 4.7,
    reviewsCount: 76,
    description: 'A dual-action physical and chemical exfoliant containing fine magnesium crystals and lactic acid. Sweeps away dead skin cells to instantly reveal a softer, smoother complexion.',
    image: 'https://images.unsplash.com/photo-1601612628452-9e99ced43524?q=80&w=600&auto=format&fit=crop',
    features: [
      'Fine biodegradable micro-crystals',
      'Lactic Acid gently breaks down cellular bonds',
      'Improves absorption of serums and moisturizers',
      'Use 2-3 times weekly'
    ]
  }
];

export const services: Service[] = [
  {
    id: 'injectables',
    name: 'Injectables',
    category: 'Aesthetic Medical',
    duration: '30-45 mins',
    price: 350,
    description: 'Neuromodulators (Botox & Dysport) and dermal fillers to restore lost volume, smooth out wrinkles, and accentuate your natural bone structure.',
    icon: 'Syringe',
    image: '/images/service_injectables.jpg'
  },
  {
    id: 'laser-skin',
    name: 'Laser & Skin Resurfacing',
    category: 'Advanced Skin',
    duration: '45-60 mins',
    price: 250,
    description: 'State-of-the-art laser resurfacing, IPL therapy, and medical-grade chemical peels to eradicate sun damage, minimize pores, and stimulate new collagen.',
    icon: 'Sparkles',
    image: '/images/service_laser.jpg'
  },
  {
    id: 'wellness-iv',
    name: 'Wellness & IV Therapy',
    category: 'Holistic Health',
    duration: '45 mins',
    price: 180,
    description: 'Intravenous infusions of vitamins, minerals, and NAD+ formulated to accelerate cellular recovery, boost immune defenses, and restore metabolic energy.',
    icon: 'Heart',
    image: '/images/service_wellness.jpg'
  },
  {
    id: 'body-contouring',
    name: 'Body Contouring',
    category: 'Aesthetic Medical',
    duration: '60 mins',
    price: 450,
    description: 'Non-invasive, clinically proven fat reduction and muscle sculpting treatments designed to shape and refine your silhouette with zero recovery downtime.',
    icon: 'Activity',
    image: '/images/service_body.jpg'
  },
  {
    id: 'hormone-therapy',
    name: 'Hormone Optimization',
    category: 'Holistic Health',
    duration: '30 mins',
    price: 150,
    description: 'Bio-identical hormone replacement therapy (BHRT) customized to address fatigue, cognitive fog, mood fluctuations, and restore youthful vitality.',
    icon: 'Layers',
    image: '/images/service_hormone.jpg'
  },
  {
    id: 'medical-facials',
    name: 'Medical-Grade Facials',
    category: 'Advanced Skin',
    duration: '60 mins',
    price: 120,
    description: 'Bespoke clinical facials, microneedling, and dermaplaning designed to clear congestion, exfoliate dead skin, and provide an instantaneous luminous glow.',
    icon: 'Smile',
    image: '/images/service_facial.jpg'
  }
];

export const teamMembers = [
  {
    name: 'Dr. Elena Vance',
    role: 'Medical Director / MD',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Marcus Thorne',
    role: 'Master Injector / RN',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Sofia Reyes',
    role: 'Lead Aesthetician',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=600&auto=format&fit=crop'
  }
];

export const testimonials = [
  {
    initial: 'J',
    name: 'Jessica M.',
    history: 'Client since 2021',
    rating: 5,
    text: 'Lumina completely changed my perspective on aesthetics. They never push treatments on me, and my skin has never looked better. The Radiance C Serum is a game changer!'
  },
  {
    initial: 'S',
    name: 'Sarah L.',
    history: 'First-time client',
    rating: 5,
    text: 'I was so nervous about getting filler for the first time. Marcus was incredibly patient and explained everything. The results are so natural, my husband just thought I looked rested!'
  },
  {
    initial: 'D',
    name: 'David R.',
    history: 'Wellness Member',
    rating: 5,
    text: 'The IV therapy here is incredible. I go in feeling drained and come out feeling like a new person. The space is serene and the staff is top-notch. Highly recommend the NAD+ drip.'
  }
];

export const faqs = [
  {
    question: "Do you offer complimentary consultations?",
    answer: "Yes, we believe in a customized approach. All new clients receive a complimentary 30-minute consultation with one of our aesthetic specialists to discuss goals, concerns, and create a tailored treatment plan."
  },
  {
    question: "Is there any downtime for your laser treatments?",
    answer: "Downtime varies depending on the specific laser modality used. Our gentle resurfacing options have zero to minimal downtime (1-2 days of slight redness), while deeper restorative lasers may require 5-7 days of social downtime. We always discuss this thoroughly during your consultation."
  },
  {
    question: "Are your skincare products medical-grade?",
    answer: "Absolutely. We exclusively carry and formulate medical-grade, clinically proven skincare lines. These products contain higher concentrations of active ingredients than over-the-counter options, ensuring superior, visible results."
  },
  {
    question: "How long do dermal fillers typically last?",
    answer: "Depending on the type of filler used, the treatment area, and your individual metabolism, results typically last anywhere from 9 to 18 months. We use premium hyaluronic acid fillers that integrate beautifully with your natural tissue."
  }
];

export const blogPosts = [
  {
    id: 1,
    category: "Skincare Science",
    title: "The Truth About Retinoids: A Beginner's Guide",
    excerpt: "Discover how this powerhouse ingredient accelerates cell turnover, boosts collagen production, and transforms your skin's texture over time.",
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=600&auto=format&fit=crop",
    date: "Oct 12, 2026"
  },
  {
    id: 2,
    category: "Holistic Wellness",
    title: "NAD+ Therapy: The Anti-Aging Secret",
    excerpt: "Learn how NAD+ IV therapy works at the cellular level to restore energy, improve cognitive function, and combat the biological signs of aging.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop",
    date: "Oct 05, 2026"
  },
  {
    id: 3,
    category: "Aesthetics",
    title: "Preventative Botox: When Should You Start?",
    excerpt: "We break down the science of neuromodulators and why starting treatments in your late 20s can prevent dynamic wrinkles from setting in.",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600&auto=format&fit=crop",
    date: "Sep 28, 2026"
  }
];
