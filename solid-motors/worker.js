/**
 * Cloudflare Worker: Solid Motors Website + /api/chat Gemini Proxy
 *
 * Serves static assets via env.ASSETS and handles POST /api/chat
 * using env.GEMINI_API_KEY so the API key stays strictly on the server.
 */

const GEMINI_MODEL = "gemini-3.5-flash-lite";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "POST, OPTIONS"
};

async function handleChat(request, env) {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method Not Allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json", ...CORS_HEADERS }
    });
  }

  const apiKey = env && env.GEMINI_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({
        error: "GEMINI_API_KEY secret is not configured in Cloudflare Worker Settings."
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...CORS_HEADERS }
      }
    );
  }

  try {
    const payload = await request.json().catch(() => ({}));
    const contents = Array.isArray(payload.contents) ? payload.contents : [];
    const systemInstruction = payload.systemInstruction || null;

    if (contents.length === 0) {
      return new Response(JSON.stringify({ error: "Missing chat contents." }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...CORS_HEADERS }
      });
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(
      apiKey
    )}`;

    const requestBody = {
      contents,
      generationConfig: {
        temperature: 0.5,
        maxOutputTokens: 350
      }
    };

    if (systemInstruction) {
      requestBody.systemInstruction = systemInstruction;
    }

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestBody)
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      return new Response(
        JSON.stringify({
          error: data?.error?.message || `Gemini API error (${response.status})`
        }),
        {
          status: response.status,
          headers: { "Content-Type": "application/json", ...CORS_HEADERS }
        }
      );
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "I'm sorry, I couldn't generate a response right now. Please call or text us at 484-655-4000!";

    return new Response(JSON.stringify({ reply }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...CORS_HEADERS }
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message || "Internal server error" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...CORS_HEADERS }
      }
    );
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/chat") {
      return handleChat(request, env);
    }
    return env.ASSETS.fetch(request);
  }
};
