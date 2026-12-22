export default async (req) => {
  const url = new URL(req.url);
  const q = url.searchParams.get("q");
  const type = url.searchParams.get("type") || "search";

  if (!q) {
    return new Response(JSON.stringify({ error: "Пустой запрос" }), { status: 400 });
  }

  const apiKey = Netlify.env.get("SERPER_API_KEY") || "b807a498b664f169153830da3c3c0451a3e70882";

   const res = await fetch("https://google." + "serper.dev/" + type, {
    method: "POST",
    headers: {
      "X-API-KEY": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ q, gl: "ru", hl: "ru" }),
  });

  const data = await res.json();
  return new Response(JSON.stringify(data), {
    headers: { "Content-Type": "application/json" },
  });
};
