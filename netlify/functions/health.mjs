export default async () => {
  return Response.json({
    ok: true,
    provider: "Mistral AI",
    aiConfigured: Boolean(process.env.MISTRAL_API_KEY),
    model: process.env.MISTRAL_MODEL || "mistral-small-latest",
    platform: "Netlify Functions"
  }, {
    headers: { "Cache-Control": "no-store" }
  });
};

export const config = {
  path: "/api/health"
};
