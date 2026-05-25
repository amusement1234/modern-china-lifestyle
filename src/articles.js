const topics = [
  ['Hot Water Culture', 'Health & Wellness', 'Why Chinese People Drink Hot Water Throughout the Day', 'hot water, thermos culture, digestion, office wellness'],
  ['Morning Tai Chi in Parks', 'Health & Wellness', 'The Calm Power of Morning Tai Chi in Chinese Parks', 'tai chi, public parks, active aging, morning routine'],
  ['Community Dancing', 'Health & Wellness', 'Why Evening Square Dancing Keeps Chinese Neighborhoods Social', 'square dancing, neighborhood life, public space, seniors'],
  ['Seasonal Eating', 'Food Culture', 'How Chinese Families Eat With the Seasons', 'seasonal food, home cooking, balance, markets'],
  ['Fresh Wet Markets', 'Food Culture', 'What Fresh Markets Teach Visitors About Chinese Daily Food', 'wet markets, fresh produce, cooking, neighborhood'],
  ['Soup for Balance', 'Food Culture', 'The Chinese Habit of Using Soup as Everyday Comfort', 'soup, home meals, comfort food, wellness'],
  ['Shared Dishes', 'Food Culture', 'Why Sharing Dishes Changes the Feeling of a Meal', 'shared plates, dining culture, family meals, hospitality'],
  ['Breakfast Streets', 'Food Culture', 'The Joy of Chinese Breakfast Streets Before Work', 'breakfast, street food, workday, local life'],
  ['Tea as Hospitality', 'Food Culture', 'Tea as a Daily Language of Welcome in China', 'tea, hospitality, home visits, conversation'],
  ['Late-Night Food Streets', 'Food Culture', 'How Chinese Night Food Streets Turn Dinner Into Community', 'night market, food streets, social life, snacks'],
  ['Mobile Payment Everywhere', 'Digital Convenience', 'How Mobile Payments Make Daily Life in China Frictionless', 'mobile payment, QR code, convenience, city life'],
  ['Super Apps', 'Digital Convenience', 'Why Chinese Super Apps Feel Like a City in Your Pocket', 'super app, digital services, convenience, apps'],
  ['QR Code Menus', 'Digital Convenience', 'The Practical Side of QR Code Menus in Chinese Restaurants', 'QR menu, restaurant tech, ordering, efficiency'],
  ['Fast Food Delivery', 'Digital Convenience', 'What Foreign Visitors Notice About Chinese Food Delivery', 'food delivery, couriers, urban convenience, app culture'],
  ['Grocery Delivery', 'Digital Convenience', 'Fresh Groceries at the Door: A Chinese Urban Habit', 'grocery delivery, fresh food, apartments, convenience'],
  ['Mini Programs', 'Digital Convenience', 'How Mini Programs Simplify Errands in China', 'mini programs, WeChat, errands, digital life'],
  ['Parcel Lockers', 'Digital Convenience', 'Why Parcel Lockers Work So Well in Chinese Neighborhoods', 'parcel lockers, ecommerce, apartments, delivery'],
  ['High-Speed Rail Habits', 'Mobility', 'High-Speed Rail as an Everyday Lifestyle Tool in China', 'high speed rail, travel, mobility, weekends'],
  ['Bike Sharing', 'Mobility', 'How Shared Bikes Fill the Last Mile in Chinese Cities', 'bike sharing, commute, last mile, city design'],
  ['Electric Scooters', 'Mobility', 'Electric Scooters and the Rhythm of Chinese Streets', 'electric scooters, mobility, delivery, commuting'],
  ['Subway Efficiency', 'Mobility', 'What Makes Chinese Subway Systems Easy for New Riders', 'subway, transit, signage, city life'],
  ['Walking After Dinner', 'Health & Wellness', 'The Chinese After-Dinner Walk and Why It Works', 'walking, digestion, family, evening routine'],
  ['Public Exercise Equipment', 'Public Spaces', 'Why Outdoor Exercise Equipment Is Everywhere in China', 'fitness, parks, public equipment, community'],
  ['Pocket Parks', 'Public Spaces', 'How Pocket Parks Give Chinese Cities Breathing Room', 'pocket parks, urban design, public space, relaxation'],
  ['Riverside Promenades', 'Public Spaces', 'Riverside Walking Paths as Chinese Urban Living Rooms', 'riverside, walking, public life, city planning'],
  ['Library Reading Rooms', 'Public Spaces', 'Quiet Reading Rooms and the Chinese Respect for Study', 'libraries, study culture, public space, self improvement'],
  ['Study Cafes', 'Public Spaces', 'Why Study Cafes Are Popular With Young Chinese Adults', 'study cafe, exams, focus, youth culture'],
  ['Community Notice Boards', 'Community Life', 'How Community Notice Boards Keep Neighborhoods Informed', 'community boards, neighborhood, local services, trust'],
  ['Neighborhood Committees', 'Community Life', 'The Local Organization Behind Many Chinese Neighborhoods', 'neighborhood committee, community, services, local life'],
  ['Residential Compounds', 'Community Life', 'Why Residential Compounds Shape Daily Life in China', 'residential compounds, security, amenities, neighbors'],
  ['Group Buying', 'Community Life', 'Community Group Buying and the Social Side of Shopping', 'group buying, groceries, WeChat groups, value'],
  ['Family WeChat Groups', 'Family & Social Life', 'How Family Group Chats Keep Chinese Relatives Close', 'family, WeChat, relatives, communication'],
  ['Grandparent Care', 'Family & Social Life', 'The Role of Grandparents in Chinese Everyday Family Life', 'grandparents, childcare, family support, generations'],
  ['Red Envelopes Online', 'Family & Social Life', 'Digital Red Envelopes and Modern Chinese Gift Etiquette', 'red envelopes, digital gifts, festivals, etiquette'],
  ['Festival Travel Planning', 'Family & Social Life', 'Why Chinese Families Plan Festivals Around Reunions', 'festivals, family reunion, travel, tradition'],
  ['Home Slippers', 'Home Life', 'The Chinese Home Slipper Habit Visitors Quickly Learn', 'home slippers, cleanliness, indoor habits, guests'],
  ['Balcony Drying', 'Home Life', 'Why Chinese Homes Often Dry Clothes on the Balcony', 'balcony, laundry, sunlight, home life'],
  ['Thermos Bottles', 'Home Life', 'The Everyday Thermos Bottle in Chinese Offices and Homes', 'thermos, hot drinks, office, wellness'],
  ['Rice Cookers', 'Home Life', 'How Rice Cookers Anchor the Chinese Home Kitchen', 'rice cooker, home cooking, kitchen, meals'],
  ['Induction Cooking', 'Home Life', 'Compact Induction Cooking in Modern Chinese Apartments', 'induction cooker, apartments, kitchen, efficient living'],
  ['Shoe Cabinets', 'Home Life', 'Why Shoe Cabinets Matter at Chinese Apartment Doors', 'shoe cabinet, entryway, cleanliness, apartment'],
  ['Morning Markets', 'Food Culture', 'Morning Markets and the Chinese Habit of Buying Fresh', 'morning market, fresh food, daily rhythm, produce'],
  ['Fruit as Gifts', 'Family & Social Life', 'Why Fruit Is a Thoughtful Gift in China', 'fruit gifts, etiquette, visits, hospitality'],
  ['Hot Pot Social Life', 'Food Culture', 'Hot Pot as a Slow, Shared Chinese Social Meal', 'hot pot, shared dining, friends, restaurant'],
  ['Mooncakes and Seasonal Gifts', 'Family & Social Life', 'Seasonal Gift Boxes and the Chinese Art of Remembering People', 'moon cakes, gift boxes, festivals, relationships'],
  ['Community Clinics', 'Health & Wellness', 'How Community Clinics Fit Into Chinese Daily Healthcare', 'community clinic, healthcare, neighborhood, convenience'],
  ['Pharmacies on Every Block', 'Health & Wellness', 'The Convenience of Neighborhood Pharmacies in China', 'pharmacy, self care, city life, health'],
  ['Massage and Foot Bath Shops', 'Health & Wellness', 'Foot Baths as a Relaxing Part of Chinese Urban Life', 'foot bath, massage, relaxation, service culture'],
  ['Lunch Nap Culture', 'Work & Study', 'Why the Lunch Nap Still Matters in Chinese Workdays', 'nap, workday, rest, productivity'],
  ['Shared Office Tea', 'Work & Study', 'Office Tea Culture and the Softer Side of Chinese Work', 'office tea, coworkers, workplace, daily ritual'],
  ['Exam Study Discipline', 'Work & Study', 'What Chinese Study Discipline Looks Like in Daily Life', 'study habits, exams, discipline, education'],
  ['Skill Training Apps', 'Work & Study', 'How Chinese Adults Use Apps for Constant Skill Building', 'learning apps, career, skills, self improvement'],
  ['Public Calligraphy Practice', 'Public Spaces', 'Water Calligraphy in Parks: Art That Disappears Gracefully', 'calligraphy, parks, public art, tradition'],
  ['Chess Tables in Parks', 'Public Spaces', 'Park Chess Tables and the Chinese Habit of Public Strategy Games', 'chess, parks, seniors, social life'],
  ['Karaoke Rooms', 'Family & Social Life', 'Karaoke Rooms as Private Social Spaces in China', 'karaoke, friends, entertainment, private rooms'],
  ['Tea Houses', 'Food Culture', 'Tea Houses and the Chinese Pace of Long Conversation', 'tea house, conversation, leisure, tradition'],
  ['Public Security Convenience', 'City Services', 'How Everyday City Services Feel Accessible in China', 'city services, public security, documents, convenience'],
  ['One-Stop Service Halls', 'City Services', 'One-Stop Service Halls and China’s Practical Bureaucracy', 'service halls, documents, local government, errands'],
  ['Smart City Screens', 'City Services', 'How Smart City Screens Help People Navigate Chinese Districts', 'smart city, kiosks, navigation, public services'],
  ['Public Toilets Upgraded', 'City Services', 'The Quiet Upgrade of Public Toilets in Chinese Cities', 'public toilets, urban services, cleanliness, travel'],
  ['Street Cleaning Rhythm', 'City Services', 'Why Chinese Streets Can Feel Constantly Maintained', 'street cleaning, sanitation, city management, daily life'],
  ['Recycling Stations', 'City Services', 'Community Recycling Stations and the Habit of Sorting Waste', 'recycling, neighborhood, sustainability, city services'],
  ['Solar Water Heaters', 'Home Life', 'Solar Water Heaters on Rooftops and Practical Chinese Homes', 'solar water, rooftops, home energy, practical living'],
  ['Air-Drying Quilts', 'Home Life', 'Why Chinese Families Sun Their Quilts', 'quilts, sunlight, home care, seasonal routine'],
  ['Apartment Courtyards', 'Community Life', 'Apartment Courtyards as Everyday Meeting Places', 'courtyard, apartments, neighbors, children'],
  ['Children Playing Outside', 'Community Life', 'Why Children Still Play in Chinese Residential Compounds', 'children, residential compounds, play, community'],
  ['Elderly Social Clubs', 'Community Life', 'Elderly Activity Rooms and the Social Design of Aging', 'elderly, activity room, community, aging'],
  ['Convenience Stores With Meals', 'Food Culture', 'Chinese Convenience Stores as Practical Meal Stops', 'convenience store, meals, urban life, snacks'],
  ['Fresh Noodle Shops', 'Food Culture', 'Fresh Noodle Shops and the Speed of Chinese Lunch', 'noodles, lunch, small business, food culture'],
  ['Canteen Culture', 'Food Culture', 'Why Chinese Canteens Are More Than Cheap Meals', 'canteen, workplace, campus, everyday food'],
  ['Community Canteens', 'Community Life', 'Community Canteens for Seniors and Busy Families', 'community canteen, seniors, affordable meals, neighborhood'],
  ['School Pickup Life', 'Family & Social Life', 'The Daily Scene Around Chinese School Pickup Time', 'school pickup, parenting, streets, family'],
  ['Parent-Teacher Groups', 'Family & Social Life', 'How Parent Chat Groups Organize Chinese School Life', 'parent groups, school, WeChat, education'],
  ['After-School Tutoring Streets', 'Work & Study', 'Education Streets and the Chinese Focus on Children’s Progress', 'education, tutoring, parenting, study'],
  ['Bookstore Cafes', 'Work & Study', 'Why Bookstore Cafes Became Chinese Weekend Destinations', 'bookstore, cafe, reading, weekend'],
  ['Museum Weekends', 'Public Spaces', 'Museum Weekends and the New Chinese Family Outing', 'museums, family, weekend, culture'],
  ['City Flower Displays', 'Public Spaces', 'Seasonal Flower Displays in Chinese Public Spaces', 'flowers, city beautification, public space, seasons'],
  ['Festival Street Decorations', 'Public Spaces', 'How Chinese Cities Dress Up for Festivals', 'festival, streets, decorations, city life'],
  ['Night Running Groups', 'Health & Wellness', 'Night Running Groups and China’s Social Fitness Culture', 'running, fitness, groups, evening'],
  ['Badminton in Public Spaces', 'Health & Wellness', 'The Chinese Love of Casual Badminton Anywhere', 'badminton, public space, fitness, friends'],
  ['Table Tennis Tables', 'Health & Wellness', 'Why Table Tennis Tables Belong in Chinese Neighborhoods', 'table tennis, neighborhood, fitness, sport'],
  ['Umbrellas for Sun', 'Health & Wellness', 'The Chinese Sun Umbrella Habit and Everyday Skin Care', 'sun umbrella, skincare, summer, walking'],
  ['Masks for Air and Health', 'Health & Wellness', 'Masks as a Practical Health Tool in Chinese Cities', 'masks, public health, commuting, self care'],
  ['Seasonal Clothing Wisdom', 'Health & Wellness', 'Chinese Seasonal Clothing Advice and the Logic of Staying Warm', 'seasonal clothing, wellness, family advice, winter'],
  ['Cashless Street Vendors', 'Digital Convenience', 'Cashless Street Vendors and the New Convenience of Small Purchases', 'street vendors, QR payment, snacks, convenience'],
  ['Digital Queue Numbers', 'Digital Convenience', 'Digital Queue Numbers Make Waiting Less Stressful in China', 'queues, digital systems, hospitals, restaurants'],
  ['Appointment Apps', 'Digital Convenience', 'How Appointment Apps Reduce Everyday Friction in China', 'appointments, apps, hospitals, public services'],
  ['City Service Hotlines', 'City Services', 'City Service Hotlines and the Habit of Reporting Small Problems', 'hotline, city management, public services, repair'],
  ['Express Repair Services', 'City Services', 'Fast Home Repair Services in Chinese Urban Life', 'repair, apartments, service apps, convenience'],
  ['Laundry Pickup', 'Digital Convenience', 'Laundry Pickup Services and the Outsourced Chore Habit', 'laundry, service apps, apartments, convenience'],
  ['Same-City Couriers', 'Digital Convenience', 'Same-City Couriers for Documents, Keys, and Daily Emergencies', 'courier, same city, delivery, errands'],
  ['Affordable Tailoring', 'City Services', 'Neighborhood Tailors and China’s Practical Repair Culture', 'tailor, clothing repair, neighborhood, sustainability'],
  ['Shoe Repair Stalls', 'City Services', 'Shoe Repair Stalls and the Value of Fixing Things', 'shoe repair, street services, sustainability, neighborhood'],
  ['Phone Repair Markets', 'City Services', 'Phone Repair Markets and China’s Speed of Small-Tech Service', 'phone repair, electronics, service, markets'],
  ['Second-Hand Platforms', 'Digital Convenience', 'Chinese Second-Hand Apps and the Practical Reuse Economy', 'second hand, resale, apps, sustainability'],
  ['Community Libraries', 'Public Spaces', 'Community Libraries Bring Reading Into Chinese Neighborhoods', 'community library, reading, public services, children'],
  ['Public Drinking Water', 'Public Spaces', 'Public Hot Water Dispensers and the Chinese Travel Routine', 'hot water, train stations, travel, public service'],
  ['Train Station Meals', 'Mobility', 'How Chinese Train Stations Became Complete Travel Hubs', 'train station, meals, travel, high speed rail'],
  ['Luggage Delivery', 'Mobility', 'Luggage Delivery and the Easier Side of Chinese Travel', 'luggage, travel, delivery, convenience'],
  ['Hotel Robots', 'Digital Convenience', 'Hotel Delivery Robots and China’s Comfort With Everyday Automation', 'robots, hotels, automation, travel'],
  ['Scenic Area Shuttle Systems', 'Mobility', 'Scenic Area Shuttles and Organized Chinese Domestic Travel', 'tourism, shuttle, scenic areas, travel'],
  ['Public Seating', 'Public Spaces', 'Why Public Seating Matters in Chinese Parks and Plazas', 'benches, parks, public space, rest'],
  ['Neighborhood Fruit Shops', 'Food Culture', 'Neighborhood Fruit Shops and China’s Daily Freshness Habit', 'fruit shop, neighborhood, fresh food, gifts'],
  ['Small Restaurant Specialization', 'Food Culture', 'Why Many Chinese Restaurants Do One Thing Extremely Well', 'restaurants, specialization, noodles, dumplings'],
  ['Digital Coupons', 'Digital Convenience', 'Digital Coupons and the Chinese Habit of Finding Value', 'coupons, apps, restaurants, shopping'],
  ['Festival Home Cleaning', 'Home Life', 'Festival Cleaning and the Chinese Habit of Resetting the Home', 'cleaning, Spring Festival, home, family'],
  ['Indoor Plants on Balconies', 'Home Life', 'Balcony Plants and the Small Garden Habit in Chinese Apartments', 'balcony plants, apartments, home life, gardening'],
];

const categoryDescriptions = {
  'Health & Wellness': 'daily habits that support movement, rest, warmth, and social health',
  'Food Culture': 'fresh food routines, shared meals, and neighborhood dining habits',
  'Digital Convenience': 'mobile-first services that reduce friction in ordinary errands',
  Mobility: 'transport routines that make cities and short trips easier',
  'Public Spaces': 'parks, libraries, plazas, and shared spaces that support everyday life',
  'Community Life': 'local systems that connect neighbors and make residential areas functional',
  'Family & Social Life': 'relationship habits that keep families and friends connected',
  'Home Life': 'apartment routines, cleanliness habits, and practical domestic choices',
  'Work & Study': 'learning, workplace, and focus habits in modern China',
  'City Services': 'small urban services that make daily problems easier to solve',
};

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const articleTemplates = (topic, category, title, tags) => {
  const tagList = tags.split(',').map((tag) => tag.trim());
  const categoryDescription = categoryDescriptions[category];
  const practice = topic.toLowerCase();

  return {
    slug: slugify(title),
    topic,
    category,
    title,
    summary: `${topic} is a useful window into modern Chinese life: practical, social, and often more convenient than visitors expect.`,
    readingTime: 5,
    tags: tagList,
    sections: [
      {
        heading: 'What visitors notice first',
        paragraphs: [
          `Foreign visitors often notice ${practice} because it appears in ordinary moments rather than tourist performances. It may happen at a breakfast stall, in an apartment compound, on a subway trip, or during a quiet family visit. The habit feels normal to local people, but it can surprise readers from countries where daily life is organized around different spaces, services, or social expectations.`,
          `The most interesting part is not that China has a single perfect way to live. It is that many Chinese routines are designed around speed, shared use, and practical comfort. ${topic} shows how a habit can become useful when a city, a family, and local businesses all support it together.`,
        ],
      },
      {
        heading: 'Why it works in China',
        paragraphs: [
          `This habit works because it fits the larger pattern of ${categoryDescription}. Chinese cities are dense, services are close to home, and people are comfortable mixing tradition with new tools. A custom can begin as an old family preference, then become easier through mobile payments, community groups, better transport, or small neighborhood businesses.`,
          `In many Western countries, the same need may be handled more privately or less frequently. In China, the solution is often visible and collective. People can copy what neighbors do, ask family for advice, or use an app to make the routine faster. That public visibility helps habits spread quickly.`,
        ],
      },
      {
        heading: 'What outsiders can learn',
        paragraphs: [
          `The useful lesson is to look at lifestyle as infrastructure. ${topic} is not only a cultural detail; it is connected to the design of streets, apartments, shops, family expectations, and digital platforms. When these pieces align, a small daily choice becomes easy enough to repeat.`,
          `Readers do not need to imitate the habit exactly. A foreign reader might adapt the principle: make healthy choices easier to reach, share more meals, use public spaces more often, repair rather than replace, or build small routines that reduce stress before it becomes expensive.`,
        ],
      },
      {
        heading: 'A realistic view',
        paragraphs: [
          `Like any lifestyle habit, ${practice} is not universal across all of China. Big cities, small towns, northern winters, southern summers, young professionals, retirees, and families with children all experience it differently. The value of the habit is clearest when it is described as a living practice rather than a slogan.`,
          `That honest view is also why it can attract international readers. People are curious about China when the story is specific, concrete, and useful. A good lifestyle article gives them a scene they can picture, a reason the habit exists, and a practical idea they can apply at home.`,
        ],
      },
    ],
  };
};

export const articles = topics.map(([topic, category, title, tags]) => articleTemplates(topic, category, title, tags));

export const categories = ['All', ...Array.from(new Set(articles.map((article) => article.category)))];

export const featuredArticles = [
  'how-mobile-payments-make-daily-life-in-china-frictionless',
  'what-fresh-markets-teach-visitors-about-chinese-daily-food',
  'high-speed-rail-as-an-everyday-lifestyle-tool-in-china',
  'why-evening-square-dancing-keeps-chinese-neighborhoods-social',
  'the-chinese-after-dinner-walk-and-why-it-works',
  'how-family-group-chats-keep-chinese-relatives-close',
].map((slug) => articles.find((article) => article.slug === slug));
