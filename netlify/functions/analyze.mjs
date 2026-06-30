import { analyzeHandler } from "../../server.js";

function json(body, status = 200) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

export default async (request) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204 });
  }
  if (request.method !== "POST") {
    return json({ error: "Yalnızca POST isteği desteklenir." }, 405);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Geçersiz JSON isteği." }, 400);
  }

  let statusCode = 200;
  let payload = { error: "Yanıt oluşturulamadı." };
  const responseAdapter = {
    status(code) { statusCode = code; return this; },
    json(data) { payload = data; return this; }
  };

  await analyzeHandler({ body }, responseAdapter);
  return json(payload, statusCode);
};

export const config = {
  path: "/api/analyze"
};
