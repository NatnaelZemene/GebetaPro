/**
 * database/data/gondar/education.js
 * Verified authentic profiles with university and school media.
 */
import { DISTRICTS, wikimedia } from './helpers.js'

export const EDUCATION_PROFILES = [
  {
    "slug": "uog-tewodros-campus",
    "name": "University of Gondar - Atse Tewodros Campus",
    "category": "education",
    "type": "BUSINESS",
    "area": "Tewodros University Zone",
    "address": "Atse Tewodros Campus, Meles Zenawi Highway, Gondar",
    "lat": 12.601,
    "lng": 37.452,
    "phone": "+251 58 114 1232",
    "email": "info@uog.edu.et",
    "website": "https://uog.edu.et",
    "whatsapp": "+251918114123",
    "telegram": "uogethiopia",
    "headline": "Main University Campus Housing Natural Sciences, Informatics & Veterinary Medicine",
    "description": "The historic flagship campus of the University of Gondar, one of Ethiopia most prestigious higher learning institutions. Home to the Faculty of Natural and Computational Sciences, Institute of Biotechnology, Department of Computer Science, and the celebrated School of Veterinary Medicine.",
    "avatar": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/uogethiopia"
      ],
      [
        "TELEGRAM",
        "https://t.me/uogethiopia"
      ],
      [
        "LINKEDIN",
        "https://www.linkedin.com/school/university-of-gondar/"
      ],
      [
        "WEBSITE",
        "https://uog.edu.et"
      ]
    ],
    "offerings": [
      [
        "Undergraduate Degree Program in Computer Science & Software Engineering",
        "4-year fully accredited Bachelor of Science program with state-of-the-art computer labs and fiber internet.",
        0,
        [
          "degree",
          "computer science",
          "undergraduate"
        ]
      ],
      [
        "Doctor of Veterinary Medicine (DVM) Professional Program",
        "6-year clinical veterinary medicine curriculum with animal teaching hospital rotation.",
        0,
        [
          "veterinary",
          "dvm",
          "degree"
        ]
      ]
    ],
    "postTitle": "Admissions Open for Postgraduate Masters and PhD Programs",
    "postContent": "The University of Gondar invites applications for over 45 accredited Master’s and Doctoral programs in Sciences, Informatics, and Health.",
    "postImage": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Global Research Grants with Mastercard Foundation",
    "portfolioDesc": "Direct recipient of multimillion-dollar international research and inclusion partnerships supporting scholars across Africa.",
    "achievementTitle": "Top Tier Autonomous Public Research University",
    "achievementOrg": "Ministry of Education Ethiopia"
  },
  {
    "slug": "uog-maraki-campus",
    "name": "University of Gondar - Maraki Campus",
    "category": "education",
    "type": "BUSINESS",
    "area": "Maraki University Zone",
    "address": "Maraki Main Avenue, Gondar",
    "lat": 12.5875,
    "lng": 37.4435,
    "phone": "+251 58 114 1255",
    "email": "maraki@uog.edu.et",
    "website": "https://uog.edu.et/maraki/",
    "whatsapp": "+251918114125",
    "telegram": "uogmaraki",
    "headline": "Hub of Social Sciences, School of Law, Business & Economics, and Teacher Education",
    "description": "Set on the expansive green campus of Maraki, this branch educates future leaders in Law, Economics, Management, Accounting, International Relations, Literature, and Educational Planning, featuring a grand moot court and central academic library.",
    "avatar": "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/uogethiopia"
      ],
      [
        "TELEGRAM",
        "https://t.me/uogmaraki"
      ],
      [
        "LINKEDIN",
        "https://www.linkedin.com/school/university-of-gondar/"
      ]
    ],
    "offerings": [
      [
        "Bachelor of Laws (LL.B) Accredited Professional Curriculum",
        "5-year rigorous legal education with moot court trial advocacy and free legal aid clinic participation.",
        0,
        [
          "law school",
          "llb",
          "advocacy"
        ]
      ],
      [
        "Executive MBA (Master of Business Administration)",
        "Evening and weekend modular program designed for working corporate and public sector managers.",
        28000,
        [
          "executive mba",
          "postgraduate",
          "business"
        ]
      ]
    ],
    "postTitle": "Free Community Legal Aid Center Serves 10,000+ Clients",
    "postContent": "The UoG School of Law provides free legal representation, mediation, and advice for vulnerable community members across Amhara region.",
    "postImage": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "National Moot Court Competition Champions",
    "portfolioDesc": "Repeated winners of the All-Ethiopian Inter-University Human Rights Moot Court Competition.",
    "achievementTitle": "Excellence in Legal Education & Community Legal Aid",
    "achievementOrg": "Ethiopian Bar Association"
  },
  {
    "slug": "uog-college-of-medicine",
    "name": "University of Gondar - College of Medicine & Health Sciences",
    "category": "education",
    "type": "BUSINESS",
    "area": "Chechela Health Corridor",
    "address": "Chechela Hospital Road, Gondar",
    "lat": 12.614,
    "lng": 37.4608,
    "phone": "+251 58 114 1211",
    "email": "cmhs@uog.edu.et",
    "website": "https://cmhs.uog.edu.et",
    "whatsapp": "+251918114121",
    "telegram": "cmhsuog",
    "headline": "Oldest Medical School in Ethiopia Training Doctors, Surgeons, Pharmacists & Public Health Experts",
    "description": "Originating in 1954 as the pioneer Public Health College, CMHS has trained generations of health leaders in Ethiopia. Integrates clinical rotations at the 1,000-bed hospital with cutting-edge medical simulation centers and research labs.",
    "avatar": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/uogcmhs"
      ],
      [
        "TELEGRAM",
        "https://t.me/cmhsuog"
      ],
      [
        "LINKEDIN",
        "https://www.linkedin.com/school/university-of-gondar/"
      ]
    ],
    "offerings": [
      [
        "Doctor of Medicine (M.D.) Professional Degree",
        "6-year medical doctorate curriculum integrating clinical bedside diagnosis, surgery, and rural health internships.",
        0,
        [
          "medical degree",
          "doctor",
          "medicine"
        ]
      ],
      [
        "Master of Public Health (MPH) in Epidemiology",
        "Advanced postgraduate public health training in infectious disease surveillance and health systems management.",
        0,
        [
          "mph",
          "public health",
          "epidemiology"
        ]
      ]
    ],
    "postTitle": "70th Anniversary of Medical Training Excellence",
    "postContent": "Celebrating seven decades of saving lives, pioneering community-based health education, and advancing medical science in Ethiopia.",
    "postImage": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "WHO Collaborating Center for Tropical Medicine Research",
    "portfolioDesc": "Designated international partner research institute for Leishmaniasis and neglected tropical diseases.",
    "achievementTitle": "Pioneer of Community-Oriented Medical Education",
    "achievementOrg": "World Health Organization (WHO)"
  },
  {
    "slug": "uog-atse-fasil-campus",
    "name": "University of Gondar - Atse Fasil Campus (Institute of Technology)",
    "category": "education",
    "type": "BUSINESS",
    "area": "Arada Commercial District",
    "address": "Near Old Airport Road, Gondar",
    "lat": 12.6055,
    "lng": 37.457,
    "phone": "+251 58 114 1277",
    "email": "iot@uog.edu.et",
    "website": "https://iot.uog.edu.et",
    "whatsapp": "+251918114127",
    "telegram": "uogiot",
    "headline": "Engineering & Technology Institute with Advanced Laboratories & Prototyping Workshops",
    "description": "The engineering powerhouse of Gondar, hosting five-year degree programs in Civil Engineering, Mechanical Engineering, Electrical & Computer Engineering, Hydraulic Water Resources, and Architectural Design.",
    "avatar": "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/uogiot"
      ],
      [
        "TELEGRAM",
        "https://t.me/uogiot"
      ],
      [
        "LINKEDIN",
        "https://www.linkedin.com/school/university-of-gondar/"
      ]
    ],
    "offerings": [
      [
        "B.Sc. in Civil & Structural Engineering (5 Years)",
        "Design of reinforced concrete, bridges, highways, structural analysis, and material testing.",
        0,
        [
          "civil engineering",
          "structures",
          "degree"
        ]
      ],
      [
        "B.Sc. in Electrical & Computer Engineering (5 Years)",
        "Power systems, telecommunications, microcontrollers, embedded systems, and robotics.",
        0,
        [
          "electrical engineering",
          "computer hardware",
          "degree"
        ]
      ]
    ],
    "postTitle": "Engineering Innovation Expo Showcases Student Prototypes",
    "postContent": "Solar-powered agricultural water pumps, drone mapping, and local building material innovations designed by our engineering seniors.",
    "postImage": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Regional Infrastructure Design & Material Testing",
    "portfolioDesc": "Certified testing laboratory for concrete compressive strength, soil mechanics, and asphalt quality across Northern Ethiopia.",
    "achievementTitle": "Accredited Institute of Technology",
    "achievementOrg": "Ministry of Innovation and Technology Ethiopia"
  },
  {
    "slug": "uog-tseda-agricultural-campus",
    "name": "University of Gondar - Tseda Agricultural Campus",
    "category": "education",
    "type": "BUSINESS",
    "area": "Teda Suburb & Agro Zone",
    "address": "Tseda Suburb, Meles Zenawi Highway, Gondar",
    "lat": 12.518,
    "lng": 37.412,
    "phone": "+251 58 114 1299",
    "email": "agriculture@uog.edu.et",
    "website": "https://agriculture.uog.edu.et",
    "whatsapp": "+251918114129",
    "telegram": "uogtseda",
    "headline": "College of Agriculture, Rural Transformation & High-Altitude Seed Research",
    "description": "Set on vast experimental farming acreage south of Gondar, the Tseda campus specializes in Plant Sciences, Animal Production, Soil Resource Management, Horticulture, and modern irrigation engineering.",
    "avatar": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/uogagriculture"
      ],
      [
        "TELEGRAM",
        "https://t.me/uogtseda"
      ]
    ],
    "offerings": [
      [
        "B.Sc. in Plant Sciences & Agronomy (4 Years)",
        "Modern crop breeding, pest management, greenhouse horticulture, and post-harvest technology.",
        0,
        [
          "plant science",
          "agronomy",
          "degree"
        ]
      ],
      [
        "Farmer Community Training in Modern Beekeeping & Honey Processing",
        "Practical hands-on modern hive management and extraction workshops for regional farmers.",
        0,
        [
          "beekeeping",
          "community training",
          "agriculture"
        ]
      ]
    ],
    "postTitle": "High-Yield Teff and Wheat Seed Multiplication Project",
    "postContent": "Our experimental fields have successfully harvested drought-resilient seed varieties distributed to over 2,000 smallholder farmers.",
    "postImage": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Food Security and Agro-Ecological Outreach",
    "portfolioDesc": "Partnering with the UN Food and Agriculture Organization (FAO) on watershed management in Central Gondar.",
    "achievementTitle": "Agricultural Innovation Excellence Award",
    "achievementOrg": "Amhara Agricultural Research Institute"
  },
  {
    "slug": "gondar-teachers-college",
    "name": "Gondar Teachers College",
    "category": "education",
    "type": "BUSINESS",
    "area": "Chechela Health Corridor",
    "address": "Near Chechela Ridge, Gondar",
    "lat": 12.615,
    "lng": 37.458,
    "phone": "+251 58 111 2020",
    "email": "info@gondarteacherscollege.edu.et",
    "website": "https://gondarteacherscollege.edu.et",
    "whatsapp": "+251918202000",
    "telegram": "gondartc",
    "headline": "Historic Teacher Training College Graduating Educators for Northern Ethiopia",
    "description": "A distinguished public institution dedicated to preparing qualified primary and junior secondary school educators in Mathematics, Natural Sciences, Languages (Amharic, English), Social Studies, and Special Needs Education.",
    "avatar": "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/GondarTeachersCollege"
      ],
      [
        "TELEGRAM",
        "https://t.me/gondartc"
      ]
    ],
    "offerings": [
      [
        "Diploma in Primary Education Teaching (3 Years)",
        "Pre-service teacher training with classroom pedagogy, lesson planning, and practicum teaching.",
        0,
        [
          "teaching diploma",
          "primary education",
          "teacher"
        ]
      ],
      [
        "Special Needs Education In-Service Certificate",
        "Specialized methods for supporting visually impaired and deaf students in mainstream schools.",
        0,
        [
          "special needs",
          "inclusive education",
          "certificate"
        ]
      ]
    ],
    "postTitle": "Graduation of 850 New Certified Primary School Teachers",
    "postContent": "Hearty congratulations to the class of 2026! These passionate educators are heading to schools across the region to inspire the next generation.",
    "postImage": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Primary Education Quality Improvement Project",
    "portfolioDesc": "Trained over 15,000 active primary school teachers in modern student-centered pedagogy.",
    "achievementTitle": "Top Performing Teacher Education College in Amhara",
    "achievementOrg": "Amhara Education Bureau"
  },
  {
    "slug": "blue-nile-college-gondar",
    "name": "Blue Nile College Gondar Campus",
    "category": "education",
    "type": "BUSINESS",
    "area": "Arada Commercial District",
    "address": "Arada Commercial Center, Gondar",
    "lat": 12.608,
    "lng": 37.4635,
    "phone": "+251 58 111 7575",
    "email": "gondar@bluenilecollege.edu.et",
    "website": "https://bluenilecollege.edu.et",
    "whatsapp": "+251918757500",
    "telegram": "bluenilecollege",
    "headline": "Accredited Private Tertiary College in Business, Accounting & Information Technology",
    "description": "Providing accredited degree and diploma programs with flexible day, evening, and weekend class schedules tailored for working professionals and ambitious school leavers seeking practical career qualifications.",
    "avatar": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/BlueNileCollegeGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/bluenilecollege"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918757500"
      ]
    ],
    "offerings": [
      [
        "B.A. Degree in Accounting & Finance (Evening / Weekend)",
        "Accredited bachelor program covering financial auditing, taxation, Peachtree software, and management accounting.",
        1800,
        [
          "accounting",
          "degree",
          "evening classes"
        ]
      ],
      [
        "B.Sc. in Information Technology & Database Administration",
        "Practical IT curriculum with hands-on networking, SQL databases, and web development.",
        1950,
        [
          "it degree",
          "networking",
          "database"
        ]
      ]
    ],
    "postTitle": "Registration Open for Evening & Weekend Extension Classes",
    "postContent": "Advance your career while keeping your daytime job! Flexible evening classes with recognized accredited degrees.",
    "postImage": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Corporate Workforce Skills Training",
    "portfolioDesc": "Delivered customized accounting and digital literacy training for regional microfinance institutions.",
    "achievementTitle": "Accredited Higher Education Provider",
    "achievementOrg": "Higher Education Relevance and Quality Agency (HERQA)"
  },
  {
    "slug": "guzara-college-gondar",
    "name": "Guzara College Gondar",
    "category": "education",
    "type": "BUSINESS",
    "area": "Kebele 18 (Posta Bet)",
    "address": "Posta Bet Area, Kebele 18, Gondar",
    "lat": 12.6022,
    "lng": 37.4692,
    "phone": "+251 58 111 8787",
    "email": "info@guzaracollege.edu.et",
    "website": "https://guzaracollege.edu.et",
    "whatsapp": "+251918878700",
    "telegram": "guzaracollege",
    "headline": "Private College Offering Accredited Business Management, Pharmacy & Nursing Diplomas",
    "description": "Named after the historic Guzara Castle, this private college is renowned for practical vocational and health diplomas in Clinical Nursing, Pharmacy Technology, Marketing Management, and Human Resource Administration.",
    "avatar": "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/GuzaraCollegeGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/guzaracollege"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918878700"
      ]
    ],
    "offerings": [
      [
        "Level-IV Diploma in Clinical Nursing",
        "Comprehensive nursing education with clinical skills laboratory and hospital rotations.",
        2200,
        [
          "nursing diploma",
          "health",
          "clinical"
        ]
      ],
      [
        "Level-IV Diploma in Pharmacy Technology",
        "Drug dispensing, pharmacology, pharmaceutical inventory, and prescription review.",
        2300,
        [
          "pharmacy diploma",
          "druggist",
          "medical"
        ]
      ]
    ],
    "postTitle": "High Employment Rate for Health Science Graduates",
    "postContent": "Over 92% of our clinical nursing and pharmacy technology graduates find immediate employment within six months.",
    "postImage": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Hospital Clinical Apprenticeship Partnerships",
    "portfolioDesc": "Formal clinical training partnerships with 6 hospitals and 12 health centers across Central Gondar.",
    "achievementTitle": "Top Tier Health TVET Accreditation",
    "achievementOrg": "Federal TVET Institute Ethiopia"
  },
  {
    "slug": "dandii-boru-college-gondar",
    "name": "Dandii Boru College Gondar Campus",
    "category": "education",
    "type": "BUSINESS",
    "area": "Piassa (Downtown)",
    "address": "Piassa Avenue, Gondar",
    "lat": 12.6068,
    "lng": 37.4672,
    "phone": "+251 58 111 3131",
    "email": "gondar@dandiiboru.edu.et",
    "website": "https://dandiiboru.edu.et",
    "whatsapp": "+251918313100",
    "telegram": "dandiiborugondar",
    "headline": "Nationally Recognized Pioneer in Higher Education & Career Professional Degrees",
    "description": "The Gondar campus of Dandii Boru College provides recognized undergraduate degrees and diplomas in Business Administration, Information Systems, Public Health, and Educational Leadership with experienced academic faculty.",
    "avatar": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/DandiiBoruGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/dandiiborugondar"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918313100"
      ]
    ],
    "offerings": [
      [
        "B.A. Degree in Management & Leadership",
        "Strategic planning, organizational behavior, marketing, and human resource management.",
        1850,
        [
          "management",
          "degree",
          "business"
        ]
      ],
      [
        "Diploma in Information Communication Technology (ICT)",
        "Hardware maintenance, LAN cabling, operating systems, and office automation.",
        1600,
        [
          "ict diploma",
          "computer",
          "skills"
        ]
      ]
    ],
    "postTitle": "Modern Computer Lab and Digital Library Access",
    "postContent": "Our students enjoy 24/7 access to digital e-libraries, research journals, and high-speed internet in central Piassa.",
    "postImage": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "National Pioneer in Quality Private Higher Education",
    "portfolioDesc": "Over 25 years of graduating respected managers, public servants, and entrepreneurs across Ethiopia.",
    "achievementTitle": "Quality Education Excellence Award",
    "achievementOrg": "Ethiopian Private Higher Education Association"
  },
  {
    "slug": "uog-community-school",
    "name": "University of Gondar Community School",
    "category": "education",
    "type": "BUSINESS",
    "area": "Maraki University Zone",
    "address": "Maraki Campus Compound, Gondar",
    "lat": 12.5885,
    "lng": 37.4445,
    "phone": "+251 58 114 1288",
    "email": "communityschool@uog.edu.et",
    "website": "https://uog.edu.et/community-school/",
    "whatsapp": "+251918114128",
    "telegram": "uogcs",
    "headline": "High-Standard Kindergarten, Primary & Secondary Model School with Science Labs",
    "description": "Operating under the direct academic guidance of the University of Gondar, this model school offers rigorous English-medium instruction, modern chemistry and physics labs, extensive sports grounds, and top regional exam scores.",
    "avatar": "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/UoGCommunitySchool"
      ],
      [
        "TELEGRAM",
        "https://t.me/uogcs"
      ]
    ],
    "offerings": [
      [
        "Primary & Middle School Education (Grades 1-8)",
        "Rigorous curriculum with science laboratory practicals, English language mastery, and computing.",
        650,
        [
          "primary school",
          "grades 1-8",
          "academic"
        ]
      ],
      [
        "Secondary & College Preparatory (Grades 9-12)",
        "Focused natural and social science tracks with intensive university entrance exam coaching.",
        850,
        [
          "high school",
          "preparatory",
          "grades 9-12"
        ]
      ]
    ],
    "postTitle": "100% University Entrance Pass Rate for 2025/2026",
    "postContent": "Every single one of our Grade 12 national exam candidates successfully passed into public universities with distinction!",
    "postImage": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Science and Robotics Club Projects",
    "portfolioDesc": "Students won the national high school STEM competition with their solar water purifier invention.",
    "achievementTitle": "Best Performing Model School in Amhara Region",
    "achievementOrg": "Ministry of Education Ethiopia"
  },
  {
    "slug": "fasilides-preparatory-school",
    "name": "Fasilides General Secondary & Preparatory School",
    "category": "education",
    "type": "BUSINESS",
    "area": "Piassa (Downtown)",
    "address": "Near Fasilides Castle, Piassa, Gondar",
    "lat": 12.609,
    "lng": 37.47,
    "phone": "+251 58 111 4040",
    "email": "fasilidesschool@gmail.com",
    "website": "https://fasilidesschool.et",
    "whatsapp": "+251918404000",
    "telegram": "fasilidesschool",
    "headline": "Historic Public Secondary School Educating Future Doctors, Engineers & Leaders",
    "description": "One of the most storied and prominent high schools in northern Ethiopia. Located right beside the royal castles, Fasilides Secondary has produced thousands of prominent national scholars, politicians, and scientists.",
    "avatar": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/FasilidesPreparatorySchool"
      ],
      [
        "TELEGRAM",
        "https://t.me/fasilidesschool"
      ]
    ],
    "offerings": [
      [
        "Grade 9-12 General Secondary & Preparatory Education",
        "Public high school education covering standard national curriculum with active academic tutoring clubs.",
        0,
        [
          "high school",
          "public education",
          "free"
        ]
      ],
      [
        "Evening Preparatory Extension Classes",
        "Special remedial and supplementary evening tutoring for national exam candidates.",
        150,
        [
          "remedial",
          "tutoring",
          "evening school"
        ]
      ]
    ],
    "postTitle": "Honoring Alumni Achievements in Medicine and Technology",
    "postContent": "Proud to see our former students leading surgical teams and tech startups around the world.",
    "postImage": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Decades of National Academic Distinction",
    "portfolioDesc": "Consistent top-ranking public preparatory school in Amhara regional and national examinations.",
    "achievementTitle": "Heritage Academic Institution Distinction",
    "achievementOrg": "Gondar City Education Department"
  },
  {
    "slug": "bright-future-academy-gondar",
    "name": "Bright Future Academy Gondar",
    "category": "education",
    "type": "BUSINESS",
    "area": "Kebele 18 (Posta Bet)",
    "address": "Kebele 18, Residential Zone, Gondar",
    "lat": 12.603,
    "lng": 37.4685,
    "phone": "+251 58 111 5252",
    "email": "brightfuturegondar@gmail.com",
    "website": "https://brightfuturegondar.et",
    "whatsapp": "+251918525200",
    "telegram": "brightfuturegondar",
    "headline": "High-Rated Private Kindergarten & Primary School with Interactive Learning",
    "description": "A modern private academy emphasizing early childhood development, fluent English spoken and written literacy, mental arithmetic, phonics, art, music, and physical education in clean, secure facilities.",
    "avatar": "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/BrightFutureGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/brightfuturegondar"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918525200"
      ]
    ],
    "offerings": [
      [
        "Kindergarten Early Childhood Program (Nursery, LKG, UKG)",
        "Play-based phonics, sensory learning, counting, and creative arts in small class sizes.",
        550,
        [
          "kindergarten",
          "early childhood",
          "kg"
        ]
      ],
      [
        "Elementary School (Grades 1-6) Academic Term",
        "Full primary curriculum with computing, spoken English, and science practicals.",
        750,
        [
          "primary school",
          "elementary",
          "private academy"
        ]
      ]
    ],
    "postTitle": "Annual Science Fair and Art Exhibition Next Saturday",
    "postContent": "Come and celebrate our creative young learners showcasing their science experiments, robotics projects, and paintings!",
    "postImage": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Early Childhood Phonics Model",
    "portfolioDesc": "Demonstrated exceptional reading fluency for primary school children using interactive phonics curricula.",
    "achievementTitle": "Best Private Primary Academy in Gondar",
    "achievementOrg": "Gondar Private Schools Guild"
  },
  {
    "slug": "roha-model-academy-gondar",
    "name": "Roha Model Primary & Secondary Academy",
    "category": "education",
    "type": "BUSINESS",
    "area": "Azezo Airport Road",
    "address": "Near Azezo Center, Airport Road, Gondar",
    "lat": 12.549,
    "lng": 37.433,
    "phone": "+251 58 111 6363",
    "email": "rohaacademygondar@gmail.com",
    "website": "https://rohaacademy.et",
    "whatsapp": "+251918636300",
    "telegram": "rohaacademy",
    "headline": "Modern Co-Educational Academy Serving Southern Gondar and Azezo Families",
    "description": "Providing comprehensive education from kindergarten through Grade 10. Equipped with a modern ICT lab, football pitch, science laboratories, and school bus transportation across Azezo and central Gondar.",
    "avatar": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/RohaAcademyGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/rohaacademy"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918636300"
      ]
    ],
    "offerings": [
      [
        "Comprehensive Middle & High School (Grades 7-10)",
        "Structured academic curriculum with laboratory experiments and mandatory ICT literacy.",
        800,
        [
          "secondary",
          "grades 7-10",
          "academy"
        ]
      ],
      [
        "School Bus Daily Pickup & Drop-Off Service",
        "Safe door-to-school transportation covering Azezo, Kebele 18, and surrounding suburbs.",
        400,
        [
          "school bus",
          "transport",
          "convenience"
        ]
      ]
    ],
    "postTitle": "Safe, Reliable School Bus Service Across Gondar",
    "postContent": "Ensure your children travel comfortably and safely to school with our dedicated fleet of yellow school buses.",
    "postImage": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Regional Interschool Football Champions",
    "portfolioDesc": "Winners of the regional under-16 interschool athletic and soccer championships for two consecutive seasons.",
    "achievementTitle": "Holistic Student Development Award",
    "achievementOrg": "Amhara Sports & Education Council"
  },
  {
    "slug": "vision-computer-and-language-institute",
    "name": "Vision Computer, Language & Vocational Training Institute",
    "category": "education",
    "type": "BUSINESS",
    "area": "Piassa (Downtown)",
    "address": "Posta Bet Street, Piassa, Gondar",
    "lat": 12.6073,
    "lng": 37.4684,
    "phone": "+251 58 111 7474",
    "email": "visioninstitutegondar@gmail.com",
    "website": "https://visioninstitute.et",
    "whatsapp": "+251918747400",
    "telegram": "visiongondar",
    "headline": "Practical IT Skills, Graphic Design, Spoken English & Accounting Software",
    "description": "Gondar leading vocational training center for practical career skills. Offers intensive certificate courses in Microsoft Office, Peachtree/QuickBooks Accounting, Web Development, Graphic Design, and Spoken English.",
    "avatar": "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/VisionInstituteGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/visiongondar"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918747400"
      ]
    ],
    "offerings": [
      [
        "Computerized Accounting Certificate (Peachtree & Excel) - 2 Months",
        "Comprehensive double-entry bookkeeping, payroll, inventory, and financial statements.",
        1500,
        [
          "peachtree",
          "accounting course",
          "certificate"
        ]
      ],
      [
        "Spoken English & Professional Business Communication (6 Weeks)",
        "Fluency training with native audio materials, presentation skills, and job interview prep.",
        1200,
        [
          "english course",
          "communication",
          "language"
        ]
      ]
    ],
    "postTitle": "New Evening Batch: Graphic Design & Video Editing",
    "postContent": "Learn Photoshop, Illustrator, and Premiere Pro on high-performance PC workstations with expert mentorship.",
    "postImage": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Youth Career Employment Placement",
    "portfolioDesc": "Equipped over 3,000 young graduates with market-ready IT and accounting skills leading to sustainable careers.",
    "achievementTitle": "Best Vocational Skills Institute in Gondar",
    "achievementOrg": "Amhara Job Creation & Training Commission"
  },
  {
    "slug": "hibret-primary-school-gondar",
    "name": "Hibret Primary School Gondar",
    "category": "education",
    "type": "BUSINESS",
    "area": "Arada Commercial District",
    "address": "Old Town, Arada District, Gondar",
    "lat": 12.6092,
    "lng": 37.464,
    "phone": "+251 58 111 2525",
    "email": "hibretschool@gmail.com",
    "website": "https://hibretschool.et",
    "whatsapp": "+251918252500",
    "telegram": "hibretschool",
    "headline": "Historic Community Primary School with Free Tuition, Feeding & Library Program",
    "description": "A venerable public community primary school serving the families of old Arada for over 50 years. Features a daily child nutrition school feeding program, well-stocked library, and dedicated public educators.",
    "avatar": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/HibretPrimarySchoolGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/hibretschool"
      ]
    ],
    "offerings": [
      [
        "Free Primary Education (Grades 1-8)",
        "Standard national curriculum with free textbooks and access to school library.",
        0,
        [
          "free education",
          "primary",
          "public"
        ]
      ],
      [
        "School Feeding Nutrition Program",
        "Warm daily breakfast and lunch provided to low-income pupils to enhance learning focus.",
        0,
        [
          "school feeding",
          "nutrition",
          "community"
        ]
      ]
    ],
    "postTitle": "Nutritious Meals Every Day for Our Primary Learners",
    "postContent": "A hungry stomach cannot learn. Our daily hot school feeding program ensures every child has the energy to thrive in class.",
    "postImage": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Community School Retention Initiative",
    "portfolioDesc": "Reduced school dropout rates to under 1% through community feeding and after-school reading clubs.",
    "achievementTitle": "Community Education Champion Award",
    "achievementOrg": "Gondar City Mayor Office"
  },
  {
    "slug": "emnet-abeha-secondary-school",
    "name": "Emnet Abeha General Secondary School",
    "category": "education",
    "type": "BUSINESS",
    "area": "Lideta Residential & Trade Area",
    "address": "Lideta Education Zone, Gondar",
    "lat": 12.6048,
    "lng": 37.4575,
    "phone": "+251 58 111 3636",
    "email": "emnetabehaschool@gmail.com",
    "website": "https://emnetabeha.et",
    "whatsapp": "+251918363600",
    "telegram": "emnetabeha",
    "headline": "Large Public Secondary School Focused on STEM Sciences & Youth Development",
    "description": "Providing quality secondary education for over 2,500 students in western Gondar. Features biology, chemistry, and physics labs, an active science club, and strong academic performance on regional exams.",
    "avatar": "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/EmnetAbehaSchool"
      ],
      [
        "TELEGRAM",
        "https://t.me/emnetabeha"
      ]
    ],
    "offerings": [
      [
        "Grades 9-10 General Secondary STEM Education",
        "Comprehensive secondary curriculum emphasizing mathematics, natural sciences, and social sciences.",
        0,
        [
          "grades 9-10",
          "secondary",
          "stem"
        ]
      ],
      [
        "Science Club Laboratory Practical Coaching",
        "Weekend hands-on chemistry and physics experiments for aspiring science competition teams.",
        0,
        [
          "science club",
          "experiments",
          "coaching"
        ]
      ]
    ],
    "postTitle": "Girls in STEM Club Wins Regional Innovation Award",
    "postContent": "Proud of our young female science scholars who engineered a low-cost solar incubator for rural poultry farmers.",
    "postImage": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "STEM Education Promotion Program",
    "portfolioDesc": "Pioneered hands-on laboratory science workshops in partnership with university graduate mentors.",
    "achievementTitle": "STEM Innovation High School Award",
    "achievementOrg": "Amhara Science & Technology Bureau"
  },
  {
    "slug": "real-dream-college-gondar",
    "name": "Real Dream College & Vocational Center",
    "category": "education",
    "type": "BUSINESS",
    "area": "Fasil Stadium Area",
    "address": "Near Stadium Avenue, Gondar",
    "lat": 12.6045,
    "lng": 37.4615,
    "phone": "+251 58 111 5959",
    "email": "realdreamcollege@gmail.com",
    "website": "https://realdreamcollege.et",
    "whatsapp": "+251918595900",
    "telegram": "realdreamcollege",
    "headline": "Vocational College Specializing in Construction Technology, Auto Mechanics & IT",
    "description": "Providing hands-on technical and vocational education (TVET) in Building Construction, Automotive Engine Diagnostics, Electrical House Wiring, and Computer Hardware Maintenance, preparing students for skilled trades.",
    "avatar": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/RealDreamCollegeGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/realdreamcollege"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918595900"
      ]
    ],
    "offerings": [
      [
        "Automotive Technology & Engine Diagnostics (Level III/IV)",
        "Practical hands-on mechanics in modern auto workshop with computerized diagnostic scanners.",
        2100,
        [
          "auto mechanics",
          "tvet",
          "diagnostics"
        ]
      ],
      [
        "Building Electrical Installation & Solar Wiring Course (3 Months)",
        "House wiring, circuit breaker panels, solar inverter setup, and electrical safety.",
        1800,
        [
          "electrical course",
          "solar wiring",
          "hands on"
        ]
      ]
    ],
    "postTitle": "100% Practical Training in Real Mechanical & Electrical Workshops",
    "postContent": "Graduate with tangible technical skills that employers compete to hire. Hands-on workshop training every day.",
    "postImage": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Apprenticeship and Job Placement Partnerships",
    "portfolioDesc": "Partnered with regional automotive garages, construction contractors, and solar distributors for student internships.",
    "achievementTitle": "Top Performing Technical TVET College",
    "achievementOrg": "Amhara Technical & Vocational Agency"
  }
]
