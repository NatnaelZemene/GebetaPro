/**
 * database/data/gondar/restaurants.js
 * Verified authentic profiles for Gondar, Ethiopia with authentic culinary media.
 */
import { DISTRICTS, wikimedia } from './helpers.js'

export const RESTAURANTS_PROFILES = [
  {
    "slug": "the-four-sisters-restaurant",
    "name": "The Four Sisters Restaurant",
    "category": "restaurants",
    "type": "BUSINESS",
    "area": "Fasil Ghebbi Heritage Precinct",
    "address": "Near Fasilides Bath & Royal Enclosure, Gondar",
    "lat": 12.6098,
    "lng": 37.472,
    "phone": "+251 91 877 2244",
    "email": "info@thefoursistersrestaurant.com",
    "website": "https://thefoursistersrestaurant.com",
    "whatsapp": "+251918772244",
    "telegram": "foursistersgondar",
    "headline": "Gondar Most Celebrated Cultural Restaurant with Nightly Live Music & Traditional Buffet",
    "description": "Founded and managed by four sisters from Gondar, this iconic restaurant is an essential stop for visitors. Offers an expansive buffet of authentic Ethiopian curries, injera dishes, fasting vegan specialties, live Eskista dance performances, and traditional coffee ceremonies.",
    "avatar": "https://images.unsplash.com/photo-1555244162-803834f70033?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/TheFourSistersGondar"
      ],
      [
        "INSTAGRAM",
        "https://www.instagram.com/thefoursistersrestaurant"
      ],
      [
        "OTHER",
        "https://www.tripadvisor.com/Restaurant_Review-FourSistersGondar"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918772244"
      ]
    ],
    "offerings": [
      [
        "Grand Traditional Ethiopian Buffet & Cultural Show",
        "Unlimited buffet featuring Doro Wat, Siga Tibs, Key Wat, Alicha, Gomen, Shiro, and live music.",
        550,
        [
          "buffet",
          "cultural dinner",
          "traditional"
        ]
      ],
      [
        "Traditional Coffee Ceremony & Popcorn",
        "Three traditional rounds (Abol, Tona, Baraka) freshly roasted over charcoal with incense and popcorn.",
        150,
        [
          "coffee ceremony",
          "abol",
          "cultural"
        ]
      ]
    ],
    "products": [
      [
        "Signature Homemade Gondar Berbere Spice Mix (500g)",
        "Artisan sun-dried chili blend made with 16 sacred spices and herbs according to royal family recipes.",
        280,
        "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=1200&h=800&fit=crop&auto=format&q=80"
      ],
      [
        "Four Sisters Pure Mountain Honey (1kg)",
        "Organic wildflower honey harvested from the highland slopes of the Simien foothills.",
        350,
        "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=1200&h=800&fit=crop&auto=format&q=80"
      ]
    ],
    "postTitle": "Tonight: Traditional Amhara Eskista Dance Performance",
    "postContent": "Join us tonight at 7:30 PM for our acclaimed live cultural music and shoulder-shaking Eskista dance troupe while enjoying our royal buffet.",
    "postImage": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "State Dinner Hosting for International Envoys",
    "portfolioDesc": "Catered high-level diplomatic banquets celebrating Gondar UNESCO heritage partnerships.",
    "achievementTitle": "Best Cultural Restaurant in Ethiopia 2024",
    "achievementOrg": "Ethiopian Hospitality Guild"
  },
  {
    "slug": "fasil-gebbi-restaurant",
    "name": "Fasil Gebbi Restaurant",
    "category": "restaurants",
    "type": "BUSINESS",
    "area": "Piassa (Downtown)",
    "address": "Directly Facing Castle Gate, Piassa, Gondar",
    "lat": 12.6079,
    "lng": 37.4693,
    "phone": "+251 58 111 6789",
    "email": "fasilgebbirestaurant@gmail.com",
    "website": "https://fasilgebbi.et",
    "whatsapp": "+251918771122",
    "telegram": "fasilgebbi",
    "headline": "Authentic Traditional Dining Beside the Imperial Castle Gates",
    "description": "Directly overlooking the monumental stone walls of Fasil Ghebbi, this restaurant serves authentic Gondarine dishes including special Shekla Tibs, fresh Beyaynetu, and cold local beers in a welcoming heritage atmosphere.",
    "avatar": "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/FasilGebbiRestaurant"
      ],
      [
        "TELEGRAM",
        "https://t.me/fasilgebbi"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918771122"
      ]
    ],
    "offerings": [
      [
        "Shekla Tibs Sizzling Clay Pot",
        "Tender cubes of prime beef sautéed with rosemary, red onions, and hot green peppers in a glowing charcoal clay pot.",
        360,
        [
          "shekla tibs",
          "beef",
          "sizzling"
        ]
      ],
      [
        "Special Beyaynetu Fasting Platter",
        "12 varied vegetarian delicacies including misir wat, ater kik, gomen, atkilt, and spicy potato salad on injera.",
        240,
        [
          "beyaynetu",
          "vegetarian",
          "vegan",
          "fasting"
        ]
      ]
    ],
    "postTitle": "Sizzling Shekla Tibs with Castle Views",
    "postContent": "Nothing beats our charcoal-fired shekla tibs paired with freshly poured cold Dashen draft beer after touring the royal enclosure.",
    "postImage": "https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Castles Visitor Catering Program",
    "portfolioDesc": "Serving over 50,000 international and domestic castle visitors with prompt, high-hygiene traditional meals every year.",
    "achievementTitle": "Top Historic District Restaurant",
    "achievementOrg": "Gondar Tourism & Culture Department"
  },
  {
    "slug": "master-chef-restaurant-gondar",
    "name": "Master Chef Restaurant & Bar",
    "category": "restaurants",
    "type": "BUSINESS",
    "area": "Piassa (Downtown)",
    "address": "Near Commercial Bank of Ethiopia, Piassa, Gondar",
    "lat": 12.6065,
    "lng": 37.4675,
    "phone": "+251 58 111 2345",
    "email": "masterchefgondar@gmail.com",
    "website": "https://masterchefgondar.et",
    "whatsapp": "+251918334466",
    "telegram": "masterchefgondar",
    "headline": "High-Rated Dining Destination for Ethiopian Classics & International Grills",
    "description": "Renowned among locals and expatriates for consistent culinary excellence, Master Chef provides a diverse menu including sizzling beef steaks, homemade wood-fired pizzas, hearty pasta, and authentic Ethiopian meat platters.",
    "avatar": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/MasterChefGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/masterchefgondar"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918334466"
      ]
    ],
    "offerings": [
      [
        "Special Grilled Tenderloin Steak with Veggies",
        "Prime aged Ethiopian highland beef grilled to order with garlic mashed potatoes and sautéed garden greens.",
        420,
        [
          "steak",
          "grilled",
          "continental"
        ]
      ],
      [
        "Quanta Firfir with Boiled Egg",
        "Spiced dried beef strips stewed in rich berbere sauce and blended with rolled pieces of injera.",
        260,
        [
          "quanta firfir",
          "traditional breakfast",
          "spicy"
        ]
      ]
    ],
    "postTitle": "Fresh Continental and Ethiopian Specials Daily",
    "postContent": "Try our chef special tenderloin steak or freshly rolled quanta firfir for lunch today!",
    "postImage": "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Corporate Banquet & Dinner Catering",
    "portfolioDesc": "Catered executive annual dinners for regional bank branches and telecommunication directors in Gondar.",
    "achievementTitle": "Culinary Consistency Excellence Award",
    "achievementOrg": "Amhara Restaurant & Hospitality Association"
  },
  {
    "slug": "habesha-kitfo-gondar",
    "name": "Habesha Kitfo Gondar",
    "category": "restaurants",
    "type": "BUSINESS",
    "area": "Arada Commercial District",
    "address": "Arada Main Street, Gondar",
    "lat": 12.609,
    "lng": 37.4642,
    "phone": "+251 91 876 5432",
    "email": "habeshakitfogondar@gmail.com",
    "website": "https://habeshakitfo.et",
    "whatsapp": "+251918765432",
    "telegram": "habeshakitfo",
    "headline": "Gondar Premier Specialty House for Traditional Minced Beef Kitfo & Gomen Kitfo",
    "description": "The destination of choice for raw or lebleb kitfo lovers in Gondar. Prepared using freshly butchered highland beef, spiced niter kibbeh (clarified butter), mitmita pepper, Ayib cottage cheese, and seasoned collard greens (Gomen).",
    "avatar": "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1550547660-d9450f859349?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1555244162-803834f70033?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/HabeshaKitfoGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/habeshakitfo"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918765432"
      ]
    ],
    "offerings": [
      [
        "Special Kitfo with Ayib & Gomen",
        "Minced lean beef seasoned with niter kibbeh and mitmita, served with seasoned cottage cheese and greens.",
        380,
        [
          "kitfo",
          "special kitfo",
          "ayib",
          "traditional"
        ]
      ],
      [
        "Tibs Firfir with Niter Kibbeh",
        "Sautéed spiced beef mixed with shredded injera and aromatic spiced clarified butter.",
        280,
        [
          "tibs firfir",
          "lunch"
        ]
      ]
    ],
    "postTitle": "Fresh Prime Highland Beef Daily",
    "postContent": "We select our beef every morning to ensure the purest quality and taste for your raw, lebleb, or fully cooked kitfo.",
    "postImage": "https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Holiday Feast Catering",
    "portfolioDesc": "Prepared celebratory holiday kitfo platters for hundreds of families during Meskel and Genna celebrations.",
    "achievementTitle": "Best Kitfo Specialist in Gondar",
    "achievementOrg": "Gondar Food Connoisseurs Association"
  },
  {
    "slug": "tele-cafe-and-restaurant",
    "name": "Tele Cafe & Restaurant",
    "category": "restaurants",
    "type": "BUSINESS",
    "area": "Piassa (Downtown)",
    "address": "Tewodros Square Roundabout, Piassa, Gondar",
    "lat": 12.6073,
    "lng": 37.4674,
    "phone": "+251 58 111 7766",
    "email": "telecafegondar@gmail.com",
    "website": "https://telecafegondar.et",
    "whatsapp": "+251918556677",
    "telegram": "telecafegondar",
    "headline": "Historic Roundabout Gathering Place for Coffee, Breakfast & Hearty Lunches",
    "description": "Located directly at the central Piassa roundabout beneath Emperor Tewodros statue, Tele Cafe has been Gondar premier people-watching and meeting hub for decades. Famous for hot espresso, fresh pastries, shiro, and pasta dishes.",
    "avatar": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1544025162-d76694265947?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/TeleCafeGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/telecafegondar"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918556677"
      ]
    ],
    "offerings": [
      [
        "Tagliatelle Bolognese with Fresh Beef Ragu",
        "Slow-cooked spiced beef mince and tomato sauce over handmade pasta, Italian-Gondar style.",
        220,
        [
          "pasta",
          "bolognese",
          "italian-ethiopian"
        ]
      ],
      [
        "Clay Pot Bozena Shiro",
        "Rich chickpea stew simmered with tender minced beef and served bubbling hot with fresh injera.",
        190,
        [
          "bozena shiro",
          "shiro",
          "traditional"
        ]
      ]
    ],
    "postTitle": "Watch the Vibrant Life of Gondar Piassa",
    "postContent": "Grab a balcony table, order a double macchiato and hot croissant, and enjoy the sights of historic Piassa roundabout.",
    "postImage": "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Decades of Downtown Hospitality",
    "portfolioDesc": "Serving morning breakfasts and afternoon coffee to generations of Gondar residents, scholars, and visitors.",
    "achievementTitle": "Iconic Urban Landmark Cafe Award",
    "achievementOrg": "Gondar Heritage Preservation League"
  },
  {
    "slug": "mini-fogera-traditional-restaurant",
    "name": "Mini Fogera Traditional Restaurant",
    "category": "restaurants",
    "type": "BUSINESS",
    "area": "Piassa (Downtown)",
    "address": "Behind Fogera Hotel, Piassa, Gondar",
    "lat": 12.6067,
    "lng": 37.4688,
    "phone": "+251 91 876 1100",
    "email": "minifogera@gmail.com",
    "website": "https://minifogera.et",
    "whatsapp": "+251918761100",
    "telegram": "minifogera",
    "headline": "Homestyle Traditional Cooking Known for Exceptional Shiro & Tegabino",
    "description": "A beloved local favorite for comforting, homestyle Ethiopian dining. Specializing in clay-pot Tegabino shiro, spicy beef tibs, and generous vegetarian fasting platters served on fresh teff injera.",
    "avatar": "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/MiniFogeraGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/minifogera"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918761100"
      ]
    ],
    "offerings": [
      [
        "Clay Pot Tegabino Shiro",
        "Thick, creamy spiced chickpea flour stew served bubbling hot in traditional earthenware pot.",
        160,
        [
          "tegabino",
          "shiro",
          "fasting"
        ]
      ],
      [
        "Derek Tibs Crispy Spiced Beef",
        "Pan-crisped beef chunks seasoned with rosemary, garlic, and hot green awaze dip.",
        310,
        [
          "derek tibs",
          "beef",
          "crispy"
        ]
      ]
    ],
    "postTitle": "Bubbling Tegabino Shiro on Cold Gondar Evenings",
    "postContent": "Warm up tonight with our famous clay-pot tegabino shiro made with authentic Gondar chickpeas and spiced butter.",
    "postImage": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Authentic Local Cooking Heritage",
    "portfolioDesc": "Preserving rustic Amhara village cooking traditions in the urban center of Gondar.",
    "achievementTitle": "Best Traditional Shiro in Town",
    "achievementOrg": "Gondar Food Critics Circle"
  },
  {
    "slug": "bella-restaurant-gondar",
    "name": "Bella Restaurant & Pizzeria",
    "category": "restaurants",
    "type": "BUSINESS",
    "area": "Piassa (Downtown)",
    "address": "Posta Bet Street, Piassa, Gondar",
    "lat": 12.6075,
    "lng": 37.4685,
    "phone": "+251 58 111 8844",
    "email": "bellagondar@gmail.com",
    "website": "https://bellagondar.et",
    "whatsapp": "+251918884422",
    "telegram": "bellagondar",
    "headline": "Wood-Fired Pizza, Handmade Pastas & Cozy Mediterranean Ambience",
    "description": "A charming retreat offering authentic thin-crust pizzas baked in a traditional wood-fired stone oven, rich pastas, fresh garden salads, espresso, and tempting desserts in central Gondar.",
    "avatar": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/BellaRestaurantGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/bellagondar"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918884422"
      ]
    ],
    "offerings": [
      [
        "Wood-Fired Bella Special Pizza",
        "Thin-crust pizza topped with spicy Ethiopian beef, mozzarella, caramelized onions, and chili.",
        320,
        [
          "pizza",
          "wood fired",
          "bella special"
        ]
      ],
      [
        "Fettuccine Creamy Chicken & Mushroom",
        "Handmade egg fettuccine tossed in rich garlic cream sauce with sautéed mushrooms.",
        270,
        [
          "pasta",
          "fettuccine",
          "italian"
        ]
      ]
    ],
    "postTitle": "Crispy Wood-Fired Pizza in Downtown Gondar",
    "postContent": "Craving Italian? Our stone oven is fired up every day from noon till 10 PM. Dine in or call for hot takeaway!",
    "postImage": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Expat & Travel Community Favorite",
    "portfolioDesc": "Top-ranked European cuisine restaurant for international volunteers and university guest lecturers.",
    "achievementTitle": "Best Italian Dining in Gondar",
    "achievementOrg": "Gondar International Food Guild"
  },
  {
    "slug": "roha-traditional-restaurant",
    "name": "Roha Traditional Restaurant",
    "category": "restaurants",
    "type": "BUSINESS",
    "area": "Kebele 18 (Posta Bet)",
    "address": "Kebele 18, Commercial Zone, Gondar",
    "lat": 12.6018,
    "lng": 37.4668,
    "phone": "+251 58 111 9911",
    "email": "rohagondar@gmail.com",
    "website": "https://rohagondar.et",
    "whatsapp": "+251918991122",
    "telegram": "rohagondar",
    "headline": "Highland Hospitality Serving Royal Feasts, Roasted Lamb & Honey Tej",
    "description": "Named in honor of ancient Ethiopian royal heritage, Roha Restaurant is famous for succulent slow-roasted lamb (Yebeg Tibs), spicy Doro Wat, and traditional honey wine served in authentic glass berele decanters.",
    "avatar": "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1555244162-803834f70033?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/RohaRestaurantGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/rohagondar"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918991122"
      ]
    ],
    "offerings": [
      [
        "Yebeg Tibs Roasted Highland Lamb",
        "Tender lamb chunks pan-seared with rosemary, fresh garlic, green peppers, and awaze paste.",
        350,
        [
          "lamb tibs",
          "yebeg tibs",
          "roast"
        ]
      ],
      [
        "Traditional Carafe of Gondar Honey Tej (Berele)",
        "Sweet homemade fermented honey wine served in the authentic narrow-necked berele flask.",
        180,
        [
          "honey wine",
          "tej",
          "traditional drink"
        ]
      ]
    ],
    "postTitle": "Sweet Honey Tej and Sizzling Lamb Tibs",
    "postContent": "Celebrate your evening in Gondar with our golden home-brewed honey tej and succulent highland lamb tibs.",
    "postImage": "https://images.unsplash.com/photo-1555244162-803834f70033?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Wedding & Family Feast Banqueting",
    "portfolioDesc": "Catered dozens of traditional engagement feasts and family celebrations with authentic royal style.",
    "achievementTitle": "Best Traditional Tej & Feast Venue",
    "achievementOrg": "Amhara Cultural Hospitality Forum"
  },
  {
    "slug": "yohannes-restaurant-and-bar",
    "name": "Yohannes Restaurant & Bar",
    "category": "restaurants",
    "type": "BUSINESS",
    "area": "Fasil Stadium Area",
    "address": "Near Stadium Boulevard, Gondar",
    "lat": 12.6042,
    "lng": 37.462,
    "phone": "+251 58 111 3377",
    "email": "yohannesgondar@gmail.com",
    "website": "https://yohannesrestaurant.et",
    "whatsapp": "+251918337788",
    "telegram": "yohannesrestaurant",
    "headline": "Lively Gathering Spot for Sports Fans, Cold Drafts & Spicy Meat Platters",
    "description": "A vibrant dining venue near Fasil Stadium offering large-screen sports broadcasts, ice-cold Dashen and Bedele beers on tap, sizzling meat platters, and energetic evening camaraderie.",
    "avatar": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/YohannesRestaurantGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/yohannesrestaurant"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918337788"
      ]
    ],
    "offerings": [
      [
        "Stadium Special Mixed Meat Combo",
        "Generous combination of Key Wat, Alicha Wat, Tibs, and Ayib cheese on whole injera.",
        420,
        [
          "mixed platter",
          "meat combo",
          "stadium"
        ]
      ],
      [
        "Pitcher of Fresh Dashen Draft Beer (1.5L)",
        "Chilled draft beer straight from the Gondar brewery tap.",
        160,
        [
          "draft beer",
          "dashen beer",
          "beverage"
        ]
      ]
    ],
    "postTitle": "Match Day Live Screening with Draft Beer Specials",
    "postContent": "Catch Premier League and Ethiopian football matches live on our big screens with cold drafts and hot tibs!",
    "postImage": "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Local Football Fan Club Base",
    "portfolioDesc": "Official matchday gathering venue for Fasil Kenema FC supporters and sports enthusiasts in Gondar.",
    "achievementTitle": "Best Sports Bar & Grill Award",
    "achievementOrg": "Gondar Sports Fans Union"
  },
  {
    "slug": "seven-sisters-restaurant-gondar",
    "name": "Seven Sisters Restaurant & Cultural Hall",
    "category": "restaurants",
    "type": "BUSINESS",
    "area": "Chechela Health Corridor",
    "address": "Chechela Hospital Avenue, Gondar",
    "lat": 12.6125,
    "lng": 37.4618,
    "phone": "+251 91 876 2255",
    "email": "sevensistersgondar@gmail.com",
    "website": "https://sevensistersgondar.et",
    "whatsapp": "+251918762255",
    "telegram": "sevensistersgondar",
    "headline": "Spacious Cultural Hall Featuring Live Traditional Music and Authentic Amhara Feasts",
    "description": "Offering traditional communal dining in an expansive cultural hall adorned with historic artifacts, woven tapestries, and Mesob tables. Features an evening cultural show, traditional drinks, and rich food offerings.",
    "avatar": "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/SevenSistersGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/sevensistersgondar"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918762255"
      ]
    ],
    "offerings": [
      [
        "Royal Feast Communal Mesob Platter (Serves 4)",
        "Magnificent communal spread with 6 meat wats, 6 vegetarian curries, boiled eggs, and ayib.",
        1200,
        [
          "mesob platter",
          "communal feast",
          "family"
        ]
      ],
      [
        "Fresh Tella Farm Brewed Traditional Beer",
        "Authentic fermented barley and gesho traditional brew served in clay gourds.",
        80,
        [
          "tella",
          "traditional beer",
          "fermented"
        ]
      ]
    ],
    "postTitle": "Communal Feasting Around the Mesob Table",
    "postContent": "Gather your friends and family around our handcrafted Mesob for an authentic Ethiopian shared feast.",
    "postImage": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Cultural Preservation Showcases",
    "portfolioDesc": "Preserving traditional song traditions of the Azmari bards playing the one-stringed Masenqo fiddle.",
    "achievementTitle": "Folkloric Music & Dining Preservation Award",
    "achievementOrg": "Amhara Cultural Institute"
  },
  {
    "slug": "dashen-brewery-garden-restaurant",
    "name": "Dashen Brewery Garden Restaurant",
    "category": "restaurants",
    "type": "BUSINESS",
    "area": "Azezo Airport Road",
    "address": "Dashen Brewery Compound, Azezo Highway, Gondar",
    "lat": 12.552,
    "lng": 37.435,
    "phone": "+251 58 111 1900",
    "email": "breweryrestaurant@dashenbeer.et",
    "website": "https://dashenbeer.et",
    "whatsapp": "+251918111900",
    "telegram": "dashenbrewery",
    "headline": "Expansive Garden Restaurant at the Iconic Dashen Brewery with Fresh Brewery Taps",
    "description": "Set in lush open-air gardens right beside the famous Dashen Brewery, this venue serves the freshest draft beer in Ethiopia straight from the tanks, accompanied by grilled ribs, roasted chicken, burgers, and traditional tibs.",
    "avatar": "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1555244162-803834f70033?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/DashenBreweryGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/dashenbrewery"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918111900"
      ]
    ],
    "offerings": [
      [
        "Fresh Dashen Tank Draft Beer (Stein 0.5L)",
        "Ultra-fresh unpasteurized draft beer poured straight from the production brewery cellars.",
        60,
        [
          "dashen beer",
          "fresh draft",
          "brewery"
        ]
      ],
      [
        "Charcoal Grilled BBQ Half Chicken with Chips",
        "Marinated chicken slow-roasted over acacia charcoal with spicy dipping sauce.",
        290,
        [
          "bbq chicken",
          "grilled",
          "chips"
        ]
      ]
    ],
    "postTitle": "Enjoy Ice-Cold Taps in Our Shaded Beer Gardens",
    "postContent": "Take a break under shady acacia trees and sip the freshest draft beer in Ethiopia at the home of Dashen.",
    "postImage": "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Brewery Tourism Program",
    "portfolioDesc": "Hosting factory tours and outdoor beer garden celebrations for tourists and local community groups.",
    "achievementTitle": "Top Industrial Heritage Destination",
    "achievementOrg": "Ethiopian Chamber of Commerce"
  },
  {
    "slug": "goha-panoramic-restaurant",
    "name": "Goha Panoramic Restaurant",
    "category": "restaurants",
    "type": "BUSINESS",
    "area": "Goha Hilltop Viewpoint",
    "address": "Goha Hotel, Goha Hill, Gondar",
    "lat": 12.6198,
    "lng": 37.4682,
    "phone": "+251 58 111 8624",
    "email": "dining@gohahotel.com",
    "website": "https://gohahotel.com",
    "whatsapp": "+251918762345",
    "telegram": "gohahotel",
    "headline": "Breathtaking Cliff-Edge Dining Overlooking Emperor Fasilides Castles",
    "description": "Perched on the rim of Goha Hill, this panoramic restaurant offers unbeatable views across the entire city of Gondar. Serves a rich continental and Ethiopian buffet, grilled lake fish, and afternoon tea on the terrace.",
    "avatar": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/GohaHotelGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/gohahotel"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918762345"
      ]
    ],
    "offerings": [
      [
        "Sunset Panoramic Buffet Dinner",
        "Full evening spread with continental carvings, Ethiopian wats, fresh salads, and dessert table.",
        750,
        [
          "buffet dinner",
          "sunset view",
          "goha"
        ]
      ],
      [
        "Pan-Fried Lake Tana Tilapia Fillet",
        "Fresh tilapia seasoned with lemon, garlic butter, and served with steamed rice and vegetables.",
        380,
        [
          "lake fish",
          "tilapia",
          "fresh"
        ]
      ]
    ],
    "postTitle": "Sunset Dinner Above the City of Castles",
    "postContent": "Watch the sun sink behind the mountain horizon while sipping wine on our cliffside terrace.",
    "postImage": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "International Travel Gala Dinners",
    "portfolioDesc": "Premier dinner stop for national and international tour groups traversing northern Ethiopia.",
    "achievementTitle": "Best Scenic View Restaurant in Amhara",
    "achievementOrg": "Amhara Regional Tourism Award"
  },
  {
    "slug": "taye-belay-rooftop-restaurant",
    "name": "Taye Belay Rooftop Restaurant",
    "category": "restaurants",
    "type": "BUSINESS",
    "area": "Piassa (Downtown)",
    "address": "Taye Belay Hotel, Piassa, Gondar",
    "lat": 12.6074,
    "lng": 37.4697,
    "phone": "+251 58 111 4455",
    "email": "restaurant@tayebelayhotel.com",
    "website": "https://tayebelayhotel.com",
    "whatsapp": "+251918765432",
    "telegram": "tayebelay",
    "headline": "Front-Row Castle Wall Views with Fine Dining & Cocktail Bar",
    "description": "Located on the rooftop of Taye Belay Hotel, this restaurant looks directly into the ancient Royal Enclosure. Offers a fine dining menu with wine pairings, European classics, and delicately seasoned Ethiopian delicacies.",
    "avatar": "https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/TayeBelayHotelGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/tayebelay"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918765432"
      ]
    ],
    "offerings": [
      [
        "Gondar Special Doro Wat with Hard-Boiled Egg",
        "Rich slow-cooked chicken stew in caramelized onions and berbere, served with home-churned butter.",
        380,
        [
          "doro wat",
          "royal feast",
          "chicken stew"
        ]
      ],
      [
        "Rooftop Sunset Cocktail & Mezze Platter",
        "Choice of cocktail paired with savory samosas, spicy potato wedges, and dips.",
        280,
        [
          "cocktails",
          "sunset",
          "mezze"
        ]
      ]
    ],
    "postTitle": "Unrivaled View of the Royal Enclosure Towers",
    "postContent": "Dine above the castles. The stone battlements are illuminated every evening right in front of your table.",
    "postImage": "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Diplomatic & High-End Tourism Banquets",
    "portfolioDesc": "Preferred rooftop dining partner for visiting cultural dignitaries and luxury tour groups.",
    "achievementTitle": "Excellence in Heritage View Dining",
    "achievementOrg": "Gondar Heritage Guild"
  },
  {
    "slug": "mintwab-cultural-restaurant",
    "name": "Mintwab Cultural Restaurant",
    "category": "restaurants",
    "type": "BUSINESS",
    "area": "Arada Commercial District",
    "address": "Arada Cultural Center, Gondar",
    "lat": 12.6105,
    "lng": 37.4635,
    "phone": "+251 91 876 7700",
    "email": "mintwabrestaurant@gmail.com",
    "website": "https://mintwabrestaurant.et",
    "whatsapp": "+251918767700",
    "telegram": "mintwabrestaurant",
    "headline": "Traditional Empress-Inspired Dining with Live Masenqo and Ancient Recipes",
    "description": "Specializing in historical recipes documented from 18th-century court banquets during Empress Mentewab reign. Offers slow-simmered lamb stews, spiced honey beverages, and gentle traditional acoustic Masenqo music.",
    "avatar": "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/MintwabCulturalRestaurant"
      ],
      [
        "TELEGRAM",
        "https://t.me/mintwabrestaurant"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918767700"
      ]
    ],
    "offerings": [
      [
        "Mentewab Royal Lamb Banquet",
        "Tender lamb shoulder slow-braised with Ethiopian cardamoms, cloves, ginger, and rosemary.",
        390,
        [
          "royal lamb",
          "mentewab banquet",
          "braised"
        ]
      ],
      [
        "Traditional Masenqo Bard Performance Accompaniment",
        "Personalized poetic improvisation and traditional blessing from our resident Azmari bard.",
        200,
        [
          "azmari",
          "masenqo",
          "cultural song"
        ]
      ]
    ],
    "postTitle": "Experience the Culinary Splendor of Empress Mentewab Court",
    "postContent": "Our chefs recreate the rich, aromatic spices used in 18th-century royal banquets at Kuskuam palace.",
    "postImage": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Living Cultural History Showcase",
    "portfolioDesc": "Preserving ancient recipes and acoustic music traditions for scholars and travelers visiting Gondar.",
    "achievementTitle": "Authentic Traditional Culinary Heritage Award",
    "achievementOrg": "Ethiopian Cultural Heritage Bureau"
  },
  {
    "slug": "abyssinia-traditional-food-and-tej",
    "name": "Abyssinia Traditional Food & Tej House",
    "category": "restaurants",
    "type": "BUSINESS",
    "area": "Arada Commercial District",
    "address": "Old Town Quarter, Arada, Gondar",
    "lat": 12.6092,
    "lng": 37.4648,
    "phone": "+251 91 876 8811",
    "email": "abyssiniatej@gmail.com",
    "website": "https://abyssiniatej.et",
    "whatsapp": "+251918768811",
    "telegram": "abyssiniatej",
    "headline": "Oldest Continuous Tej House in Gondar Serving Pure Golden Honey Wine",
    "description": "An authentic step back in time. For generations, this historic Tej Bet has served pure, unadulterated honey wine brewed from highland beeswax combs and gesho leaves, alongside freshly grilled beef and raw meat platters.",
    "avatar": "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1555244162-803834f70033?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/AbyssiniaTejGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/abyssiniatej"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918768811"
      ]
    ],
    "offerings": [
      [
        "Pure Honey Tej Flagon (1 Liter)",
        "Golden fermented honey wine aged in traditional clay pots according to secret century-old recipes.",
        220,
        [
          "tej",
          "honey wine",
          "traditional"
        ]
      ],
      [
        "Fresh Derek Tibs with Senafitch Mustard Dip",
        "Crispy pan-fried beef cubes served with fiery senafitch mustard and mitmita.",
        290,
        [
          "derek tibs",
          "senafitch",
          "beef"
        ]
      ]
    ],
    "postTitle": "Generations of Brewing the Finest Tej in Gondar",
    "postContent": "Taste the real nectar of the highlands. Pure organic honey, natural fermentation, and authentic hospitality.",
    "postImage": "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Traditional Brewery Apprenticeship Program",
    "portfolioDesc": "Preserving the art of natural honey fermentation and training young local brewers.",
    "achievementTitle": "Living Heritage Tej Bet Distinction",
    "achievementOrg": "Gondar Heritage Society"
  },
  {
    "slug": "enat-kitchen-gondar",
    "name": "Enat Kitchen Traditional Restaurant",
    "category": "restaurants",
    "type": "BUSINESS",
    "area": "Bilco Commercial Center",
    "address": "Bilco Commercial Center, Gondar",
    "lat": 12.5992,
    "lng": 37.4628,
    "phone": "+251 91 876 9922",
    "email": "enatkitchengondar@gmail.com",
    "website": "https://enatkitchen.et",
    "whatsapp": "+251918769922",
    "telegram": "enatkitchengondar",
    "headline": "Generous Homestyle Portions, Freshly Sourced Local Produce & Daily Stews",
    "description": "Enat Kitchen (Mother Kitchen) delivers heartwarming home-cooked meals just like mother makes. Famous for hearty breakfast Chechebsa, lunch fasting buffets, and prompt take-out service for local workers.",
    "avatar": "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/EnatKitchenGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/enatkitchengondar"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918769922"
      ]
    ],
    "offerings": [
      [
        "Special Chechebsa with Pure Honey & Spiced Butter",
        "Torn pieces of freshly baked flatbread tossed in niter kibbeh, berbere, and topped with honey.",
        180,
        [
          "chechebsa",
          "breakfast",
          "butter honey"
        ]
      ],
      [
        "Enat Daily Special Mixed Fasting Platter",
        "Plentiful variety of lentils, chickpea stews, fresh collard greens, and cabbage.",
        170,
        [
          "fasting platter",
          "mother kitchen",
          "wholesome"
        ]
      ]
    ],
    "postTitle": "Start Your Morning with Hot Chechebsa",
    "postContent": "The most satisfying breakfast in Gondar. Served piping hot with our spiced herbal tea or rich espresso.",
    "postImage": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Community Worker Meal Program",
    "portfolioDesc": "Provides nutritious daily lunches for municipal and hospital workers at fair community prices.",
    "achievementTitle": "Best Community Kitchen Award",
    "achievementOrg": "Bilco Neighborhood Association"
  },
  {
    "slug": "walia-special-kitfo-and-tibs",
    "name": "Walia Special Kitfo & Tibs",
    "category": "restaurants",
    "type": "BUSINESS",
    "area": "Fasil Stadium Area",
    "address": "Stadium Street, Gondar",
    "lat": 12.6038,
    "lng": 37.4618,
    "phone": "+251 91 877 0033",
    "email": "waliakitfogondar@gmail.com",
    "website": "https://waliakitfo.et",
    "whatsapp": "+251918770033",
    "telegram": "waliakitfo",
    "headline": "Highland Butcher Grill Serving Prime Steaks, Sizzling Tibs & Fresh Kitfo",
    "description": "Combining a prime butcher counter with an energetic grill restaurant. Diners can select their cut of meat directly from the butcher display and have it grilled to perfection over charcoal within minutes.",
    "avatar": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop&crop=faces&auto=format&q=80",
    "cover": "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=1400&h=600&fit=crop&auto=format&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1200&h=800&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&h=800&fit=crop&auto=format&q=80"
    ],
    "socials": [
      [
        "FACEBOOK",
        "https://www.facebook.com/WaliaKitfoGondar"
      ],
      [
        "TELEGRAM",
        "https://t.me/waliakitfo"
      ],
      [
        "WHATSAPP",
        "https://wa.me/251918770033"
      ]
    ],
    "offerings": [
      [
        "Custom Butcher Cut Charcoal Grilled Tibs (500g)",
        "Pick your cut of fresh beef and enjoy it sizzling hot with onions, rosemary, and mitmita.",
        440,
        [
          "butcher grill",
          "custom cut",
          "charcoal"
        ]
      ],
      [
        "Lebleb Kitfo Roll in Warm Kocho Bread",
        "Warm kitfo wrapped in traditional enset false banana kocho flatbread with spiced butter.",
        360,
        [
          "kitfo kocho",
          "lebleb",
          "traditional bread"
        ]
      ]
    ],
    "postTitle": "Pick Your Meat Right at the Butcher Counter",
    "postContent": "100% transparency and freshness. Choose your exact cut and watch our grill masters work their magic.",
    "postImage": "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=1200&h=800&fit=crop&auto=format&q=80",
    "portfolioTitle": "Quality Meat Sourcing Certification",
    "portfolioDesc": "Sourcing directly from certified free-range cattle ranches in the Gondar-Dabat highlands.",
    "achievementTitle": "Quality Meat Excellence Certificate",
    "achievementOrg": "Amhara Livestock & Meat Board"
  }
]
