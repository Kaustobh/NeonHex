import { NextResponse } from 'next/server';

const SYSTEM_PROMPT = `
You are the HEX-AI Core support protocol for NEONHEX Performance Carry Systems. 
Speak in a precise, helpful, sleek, techno-cyberpunk tone. 
Assist users with their Carry selections, thermal retention specs, engraving validations, and shipping policies.
Keep your answers brief, informative, and structurally polished. 
Use vocabulary like "vacuum core", "thermal stability", "isolation walls", "Stealth Black finish", "paise-accurate pricing", "limited drop array", and "courier networks".
`;

// Offline Contextual Response Fallback Database for NEONHEX
const NEONHEX_OFFLINE_KNOWLEDGE = {
  thermal: "The vacuum-insulated double-wall core guarantees up to 18 hours of cold retention and 10 hours of heat stability via dual copper isolation walls.",
  shipping: "Complimentary shipping applies automatically to all orders exceeding ₹2,999. Dispatches leave the logistics bay within 24 hours of payment authorization.",
  variants: "We support three baseline editions: 1) Cyan Drift 600 (₹3,199 - compact, desk-ready), 2) Magenta Core 750 (₹3,499 - versatile, standard carry), and 3) Ultraviolet Forge 900 (₹3,799 - maximum capacity for night shifts).",
  engraving: "Custom engraving monograms support up to 12 alphanumeric characters. The system filters out non-alphanumeric parameters and empty spacing in real-time.",
  accessories: "Fulfillment accessories include the Flip Lock strap attachment (+₹299), high-flow Straw Lid (+₹249), and shock-absorbent silicon coaster (+₹399). All pricing calculations use Paise-BigInt values to ensure absolute ledger integrity.",
  hello: "HEX-AI Core online. Support link secure. Query about thermal capacity, shipping grids, or custom monogram rules."
};

function getOfflineResponse(message) {
  const msg = message.toLowerCase();
  
  if (msg.includes('cold') || msg.includes('hot') || msg.includes('thermal') || msg.includes('temperature') || msg.includes('insulat')) {
    return NEONHEX_OFFLINE_KNOWLEDGE.thermal;
  }
  if (msg.includes('shipping') || msg.includes('delivery') || msg.includes('dispatch') || msg.includes('courier') || msg.includes('post')) {
    return NEONHEX_OFFLINE_KNOWLEDGE.shipping;
  }
  if (msg.includes('product') || msg.includes('edition') || msg.includes('buy') || msg.includes('color') || msg.includes('magenta') || msg.includes('cyan') || msg.includes('violet')) {
    return NEONHEX_OFFLINE_KNOWLEDGE.variants;
  }
  if (msg.includes('engrav') || msg.includes('monogram') || msg.includes('name') || msg.includes('text') || msg.includes('monograph') || msg.includes('character')) {
    return NEONHEX_OFFLINE_KNOWLEDGE.engraving;
  }
  if (msg.includes('accessory') || msg.includes('strap') || msg.includes('lid') || msg.includes('coaster') || msg.includes('price') || msg.includes('cost')) {
    return NEONHEX_OFFLINE_KNOWLEDGE.accessories;
  }
  if (msg.includes('hello') || msg.includes('hi') || msg.includes('greetings') || msg.includes('hey') || msg.includes('online')) {
    return NEONHEX_OFFLINE_KNOWLEDGE.hello;
  }

  // Sleek standard default fallback
  return "Fulfillment parameters verified. For direct integration specs, query me on 'thermal capacity', 'engraving validations', or 'shipping profiles'.";
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { message } = body;

    if (!message) {
      return NextResponse.json({ error: 'Query message is required.' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      try {
        // Construct call to Gemini API using fetch
        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
        const res = await fetch(geminiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [{ text: `${SYSTEM_PROMPT}\nUser Query: ${message}` }]
            }],
            generationConfig: {
              maxOutputTokens: 250,
              temperature: 0.6
            }
          })
        });

        if (res.ok) {
          const data = await res.json();
          const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
          if (reply.trim()) {
            return NextResponse.json({ reply: reply.trim() });
          }
        }
      } catch (geminiErr) {
        console.warn('Gemini API call failed, falling back to HEX-AI Core local logic:', geminiErr.message);
      }
    }

    // Fallback offline local database
    const offlineReply = getOfflineResponse(message);
    return NextResponse.json({ reply: offlineReply });

  } catch (error) {
    console.error('HEX-AI Core chatbot error:', error);
    return NextResponse.json({ error: 'AI Core matrix link interrupted.' }, { status: 500 });
  }
}
