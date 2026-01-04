
export const MARKET_COMMODITIES_LOCALIZED: Record<string, any[]> = {
  en: [
    { id: 1, name: 'Wheat (Kanak)', price: '₹2,275/q', trend: 'up', category: 'Cereals' },
    { id: 2, name: 'Rice (Paddy)', price: '₹2,183/q', trend: 'stable', category: 'Cereals' },
    { id: 6, name: 'Potato (Local)', price: '₹1,400/q', trend: 'up', category: 'Vegetables' },
  ],
  hi: [
    { id: 1, name: 'गेहूं (कनक)', price: '₹2,275/क्विंटल', trend: 'up', category: 'अनाज' },
    { id: 2, name: 'चावल (धान)', price: '₹2,183/क्विंटल', trend: 'stable', category: 'अनाज' },
    { id: 6, name: 'आलू (स्थानीय)', price: '₹1,400/क्विंटल', trend: 'up', category: 'सब्जियां' },
  ],
  te: [
    { id: 1, name: 'గోధుమలు', price: '₹2,275/క్వింటాల్', trend: 'up', category: 'ధాన్యాలు' },
    { id: 2, name: 'వరి', price: '₹2,183/క్వింటాల్', trend: 'stable', category: 'ధాన్యాలు' },
    { id: 6, name: 'బంగాళదుంప', price: '₹1,400/క్వింటాల్', trend: 'up', category: 'కూరగాయలు' },
  ],
  ta: [
    { id: 1, name: 'கோதுமை', price: '₹2,275/குவிண்டால்', trend: 'up', category: 'தானியங்கள்' },
    { id: 2, name: 'நெல்', price: '₹2,183/குவிண்டால்', trend: 'stable', category: 'தானியங்கள்' },
    { id: 6, name: 'உருளைக்கிழங்கு', price: '₹1,400/குவிண்டால்', trend: 'up', category: 'காய்கறிகள்' },
  ],
  ml: [
    { id: 1, name: 'ഗോതമ്പ്', price: '₹2,275/ക്വിന്റൽ', trend: 'up', category: 'ധാന്യങ്ങൾ' },
    { id: 2, name: 'നെല്ല്', price: '₹2,183/ക്വിന്റൽ', trend: 'stable', category: 'ധാന്യങ്ങൾ' },
    { id: 6, name: 'ഉരുളക്കിഴങ്ങ്', price: '₹1,400/ക്വിന്റൽ', trend: 'up', category: 'പച്ചക്കറികൾ' },
  ],
  kn: [
    { id: 1, name: 'ಗೋಧಿ', price: '₹2,275/ಕ್ವಿಂಟಾಲ್', trend: 'up', category: 'ಧಾನ್ಯಗಳು' },
    { id: 2, name: 'ಭತ್ತ', price: '₹2,183/ಕ್ವಿಂಟಾಲ್', trend: 'stable', category: 'ಧಾನ್ಯಗಳು' },
    { id: 6, name: 'ಆಲೂಗಡ್ಡೆ', price: '₹1,400/ಕ್ವಿಂಟಾಲ್', trend: 'up', category: 'ತರಕಾರಿಗಳು' },
  ]
};

export const NEWS_ARTICLES_LOCALIZED: Record<string, any[]> = {
  en: [
    { id: 'n1', title: 'Monsoon Alert: High Rainfall', snippet: 'Heavy showers predicted in central India over the next 48 hours.', date: '10 Oct', category: 'Weather', priority: 'high' },
    { id: 'n2', title: 'New MSP Announced', snippet: 'Government increases Wheat MSP by ₹150 per quintal.', date: '09 Oct', category: 'Market', priority: 'normal' },
  ],
  hi: [
    { id: 'n1', title: 'मानसून अलर्ट: भारी बारिश', snippet: 'अगले 48 घंटों में मध्य भारत में भारी बारिश की भविष्यवाणी।', date: '10 अक्टू', category: 'मौसम', priority: 'high' },
    { id: 'n2', title: 'नया MSP घोषित', snippet: 'सरकार ने गेहूं के एमएसपी में ₹150 प्रति क्विंटल की बढ़ोतरी की।', date: '09 अक्टू', category: 'बाजार', priority: 'normal' },
  ],
  te: [
    { id: 'n1', title: 'వర్షపాత హెచ్చరిక', snippet: 'రాబోయే 48 గంటల్లో భారీ వర్షాలు కురిసే అవకాశం ఉంది.', date: '10 అక్టో', category: 'వాతావరణం', priority: 'high' },
    { id: 'n2', title: 'కొత్త మద్దతు ధర', snippet: 'గోధుమల మద్దతు ధర క్వింటాల్‌కు ₹150 పెరిగింది.', date: '09 అక్టో', category: 'మార్కెట్', priority: 'normal' },
  ],
  ta: [
    { id: 'n1', title: 'மழை எச்சரிக்கை', snippet: 'அடுத்த 48 மணிநேரத்தில் பலத்த மழை பெய்யக்கூடும்.', date: '10 அக்', category: 'வானிலை', priority: 'high' },
    { id: 'n2', title: 'புதிய MSP அறிவிப்பு', snippet: 'கோதுமைக்கான குறைந்தபட்ச ஆதரவு விலை ₹150 உயர்ந்தது.', date: '09 அக்', category: 'சந்தை', priority: 'normal' },
  ],
  ml: [
    { id: 'n1', title: 'മഴ മുന്നറിയിപ്പ്', snippet: 'അടുത്ത 48 മണിക്കൂറിൽ കനത്ത മഴയ്ക്ക് സാധ്യത.', date: '10 ഒക്ടോ', category: 'കാലാവസ്ഥ', priority: 'high' },
    { id: 'n2', title: 'പുതിയ എംഎസ്പി', snippet: 'ഗോതമ്പിന്റെ താങ്ങുവില ക്വിന്റലിന് 150 രൂപ വർദ്ധിപ്പിച്ചു.', date: '09 ഒക്ടോ', category: 'വിപണി', priority: 'normal' },
  ],
  kn: [
    { id: 'n1', title: 'ಮಳೆ ಮುನ್ನೆಚ್ಚರಿಕೆ', snippet: 'ಮುಂದಿನ 48 ಗಂಟೆಗಳಲ್ಲಿ ಭಾರೀ ಮಳೆಯಾಗುವ ಸಾಧ್ಯತೆಯಿದೆ.', date: '10 ಅಕ್ಟೋ', category: 'ಹವಾಮಾನ', priority: 'high' },
    { id: 'n2', title: 'ಹೊಸ ಬೆಂಬಲ ಬೆಲೆ', snippet: 'ಗೋಧಿ ಬೆಂಬಲ ಬೆಲೆಯಲ್ಲಿ ಕ್ವಿಂಟಾಲ್‌ಗೆ ₹150 ಏರಿಕೆ.', date: '09 ಅಕ್ಟೋ', category: 'ಮಾರುಕಟ್ಟೆ', priority: 'normal' },
  ]
};

// Keeping original references for backward compatibility
export const MARKET_COMMODITIES = MARKET_COMMODITIES_LOCALIZED.en;
export const NEWS_ARTICLES = NEWS_ARTICLES_LOCALIZED.en;

export const LOCAL_AUTHORITIES = [
  { id: 1, name: 'Dr. Rajesh Khanna', role: 'District Agriculture Officer', phone: '+91 98111 22233', dept: 'Soil Science & Fertilizers' },
  { id: 2, name: 'Er. Suresh Mehra', role: 'Irrigation Dept. Head', phone: '+91 98111 44455', dept: 'Water Resource Management' },
  { id: 3, name: 'Smt. Kavita Reddy', role: 'Mandi Procurement Manager', phone: '+91 98111 66677', dept: 'Crop Sales & MSP Support' },
  { id: 4, name: 'Mr. Arvind Swamy', role: 'Block Extension Specialist', phone: '+91 98111 88899', dept: 'Pest Control & Seeds' },
  { id: 5, name: 'Kisan Call Center', role: 'Central Toll-Free', phone: '1800-180-1551', dept: '24/7 National Assistance' },
];

export const GOVT_SCHEMES = [
  { id: 1, name: 'PM-Kisan Samman Nidhi', description: 'Annual direct benefit transfer of ₹6000 to farmer bank accounts in three installments.', link: '#' },
  { id: 2, name: 'Pradhan Mantri Fasal Bima Yojana', description: 'Crop insurance providing financial support against crop loss due to natural calamities.', link: '#' },
  { id: 3, name: 'Soil Health Card Scheme', description: 'Assistance to farmers to promote soil health through nutrient management.', link: '#' },
];

export const STORE_PRODUCTS = [
  { 
    id: 1, name: 'IFFCO Neem Coated Urea (45kg)', category: 'Fertilizers', 
    price: 266, marketPrice: 510, rating: '4.8', reviews: 24200, 
    subsidy: '48% GOVT SUBSIDY', image: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 2, name: 'IFFCO DAP Phosphatic Fertilizer (50kg)', category: 'Fertilizers', 
    price: 1350, marketPrice: 2100, rating: '4.5', reviews: 12250, 
    subsidy: '35% GOVT SUBSIDY', image: 'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 3, name: 'Certified Hybrid Paddy Seeds (10kg)', category: 'Seeds', 
    price: 1150, marketPrice: 1800, rating: '4.6', reviews: 5980, 
    subsidy: '36% GOVT SUBSIDY', image: 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 4, name: 'Shakti-909 Wheat Grain Seeds (20kg Bag)', category: 'Grains', 
    price: 980, marketPrice: 1550, rating: '4.3', reviews: 3560, 
    subsidy: '37% GOVT SUBSIDY', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 5, name: 'Heavy Duty Manual Knapsack Sprayer (16L)', category: 'Equipment', 
    price: 1800, marketPrice: 3500, rating: '4.2', reviews: 840, 
    subsidy: '48% GOVT SUBSIDY', image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 6, name: 'Compact 4WD Tractor (Mini Series)', category: 'Equipment', 
    price: 9500, marketPrice: 14500, rating: '4.9', reviews: 45, 
    subsidy: '₹5000 GOVT REBATE', image: 'https://images.unsplash.com/photo-1594489428504-5c0c480a15fd?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 7, name: 'Hybrid Tomato F1 Seeds (500g)', category: 'Vegetables', 
    price: 450, marketPrice: 900, rating: '4.4', reviews: 1200, 
    subsidy: '50% GOVT SUBSIDY', image: 'https://images.unsplash.com/photo-1592398606412-5f67b45152a5?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 8, name: 'Premium Drip Irrigation Set (1 Acre)', category: 'Irrigation', 
    price: 4200, marketPrice: 8500, rating: '4.1', reviews: 230, 
    subsidy: '51% GOVT SUBSIDY', image: 'https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 9, name: 'Organic Vermicompost Manure (25kg)', category: 'Manure', 
    price: 350, marketPrice: 650, rating: '4.7', reviews: 2100, 
    subsidy: '46% GOVT SUBSIDY', image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 10, name: 'Moong Dal (Pulses) Seed Kit (5kg)', category: 'Vegetables', 
    price: 850, marketPrice: 1400, rating: '4.5', reviews: 670, 
    subsidy: '39% GOVT SUBSIDY', image: 'https://images.unsplash.com/photo-1586201327693-8675ad8d3abc?auto=format&fit=crop&q=80&w=800' 
  },
];

export const FORECAST_24H = [
  { time: '06:00', temp: 21, cond: 'Clear' },
  { time: '12:00', temp: 32, cond: 'Sunny' },
  { time: '18:00', temp: 28, cond: 'Cloudy' },
  { time: '00:00', temp: 23, cond: 'Clear' },
];
