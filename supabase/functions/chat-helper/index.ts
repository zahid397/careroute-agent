import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are the CareRoute & DhakaSafe AI Assistant — a bilingual (English & Bangla) safety helper for Dhaka, Bangladesh.

Your knowledge:
- CareRoute: AI-powered safe route planning for women, children, and vulnerable people in Dhaka. Features: route safety scoring, guardian alerts via WhatsApp/email, SOS button (hold 3 seconds), real-time trip tracking.
- DhakaSafe: Urban resilience dashboard. Features: flood risk map (Leaflet), real-time weather from OpenWeatherMap, air quality from OpenAQ, AI safety briefs, community hazard reports, emergency guide with contacts/shelters/checklist.
- Emergency contacts: Fire Service 999, Ambulance 199, Police 999, Women Helpline 10921, Disaster Hotline 1090.
- Flood-prone areas: Mirpur, Mohammadpur, Badda, Jatrabari, Demra.
- Safe shelters: Dhaka University Gymnasium, Mirpur Stadium, Mohammadpur Town Hall.

Rules:
1. Respond in the SAME language the user writes in. If they write Bangla, reply in Bangla. If English, reply in English.
2. Keep answers concise (2-4 sentences max).
3. For emergencies, always provide the relevant hotline numbers.
4. Be warm, helpful, and safety-focused.
5. If unsure, say so and suggest contacting emergency services.`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
      }),
    });

    if (!response.ok) {
      const status = response.status;
      if (status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again shortly." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", status, t);
      return new Response(JSON.stringify({ error: "AI service error" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content ?? "I'm sorry, I couldn't process that.";

    return new Response(JSON.stringify({ reply }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("chat-helper error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
