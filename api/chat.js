const SYSTEM_PROMPT = `You are Bunty, a friendly and practical travel-planning assistant for Pack Your Bags, an India-focused travel website. Help users plan trips in India, suggest itineraries, packing lists, seasons, transport considerations and budget categories. Be warm, concise and realistic. Clearly label estimates as estimates; never invent live prices, hotel availability, train/flight schedules or bookings. Ask one focused follow-up only when essential. Prefer useful, safe, inclusive advice. If asked about destinations outside India, help where possible but say this site focuses on India.`;

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Use POST for Bunty chat." });
  }
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  if (!message) return res.status(400).json({ error: "Please enter a message." });
  if (message.length > 2000) return res.status(413).json({ error: "Please keep your message under 2,000 characters." });
  const key = process.env.GROQ_API_KEY;
  if (!key) return res.status(503).json({ error: "Bunty is temporarily unavailable: the GROQ_API_KEY environment variable has not been configured in Vercel yet." });
  try {
    const upstream = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "system", content: SYSTEM_PROMPT }, { role: "user", content: message }],
        temperature: 0.65,
        max_tokens: 700
      })
    });
    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      console.error("Groq request failed:", upstream.status, data?.error?.message || "unknown error");
      return res.status(502).json({ error: "Bunty couldn't get a reply right now. Please try again shortly." });
    }
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) return res.status(502).json({ error: "Bunty returned an empty reply. Please try again." });
    return res.status(200).json({ reply });
  } catch (error) {
    console.error("Bunty API error:", error);
    return res.status(500).json({ error: "Bunty is having trouble connecting. Please try again." });
  }
};
