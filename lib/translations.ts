/**
 * Central Translation Mappings for Erosko2.0EN
 *
 * This file contains all translations from Czech to English.
 * Used throughout the application for consistent terminology.
 */

// ============================================================================
// ENUM TRANSLATIONS
// ============================================================================

export const profileTypeTranslations = {
  SOLO: 'Independent Escort',
  PRIVAT: 'Private Location',
  MASSAGE_SALON: 'Massage Salon',
  ESCORT_AGENCY: 'Escort Agency',
  DIGITAL_AGENCY: 'Online Services',
  SWINGERS_CLUB: 'Swingers Club',
  NIGHT_CLUB: 'Night Club',
  STRIP_CLUB: 'Strip Club',
} as const;

export const categoryTranslations = {
  HOLKY_NA_SEX: 'Girls for Sex',
  EROTICKE_MASERKY: 'Erotic Masseuses',
  DOMINA: 'Domina/BDSM',
  DIGITALNI_SLUZBY: 'Digital Services',
  EROTICKE_PODNIKY: 'Erotic Businesses',
} as const;

export const serviceCategoryTranslations = {
  PRAKTIKY: 'Sex Services',
  DRUHY_MASAZI: 'Massage Types',
  EXTRA_SLUZBY: 'Extra Services',
  BDSM_PRAKTIKY: 'BDSM Services',
  ONLINE_SLUZBY: 'Online Services',
} as const;

export const pageTypeTranslations = {
  CATEGORY: 'Category',
  CITY: 'City',
  CATEGORY_CITY: 'Category + City',
  CUSTOM: 'Custom',
} as const;

export const userRoleTranslations = {
  USER: 'User',
  PROVIDER: 'Provider',
  ADMIN: 'Administrator',
} as const;

export const verificationStatusTranslations = {
  PENDING: 'Pending',
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
  EXPIRED: 'Expired',
} as const;

// ============================================================================
// FILTER TRANSLATIONS (Already exists in filter-translations.ts)
// ============================================================================

export const filterTranslations = {
  hairColor: {
    blonde: 'Blonde',
    brunette: 'Brunette',
    black: 'Black',
    red: 'Red',
    other: 'Other',
  },
  eyeColor: {
    blue: 'Blue',
    green: 'Green',
    brown: 'Brown',
    grey: 'Grey',
    hazel: 'Hazel',
  },
  bodyType: {
    slim: 'Slim',
    athletic: 'Athletic',
    curvy: 'Curvy',
    'plus-size': 'Plus Size',
  },
  nationality: {
    czech: 'Czech',
    slovak: 'Slovak',
    polish: 'Polish',
    ukrainian: 'Ukrainian',
    russian: 'Russian',
    romanian: 'Romanian',
    hungarian: 'Hungarian',
    german: 'German',
    italian: 'Italian',
    french: 'French',
    spanish: 'Spanish',
    latin: 'Latin American',
    asian: 'Asian',
    african: 'African',
    other: 'Other',
  },
  tattoos: {
    none: 'None',
    small: 'Small',
    medium: 'Medium',
    large: 'Large',
  },
  piercing: {
    none: 'None',
    ears: 'Ears Only',
    multiple: 'Multiple',
  },
  smoking: {
    no: 'Non-smoker',
    yes: 'Smoker',
    occasionally: 'Occasionally',
  },
} as const;

// ============================================================================
// SERVICE TRANSLATIONS (103 services)
// ============================================================================

export const serviceTranslations: Record<string, string> = {
  // PRAKTIKY (Sex Services) - 27 services
  'Klasika': 'Classic Sex',
  'Orál bez kondomu': 'Oral Without Condom',
  'Hluboký orál': 'Deep Throat',
  'Líbání': 'Kissing',
  'Anální sex': 'Anal Sex',
  'Masáž': 'Massage',
  'Trojka': 'Threesome',
  'Roleplay': 'Roleplay',
  'Facesitting': 'Facesitting',
  'Foot fetish': 'Foot Fetish',
  'Rimming': 'Rimming',
  'Piss aktivní': 'Piss Active',
  'Piss pasivní': 'Piss Passive',
  'GFE (Girlfriend Experience)': 'GFE (Girlfriend Experience)',
  'Erotická masáž': 'Erotic Massage',
  'Striptýz': 'Striptease',
  'Squirt': 'Squirt',
  'Kouření na stojáka': 'Standing Blowjob',
  'Sex ve sprše': 'Sex in Shower',
  'Couple (páry vítány)': 'Couples Welcome',
  'Lesbické služby': 'Lesbian Services',
  'Handjob': 'Handjob',
  'Cumshot na tělo': 'Cumshot on Body',
  'Cumshot na obličej': 'Cumshot on Face',
  'Tvrdý sex': 'Rough Sex',
  'Lehký BDSM': 'Light BDSM',
  'Sex hračky': 'Sex Toys',

  // DRUHY_MASAZI (Massage Types) - 11 services
  'Klasická masáž': 'Classic Massage',
  'Thajská masáž': 'Thai Massage',
  'Tantrická masáž': 'Tantric Massage',
  'Body to body': 'Body to Body',
  'Nuru masáž': 'Nuru Massage',
  'Lingam masáž': 'Lingam Massage',
  'Yoni masáž': 'Yoni Massage',
  'Prostatická masáž': 'Prostate Massage',
  'Masáž pro páry': 'Couples Massage',
  'Čtyřruční masáž': 'Four-Hand Massage',
  'Happy ending': 'Happy Ending',

  // EXTRA_SLUZBY (Extra Services) - 20 services
  'Parkování': 'Parking',
  'Klimatizace': 'Air Conditioning',
  'Sprcha': 'Shower',
  'Vířivka': 'Jacuzzi',
  'WiFi': 'WiFi',
  'TV': 'TV',
  'Diskrétní vchod': 'Discreet Entrance',
  'Bezbariérový přístup': 'Wheelchair Accessible',
  'Platba kartou': 'Card Payment',
  'Bar': 'Bar',
  'Sauna': 'Sauna',
  'Soukromé pokoje': 'Private Rooms',
  'VIP pokoj': 'VIP Room',
  'Domácí návštěvy': 'Outcalls',
  'Hotelové návštěvy': 'Hotel Visits',
  'Doprovod na akce': 'Event Escort',
  'Travel companion': 'Travel Companion',
  'Fotografování': 'Photography',
  'Video natáčení': 'Video Recording',
  'Přenocování': 'Overnight',

  // BDSM_PRAKTIKY (BDSM Services) - 14 services
  'Bondáž': 'Bondage',
  'Spanking': 'Spanking',
  'Femdom': 'Female Domination',
  'Maledom': 'Male Domination',
  'Submise': 'Submission',
  'Dominance': 'Dominance',
  'Rope play': 'Rope Play',
  'Wax play': 'Wax Play',
  'CBT (Cock and Ball Torture)': 'CBT (Cock and Ball Torture)',
  'Electrostimulace': 'Electrostimulation',
  'Strap-on': 'Strap-on',
  'Fisting': 'Fisting',
  'Latex/kůže': 'Latex/Leather',
  'Needle play': 'Needle Play',

  // ONLINE_SLUZBY (Online Services) - 31 services
  'Webka/video': 'Webcam/Video',
  'Sexting': 'Sexting',
  'OnlyFans': 'OnlyFans',
  'Custom fotky': 'Custom Photos',
  'Custom videa': 'Custom Videos',
  'Dick rating': 'Dick Rating',
  'Phone sex': 'Phone Sex',
  'Prodej použitého prádla': 'Used Underwear Sales',
  'Findom': 'Financial Domination',
  'JOI (Jerk Off Instructions)': 'JOI (Jerk Off Instructions)',
  'CEI (Cum Eating Instructions)': 'CEI (Cum Eating Instructions)',
  'SPH (Small Penis Humiliation)': 'SPH (Small Penis Humiliation)',
  'Cuckold fantasy': 'Cuckold Fantasy',
  'Foot content': 'Foot Content',
  'Cosplay content': 'Cosplay Content',
  'Fetish content': 'Fetish Content',
  'Live show': 'Live Show',
  'Private show': 'Private Show',
  'Cam2cam': 'Cam2Cam',
  'Tip menu': 'Tip Menu',
  'Snapchat premium': 'Snapchat Premium',
  'Instagram exclusive': 'Instagram Exclusive',
  'Telegram premium': 'Telegram Premium',
  'WhatsApp calls': 'WhatsApp Calls',
  'FaceTime calls': 'FaceTime Calls',
  'Virtual GFE': 'Virtual GFE',
  'Online domination': 'Online Domination',
  'Online submission': 'Online Submission',
  'Virtual roleplay': 'Virtual Roleplay',
  'Custom audio': 'Custom Audio',
  'ASMR content': 'ASMR Content',
};

// ============================================================================
// SEARCH TAG TRANSLATIONS (79 tags)
// ============================================================================

export const searchTagTranslations: Record<string, { label: string; description: string }> = {
  // Age tags (6)
  'studentky-na-sex': {
    label: 'Student Girls',
    description: 'Young students aged 18-22',
  },
  'mladé-holky': {
    label: 'Young Girls',
    description: 'Girls aged 18-25',
  },
  'milf': {
    label: 'MILF',
    description: 'Mature women 30+',
  },
  'zralé-ženy': {
    label: 'Mature Women',
    description: 'Experienced women 40+',
  },
  'teens-18-plus': {
    label: 'Teens 18+',
    description: 'Legal teens 18-19 years old',
  },
  'cougar': {
    label: 'Cougars',
    description: 'Attractive mature women 35+',
  },

  // Hair color tags (4)
  'blondýnky-na-sex': {
    label: 'Blonde Girls',
    description: 'Beautiful blonde escorts',
  },
  'brunety-na-sex': {
    label: 'Brunette Girls',
    description: 'Gorgeous brunettes',
  },
  'zrzky-na-sex': {
    label: 'Redheads',
    description: 'Sexy redhead girls',
  },
  'černovlásky': {
    label: 'Black-Haired',
    description: 'Girls with black hair',
  },

  // Body type tags (9)
  'holky-se-silikony': {
    label: 'Girls with Implants',
    description: 'Enhanced breasts',
  },
  'přírodní-prsa': {
    label: 'Natural Breasts',
    description: 'All-natural girls',
  },
  'bbw': {
    label: 'BBW',
    description: 'Plus-size beauties',
  },
  'štíhlé-holky': {
    label: 'Slim Girls',
    description: 'Slim and petite',
  },
  'atletické-postavy': {
    label: 'Athletic Bodies',
    description: 'Fit and toned',
  },
  'křivky': {
    label: 'Curvy',
    description: 'Beautiful curves',
  },
  'velká-prsa': {
    label: 'Big Breasts',
    description: 'Girls with large breasts',
  },
  'malá-prsa': {
    label: 'Small Breasts',
    description: 'Girls with small breasts',
  },
  'vysoké-holky': {
    label: 'Tall Girls',
    description: 'Height 170cm+',
  },

  // Nationality tags (9)
  'české-holky': {
    label: 'Czech Girls',
    description: 'Local Czech beauties',
  },
  'slovenky': {
    label: 'Slovak Girls',
    description: 'Girls from Slovakia',
  },
  'rusky': {
    label: 'Russian Girls',
    description: 'Russian escorts',
  },
  'ukrajinky': {
    label: 'Ukrainian Girls',
    description: 'Girls from Ukraine',
  },
  'polky': {
    label: 'Polish Girls',
    description: 'Polish beauties',
  },
  'rumunky': {
    label: 'Romanian Girls',
    description: 'Romanian escorts',
  },
  'latinas': {
    label: 'Latinas',
    description: 'Latin American girls',
  },
  'asiatky': {
    label: 'Asian Girls',
    description: 'Asian escorts',
  },
  'exotické': {
    label: 'Exotic',
    description: 'Exotic beauties',
  },

  // Special tags (8)
  'vip-escort': {
    label: 'VIP Escort',
    description: 'Premium exclusive escorts',
  },
  'amatérky': {
    label: 'Amateurs',
    description: 'Amateur girls next door',
  },
  'pornohvězdy': {
    label: 'Pornstars',
    description: 'Professional adult performers',
  },
  'nové-holky': {
    label: 'New Girls',
    description: 'Recently joined profiles',
  },
  'ověřené-profily': {
    label: 'Verified Profiles',
    description: 'Verified authentic profiles',
  },
  'lesbičky': {
    label: 'Lesbians',
    description: 'Girls offering lesbian services',
  },
  'bisexuální': {
    label: 'Bisexual',
    description: 'Bisexual girls',
  },
  'trans': {
    label: 'Trans',
    description: 'Transgender escorts',
  },

  // City tags (12 major cities)
  'praha': {
    label: 'Prague',
    description: 'Capital city',
  },
  'brno': {
    label: 'Brno',
    description: 'Second largest city',
  },
  'ostrava': {
    label: 'Ostrava',
    description: 'Moravian-Silesian region',
  },
  'plzeň': {
    label: 'Pilsen',
    description: 'West Bohemia',
  },
  'liberec': {
    label: 'Liberec',
    description: 'North Bohemia',
  },
  'olomouc': {
    label: 'Olomouc',
    description: 'Central Moravia',
  },
  'ústí-nad-labem': {
    label: 'Ústí nad Labem',
    description: 'Northwest Bohemia',
  },
  'hradec-králové': {
    label: 'Hradec Králové',
    description: 'East Bohemia',
  },
  'české-budějovice': {
    label: 'České Budějovice',
    description: 'South Bohemia',
  },
  'pardubice': {
    label: 'Pardubice',
    description: 'East Bohemia',
  },
  'karlovy-vary': {
    label: 'Karlovy Vary',
    description: 'West Bohemia spa town',
  },
  'zlín': {
    label: 'Zlín',
    description: 'Moravia',
  },

  // Service tags (12)
  'gfe': {
    label: 'GFE',
    description: 'Girlfriend Experience',
  },
  'anální-sex': {
    label: 'Anal Sex',
    description: 'Anal services available',
  },
  'bdsm': {
    label: 'BDSM',
    description: 'BDSM and fetish services',
  },
  'tantra': {
    label: 'Tantra',
    description: 'Tantric massage',
  },
  'squirt': {
    label: 'Squirt',
    description: 'Girls who squirt',
  },
  'trojka': {
    label: 'Threesome',
    description: 'Threesome services',
  },
  'páry': {
    label: 'Couples',
    description: 'Services for couples',
  },
  'doprovod': {
    label: 'Escort',
    description: 'Event escort services',
  },
  'přenocování': {
    label: 'Overnight',
    description: 'Overnight bookings',
  },
  'hotelové-návštěvy': {
    label: 'Hotel Visits',
    description: 'Outcalls to hotels',
  },
  'webcam': {
    label: 'Webcam',
    description: 'Online webcam shows',
  },
  'pouze-online': {
    label: 'Online Only',
    description: 'Virtual services only',
  },
};

// ============================================================================
// UI TEXT TRANSLATIONS
// ============================================================================

export const uiTranslations = {
  // Navigation
  nav: {
    home: 'Home',
    girlsForSex: 'Girls for Sex',
    eroticMassages: 'Erotic Massages',
    bdsm: 'BDSM',
    onlineSex: 'Online Sex',
    businesses: 'Businesses',
    favorites: 'Favorites',
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    dashboard: 'Dashboard',
    adminPanel: 'Admin Panel',
  },

  // Auth
  auth: {
    login: 'Login',
    register: 'Register',
    forgotPassword: 'Forgot Password?',
    resetPassword: 'Reset Password',
    phone: 'Phone Number',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    alreadyHaveAccount: 'Already have an account?',
    dontHaveAccount: "Don't have an account?",
    loginHere: 'Login here',
    registerHere: 'Register here',
    rememberMe: 'Remember me',
    sendResetLink: 'Send Reset Link',
    backToLogin: 'Back to Login',
  },

  // Search
  search: {
    search: 'Search',
    searchPlaceholder: 'Search for girls, services, locations...',
    category: 'Category',
    region: 'Region',
    city: 'City',
    services: 'Services',
    filters: 'Filters',
    showFilters: 'Show Filters',
    hideFilters: 'Hide Filters',
    clearFilters: 'Clear Filters',
    applyFilters: 'Apply Filters',
    results: 'Results',
    noResults: 'No results found',
    showing: 'Showing',
    of: 'of',
    profiles: 'profiles',
  },

  // Filters
  filters: {
    age: 'Age',
    hairColor: 'Hair Color',
    eyeColor: 'Eye Color',
    bodyType: 'Body Type',
    height: 'Height',
    weight: 'Weight',
    breastSize: 'Breast Size',
    nationality: 'Nationality',
    tattoos: 'Tattoos',
    piercing: 'Piercing',
    smoking: 'Smoking',
    price: 'Price',
    availability: 'Availability',
    verified: 'Verified Only',
    newProfiles: 'New Profiles',
    online: 'Online Now',
  },

  // Profile
  profile: {
    about: 'About Me',
    services: 'Services',
    prices: 'Prices',
    availability: 'Availability',
    location: 'Location',
    contact: 'Contact',
    reviews: 'Reviews',
    photos: 'Photos',
    videos: 'Videos',
    phoneNumber: 'Phone Number',
    website: 'Website',
    age: 'Age',
    height: 'Height',
    weight: 'Weight',
    breastSize: 'Breast Size',
    hairColor: 'Hair Color',
    eyeColor: 'Eye Color',
    bodyType: 'Body Type',
    nationality: 'Nationality',
    languages: 'Languages',
    orientation: 'Orientation',
    new: 'New',
    popular: 'Popular',
    verified: 'Verified',
    online: 'Online',
    offline: 'Offline',
    lastSeen: 'Last seen',
    yearsOld: 'years old',
    cm: 'cm',
    kg: 'kg',
  },

  // Business
  business: {
    about: 'About',
    services: 'Services',
    girls: 'Girls',
    prices: 'Prices',
    openingHours: 'Opening Hours',
    location: 'Location',
    contact: 'Contact',
    reviews: 'Reviews',
    photos: 'Photos',
    address: 'Address',
    phoneNumber: 'Phone Number',
    email: 'Email',
    website: 'Website',
    openNow: 'Open Now',
    closedNow: 'Closed',
    opens: 'Opens',
    closes: 'Closes',
    at: 'at',
    parking: 'Parking',
    cardPayment: 'Card Payment',
    wheelchairAccessible: 'Wheelchair Accessible',
    airConditioning: 'Air Conditioning',
    wifi: 'WiFi',
  },

  // Reviews
  reviews: {
    reviews: 'Reviews',
    writeReview: 'Write a Review',
    rating: 'Rating',
    comment: 'Comment',
    submit: 'Submit',
    noReviews: 'No reviews yet',
    beFirstToReview: 'Be the first to review!',
    helpful: 'Helpful',
    notHelpful: 'Not Helpful',
    reportReview: 'Report Review',
  },

  // Dashboard
  dashboard: {
    dashboard: 'Dashboard',
    myProfiles: 'My Profiles',
    myBusinesses: 'My Businesses',
    addProfile: 'Add Profile',
    addBusiness: 'Add Business',
    editProfile: 'Edit Profile',
    editBusiness: 'Edit Business',
    deleteProfile: 'Delete Profile',
    deleteBusiness: 'Delete Business',
    statistics: 'Statistics',
    views: 'Views',
    clicks: 'Clicks',
    favorites: 'Favorites',
    messages: 'Messages',
    pending: 'Pending Approval',
    approved: 'Approved',
    rejected: 'Rejected',
  },

  // Common
  common: {
    yes: 'Yes',
    no: 'No',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    close: 'Close',
    submit: 'Submit',
    continue: 'Continue',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    warning: 'Warning',
    info: 'Info',
    confirm: 'Confirm',
    areYouSure: 'Are you sure?',
    thisActionCannotBeUndone: 'This action cannot be undone.',
    required: 'Required',
    optional: 'Optional',
    all: 'All',
    none: 'None',
    other: 'Other',
    notSpecified: 'Not specified',
    perHour: 'per hour',
    perNight: 'per night',
    from: 'From',
    to: 'To',
    viewMore: 'View More',
    viewLess: 'View Less',
    readMore: 'Read More',
    readLess: 'Read Less',
    showMore: 'Show More',
    showLess: 'Show Less',
  },

  // Footer
  footer: {
    categories: 'Categories',
    forProviders: 'For Providers',
    support: 'Support',
    legal: 'Legal',
    contact: 'Contact',
    aboutUs: 'About Us',
    termsOfService: 'Terms of Service',
    privacyPolicy: 'Privacy Policy',
    cookiePolicy: 'Cookie Policy',
    gdpr: 'GDPR',
    allRightsReserved: 'All rights reserved',
  },

  // Hero
  hero: {
    title: 'Discover Premium Services in Your Area',
    subtitle: 'Verified profiles, discreet and safe',
    searchPlaceholder: 'Search by city, service, or category...',
  },

  // Trust Signals
  trust: {
    verifiedProfiles: 'Verified Profiles',
    verifiedProfilesDesc: 'All profiles undergo verification',
    securePayments: 'Secure Payments',
    securePaymentsDesc: 'Safe and encrypted transactions',
    discreteAndAnonymous: 'Discreet & Anonymous',
    discreteAndAnonymousDesc: 'Your privacy is our priority',
    support247: '24/7 Support',
    support247Desc: 'Always here to help you',
  },

  // Cookie Consent
  cookie: {
    message: 'We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.',
    accept: 'Accept',
    decline: 'Decline',
    learnMore: 'Learn More',
  },

  // Age Verification
  age: {
    title: 'Age Verification',
    message: 'This website contains adult content. You must be 18 years or older to enter.',
    confirm: 'I am 18 or older',
    exit: 'Exit',
  },
};

// ============================================================================
// VALIDATION MESSAGE TRANSLATIONS
// ============================================================================

export const validationTranslations = {
  // Phone
  phoneRequired: 'Phone number is required',
  phoneInvalid: 'Please enter a valid phone number (min. 6 digits)',

  // Email
  emailRequired: 'Email is required',
  emailInvalid: 'Invalid email address',

  // Password
  passwordRequired: 'Password is required',
  passwordMinLength: 'Password must be at least 4 characters',
  passwordsDoNotMatch: 'Passwords do not match',

  // Age
  ageInvalid: 'Please enter a valid age',
  ageTooYoung: 'You must be at least 18 years old',

  // Photos
  photoFormatInvalid: 'Invalid format. Use JPG, PNG, or WEBP',
  photoHeicNotSupported: 'HEIC format is not supported. On iPhone: Settings → Camera → Formats → "Most Compatible"',
  photoTooLarge: 'Photo is too large ({size}MB). Maximum is 5MB',

  // Name
  nameRequired: 'Name is required',
  nameMinLength: 'Name must be at least 2 characters',
  nameMaxLength: 'Name can be maximum 30 characters',

  // Business Name
  businessNameRequired: 'Business name is required',
  businessNameMinLength: 'Name must be at least 3 characters',
  businessNameMaxLength: 'Name can be maximum 50 characters',

  // Description
  descriptionMinLength: 'Description must be at least 10 characters',
  descriptionMaxLength: 'Description can be maximum 1000 characters',

  // General
  fieldRequired: 'This field is required',
  pleaseSelectAtLeastOne: 'Please select at least one option',
};

// ============================================================================
// SMS MESSAGE TRANSLATIONS
// ============================================================================

export const smsTranslations = {
  verificationCode: 'Your verification code for EROSKO.CZ is: {code}. Valid for 10 minutes.',
  passwordResetCode: 'Your password reset code is: {code}. Valid for 10 minutes.',
  codeInvalid: 'Invalid or expired code',
  codeSent: 'Code sent successfully',
  codeExpired: 'Code has expired',
  tooManyAttempts: 'Too many attempts. Please try again later.',
};

// ============================================================================
// API ERROR TRANSLATIONS
// ============================================================================

export const apiErrorTranslations = {
  // Auth
  invalidCredentials: 'Invalid phone number or password',
  userNotFound: 'User not found',
  userAlreadyExists: 'User with this phone number already exists',
  emailAlreadyExists: 'Email already in use',
  unauthorized: 'Unauthorized access',
  sessionExpired: 'Session expired. Please login again.',

  // General
  serverError: 'Server error. Please try again later.',
  networkError: 'Network error. Please check your connection.',
  validationError: 'Validation error. Please check your input.',
  notFound: 'Resource not found',
  forbidden: 'Access forbidden',
  badRequest: 'Bad request',

  // Profile/Business
  profileNotFound: 'Profile not found',
  businessNotFound: 'Business not found',
  cannotDeleteProfile: 'Cannot delete profile',
  cannotDeleteBusiness: 'Cannot delete business',

  // Success
  profileCreated: 'Profile created successfully',
  profileUpdated: 'Profile updated successfully',
  profileDeleted: 'Profile deleted successfully',
  businessCreated: 'Business created successfully',
  businessUpdated: 'Business updated successfully',
  businessDeleted: 'Business deleted successfully',
  passwordChanged: 'Password changed successfully',
  emailSent: 'Email sent successfully',
  smsSent: 'SMS sent successfully',
};

// ============================================================================
// CATEGORY URL MAPPINGS
// ============================================================================

export const categoryUrlMappings = {
  'holky-na-sex': 'girls-for-sex',
  'eroticke-masaze': 'erotic-massages',
  'bdsm': 'bdsm',
  'online-sex': 'online-sex',
  'eroticke-podniky': 'businesses',
  'oblibene': 'favorites',
  'prihlaseni': 'login',
  'registrace': 'register',
  'zapomenute-heslo': 'forgot-password',
  'inzerent-dashboard': 'provider-dashboard',
  'admin-panel': 'admin-panel',
  'pridat-inzerat': 'add-profile',
  'pridat-podnik': 'add-business',
  'profil': 'profile',
  'podnik': 'business',
  'divky': 'girls',
  'escort': 'escort',
  'oblibene-vyhledavani': 'popular-searches',
  'narodnost': 'nationality',
  'postava': 'body-type',
  'praktiky': 'services',
  'privaty': 'private-locations',
  'vek': 'age',
  'vlasy': 'hair',
  'prsa': 'breasts',
  'role': 'role',
  'zkusenosti': 'experience',
  'search': 'search',
};

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Get translation for enum value
 */
export function getEnumTranslation(
  enumType: 'profileType' | 'category' | 'serviceCategory' | 'pageType' | 'userRole' | 'verificationStatus',
  value: string
): string {
  const mappings = {
    profileType: profileTypeTranslations,
    category: categoryTranslations,
    serviceCategory: serviceCategoryTranslations,
    pageType: pageTypeTranslations,
    userRole: userRoleTranslations,
    verificationStatus: verificationStatusTranslations,
  };

  return mappings[enumType][value as keyof typeof mappings[typeof enumType]] || value;
}

/**
 * Get service name translation
 */
export function getServiceTranslation(czechName: string): string {
  return serviceTranslations[czechName] || czechName;
}

/**
 * Get search tag translation
 */
export function getSearchTagTranslation(slug: string): { label: string; description: string } | null {
  return searchTagTranslations[slug] || null;
}

/**
 * Get UI text translation
 */
export function getUITranslation(path: string): string {
  const keys = path.split('.');
  let current: any = uiTranslations;

  for (const key of keys) {
    if (current[key] === undefined) return path;
    current = current[key];
  }

  return typeof current === 'string' ? current : path;
}
