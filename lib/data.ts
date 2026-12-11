export const COUNTRIES_CITIES: Record<string, string[]> = {
  "Egypt": ["Cairo", "Alexandria", "Giza", "Luxor", "Aswan", "Mansoura", "Tanta", "Port Said", "Suez", "Sharm El-Sheikh"],
  "Saudi Arabia": ["Riyadh", "Jeddah", "Mecca", "Medina", "Dammam", "Khobar", "Tabuk", "Abha", "Taif", "Najran"],
  "UAE": ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Al Ain"],
  "Jordan": ["Amman", "Zarqa", "Irbid", "Aqaba", "Madaba", "Jerash", "Karak"],
  "Kuwait": ["Kuwait City", "Salmiya", "Hawalli", "Jahra", "Ahmadi", "Fahaheel"],
  "Qatar": ["Doha", "Al Wakrah", "Al Khor", "Lusail", "Mesaieed"],
  "Bahrain": ["Manama", "Muharraq", "Riffa", "Hamad Town", "Sitra"],
  "Oman": ["Muscat", "Salalah", "Nizwa", "Sur", "Sohar"],
  "Morocco": ["Casablanca", "Rabat", "Fez", "Marrakech", "Tangier", "Agadir"],
  "Tunisia": ["Tunis", "Sfax", "Sousse", "Kairouan", "Bizerte"],
  "Libya": ["Tripoli", "Benghazi", "Misrata", "Tobruk"],
  "Algeria": ["Algiers", "Oran", "Constantine", "Annaba", "Tlemcen"],
  "Iraq": ["Baghdad", "Basra", "Mosul", "Erbil", "Najaf", "Karbala"],
  "Lebanon": ["Beirut", "Tripoli", "Sidon", "Tyre"],
  "Palestine": ["Gaza", "Ramallah", "Nablus", "Hebron", "Jenin"],
  "Sudan": ["Khartoum", "Omdurman", "Port Sudan", "Kassala"],
  "Yemen": ["Sanaa", "Aden", "Taiz", "Hodeidah"],
  "Syria": ["Damascus", "Aleppo", "Homs", "Latakia"],
  "Somalia": ["Mogadishu", "Hargeisa", "Bosaso"],
  "Pakistan": ["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Peshawar"],
  "Bangladesh": ["Dhaka", "Chittagong", "Sylhet", "Rajshahi"],
  "Indonesia": ["Jakarta", "Surabaya", "Bandung", "Medan", "Makassar"],
  "Malaysia": ["Kuala Lumpur", "Penang", "Johor Bahru", "Ipoh"],
  "Turkey": ["Istanbul", "Ankara", "Izmir", "Bursa", "Antalya", "Adana"],
  "Nigeria": ["Lagos", "Abuja", "Kano", "Ibadan", "Port Harcourt"],
  "United Kingdom": ["London", "Birmingham", "Manchester", "Leeds", "Glasgow"],
  "United States": ["New York", "Los Angeles", "Chicago", "Houston", "Dearborn", "Detroit"],
  "Canada": ["Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa"],
  "Germany": ["Berlin", "Hamburg", "Munich", "Cologne", "Frankfurt"],
  "France": ["Paris", "Marseille", "Lyon", "Toulouse", "Strasbourg"],
  "Australia": ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"],
};

// ============================================================
// PRE-DEFINED CASCADING CATEGORIES
// Free-text titles are prohibited. Every listing (Task or
// Marketplace item) is built ONLY from these approved
// category -> subcategory pairs. The rendered "title" of a
// listing is derived from the chosen subcategory label
// (see lib/legal/compliance-schema.ts -> buildListingTitle).
// ============================================================

export interface Subcategory {
  value: string;
  label: string;
}

export interface CascadingCategory {
  value: string;
  label: string;
  icon: string;
  subcategories: Subcategory[];
}

// A. TASKS SECTION CATEGORIES
export const TASK_CATEGORIES: CascadingCategory[] = [
  {
    value: "transportation_delivery",
    label: "Transportation & Delivery",
    icon: "🚗",
    subcategories: [
      { value: "personal_ride_sharing", label: "Personal ride-sharing" },
      { value: "express_motorcycle_delivery", label: "Express motorcycle delivery" },
      { value: "heavy_moving_furniture_transport", label: "Heavy moving / furniture transport" },
    ],
  },
  {
    value: "home_maintenance_repairs",
    label: "Home Maintenance & Repairs",
    icon: "🔧",
    subcategories: [
      { value: "plumbing_sanitary", label: "Plumbing / sanitary" },
      { value: "electrical_works", label: "Electrical works" },
      { value: "carpentry_furniture", label: "Carpentry / furniture" },
      { value: "home_appliance_ac_servicing", label: "Home appliance & AC servicing" },
      { value: "painting_decor", label: "Painting / decor" },
    ],
  },
  {
    value: "professional_expert_consultations",
    label: "Professional & Expert Consultations",
    icon: "⚖️",
    subcategories: [
      { value: "systemic_legal_consultations", label: "Systemic legal consultations" },
      { value: "guidance_psychological_family_educational_counseling", label: "Guidance-based psychological / family / educational counseling" },
      { value: "administrative_advising", label: "Administrative advising" },
    ],
  },
  {
    value: "academic_educational_support",
    label: "Academic & Educational Support",
    icon: "📚",
    subcategories: [
      { value: "tutoring", label: "Tutoring" },
      { value: "language_learning", label: "Language learning" },
      { value: "vocational_training", label: "Vocational training" },
    ],
  },
  {
    value: "digital_creative_services",
    label: "Digital & Creative Services",
    icon: "🎨",
    subcategories: [
      { value: "graphic_design", label: "Graphic design" },
      { value: "translation", label: "Translation" },
      { value: "writing_content_creation", label: "Writing & content creation" },
      { value: "micro_software_development", label: "Micro-software development" },
    ],
  },
  {
    value: "personal_household_support",
    label: "Personal & Household Support",
    icon: "🏠",
    subcategories: [
      { value: "home_cleaning", label: "Home cleaning" },
      { value: "senior_care", label: "Senior care" },
      { value: "lawful_pet_care", label: "Lawful pet care" },
    ],
  },
  {
    value: "logistical_administrative_other",
    label: "Logistical, Administrative & Other Professional Services",
    icon: "📋",
    subcategories: [
      { value: "logistical_administrative_clearance", label: "Logistical / administrative clearance" },
      { value: "professional_photography_media_documentation", label: "Project-based professional photography / media documentation" },
      { value: "landscaping_gardening", label: "Landscaping / gardening" },
      { value: "family_event_planning", label: "Family event planning" },
    ],
  },
];

// B. MARKETPLACE SECTION CATEGORIES
export const TRADING_CATEGORIES: CascadingCategory[] = [
  {
    value: "electronics_home_appliances",
    label: "Electronics & Home Appliances",
    icon: "📱",
    subcategories: [
      { value: "smartphones", label: "Smartphones" },
      { value: "laptops", label: "Laptops" },
      { value: "small_appliances", label: "Small appliances" },
    ],
  },
  {
    value: "furniture_home_goods",
    label: "Furniture & Home Goods",
    icon: "🛋️",
    subcategories: [
      { value: "furniture", label: "Furniture" },
      { value: "home_linens", label: "Home linens" },
      { value: "lawful_kitchenware_decor", label: "Lawful kitchenware / decor" },
    ],
  },
  {
    value: "books_stationery_educational_items",
    label: "Books, Stationery & Educational Items",
    icon: "📖",
    subcategories: [
      { value: "scientific_books", label: "Scientific books" },
      { value: "textbooks", label: "Textbooks" },
      { value: "school_engineering_supplies", label: "School / engineering supplies" },
    ],
  },
  {
    value: "digital_assets_ready_software",
    label: "Digital Assets & Ready Software",
    icon: "💻",
    subcategories: [
      { value: "design_templates", label: "Design templates" },
      { value: "licensed_software_scripts", label: "Licensed software scripts" },
    ],
  },
  {
    value: "sports_fitness_equipment",
    label: "Sports & Fitness Equipment",
    icon: "⚽",
    subcategories: [
      { value: "sports_fitness_equipment", label: "Sports & fitness equipment" },
    ],
  },
  {
    value: "hand_tools_workshop_equipment",
    label: "Hand Tools & Workshop Equipment",
    icon: "🔨",
    subcategories: [
      { value: "hand_tools_workshop_equipment", label: "Hand tools & workshop equipment" },
    ],
  },
  {
    value: "crafts_hobbies_educational_toys",
    label: "Crafts, Hobbies & Educational Toys",
    icon: "🧸",
    subcategories: [
      { value: "crafts_hobbies_educational_toys", label: "Crafts, hobbies & educational toys" },
    ],
  },
  {
    value: "lawful_pet_supplies",
    label: "Lawful Pet Supplies",
    icon: "🐾",
    subcategories: [
      { value: "lawful_pet_supplies", label: "Lawful pet supplies" },
    ],
  },
];

/** Flat lookup helpers used by the compliance layer & API routes */
export function findCategory(list: CascadingCategory[], categoryValue: string) {
  return list.find((c) => c.value === categoryValue);
}

export function findSubcategory(list: CascadingCategory[], categoryValue: string, subcategoryValue: string) {
  const category = findCategory(list, categoryValue);
  return category?.subcategories.find((s) => s.value === subcategoryValue);
}

/** Builds the display "title" of a listing from its category/subcategory selection.
 *  This is the ONLY place a listing title is generated — there is no free-text title field. */
export function buildListingTitle(list: CascadingCategory[], categoryValue: string, subcategoryValue: string): string | null {
  const category = findCategory(list, categoryValue);
  const subcategory = findSubcategory(list, categoryValue, subcategoryValue);
  if (!category || !subcategory) return null;
  return `${category.label} — ${subcategory.label}`;
}

export const SELLER_LEVELS = [
  { level: "new", label: "New Member", color: "bg-gray-100 text-gray-700", minTasks: 0 },
  { level: "rising", label: "⭐ Rising", color: "bg-blue-100 text-blue-700", minTasks: 5 },
  { level: "trusted", label: "🔵 Trusted", color: "bg-green-100 text-green-700", minTasks: 20 },
  { level: "top", label: "🏆 Top Rated", color: "bg-amber-100 text-amber-700", minTasks: 50 },
];

export const TASK_STATUS_STEPS = [
  "Posted", "Applied", "Accepted", "In Progress", "Completed", "Reviewed"
];
