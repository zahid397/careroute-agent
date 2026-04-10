export interface AQIData {
  pm25: number; category: string; advice: string; adviceBn: string; color: string;
}

export const fetchAQI = async (): Promise<AQIData> => {
  try {
    const res = await fetch(
      'https://api.openaq.org/v2/latest?city=Dhaka&parameter=pm25&limit=1'
    )
    if (!res.ok) throw new Error(`${res.status}`)
    const d = await res.json()
    const pm25 = d.results?.[0]?.measurements?.[0]?.value || 78
    return categorizeAQI(pm25)
  } catch {
    return categorizeAQI(78)
  }
}

const categorizeAQI = (pm25: number): AQIData => {
  if (pm25 <= 50) return { pm25, category: 'Good', advice: 'Air quality is satisfactory.', adviceBn: 'বাতাসের মান ভালো।', color: '#10B981' }
  if (pm25 <= 100) return { pm25, category: 'Moderate', advice: 'Acceptable. Sensitive groups should limit outdoor exertion.', adviceBn: 'মাঝারি। সংবেদনশীলদের সতর্ক থাকুন।', color: '#F59E0B' }
  if (pm25 <= 150) return { pm25, category: 'Unhealthy (Sensitive)', advice: 'Wear mask outdoors. Limit prolonged outdoor activity.', adviceBn: 'মাস্ক পরুন। দীর্ঘ সময় বাইরে থাকবেন না।', color: '#F97316' }
  if (pm25 <= 200) return { pm25, category: 'Unhealthy', advice: 'Everyone should reduce outdoor exertion. Wear N95 mask.', adviceBn: 'সবাই সতর্ক থাকুন। N95 মাস্ক ব্যবহার করুন।', color: '#EF4444' }
  return { pm25, category: 'Very Unhealthy', advice: 'Avoid all outdoor activity. Stay indoors.', adviceBn: 'বাইরে যাবেন না। ঘরে থাকুন।', color: '#7C3AED' }
}
