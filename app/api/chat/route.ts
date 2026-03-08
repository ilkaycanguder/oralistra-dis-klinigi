export async function POST(request: Request) {
  try {
    const { message, history } = await request.json();

    const response = await fetch(
      "https://ilkaycanguder.app.n8n.cloud/webhook/chat",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history }),
      },
    );

    const data = await response.json();
    console.log("n8n cevabı:", JSON.stringify(data));

    const reply =
      data.text ||
      data.output ||
      data.reply ||
      data.message ||
      JSON.stringify(data);

    return Response.json({ reply });
  } catch (error) {
    console.error("HATA:", error);
    return Response.json({ error: "Hata oluştu." }, { status: 500 });
  }
}
