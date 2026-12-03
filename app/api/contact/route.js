import { getDatabase } from "../../../lib/mongodb";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  let payload;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return Response.json({ error: "Invalid contact details." }, { status: 400 });
  }

  const { name, email, phone, message } = payload;
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof phone !== "string" ||
    typeof message !== "string"
  ) {
    return Response.json({ error: "Please provide all required contact details." }, { status: 400 });
  }

  const contact = {
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    message: message.trim(),
  };

  if (
    !contact.name ||
    !emailPattern.test(contact.email) ||
    !contact.phone ||
    !contact.message ||
    contact.name.length > 120 ||
    contact.email.length > 254 ||
    contact.phone.length > 40 ||
    contact.message.length > 5000
  ) {
    return Response.json({ error: "Please check your contact details and try again." }, { status: 400 });
  }

  try {
    const database = await getDatabase();
    await database.collection("contact_submissions").insertOne({
      ...contact,
      createdAt: new Date(),
    });

    return Response.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error(
      "Failed to save contact submission:",
      error instanceof Error ? error.name : "Unknown error",
    );
    return Response.json({ error: "Unable to send your message. Please try again later." }, { status: 500 });
  }
}
