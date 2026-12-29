/*
 * Built-in content. The site shows this straight away, then replaces it
 * with whatever is saved in Supabase through the admin panel.
 * If Supabase is ever unreachable, visitors still see this version.
 */
window.NOVELTY_DEFAULTS = {
  settings: {
    hero: {
      badge: "Authorised Ola Electric Dealer",
      pre_title: "Go electric with",
      brand_1: "NOVELTY",
      brand_2: "OLA",
      sub_line: "Punjab's Ola Electric dealer · 17 outlets · 11 cities",
      lead: "Your new Ola is waiting at Novelty Ola. Walk into your nearest outlet for the best offers, easy EMI, a fair exchange on your old two-wheeler and a free test ride, with service handled by our own team after you ride home.",
      trust: ["17 outlets in 11 cities", "Free test ride", "Easy EMI", "Service under one roof"],
      cta_primary: "Get Best Offer →",
      cta_secondary: "Find your Novelty Ola outlet",
      tag_title: "Free test ride",
      tag_sub: "At all 17 Novelty Ola outlets",
      big_text: "",
      countdown_on: false,
      countdown_label: "",
      countdown_target: "2027-01-01T00:00:00+05:30",
      countdown_done: "",
      popup_title: "Get the best offer on your new Ola",
      popup_sub: "Share your details and our team will call you with the best price, EMI and exchange offer.",
      popup_auto_open: true,
      popup_delay_seconds: 2.5,
      popup_repeat_minutes: 2
    },
    business: {
      phone_display: "+91 76650 04458",
      phone: "917665004458",
      whatsapp: "919876504546",
      address: "Batala Road, Opposite Bank of India, Vijay Nagar, Opposite Pillar No. 20, Amritsar, Punjab 143001",
      hours: "10:00 AM – 7:00 PM",
      outlet_numbers: "Jalandhar: 76650 04436\nAll other outlets: 76650 04458",
      outlets_count: "17",
      cities_count: "11",
      about_title: "A name Punjab already trusts, now electric.",
      about_p1: "Novelty Group has sold and serviced vehicles across Punjab for years through Novelty Tata, Novelty Hyundai, Novelty Mahindra and our TVS and Ather two-wheeler outlets.",
      about_p2: "Novelty Ola brings that same team and that same after-sales care to Ola Electric. Walk in for a test ride, get finance and insurance done at the counter, and ride home the same week.",
      models_note: "Starting prices are ex-showroom. Monthly EMI amounts are indicative and depend on the finance scheme, down payment and tenure. Prices, offers and EMI are subject to change, so ask us for today's on-road price."
    },
    integrations: {
      google_script_url: "https://script.google.com/macros/s/AKfycbwlc95V4DsDLvJzQarfW_qpt-UPcuy61Hm5PESaZnJnOB_tr20HwR48snmxBgY_41yQ1A/exec"
    },
    seo: {
      title: "Novelty Ola",
      description: "Novelty Ola — authorised Ola Electric dealer in Punjab. Ola S1 scooters and Roadster motorcycles, test rides, finance and service across 17 outlets in 11 cities."
    }
  },
  models: [
    { name: "S1 Pro+",     type: "scooter", is_gen3: true,  tagline: "Our most powerful scooter yet",      emi: "2,870", price: "1,49,999", image_url: "https://cdn.olaelectric.com/sites/evdp/pages/gen3/s1_pro_plus_scooter_image.webp", fallback_url: "/assets/models/s1-pro-plus.jpg",     show_in_hero: true },
    { name: "S1 Pro",      type: "scooter", is_gen3: true,  tagline: "Pure Power. Peak Performance",       emi: "2,237", price: "1,34,999", image_url: "https://cdn.olaelectric.com/sites/evdp/pages/gen3/s1_pro_normal_scooter_image.webp", fallback_url: "/assets/models/s1-pro.jpg",          show_in_hero: true },
    { name: "S1 X+",       type: "scooter", is_gen3: true,  tagline: "Scooter for every Indian",           emi: "1,831", price: "1,21,999", image_url: "https://cdn.olaelectric.com/sites/evdp/pages/gen3/s1_x_plus_gen3_product_web_image_v2.webp", fallback_url: "/assets/models/s1-x-plus.jpg",       show_in_hero: true },
    { name: "S1 X",        type: "scooter", is_gen3: true,  tagline: "Upgrade to electric with style",     emi: "1,584", price: "86,999",   image_url: "https://cdn.olaelectric.com/sites/evdp/pages/gen3/s1_x_gen3_product_web_image_v2.webp", fallback_url: "/assets/models/s1-x.jpg",            show_in_hero: true },
    { name: "S1 Z",        type: "scooter", is_gen3: false, tagline: "Zyada in every aspect",              emi: "",      price: "79,999",   image_url: "https://cdn.olaelectric.com/sites/evdp/pages/s1z/s1_z_product_scooter_image_03_v3.webp", fallback_url: "/assets/models/s1-z.jpg",            show_in_hero: true },
    { name: "Roadster X",  type: "bike",    is_gen3: false, tagline: "Upgrade to electric with style",     emi: "",      price: "95,280",   image_url: "https://cdn.olaelectric.com/sites/evdp/pages/roadster-x/blue_theme/mrx_product_image_01.webp", fallback_url: "/assets/models/roadster-x.jpg",      show_in_hero: true },
    { name: "Roadster X+", type: "bike",    is_gen3: false, tagline: "India's ultimate electric upgrade",  emi: "",      price: "1,23,999", image_url: "https://cdn.olaelectric.com/sites/evdp/pages/roadster-x/blue_theme/mrx_product_image_02.webp", fallback_url: "/assets/models/roadster-x-plus.jpg", show_in_hero: false }
  ],
  offers: [
    { title: "Ola S1 X – Ride Electric This Winter", image_url: "/assets/offers/winter-s1x.jpg", model: "S1 X" },
    { title: "Ride Smarter This Winter – Ola Electric App", image_url: "/assets/offers/winter-app.jpg", model: "" },
    { title: "Ola S1 – Make Every Ride a Winter Escape", image_url: "/assets/offers/s1-winter-escape.jpg", model: "" },
    { title: "Start the Ola Experience with Zyada", image_url: "/assets/offers/zyada.jpg", model: "S1 Z" }
  ],
  /* Variants: label, battery (kWh) and effective ex-showroom price (column E of the Price List).
     The live sheet replaces these automatically once the Google Script is updated. */
  variants: {
    "s1 pro+":     [{ label: "4 kWh", kwh: 4, price: 149999 }, { label: "5.2 kWh", kwh: 5.2, price: 179999 }],
    "s1 pro":      [{ label: "3 kWh", kwh: 3, price: 134999 }, { label: "4 kWh", kwh: 4, price: 148999 }],
    "s1 x+":       [{ label: "4 kWh", kwh: 4, price: 121999 }, { label: "5.2 kWh", kwh: 5.2, price: 163999 }],
    "s1 x":        [{ label: "2 kWh", kwh: 2, price: 86999 }, { label: "3 kWh", kwh: 3, price: 102999 }, { label: "4 kWh", kwh: 4, price: 117999 }],
    "s1 z":        [{ label: "3.1 kWh", kwh: 3.1, price: 79999 }, { label: "5.1 kWh", kwh: 5.1, price: 0 }],
    "roadster x":  [{ label: "2.5 kWh", kwh: 2.5, price: 95280 }, { label: "3.5 kWh", kwh: 3.5, price: 114999 }, { label: "4.5 kWh", kwh: 4.5, price: 120999 }],
    "roadster x+": [{ label: "4.5 kWh", kwh: 4.5, price: 123999 }]
  },
  /* About each model: summary and key features, as published by Ola Electric (olaelectric.com) */
  about: {
    "s1 pro+": {
      intro: "Ola's flagship scooter. A 13 kW mid-drive motor takes you from 0 to 40 km/h in as little as 2.1 seconds, with up to 320 km of certified range on the 5.2 kWh battery.",
      stats: [["320", "km", "Range up to (IDC)"], ["130", "km/h", "Top speed"], ["2.1", "sec", "0–40 km/h"], ["13", "kW", "Peak power"]],
      features: [
        ["motor", "Mid-drive IPM motor", "13 kW peak power for instant, smooth pickup."],
        ["brake", "ABS with dual disc brakes", "Disc brakes at the front and rear, with ABS."],
        ["display", "7-inch touchscreen", "A large touch-screen instrument cluster."],
        ["modes", "4 ride modes", "Hyper, Sports, Normal and Eco."],
        ["key", "Digital key", "Keyless start, no physical key needed."],
        ["boot", "34 L boot space", "Room for a helmet and your daily bag."],
        ["shield", "Warranty", "3 years / 40,000 km, extendable to 8 years / 70,000 km."]
      ]
    },
    "s1 pro": {
      intro: "Pure power and peak performance. An 11 kW mid-drive motor, up to 242 km of certified range and 125 km/h top speed, with the premium S1 Pro features.",
      stats: [["242", "km", "Range up to (IDC)"], ["125", "km/h", "Top speed"], ["2.7", "sec", "0–40 km/h"], ["11", "kW", "Peak power"]],
      features: [
        ["motor", "Mid-drive IPM motor", "11 kW peak power."],
        ["brake", "Disc brakes front & rear", "With combined braking (CBS)."],
        ["display", "7-inch touchscreen", "A large touch-screen instrument cluster."],
        ["modes", "4 ride modes", "Hyper, Sports, Normal and Eco."],
        ["key", "Digital key", "Keyless start."],
        ["boot", "34 L boot space", "Room for a helmet and your daily bag."],
        ["shield", "Warranty", "3 years / 40,000 km, extendable to 8 years / 70,000 km."]
      ]
    },
    "s1 x+": {
      intro: "The scooter for every Indian, with more power. An 11 kW motor, 125 km/h top speed and up to 320 km of certified range with the 5.2 kWh 4680 Bharat Cell battery.",
      stats: [["320", "km", "Range up to (IDC)"], ["125", "km/h", "Top speed"], ["11", "kW", "Peak power"], ["5.2", "kWh", "Biggest battery"]],
      features: [
        ["battery", "4680 Bharat Cell", "Ola's own cell in the 5.2 kWh battery."],
        ["motor", "Mid-drive motor", "11 kW peak, with integrated MCU and chain drive."],
        ["brake", "Brake-by-wire", "Front disc brake with patented brake-by-wire sensors."],
        ["display", "4.3-inch colour display", "Clear colour LCD instrument cluster."],
        ["app", "MoveOS 5", "Emergency SOS, Smart Park, smartwatch app and more."],
        ["colours", "10 colours", "Glossy and matte finishes."],
        ["shield", "Warranty", "Scooter warranty of 3 years / 40,000 km."]
      ]
    },
    "s1 x": {
      intro: "Upgrade to electric with style. Choose from 2, 3 or 4 kWh batteries for up to 242 km of certified range, with a 7 kW mid-drive motor and up to 123 km/h top speed.",
      stats: [["242", "km", "Range up to (IDC)"], ["123", "km/h", "Top speed"], ["7", "kW", "Peak power"], ["3", "", "Battery choices"]],
      features: [
        ["battery", "3 battery sizes", "2 kWh, 3 kWh or 4 kWh to match how far you ride."],
        ["motor", "Mid-drive motor", "7 kW peak, with integrated MCU and chain drive."],
        ["brake", "Front disc with CBS", "Combined braking for confident stops."],
        ["display", "4.3-inch colour display", "Clear colour LCD instrument cluster."],
        ["app", "MoveOS 5", "Emergency SOS, Smart Park, smartwatch app and more."],
        ["colours", "10 colours", "Glossy and matte finishes."],
        ["shield", "Warranty", "Scooter warranty of 3 years / 40,000 km."]
      ]
    },
    "s1 z": {
      intro: "Zyada in every aspect. Powered by Ola's LFP Bharat Cell made in India, with up to 301 km of certified range on the 5.1 kWh battery and the smart features of MoveOS 5.",
      stats: [["301", "km", "Range up to (IDC)"], ["70", "km/h", "Top speed"], ["4", "kW", "Peak power"], ["15+", "yrs", "Battery life (claimed)"]],
      features: [
        ["battery", "LFP Bharat Cell", "Made at Ola's Gigafactory in India; works from -30°C to +70°C."],
        ["motor", "Mid-drive IPM motor", "4 kW peak, with aluminium winding."],
        ["cruise", "Cruise control", "Hold your speed on open roads."],
        ["gps", "Live location & fencing", "Live GPS location, geo-fencing and time-fencing."],
        ["ota", "OTA updates", "New features arrive over the air."],
        ["park", "Easy Park & predictive maintenance", "Smart helpers from MoveOS 5."],
        ["shield", "Warranty", "3 years / 40,000 km, extendable to 8 years / 70,000 km."]
      ]
    },
    "roadster x": {
      intro: "Electric motorcycling made easy. A 7 kW mid-drive motor, 118 km/h top speed and up to 252 km of certified range, with brake-by-wire and smart app features.",
      stats: [["252", "km", "Range up to (IDC)"], ["118", "km/h", "Top speed"], ["3.1", "sec", "0–40 km/h"], ["7", "kW", "Peak power"]],
      features: [
        ["motor", "Mid-drive motor", "7 kW peak, with ram-air cooling."],
        ["brake", "Brake-by-wire with regen", "Regenerative braking puts energy back in the battery."],
        ["modes", "3 ride modes", "Sport, Normal and Eco."],
        ["cruise", "One-touch cruise control", "Plus built-in parking assist."],
        ["gps", "Geo & time-fencing", "Control where and when your bike can be used, from the app."],
        ["charge", "Removable charger", "Plugs into a regular 5A socket at home."],
        ["shield", "Battery warranty", "3 years / 50,000 km."]
      ]
    },
    "roadster x+": {
      intro: "More power, more range. An 11 kW mid-drive motor, 125 km/h top speed and 0–40 km/h in 2.7 seconds, with a front disc brake and brake-by-wire.",
      stats: [["252", "km", "Range (IDC), 4.5 kWh"], ["125", "km/h", "Top speed"], ["2.7", "sec", "0–40 km/h"], ["11", "kW", "Peak power"]],
      features: [
        ["motor", "Mid-drive motor", "11 kW peak, with ram-air cooling."],
        ["brake", "Front disc + brake-by-wire", "With regenerative braking."],
        ["modes", "3 ride modes", "Sport, Normal and Eco."],
        ["cruise", "One-touch cruise control", "Plus built-in parking assist."],
        ["ota", "OTA upgrades", "Updates over the air, no service visit needed."],
        ["gps", "Geo & time-fencing", "Plus vacation mode to protect battery health."],
        ["shield", "Battery warranty", "3 years / 50,000 km."]
      ]
    }
  },
  /* Specifications as published by Ola Electric (olaelectric.com), by model and battery size */
  specs: {
    "s1 pro+|4":     { range: "242 km", speed: "128 km/h", power: "13 kW", accel: "2.3 sec", charge: "4 hrs 50 mins" },
    "s1 pro+|5.2":   { range: "320 km", speed: "130 km/h", power: "13 kW", accel: "2.1 sec", charge: "4 hrs 30 mins" },
    "s1 pro|3":      { range: "176 km" },
    "s1 pro|4":      { range: "242 km", speed: "125 km/h", power: "11 kW", accel: "2.7 sec", charge: "4 hrs 50 mins" },
    "s1 x+|4":       { range: "242 km", speed: "125 km/h", power: "11 kW" },
    "s1 x+|5.2":     { range: "320 km", speed: "125 km/h", power: "11 kW" },
    "s1 x|2":        { range: "108 km", speed: "101 km/h", power: "7 kW" },
    "s1 x|3":        { range: "176 km", speed: "115 km/h", power: "7 kW" },
    "s1 x|4":        { range: "242 km", speed: "123 km/h", power: "7 kW" },
    "s1 z|3.1":      { range: "179 km", speed: "70 km/h", power: "4 kW", accel: "4.6 sec" },
    "s1 z|5.1":      { range: "301 km", speed: "70 km/h", power: "4 kW", accel: "4.9 sec" },
    "roadster x|4.5":  { range: "252 km", speed: "118 km/h", power: "7 kW", accel: "3.1 sec", charge: "5.9 hrs" },
    "roadster x+|4.5": { range: "252 km", speed: "125 km/h", power: "11 kW", accel: "2.7 sec", charge: "5.9 hrs" }
  },
  outlets: [
    { city: "Amritsar",   area: "Flagship showroom · Batala Road, Vijay Nagar", address: "Batala Road, Opposite Bank of India, Vijay Nagar, Opposite Pillar No. 20, Amritsar, Punjab 143001", phone: "7665004458", is_flagship: true },
    { city: "Jalandhar",  area: "", phone: "7665004436" },
    { city: "Ludhiana",   area: "", phone: "7665004458" },
    { city: "Batala",     area: "", phone: "7665004458" },
    { city: "Tarn Taran", area: "", phone: "7665004458" },
    { city: "Hoshiarpur", area: "", phone: "7665004458" },
    { city: "Kapurthala", area: "", phone: "7665004458" },
    { city: "Moga",       area: "", phone: "7665004458" },
    { city: "Khanna",     area: "", phone: "7665004458" },
    { city: "Jagraon",    area: "", phone: "7665004458" },
    { city: "Samrala",    area: "", phone: "7665004458" }
  ],
  faqs: [
    { question: "Can I charge an Ola at home?", answer: "Yes. Ola scooters and motorcycles charge from a regular home socket with the charger provided. Most riders charge overnight, the same way they charge a phone." },
    { question: "How much does it cost to run an Ola?", answer: "Usually a fraction of petrol. Use the savings calculator above with your own daily distance and electricity rate for an estimate." },
    { question: "Do you offer finance and EMI?", answer: "Yes. We arrange finance with leading banks and NBFCs at the showroom. Bring your Aadhaar, PAN and address proof and we'll handle the rest." },
    { question: "Can I exchange my petrol scooter?", answer: "Yes. Bring your old two-wheeler to any Novelty Ola outlet. We'll value it on the spot and adjust it against your new Ola." },
    { question: "What about the warranty on the battery?", answer: "Battery and vehicle warranty depends on the model and variant you choose. Our team will walk you through the exact coverage before you book." },
    { question: "Where do I get my Ola serviced?", answer: "Novelty Ola handles periodic service, software updates and repairs. Book a service through the form below or call us." }
  ],
  services: [
    { title: "Free test rides", description: "Ride any model at the showroom before you decide.", icon: "testride" },
    { title: "Easy finance & EMI", description: "Low down payment options with leading banks and NBFCs, with paperwork done at the counter.", icon: "finance" },
    { title: "Exchange your old two-wheeler", description: "Fair value for your petrol scooter or bike, adjusted against your new Ola.", icon: "exchange" },
    { title: "Insurance", description: "New policies at delivery and hassle-free renewals every year.", icon: "insurance" },
    { title: "Service & repairs", description: "Periodic service, software updates and battery health checks by trained technicians.", icon: "service" },
    { title: "Home charging setup", description: "We explain charging, the Ola app and every riding mode on delivery day.", icon: "charging" }
  ]
};

/* Line icons for the Services section (also used in the admin panel) */
window.NOVELTY_ICONS = {
  testride:  '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M9 17h6l-3-7h4"/>',
  finance:   '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/>',
  exchange:  '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2"/><path d="M20 4v5h-5M4 20v-5h5"/>',
  insurance: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  service:   '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z"/>',
  charging:  '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  offer:     '<path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  star:      '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'
};
