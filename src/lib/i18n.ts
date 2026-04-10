export type Lang = 'en' | 'bn'

const translations: Record<string, Record<Lang, string>> = {
  'careroute': { en: 'CareRoute Agent', bn: 'কেয়াররুট এজেন্ট' },
  'dhakasafe': { en: 'DhakaSafe', bn: 'ঢাকাসেফ' },
  'find_route': { en: '🤖 Find Safe Route', bn: '🤖 নিরাপদ রুট খুঁজুন' },
  'origin': { en: 'Starting point', bn: 'আপনার অবস্থান' },
  'destination': { en: 'Destination', bn: 'গন্তব্য' },
  'guardian': { en: 'Guardian Setup', bn: 'অভিভাবক সেটআপ' },
  'sos': { en: 'SOS — Hold 3 Seconds', bn: 'SOS — ৩ সেকেন্ড ধরুন' },
  'arrived': { en: "I've Arrived Safely", bn: 'নিরাপদে পৌঁছেছি' },
  'arrived_title': { en: 'You arrived safely!', bn: 'নিরাপদে পৌঁছেছেন!' },
  'new_trip': { en: 'Start New Trip', bn: 'নতুন যাত্রা শুরু' },
  'flood_risk': { en: 'Flood Risk', bn: 'বন্যার ঝুঁকি' },
  'air_quality': { en: 'Air Quality', bn: 'বায়ু মান' },
  'weather': { en: 'Weather', bn: 'আবহাওয়া' },
  'community': { en: 'Community Reports', bn: 'কমিউনিটি রিপোর্ট' },
  'emergency': { en: 'Emergency Guide', bn: 'জরুরি গাইড' },
  'ai_brief': { en: 'AI Safety Brief', bn: 'AI নিরাপত্তা ব্রিফ' },
}

export const t = (key: string, lang: Lang): string => {
  return translations[key]?.[lang] || key
}
