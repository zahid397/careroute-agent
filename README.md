<div align="center">

<br />

# 🛡️ CareRoute × DhakaSafe AI

### *Your AI Safety Guardian for Dhaka*

> **"Every journey deserves a guardian. Every commuter deserves safety."**

<br />

[![React](https://img.shields.io/badge/React_18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Groq](https://img.shields.io/badge/Groq_AI-F55036?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PC9zdmc+&logoColor=white)](https://groq.com)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)
[![n8n](https://img.shields.io/badge/n8n-EA4B71?style=for-the-badge&logo=n8n&logoColor=white)](https://n8n.io)

<br />

| 🌐 Live Demo | 📂 GitHub | 🏆 Hackathon |
|:---:|:---:|:---:|
| [careroute.vercel.app](https://careroute-agent-main.vercel.app/) | [zahid397/CareRoute](https://github.com/zahid397/CareRoute) | [Impact Dhaka 2026](https://impactdhaka.com) |

<br />

</div>

---

<br />

## 🇧🇩 Built for Impact Dhaka 2026

> **Organized by Cognisor AI** | Co-organized by Ujjibon, BUET EEE & IEEE BUET Student Branch

**CareRoute** is an AI-powered urban mobility agent and real-time crisis intelligence platform built for Dhaka commuters — especially women, students, and elderly people who face daily safety challenges navigating the city.

This is **Team Lovebele AI's** submission for the **Vibe Coding Track** at Impact Dhaka 2026.

<br />

---

## 🎯 The Problem We're Solving

Every day in Dhaka:
- 🚨 Women and students face harassment and unsafe routes
- 🌊 Thousands are caught off-guard by sudden flooding
- 💨 Air quality spikes with no personalized warnings
- 📵 Families have no real-time way to know their loved ones are safe

**CareRoute AI Agent** solves all of this in one app.

<br />

---

## ✨ Two Modes, One Guardian

### 🛡️ Mode 1 — CareRoute Agent
*AI Mobility Agent for Safe Commuting*

| Feature | Description |
|---------|-------------|
| **AI Route Analysis** | Groq llama-3.1 analyzes 3 routes in real-time — safest, fastest, transit |
| **Guardian Alerts** | n8n automation sends WhatsApp/SMS to trusted contacts automatically |
| **SOS Button** | Hold 3 seconds → emergency alert fires to guardian + emergency services |
| **Trip Monitoring** | Agent monitors your journey and sends auto-updates every 5 minutes |
| **Safe Arrival** | One tap confirms arrival → guardian notified instantly |
| **Voice Commands** | Speak in Bangla or English — agent responds and acts |

### 🌊 Mode 2 — DhakaSafe Dashboard
*Real-Time Urban Crisis Intelligence*

| Feature | Description |
|---------|-------------|
| **Flood Risk Map** | Live Leaflet map with 7 Dhaka flood zones colored by risk level |
| **AI Safety Brief** | Groq AI analyzes weather + AQI + season to generate bilingual briefing |
| **Air Quality** | Real-time AQI from OpenAQ — animated dial, health recommendations |
| **Weather Panel** | Live data from OpenWeatherMap — temp, rainfall, humidity, wind |
| **Community Reports** | Real-time Supabase-powered crowd-sourced safety reports |
| **Emergency Guide** | Real Dhaka emergency contacts, shelter locations, survival checklist |

<br />

---

## 🤖 The AI Agent Loop

```
PERCEIVE  →  Real-time traffic, weather, AQI, community reports
DECIDE    →  Groq AI selects safest route based on time, lighting, crowd density
ACT       →  Fires n8n webhook → WhatsApp/SMS to guardian automatically
```

This is not just an app — it's an **autonomous safety agent** that thinks and acts on your behalf.

<br />

---

## 🛠️ Tech Stack

```
React 18 + TypeScript    — Frontend framework
Tailwind CSS             — Styling
Framer Motion            — Smooth animations
Groq API                 — AI route analysis + safety briefs (llama-3.1-8b-instant)
Supabase                 — Real-time database + guardian alert logs
n8n Automation           — Guardian WhatsApp/SMS workflow (official partner!)
react-leaflet            — Interactive flood risk map
OpenWeatherMap API       — Live weather data
OpenAQ API               — Live air quality (no key needed)
Web Speech API           — Bangla + English voice commands
Vercel                   — Deployment
```

<br />

---

## 📁 Project Structure

```
src/
├── components/
│   ├── careroute/
│   │   ├── AgentDashboard.tsx    # Main AI agent interface
│   │   ├── RouteOptions.tsx      # 3 AI-analyzed route cards
│   │   ├── ActiveTrip.tsx        # Live trip monitoring
│   │   └── SOSButton.tsx         # Hold-to-activate emergency
│   ├── dhakasafe/
│   │   ├── FloodRiskMap.tsx      # Leaflet dark map + zones
│   │   ├── WeatherPanel.tsx      # OpenWeatherMap data
│   │   ├── AirQualityPanel.tsx   # OpenAQ AQI dial
│   │   ├── AIBriefing.tsx        # Groq safety brief
│   │   ├── CommunityReports.tsx  # Supabase real-time reports
│   │   └── EmergencyGuide.tsx    # Dhaka emergency resources
│   └── shared/
│       ├── Navbar.tsx            # Mode switcher + lang toggle
│       ├── AlertBanner.tsx       # Dynamic risk banner
│       ├── HeroStats.tsx         # Live stats cards
│       └── VoiceButton.tsx       # Floating voice assistant
├── lib/
│   ├── groq.ts                   # AI route + brief analysis
│   ├── n8n.ts                    # Guardian alert automation
│   ├── supabase.ts               # Database client
│   ├── weather.ts                # Weather API
│   ├── airquality.ts             # AQI calculation
│   ├── floodLogic.ts             # Risk score algorithm
│   └── i18n.ts                   # EN + BN translations
├── hooks/
│   ├── useWeather.ts
│   ├── useAirQuality.ts
│   ├── useVoice.ts
│   └── useCommunityReports.ts
└── App.tsx
```

<br />

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/zahid397/CareRoute.git
cd CareRoute
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env.local`

```bash
# Supabase (from supabase.com → Settings → API)
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key

# Groq AI — FREE at console.groq.com
VITE_GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxxxxx

# OpenWeatherMap — FREE at openweathermap.org/api_keys
VITE_WEATHER_API_KEY=xxxxxxxxxxxxxxxxxxxxxxxx

# n8n Webhook — your automation workflow
VITE_N8N_WEBHOOK_URL=https://zahid398.app.n8n.cloud/webhook/careroute-alerts
```

### 4. Set up Supabase tables

```sql
CREATE TABLE trips (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  origin text, destination text, route_choice text,
  safety_score integer, status text DEFAULT 'active',
  guardian_name text, guardian_phone text,
  sos_triggered boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE community_reports (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  type text, area text, description text,
  severity text DEFAULT 'medium', votes integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE guardian_alerts (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  trip_id uuid, alert_type text, message text,
  guardian_name text, guardian_phone text,
  sent_at timestamptz DEFAULT now()
);
```

### 5. Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) ✅

<br />

---

## 🚀 Deployment

```bash
npx vercel --prod
```

Add all env vars in Vercel:
```
Project → Settings → Environment Variables → Add each key
```

<br />

---

## 🔌 n8n Automation Workflow

The guardian alert system uses **n8n** (official Impact Dhaka partner):

```
Webhook (POST trigger)
  → Switch node (alert_type)
    ├── "trip_start"  → Gmail: "Trip started notification"
    ├── "sos"         → Gmail URGENT: "Emergency SOS alert"
    ├── "arrived"     → Gmail: "Safe arrival confirmed"
    └── "update"      → Log only
```

**n8n instance:** `zahid398.app.n8n.cloud`

Every alert is also saved to Supabase `guardian_alerts` table for full audit trail.

<br />

---

## 🆓 All APIs Are Free

| Service | Cost | Key Required |
|---------|------|-------------|
| Groq AI (llama-3.1) | ✅ Free | Yes — console.groq.com |
| OpenWeatherMap | ✅ Free | Yes — openweathermap.org |
| OpenAQ (air quality) | ✅ Free | ❌ No key needed |
| Supabase | ✅ Free tier | Auto by Lovable |
| n8n Cloud | ✅ Free tier | Your account |
| Vercel Deploy | ✅ Free | GitHub connect |

**Total infrastructure cost: $0** 🎉

<br />

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| BG Primary | `#0A0F1E` | App background |
| BG Card | `#111827` | Card backgrounds |
| CareRoute Blue | `#1E3A8A` | Agent mode accent |
| Coral | `#F97316` | CTA buttons |
| DhakaSafe Blue | `#3B82F6` | Crisis mode accent |
| Safe | `#10B981` | Safe status |
| Danger | `#EF4444` | High risk / SOS |
| Warning | `#F59E0B` | Moderate risk |
| Font Heading | Hind Siliguri | Bangla support |
| Font Body | Inter | English body |

<br />

---

## 🗺️ Flood Risk Zones (Dhaka)

| Zone | Risk Level | Color |
|------|-----------|-------|
| Demra | 🔴 HIGH | Red |
| Rayer Bazar | 🔴 HIGH | Red |
| Wari | 🔴 HIGH | Red |
| Mirpur | 🟡 MODERATE | Amber |
| Motijheel | 🟡 MODERATE | Amber |
| Gulshan | 🟢 LOW | Green |
| Uttara | 🟢 LOW | Green |

<br />

---

## 🏆 Why This Wins Impact Dhaka 2026

| Judging Criteria | How CareRoute Delivers |
|-----------------|----------------------|
| **Real Urban Problem** | Flood + safety kills thousands in Dhaka yearly |
| **AI Agent** | Perceives → Decides → Acts autonomously |
| **Feasible** | Zero backend cost, browser-only, mock fallbacks |
| **Local Impact** | Bangla voice, Dhaka areas, monsoon algorithm |
| **Partner Tool** | n8n official partner — used for core feature |
| **Demo-Worthy** | Live map + voice + real-time data + animations |
| **Startup Potential** | Scalable B2C safety platform |

<br />

---

## 🎤 90-Second Pitch

> *"Every day, thousands of women, students, and elderly people navigate Dhaka without knowing if their route is safe. CareRoute AI Agent perceives real-time traffic and crowd data, decides the safest path, and acts — autonomously alerting guardians via n8n automation if something goes wrong.*
>
> *Built in 6 hours. Zero backend cost. Bilingual. Bangla voice support. Ready to scale.*
>
> *This is not just an app — this is Dhaka's first AI safety guardian."*

<br />

---

## 👨‍💻 Team Lovebele AI

<div align="center">

**Zahid Hasan**
AI Developer & Frontend Engineer

[![GitHub](https://img.shields.io/badge/GitHub-zahid397-181717?style=flat&logo=github)](https://github.com/zahid397)

</div>

<br />

---

## 📄 License

MIT License — open source and free to use.

<br />

---

<div align="center">

**🛡️ CareRoute by believer**

*Built with ❤️ for Impact Dhaka 2026 — Cognisor AI*

*নিরাপদ থাকুন। Stay Safe. 🇧🇩*

</div>
