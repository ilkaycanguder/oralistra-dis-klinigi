export async function POST(request) {
  try {
    const body = await request.json();
    console.log("Gelen veri:", body);

    const response = await fetch(
      "https://ilkaycanguder.app.n8n.cloud/webhook/randevu",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      },
    );

    console.log("n8n status:", response.status);
    const text = await response.text();
    console.log("n8n cevabı:", text);

    return Response.json({ success: true });
  } catch (error) {
    console.error("HATA:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}
