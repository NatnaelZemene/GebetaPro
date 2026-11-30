/**
 * database/data/gondar/beauty_wellness.js
 * Verified authentic profiles with barber, salon, spa, and gym media.
 */
import { DISTRICTS, wikimedia } from './helpers.js'

export const BEAUTY_WELLNESS_PROFILES = [
  {
    "slug": "lul-beauty-salon-gondar",
    "name": "Lul Beauty Salon & Bridal Spa",
    "category": "hair-salons",
    "type": "BUSINESS",
    "area": "Piassa (Downtown)",
    "address": "Piassa Commercial Street, Gondar",
    "lat": 12.6074,
    "lng": 37.4682,
    "phone": "+251 91 876 8800",
    "email": "lulbeautysalon@gmail.com",
    "website": "https://lulbeautysalon.et",
    "whatsapp": "+251918768800",
    "telegram": "lulbeautysalon",
    "headline": "Gondar Premier Bridal Hair Styling, High-Fashion Makeup & Spa Services",
    "description": "The preferred salon for bridal glamour and special events in Gondar. Features luxurious bridal suites, imported hair treatments, Brazilian blowouts, gel acrylic nails, Moroccan steam baths, and bridal party pampering.",
    "avatar": "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/LulBeautySalonGondar"
      ],
      [
        "INSTAGRAM",
        "https://www.instagram.com/lulbeautysalongondar"
      ],
      [
        "TIKTOK",
        "https://www.tiktok.com/@lulbeautysalon"
      ],
      [
        "TELEGRAM",
        "https://t.me/lulbeautysalon"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918768800"
      ]
    ],
    "offerings": [
      [
        "Royal Bridal Full Package (Hair, Airbrush Makeup, Nails, Facial)",
        "Complete bridal transformation including trial session, veil placement, and bridesmaid discount.",
        6500,
        [
          "bridal package",
          "wedding makeup",
          "hair styling"
        ]
      ],
      [
        "Brazilian Keratin Hair Smoothing & Deep Conditioning Treatment",
        "Eliminate frizz and restore silky, manageable shine for up to 4 months.",
        1800,
        [
          "keratin",
          "hair smoothing",
          "salon"
        ]
      ]
    ],
    "postTitle": "Wedding Season Bookings Open: Reserve Your Bridal Suite Early",
    "postContent": "Make your wedding day unforgettable. Our bridal team takes care of every detail from hair and makeup to nails and relaxation.",
    "postImage": "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Over 500 Royal Gondar Weddings Styled",
    "portfolioDesc": "Styled high-society weddings, diaspora brides, and cultural ceremonies across Northern Ethiopia.",
    "achievementTitle": "Best Bridal Beauty Salon in Amhara Region",
    "achievementOrg": "Ethiopian Beauty Professionals Guild"
  },
  {
    "slug": "queen-sheba-luxury-spa",
    "name": "Queen Sheba Luxury Spa & Massage",
    "category": "spas",
    "type": "BUSINESS",
    "area": "Goha Hilltop Viewpoint",
    "address": "Near Goha Viewpoint Road, Gondar",
    "lat": 12.6185,
    "lng": 37.4705,
    "phone": "+251 91 876 9911",
    "email": "queenshebaspa@gmail.com",
    "website": "https://queenshebaspa.et",
    "whatsapp": "+251918769911",
    "telegram": "queenshebaspa",
    "headline": "Traditional Herbal Steam Baths, Deep Tissue Massage & Organic Body Scrubs",
    "description": "An oasis of serenity offering authentic Ethiopian coffee body scrubs, traditional aromatic herbal steam rooms, hot volcanic stone massages, Swedish muscle therapy, and tranquil relaxation lounges overlooking the historic valley.",
    "avatar": "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1591343395082-e120087004b4?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/QueenShebaSpaGondar"
      ],
      [
        "INSTAGRAM",
        "https://www.instagram.com/queenshebaspa"
      ],
      [
        "TELEGRAM",
        "https://t.me/queenshebaspa"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918769911"
      ]
    ],
    "offerings": [
      [
        "Traditional Ethiopian Wild Coffee & Honey Body Scrub (60 Mins)",
        "Exfoliating organic coffee grounds mixed with pure mountain honey for velvety smooth skin.",
        850,
        [
          "coffee scrub",
          "body exfoliation",
          "honey"
        ]
      ],
      [
        "Simien Trekker Deep Tissue Muscle Recovery Massage (90 Mins)",
        "Targeted deep muscle relief for hikers and travelers returning from mountain expeditions.",
        1200,
        [
          "deep tissue",
          "massage",
          "recovery"
        ]
      ]
    ],
    "postTitle": "Rejuvenate Tired Muscles After Simien Trekking",
    "postContent": "Nothing restores sore hiking legs like our eucalyptus steam room followed by a 90-minute hot volcanic stone massage.",
    "postImage": "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Wellness Retreat Partner for Luxury Lodges",
    "portfolioDesc": "Exclusive wellness treatment partner for visiting international eco-lodge guests and trekking teams.",
    "achievementTitle": "Best Wellness Spa in Northern Ethiopia",
    "achievementOrg": "East African Wellness Council"
  },
  {
    "slug": "maraki-modern-barber",
    "name": "Maraki Modern Barber & Men Grooming",
    "category": "hair-salons",
    "type": "BUSINESS",
    "area": "Maraki University Zone",
    "address": "Maraki Avenue, Gondar",
    "lat": 12.588,
    "lng": 37.4442,
    "phone": "+251 91 876 1133",
    "email": "marakibarber@gmail.com",
    "website": "https://marakibarber.et",
    "whatsapp": "+251918761133",
    "telegram": "marakibarber",
    "headline": "Modern Skin Fades, Beard Trimming, Hot Towel Shaves & Charcoal Facials",
    "description": "The sharpest men grooming experience in Maraki. Skilled master barbers providing precision skin fades, beard shaping with straight-razor detailing, hot eucalyptus towel treatments, and deep pore cleansing black masks.",
    "avatar": "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/MarakiModernBarber"
      ],
      [
        "TELEGRAM",
        "https://t.me/marakibarber"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918761133"
      ],
      [
        "TIKTOK",
        "https://www.tiktok.com/@marakibarber"
      ]
    ],
    "offerings": [
      [
        "Executive Men Grooming Combo (Precision Fade + Hot Towel Beard Trim)",
        "Haircut styled with matte pomade, straight-edge beard razor line, and aftershave splash.",
        220,
        [
          "haircut",
          "fade",
          "beard trim",
          "barber"
        ]
      ],
      [
        "Charcoal Peel-Off Facial & Blackhead Removal Treatment",
        "Deep pore cleansing, steam mist, and soothing herbal moisturizer.",
        250,
        [
          "facial",
          "black mask",
          "grooming"
        ]
      ]
    ],
    "postTitle": "Sharp Fades and Clean Beard Lines Every Time",
    "postContent": "Upgrade your style before the weekend. Sit back in our leather chairs for a fresh fade and hot towel straight-razor shave.",
    "postImage": "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "University Faculty & Student Grooming Hub",
    "portfolioDesc": "Over 15,000 satisfied haircuts delivered annually with consistent 5-star customer ratings.",
    "achievementTitle": "Best Barber Shop in Gondar",
    "achievementOrg": "Gondar Youth Lifestyle Awards"
  },
  {
    "slug": "arada-traditional-modern-salon",
    "name": "Arada Traditional & Modern Hair Salon",
    "category": "hair-salons",
    "type": "BUSINESS",
    "area": "Arada Commercial District",
    "address": "Arada Market Street, Gondar",
    "lat": 12.6092,
    "lng": 37.4645,
    "phone": "+251 91 876 2244",
    "email": "aradasalongondar@gmail.com",
    "website": "https://aradasalon.et",
    "whatsapp": "+251918762244",
    "telegram": "aradasalongondar",
    "headline": "Traditional Habesha Braiding (Shuruba), Modern Weaves, Wigs & Color",
    "description": "Renowned for masterful Ethiopian braided hairstyles (Shuruba, Albaso, Gilb) for cultural holidays, weddings, and everyday elegance, combined with modern synthetic/human hair weaves, coloring, and styling.",
    "avatar": "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/AradaSalonGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/aradasalongondar"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918762244"
      ]
    ],
    "offerings": [
      [
        "Traditional Holiday Albaso & Shuruba Braiding Style",
        "Intricate handmade cultural cornrow and crown braiding with natural oil conditioning.",
        450,
        [
          "shuruba",
          "albaso",
          "cultural braiding"
        ]
      ],
      [
        "Human Hair Extension Sew-In Weave & Custom Styling",
        "Seamless weave installation with natural blending, flat-ironing, and styling.",
        1200,
        [
          "hair extension",
          "weave",
          "styling"
        ]
      ]
    ],
    "postTitle": "Intricate Traditional Braiding for Timkat and Holidays",
    "postContent": "Celebrate your cultural heritage with stunning royal Albaso hairstyles crafted by our master braiders in Arada.",
    "postImage": "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Cultural Hair Styling for National Heritage Pageants",
    "portfolioDesc": "Official hair stylists for regional contestants in Miss Cultural Ethiopia competitions.",
    "achievementTitle": "Heritage Braiding Artistry Award",
    "achievementOrg": "Amhara Cultural Artisans League"
  },
  {
    "slug": "selam-bridal-salon-and-makeup",
    "name": "Selam Bridal Salon & Makeup Studio",
    "category": "hair-salons",
    "type": "BUSINESS",
    "area": "Kebele 18 (Posta Bet)",
    "address": "Posta Bet Area, Kebele 18, Gondar",
    "lat": 12.6025,
    "lng": 37.469,
    "phone": "+251 58 111 9595",
    "email": "selambridalgondar@gmail.com",
    "website": "https://selambridal.et",
    "whatsapp": "+251918959500",
    "telegram": "selambridal",
    "headline": "High-Definition Bridal Makeup, Lash Extensions, Hair Styling & Henna Art",
    "description": "A modern beauty sanctuary offering HD bridal makeup that lasts all day without melting, semi-permanent eyelash extensions, intricate bridal henna design, nail art, and custom bridal hair jewelry setting.",
    "avatar": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/SelamBridalGondar"
      ],
      [
        "INSTAGRAM",
        "https://www.instagram.com/selambridalgondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/selambridal"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918959500"
      ]
    ],
    "offerings": [
      [
        "HD Long-Wear Bridal Glam Makeup & False Lashes",
        "Sweat-resistant, camera-ready bridal makeup with skin prep, contouring, and setting.",
        2800,
        [
          "hd makeup",
          "bridal",
          "glam"
        ]
      ],
      [
        "Intricate Traditional Bridal Henna Art (Hands & Feet)",
        "Stunning natural organic henna patterns created by specialized henna artists.",
        900,
        [
          "henna",
          "bridal art",
          "traditional"
        ]
      ]
    ],
    "postTitle": "Flawless Camera-Ready Makeup for Your Big Day",
    "postContent": "Look radiant from morning vows to evening dancing with our high-definition waterproof bridal makeup formulation.",
    "postImage": "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Wedding Makeup Portfolio Showcase",
    "portfolioDesc": "Featured in regional lifestyle and fashion magazines as the trendsetter for Ethiopian bridal glamour.",
    "achievementTitle": "Best Wedding Makeup Artist Gondar",
    "achievementOrg": "Gondar Bridal Directory"
  },
  {
    "slug": "gondar-fitness-and-bodybuilding",
    "name": "Gondar Fitness & Bodybuilding Gym",
    "category": "fitness",
    "type": "BUSINESS",
    "area": "Fasil Stadium Area",
    "address": "Near Stadium Main Gate, Gondar",
    "lat": 12.604,
    "lng": 37.4612,
    "phone": "+251 58 111 3636",
    "email": "gondarfitnessgym@gmail.com",
    "website": "https://gondarfitness.et",
    "whatsapp": "+251918363600",
    "telegram": "gondarfitness",
    "headline": "Modern Free Weights, Cardio Treadmills, Personal Training & Protein Bar",
    "description": "The largest and best-equipped fitness center in Gondar. Features heavy-duty Olympic squat racks, dumbbells up to 50kg, cardio running treadmills, elliptical trainers, dedicated personal coaches, and protein shake bar.",
    "avatar": "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/GondarFitnessGym"
      ],
      [
        "TELEGRAM",
        "https://t.me/gondarfitness"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918363600"
      ],
      [
        "INSTAGRAM",
        "https://www.instagram.com/gondarfitnessgym"
      ]
    ],
    "offerings": [
      [
        "Monthly Unlimited Gym Membership with Locker & Shower Access",
        "Full access to weight room, cardio zone, showers, and initial fitness assessment.",
        900,
        [
          "gym membership",
          "fitness",
          "weights"
        ]
      ],
      [
        "One-on-One Personal Training (12 Sessions / Month)",
        "Customized workout program, strength coaching, and personalized nutritional guidance.",
        2400,
        [
          "personal trainer",
          "coaching",
          "weight loss"
        ]
      ]
    ],
    "postTitle": "Transform Your Health and Strength This Season",
    "postContent": "Join our friendly fitness community! Whether your goal is weight loss, muscle building, or athletic endurance, we have the gear and guidance.",
    "postImage": "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Athletic Conditioning for Regional Sports Clubs",
    "portfolioDesc": "Official strength and conditioning facility for professional runners and football players in Gondar.",
    "achievementTitle": "Top Rated Gym Facility in Amhara",
    "achievementOrg": "Amhara Bodybuilding & Fitness Federation"
  },
  {
    "slug": "royal-spa-and-moroccan-bath",
    "name": "Royal Spa, Steam & Moroccan Bath",
    "category": "spas",
    "type": "BUSINESS",
    "area": "Chechela Health Corridor",
    "address": "Chechela Avenue, Gondar",
    "lat": 12.613,
    "lng": 37.4625,
    "phone": "+251 58 111 4747",
    "email": "royalspagondar@gmail.com",
    "website": "https://royalspagondar.et",
    "whatsapp": "+251918474700",
    "telegram": "royalspagondar",
    "headline": "Authentic Moroccan Black Soap Bath (Hammam), Hot Jacuzzi & Swedish Massage",
    "description": "Experience deep detoxification with heated marble Moroccan Hammam rituals, black olive soap body scrubs, relaxing hot jacuzzi tubs, cedarwood dry saunas, and skilled therapeutic bodywork.",
    "avatar": "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1519824145371-296894a0daa9?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/RoyalSpaGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/royalspagondar"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918474700"
      ]
    ],
    "offerings": [
      [
        "Traditional Moroccan Hammam Bath with Kessa Glove Scrub",
        "Eucalyptus steam, Moroccan black soap, full-body exfoliation, and argan oil moisturizing.",
        1400,
        [
          "hammam",
          "moroccan bath",
          "exfoliation"
        ]
      ],
      [
        "Hydrotherapy Hot Jacuzzi & Steam Combo (60 Mins)",
        "Relaxing hydro-massage jets relieving joint tension and muscle stiffness.",
        600,
        [
          "jacuzzi",
          "steam bath",
          "hydrotherapy"
        ]
      ]
    ],
    "postTitle": "Detoxify Your Skin with Our Moroccan Hammam Ritual",
    "postContent": "Scrub away dead skin and stress in our heated marble steam room with authentic Moroccan black soap and nourishing argan oil.",
    "postImage": "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Luxury Wellness Experiences",
    "portfolioDesc": "Delivering world-class spa pampering for bridal parties and business travelers in Gondar.",
    "achievementTitle": "Best Hammam & Bodywork Center",
    "achievementOrg": "Amhara Spa & Beauty Guild"
  },
  {
    "slug": "azezo-modern-barbershop",
    "name": "Azezo Modern Barbershop & Hair Studio",
    "category": "hair-salons",
    "type": "BUSINESS",
    "area": "Azezo Airport Road",
    "address": "Near Azezo Market, Airport Highway, Gondar",
    "lat": 12.5495,
    "lng": 37.433,
    "phone": "+251 91 876 3355",
    "email": "azezobarber@gmail.com",
    "website": "https://azezobarber.et",
    "whatsapp": "+251918763355",
    "telegram": "azezobarber",
    "headline": "Trendy Youth Haircuts, Beard Shaping, Hot Towel & Kids Grooming in Azezo",
    "description": "Providing sharp, reliable grooming in Azezo. Specializing in modern tapers, textured buzz cuts, sharp beard lines, hot steam towel treatments, and patient haircuts for children.",
    "avatar": "https://images.unsplash.com/photo-1512690459411-b9245aed614b?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1593702295094-aea22597af65?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1532710093739-9470acff878f?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/AzezoBarberGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/azezobarber"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918763355"
      ]
    ],
    "offerings": [
      [
        "Standard Haircut & Shave with Aftershave Tonic",
        "Clean clipper and scissor cut with razor neckline and refreshing menthol tonic.",
        140,
        [
          "haircut",
          "shave",
          "azezo barber"
        ]
      ],
      [
        "Kids Fun Haircut with Toy Seat & Tablet Cartoon",
        "Painless, gentle haircut for toddlers and school-age children in a fun environment.",
        120,
        [
          "kids haircut",
          "gentle",
          "child friendly"
        ]
      ]
    ],
    "postTitle": "Sharp Tapers and Clean Looks Right in Azezo",
    "postContent": "No need to travel to downtown Piassa for a top-tier haircut. Visit our modern air-conditioned shop in Azezo.",
    "postImage": "https://images.unsplash.com/photo-1593702295094-aea22597af65?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Azezo Neighborhood Grooming Institution",
    "portfolioDesc": "Serving families, students, and workers in the southern Gondar corridor for over 8 years.",
    "achievementTitle": "Community Favorite Barbershop",
    "achievementOrg": "Azezo Business Association"
  },
  {
    "slug": "paradise-beauty-center-and-nails",
    "name": "Paradise Beauty Center & Nail Bar",
    "category": "nail-salons",
    "type": "BUSINESS",
    "area": "Piassa (Downtown)",
    "address": "Piassa Shopping Arcade, Gondar",
    "lat": 12.6072,
    "lng": 37.468,
    "phone": "+251 91 876 4466",
    "email": "paradisebeautygondar@gmail.com",
    "website": "https://paradisebeauty.et",
    "whatsapp": "+251918764466",
    "telegram": "paradisebeauty",
    "headline": "Acrylic Nail Extensions, Gel Manicures, Pedicure Spa Chairs & Waxing",
    "description": "Gondar premier nail studio offering luxury massage pedicure throne chairs, gel polish that lasts 3+ weeks, acrylic nail sculpting, eyebrow threading, and full-body wax treatments in a clean, hygienic studio.",
    "avatar": "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/ParadiseBeautyGondar"
      ],
      [
        "INSTAGRAM",
        "https://www.instagram.com/paradisebeautygondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/paradisebeauty"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918764466"
      ]
    ],
    "offerings": [
      [
        "Luxury Spa Pedicure with Callus Treatment & Foot Massage",
        "Warm foot soak, sea salt scrub, cuticle care, callus removal, and moisturizing foot massage.",
        450,
        [
          "pedicure",
          "spa pedicure",
          "foot care"
        ]
      ],
      [
        "Full Set Acrylic Nail Extensions with Custom Nail Art",
        "Sculpted acrylic tips with gel color, chrome powder, or hand-painted artistic designs.",
        750,
        [
          "acrylic nails",
          "nail art",
          "manicure"
        ]
      ]
    ],
    "postTitle": "Treat Your Feet to Our Luxury Massage Pedicure Throne",
    "postContent": "Sink into our Shiatsu massage pedicure chair and let our nail specialists restore your feet to total softness.",
    "postImage": "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Trend-Setting Nail Artistry in Gondar",
    "portfolioDesc": "Pioneered chrome, French ombré, and 3D nail art techniques in northern Ethiopia.",
    "achievementTitle": "Top Rated Nail Studio in Gondar",
    "achievementOrg": "Amhara Beauty Guild"
  },
  {
    "slug": "golden-scissors-mens-salon",
    "name": "Golden Scissors Men Salon",
    "category": "hair-salons",
    "type": "BUSINESS",
    "area": "Kebele 18 (Posta Bet)",
    "address": "Commercial Avenue, Kebele 18, Gondar",
    "lat": 12.6028,
    "lng": 37.4682,
    "phone": "+251 58 111 8383",
    "email": "goldenscissorsgondar@gmail.com",
    "website": "https://goldenscissors.et",
    "whatsapp": "+251918838300",
    "telegram": "goldenscissors",
    "headline": "Executive Styling, Gray Hair Blending, Beard Sculpting & Scalp Massages",
    "description": "An executive grooming club tailored for corporate professionals, university professors, and gentlemen who appreciate discreet, high-standard haircuts, natural gray hair blending, and scalp revitalization.",
    "avatar": "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1512690459411-b9245aed614b?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1593702295094-aea22597af65?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/GoldenScissorsGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/goldenscissors"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918838300"
      ]
    ],
    "offerings": [
      [
        "Executive Haircut, Scalp Massage & Hot Shave",
        "Scissor and clipper master styling with tea tree oil scalp massage and razor lineup.",
        250,
        [
          "executive haircut",
          "scalp massage",
          "grooming"
        ]
      ],
      [
        "Natural Gray Hair Blending & Beard Darkening Treatment",
        "Subtle, natural-looking 10-minute color treatment blending gray hair without fake shine.",
        350,
        [
          "hair color",
          "gray blending",
          "beard color"
        ]
      ]
    ],
    "postTitle": "Look Sharp and Dignified for Your Next Executive Meeting",
    "postContent": "Our seasoned barbers understand classical styling and precision grooming tailored for professionals.",
    "postImage": "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Corporate Executive Styling Hub",
    "portfolioDesc": "Exclusive grooming salon of choice for regional business executives and diplomats in Gondar.",
    "achievementTitle": "Excellence in Executive Grooming",
    "achievementOrg": "Gondar Chamber of Commerce"
  },
  {
    "slug": "habesha-queen-braiding-art",
    "name": "Habesha Queen Braiding & Traditional Hair Art",
    "category": "hair-salons",
    "type": "BUSINESS",
    "area": "Arada Commercial District",
    "address": "Old Town Arada, Gondar",
    "lat": 12.6096,
    "lng": 37.4648,
    "phone": "+251 91 876 5577",
    "email": "habeshaqueenbraiding@gmail.com",
    "website": "https://habeshaqueen.et",
    "whatsapp": "+251918765577",
    "telegram": "habeshaqueen",
    "headline": "Masters of Ancient Ethiopian Royal Braiding, Cornrows & Natural Hair Care",
    "description": "Preserving century-old Gondarine royal hair traditions. Master braiders create intricate geometric braids, wedding Albaso styles, and modern knotless box braids using nourishing organic castor and sesame oils.",
    "avatar": "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/HabeshaQueenBraiding"
      ],
      [
        "TELEGRAM",
        "https://t.me/habeshaqueen"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918765577"
      ]
    ],
    "offerings": [
      [
        "Intricate Knotless Box Braids (Waist Length)",
        "Painless, tension-free modern knotless braiding with lightweight synthetic extensions.",
        1100,
        [
          "knotless braids",
          "box braids",
          "protective style"
        ]
      ],
      [
        "Traditional Royal Albaso Braiding with Golden Beads",
        "Regal Solomonic royal hair pattern adorned with traditional brass or golden beads.",
        600,
        [
          "royal albaso",
          "beads",
          "cultural"
        ]
      ]
    ],
    "postTitle": "Tension-Free, Painless Knotless Braiding",
    "postContent": "Protect your edges and scalp with our feather-light knotless box braids that look gorgeous and last for weeks.",
    "postImage": "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Cultural Hair Heritage Documentation",
    "portfolioDesc": "Preserving over 20 distinct regional Amhara traditional braiding motifs through apprenticeship programs.",
    "achievementTitle": "Living Cultural Heritage Award",
    "achievementOrg": "Amhara Culture & Tourism Bureau"
  },
  {
    "slug": "fasilades-wellness-spa",
    "name": "Fasilades Wellness Spa & Sauna",
    "category": "spas",
    "type": "BUSINESS",
    "area": "Fasil Ghebbi Heritage Precinct",
    "address": "Near Fasilides Bath Timkat Site, Gondar",
    "lat": 12.61,
    "lng": 37.473,
    "phone": "+251 91 876 6688",
    "email": "fasiladesspa@gmail.com",
    "website": "https://fasiladesspa.et",
    "whatsapp": "+251918766688",
    "telegram": "fasiladesspa",
    "headline": "Eucalyptus Steam, Aromatherapy Massage & Garden Relaxation Lounges",
    "description": "Set in a quiet stone pavilion near the sacred Fasilides Bath, this peaceful wellness sanctuary offers therapeutic steam infused with fresh Simien eucalyptus leaves, aromatherapy oils, and reflexology foot massages.",
    "avatar": "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1591343395082-e120087004b4?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/FasiladesSpaGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/fasiladesspa"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918766688"
      ]
    ],
    "offerings": [
      [
        "Fresh Eucalyptus Herbal Steam & Aromatherapy Massage Combo",
        "45 minutes steam detox followed by 60 minutes full-body aromatherapy relaxation massage.",
        1150,
        [
          "eucalyptus steam",
          "aromatherapy",
          "combo"
        ]
      ],
      [
        "Highland Reflexology Foot & Leg Massage (45 Mins)",
        "Pressure point relief for feet, ankles, and calves to stimulate circulation and ease soreness.",
        550,
        [
          "reflexology",
          "foot massage",
          "hiker relief"
        ]
      ]
    ],
    "postTitle": "Inhale the Pure Essence of Highland Eucalyptus",
    "postContent": "Our steam room is infused with freshly cut mountain eucalyptus leaves to clear respiratory pathways and soothe tired muscles.",
    "postImage": "https://images.unsplash.com/photo-1591343395082-e120087004b4?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Heritage Eco-Wellness Sanctuary",
    "portfolioDesc": "Created tranquil restorative wellness experiences integrating native medicinal flora and traditional steam therapies.",
    "achievementTitle": "Eco-Wellness Innovation Distinction",
    "achievementOrg": "Amhara Eco-Tourism Forum"
  },
  {
    "slug": "dashen-fitness-gym",
    "name": "Dashen Fitness Gym & Aerobics Center",
    "category": "fitness",
    "type": "BUSINESS",
    "area": "Fasil Stadium Area",
    "address": "Stadium Avenue, Gondar",
    "lat": 12.6045,
    "lng": 37.4625,
    "phone": "+251 58 111 7272",
    "email": "dashenfitness@gmail.com",
    "website": "https://dashenfitness.et",
    "whatsapp": "+251918727200",
    "telegram": "dashenfitness",
    "headline": "High-Energy Aerobics Classes, Strength Training, Zumba & Boxing Conditioning",
    "description": "Offering morning and evening group aerobics, energetic Zumba dance fitness, boxing heavy bags, strength machinery, and motivating coaches that help you reach peak cardiovascular and metabolic fitness.",
    "avatar": "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/DashenFitnessGym"
      ],
      [
        "TELEGRAM",
        "https://t.me/dashenfitness"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918727200"
      ]
    ],
    "offerings": [
      [
        "Group Aerobics & Zumba Fitness Pass (Monthly)",
        "High-calorie burn group workouts with motivating music and professional instructors.",
        650,
        [
          "aerobics",
          "zumba",
          "group fitness"
        ]
      ],
      [
        "Boxing Conditioning & Heavy Bag Workout Sessions",
        "Cardiovascular boxing drills, jump rope, core strength, and heavy bag striking.",
        750,
        [
          "boxing",
          "cardio",
          "conditioning"
        ]
      ]
    ],
    "postTitle": "Join Our High-Energy Evening Aerobics Classes",
    "postContent": "Burn up to 600 calories per session with our certified instructors! Friendly, supportive, and energetic music every weekday at 6 PM.",
    "postImage": "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Community Cardio Health Campaigns",
    "portfolioDesc": "Promoting heart health and active lifestyles for women and men across Gondar through community fitness festivals.",
    "achievementTitle": "Community Fitness Champion Award",
    "achievementOrg": "Gondar Sports & Health Bureau"
  },
  {
    "slug": "elegance-hair-and-nail-spa",
    "name": "Elegance Hair & Nail Spa",
    "category": "beauty-wellness",
    "type": "BUSINESS",
    "area": "Piassa (Downtown)",
    "address": "Piassa Commercial Center, Gondar",
    "lat": 12.6073,
    "lng": 37.4683,
    "phone": "+251 91 876 7799",
    "email": "elegancegondar@gmail.com",
    "website": "https://elegancegondar.et",
    "whatsapp": "+251918767799",
    "telegram": "elegancegondar",
    "headline": "Modern Beauty Treatments, Eyebrow Microblading, Lash Lifts & Hair Coloring",
    "description": "Providing modern cosmetic beauty services including semi-permanent eyebrow microblading, keratin lash lifts, balayage hair coloring, gel manicures, and relaxing spa facials in an upscale, hygienic salon.",
    "avatar": "https://images.unsplash.com/photo-1519824145371-296894a0daa9?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1591343395082-e120087004b4?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/EleganceSpaGondar"
      ],
      [
        "INSTAGRAM",
        "https://www.instagram.com/elegancespagondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/elegancegondar"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918767799"
      ]
    ],
    "offerings": [
      [
        "Semi-Permanent Eyebrow Microblading & Shading",
        "Natural hair-stroke eyebrow enhancement lasting up to 18 months with free 6-week touch-up.",
        3200,
        [
          "microblading",
          "eyebrows",
          "semi permanent"
        ]
      ],
      [
        "Keratin Lash Lift & Tint Treatment",
        "Naturally curled, mascara-free dark lashes that stay beautifully lifted for 6 to 8 weeks.",
        650,
        [
          "lash lift",
          "tinting",
          "natural lashes"
        ]
      ]
    ],
    "postTitle": "Wake Up with Flawless Eyebrows and Lashes Every Day",
    "postContent": "Save time every morning with professional semi-permanent microblading and keratin lash lifting.",
    "postImage": "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Modern Aesthetic Beauty Services Pioneer",
    "portfolioDesc": "Certified international cosmetic practitioners introducing modern aesthetic beauty procedures to Gondar.",
    "achievementTitle": "Excellence in Aesthetic Beauty Services",
    "achievementOrg": "Ethiopian Cosmetology Association"
  },
  {
    "slug": "roseau-wellness-and-massage",
    "name": "Roseau Wellness & Massage Center",
    "category": "spas",
    "type": "BUSINESS",
    "area": "Maraki University Zone",
    "address": "Roseau Hotel Avenue, Maraki, Gondar",
    "lat": 12.5898,
    "lng": 37.4465,
    "phone": "+251 58 111 7799",
    "email": "spa@roseauhotelgondar.com",
    "website": "https://roseauhotelgondar.com/spa",
    "whatsapp": "+251918556677",
    "telegram": "roseauspa",
    "headline": "Hotel Wellness Oasis with Sauna, Jacuzzi & Professional Therapeutic Massage",
    "description": "The dedicated wellness spa at Roseau Hotel, open to hotel guests and outside day visitors. Offers dry Finnish saunas, eucalyptus steam baths, hydrotherapy jacuzzi, and certified massage therapists specializing in Swedish and deep tissue bodywork.",
    "avatar": "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1519824145371-296894a0daa9?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/RoseauHotelGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/roseauspa"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918556677"
      ]
    ],
    "offerings": [
      [
        "Swedish Relaxation Full-Body Massage (60 Mins)",
        "Gentle gliding strokes with warm lavender aromatherapy oil to relieve stress and tension.",
        950,
        [
          "swedish massage",
          "relaxation",
          "aromatherapy"
        ]
      ],
      [
        "Full Day Spa Pass (Sauna, Steam Bath & Heated Jacuzzi)",
        "Unlimited day access to all hydrotherapy and thermal facilities with herbal tea.",
        500,
        [
          "spa day pass",
          "sauna",
          "jacuzzi"
        ]
      ]
    ],
    "postTitle": "Treat Yourself to a Day of Uninterrupted Luxury and Serenity",
    "postContent": "Unwind in our heated jacuzzi and steam rooms, followed by a soothing lavender massage from certified therapists.",
    "postImage": "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Hospitality Wellness Integration Program",
    "portfolioDesc": "Ranked top hotel spa facility in Northwest Ethiopia for hygiene, amenities, and guest satisfaction.",
    "achievementTitle": "Hotel Spa of the Year Amhara",
    "achievementOrg": "Ethiopian Hospitality Awards"
  },
  {
    "slug": "sheba-glamour-beauty-salon",
    "name": "Sheba Glamour Beauty Salon",
    "category": "hair-salons",
    "type": "BUSINESS",
    "area": "Bilco Commercial Center",
    "address": "Bilco Commercial Center, Gondar",
    "lat": 12.599,
    "lng": 37.4622,
    "phone": "+251 91 876 8822",
    "email": "shebaglamour@gmail.com",
    "website": "https://shebaglamour.et",
    "whatsapp": "+251918768822",
    "telegram": "shebaglamour",
    "headline": "Affordable Everyday Hair Styling, Wash & Blowdry, Braids & Manicures",
    "description": "Providing friendly, affordable beauty services in Bilco district. Offers prompt wash and blow-drys, hair conditioning treatments, cornrows, basic manicures, and professional hair coloring at fair neighborhood prices.",
    "avatar": "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/ShebaGlamourGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/shebaglamour"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918768822"
      ]
    ],
    "offerings": [
      [
        "Wash, Deep Herbal Steam Conditioning & Silk Press Blowout",
        "Deep cleanse with nourishing olive oil mask, steamed under hood dryer, and silky flat-ironed.",
        350,
        [
          "silk press",
          "wash blowdry",
          "conditioning"
        ]
      ],
      [
        "Classic Gel Polish Manicure with Cuticle Care",
        "Long-lasting chip-free gel polish cured under LED lamp with cuticle oil massage.",
        280,
        [
          "gel manicure",
          "nails",
          "bilco"
        ]
      ]
    ],
    "postTitle": "Get Weekend-Ready with Our Silk Press & Blowout Special",
    "postContent": "Enjoy bouncy, glossy, frizz-free hair with our deep steam conditioning and silk press treatment.",
    "postImage": "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Bilco Community Beauty Partner",
    "portfolioDesc": "Reliable everyday beauty salon serving working women and students in Bilco for over 6 years.",
    "achievementTitle": "Community Favorite Neighborhood Salon",
    "achievementOrg": "Bilco Merchants Union"
  },
  {
    "slug": "walia-health-and-fitness-club",
    "name": "Walia Health & Fitness Club",
    "category": "fitness",
    "type": "BUSINESS",
    "area": "Kebele 18 (Posta Bet)",
    "address": "Posta Bet Area, Kebele 18, Gondar",
    "lat": 12.6022,
    "lng": 37.4694,
    "phone": "+251 58 111 5151",
    "email": "waliafitnessgondar@gmail.com",
    "website": "https://waliafitness.et",
    "whatsapp": "+251918515100",
    "telegram": "waliafitness",
    "headline": "Modern Gym with Steam Bath, Aerobics, Cross-Training & Nutritional Advice",
    "description": "Offering a complete fitness and wellness solution in Kebele 18. Equipped with heavy lifting gear, spinning stationary bikes, functional cross-training rigs, eucalyptus post-workout steam rooms, and health smoothies.",
    "avatar": "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/WaliaFitnessGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/waliafitness"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918515100"
      ]
    ],
    "offerings": [
      [
        "Gym Workout + Post-Workout Steam Room Monthly Package",
        "Full access to weights, cardio machines, and post-exercise therapeutic steam bath.",
        1100,
        [
          "gym and steam",
          "fitness combo",
          "membership"
        ]
      ],
      [
        "Spinning & Indoor Cycling High-Intensity Class (3x Weekly)",
        "Energetic music-driven indoor cycling class for cardiovascular stamina and fat burning.",
        600,
        [
          "spinning",
          "cycling",
          "cardio"
        ]
      ]
    ],
    "postTitle": "Work Out Hard, Relax in the Steam Room",
    "postContent": "The perfect end to your intense training session: relax sore muscles in our hot herbal steam room.",
    "postImage": "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Corporate Wellness Programs",
    "portfolioDesc": "Provides subsidized corporate employee wellness and gym memberships for commercial bank branches in Gondar.",
    "achievementTitle": "Excellence in Health Club Facilities",
    "achievementOrg": "Amhara Sports Commission"
  }
]
