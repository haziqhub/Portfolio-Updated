export const projectsData = [
  {
    id: 'stayora',
    order: 1,
    title: 'HOTEL MANAGEMENT SYSTEM',
    category: 'Full-Stack Web Application',
    description: 'A full-stack hotel management system with dedicated admin and guest dashboards, room management, bookings, users and staff management, invoices, payments, housekeeping, and service requests.',
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'REST API',
      'JavaScript'
    ],
    primaryImage: '/dist/images/Stayora/1.PNG',
    secondaryImages: [
      '/dist/images/Stayora/5.PNG',
      '/dist/images/Stayora/8.PNG'
    ],
    galleryImages: [
      { src: '/dist/images/Stayora/1.PNG', title: 'Admin Dashboard Overview' },
      { src: '/dist/images/Stayora/2.PNG', title: 'Guest Dashboard' },
      { src: '/dist/images/Stayora/5.PNG', title: 'Hotel Room Management' },
      { src: '/dist/images/Stayora/3.PNG', title: 'Booking Management System' },
      { src: '/dist/images/Stayora/6.PNG', title: 'Users & Staff Management' },
      { src: '/dist/images/Stayora/4.PNG', title: 'Invoices & Payment Management' },
      { src: '/dist/images/Stayora/7.PNG', title: 'Housekeeping & Service Requests' },
      { src: '/dist/images/Stayora/8.PNG', title: 'Housekeeping & Service Requests' },
      { src: '/dist/images/Stayora/9.PNG', title: 'Housekeeping & Service Requests' },
      { src: '/dist/images/Stayora/10.PNG', title: 'Housekeeping & Service Requests' }
    ],
    githubUrl: 'https://github.com/haziqhub/luxurystay-hms.git',
    featured: true
  },
  // ================= 2. LAPTOP HARBOR =================
  {
    id: 'laptop-harbor',
    order: 1,
    title: 'LAPTOP HARBOR',
    category: 'Cross-Platform Mobile Application',
    tagline: 'Full-stack e-commerce mobile application with secure cloud authentication and inventory management.',
    description: 'A full-stack laptop e-commerce mobile application allowing users to search, filter, manage shopping carts, authenticate securely, and place orders. Includes an administrative control panel for managing inventory and categories.',
    technologies: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'Provider', 'Cloudinary API'],
    primaryImage: '/images/LH/1.png',
    secondaryImages: [
      '/images/LH/2.png',
      '/images/LH/3.png'
    ],
    galleryImages: [
      { src: 'images/LH/1.png', title: 'Main Storefront Interface' },
      { src: '/images/LH/2.png', title: 'Product Specification & Details' },
      { src: '/images/LH/3.png', title: 'Cart Management & Checkout' },
      { src: '/images/LH/4.png', title: 'Category Filters & Search' },
      { src: '/images/LH/5.png', title: 'User Profile & Authentication' },
      { src: '/images/LH/6.png', title: 'Order History & Status' },
      { src: '/images/LH/7.png', title: 'Admin Control Panel' },
      { src: '/images/LH/8.png', title: 'Inventory Management Table' }
    ],
    videoUrl: null,
    liveUrl: null,
    githubUrl: 'https://github.com/haziqhub/Laptop-Harbor.git',
    featured: true
  },

  // ================= 3. INSURANCE SYSTEM =================
  {
    id: 'insurance-system',
    order: 3,
    title: 'INSURANCE SYSTEM',
    category: 'Enterprise Web Platform',
    description: 'An insurance management web application for exploring plans, submitting policy requests, and managing records.',
    technologies: [
      'ASP.NET Core MVC',
      'C#',
      'SQL Server',
      'Entity Framework Core',
      'Bootstrap'
    ],
    primaryImage: '/images/Insurance/1.png',
    secondaryImages: [
      '/images/Insurance/2.png',
      '/images/Insurance/3.png'
    ],
    galleryImages: [
      { src: '/images/Insurance/1.png', title: 'Insurance Dashboard' },
      { src: '/images/Insurance/2.png', title: 'Policy Management' },
      { src: '/images/Insurance/3.png', title: 'Claims Management' },
      { src: '/images/Insurance/4.png', title: 'Claims Management' },
      { src: '/images/Insurance/5.png', title: 'Claims Management' },
      { src: '/images/Insurance/6.png', title: 'Claims Management' },
      { src: '/images/Insurance/7.png', title: 'Claims Management' },
    ],
    githubUrl: 'https://github.com/haziqhub/Insurance-Web.git',
    featured: true
  },

  // ================= 4. GLOW & GRACE =================
  {
    id: 'glow-and-grace',
    order: 4,
    title: 'GLOW & GRACE',
    category: 'BEAUTY & COSMETICS UI DESIGN',
    tagline: 'Modern cosmetics digital experience featuring elegant product layouts and stylish collections.',
    description: 'A modern cosmetics website featuring elegant product layouts, stylish collections, and a premium shopping experience.',
    technologies: ['Modern CSS', 'Tailwind CSS', 'Responsive Design', 'UI/UX Design', 'JavaScript ES6'],
    primaryImage: '/images/Glow nd Grace/1.png',
    secondaryImages: [],
    galleryImages: [
      { src: '/images/Glow nd Grace/1.png', title: 'Cosmetics Landing Hero' },
      { src: '/images/Glow nd Grace/2.png', title: 'Product Showcase Catalog' },
      { src: '/images/Glow nd Grace/3.png', title: 'Shade & Skin Tone Matcher' },
      { src: '/images/Glow nd Grace/4.png', title: 'Skincare Routine Builder' },
      { src: '/images/Glow nd Grace/5.png', title: 'Luxury Collection Grid' },
      { src: '/images/Glow nd Grace/6.png', title: 'Ingredients Transparency View' },
      { src: '/images/Glow nd Grace/7.png', title: 'Bag & Checkout Flow' },
      { src: '/images/Glow nd Grace/8.png', title: 'Mobile Responsive View' }
    ],
    videoUrl: null,
    liveUrl: 'https://glow-and-grace-glow-and-grace.vercel.app/',
    githubUrl: 'https://github.com/haziqhub/glow-and-grace.git',
    featured: false
  },

  // ================= 5. ZENFLOW STUDIO =================
  {
    id: 'zenflow-studio',
    order: 5,
    title: 'ZENFLOW STUDIO',
    category: 'FITNESS & WELLNESS UI DESIGN',
    tagline: 'Calming visuals and elegant class booking layouts for yoga and wellness.',
    description: 'A modern yoga and wellness website with calming visuals, elegant class layouts, and an inspiring wellness experience.',
    technologies: ['Modern CSS', 'Responsive Design', 'Tailwind CSS', 'JavaScript'],
    primaryImage: '/images/Zenflow/1.png',
    secondaryImages: [],
    galleryImages: [
      { src: '/images/Zenflow/1.png', title: 'Studio Overview Landing' },
      { src: '/images/Zenflow/2.png', title: 'Yoga & Meditation Classes' },
      { src: '/images/Zenflow/3.png', title: 'Instructor Profiles & Schedules' },
      { src: '/images/Zenflow/4.png', title: 'Membership & Pricing Plans' },
      { src: '/images/Zenflow/5.png', title: 'Class Booking Flow' },
      { src: '/images/Zenflow/6.png', title: 'Mindfulness Audio Player' },
      { src: '/images/Zenflow/7.png', title: 'Wellness Retreats Showcase' },
      { src: '/images/Zenflow/8.png', title: 'Mobile Experience Preview' }
    ],
    videoUrl: null,
    liveUrl: 'https://zenflow-studio-zenflow-studio.vercel.app/',
    githubUrl: 'https://github.com/haziqhub/zenflow-studio.git',
    featured: false
  },

  // ================= 6. GIFT SHOP WEBSITE =================
  {
    id: 'gift-shop',
    order: 6,
    title: 'GIFT SHOP WEBSITE',
    category: 'MODERN UI/UX PLATFORM',
    tagline: 'Interactive boutique catalog layout featuring custom CSS modular grids and responsive product cards.',
    description: 'A responsive front end gift shop website built with interactive catalog layouts and modern CSS styling.',
    technologies: ['HTML5', 'CSS3', 'JavaScript ES6', 'Responsive Web Design'],
    primaryImage: '/images/GS/1.png',
    secondaryImages: [],
    galleryImages: [
      { src: '/images/GS/1.png', title: 'Boutique Storefront Overview' },
      { src: '/images/GS/2.png', title: 'Interactive Product Grid' },
      { src: '/images/GS/3.png', title: 'Collection Lookbook Presentation' },
      { src: '/images/GS/4.png', title: 'Cart Summary & Checkout UI' }
    ],
    videoUrl: null,
    liveUrl: 'https://giftshop-studio.vercel.app/',
    githubUrl: 'https://github.com/haziqhub/GiftShop-Studio.git',
    featured: false
  },


  // ================= 8. CAKE HOUSE =================
  {
    id: 'cake-house',
    order: 8,
    title: 'CAKE HOUSE',
    category: 'MODERN BAKERY E-COMMERCE PLATFORM',
    tagline: 'A delightful online cake shopping experience focused on elegant design, product presentation, and seamless ordering.',
    description: 'A modern cake and bakery website designed to showcase delicious creations and make online ordering simple. It features an attractive product display, cake collections, detailed product pages, and a smooth shopping experience across all devices.',
    technologies: [
      'JavaScript',
      'React.js',
      'Tailwind CSS',
      'CSS3',
      'HTML5',
      'UI/UX Design'
    ],
    primaryImage: 'dist/images/cake-house/1.jpg',
    secondaryImages: [
      '/images/cake-house/2.png',
      '/images/cake-house/3.png'
    ],
    galleryImages: [
      { src: '/images/cake-house/1.png', title: 'Bakery Homepage & Hero Section' },
      { src: '/images/cake-house/2.png', title: 'Cake Collection & Product Showcase' },
      { src: '/images/cake-house/3.png', title: 'Cake Details & Customization' },
      { src: '/images/cake-house/4.png', title: 'Shopping Cart & Ordering Experience' },
      { src: '/images/cake-house/5.png', title: 'Shopping Cart & Ordering Experience' }
    ],
    videoUrl: null,
    liveUrl: null,
    githubUrl: 'https://github.com/haziqhub/Cakes-and-Dream.git',
    featured: false
  }

];