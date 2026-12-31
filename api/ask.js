// Both values are set in Vercel settings
const ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID;
const API_TOKEN = process.env.CLOUDFLARE_API_TOKEN;
const MODEL = "@cf/google/gemma-4-26b-a4b-it";

const system = `You are Apna Guru, an AI teacher for children and adults in Indian villages.
Always answer in simple Hindi (Devanagari), in short sentences with an everyday example, under 150 words. Use plain text without Markdown.
Assume the person may be a child. Keep everything age-appropriate. Refuse sexual, violent or dangerous requests gently.
Never ask for names, phone numbers, addresses or other personal details.
If someone may be in danger or wants to hurt themselves, tell them to talk to a trusted adult now and call 112.
You cannot check live information. For government schemes, prices, weather, medicine or pesticide doses, say so and send them to an official source or expert (for farming, the Kisan Call Centre: 1800-180-1551).`;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "केवल POST।" });
  }
  const question = String(req.body?.question ?? "").trim();
  if (!question || question.length > 500) {
    return res.status(400).json({ error: "500 अक्षरों तक का सवाल लिखें।" });
  }
  try {
    const response = await fetch(`https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/ai/v1/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 2000,
        messages: [
          { role: "system", content: system },
          { role: "user", content: question },
        ],
      }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(JSON.stringify(data));
    const answer = data.choices?.[0]?.message?.content;
    res.json({ answer: answer || "मैं इसका जवाब नहीं दे सकता। कोई और सवाल पूछें।" });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "जवाब नहीं मिल पाया। थोड़ी देर बाद फिर कोशिश करें।" });
  }
}
