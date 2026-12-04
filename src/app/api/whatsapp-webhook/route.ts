import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

function getCredentials() {
  let token = process.env.META_WA_ACCESS_TOKEN || "";
  let phoneId = process.env.META_WA_PHONE_NUMBER_ID || "1422374577630369";
  let verifyToken = process.env.META_WA_VERIFY_TOKEN || "visualsoft_wa_secret_2026";

  try {
    const envPath = path.join(process.cwd(), ".env.local");
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, "utf8");
      for (const line of content.split("\n")) {
        const trimmed = line.trim();
        if (trimmed.startsWith("META_WA_ACCESS_TOKEN=")) {
          token = trimmed.split("=")[1]?.trim() || token;
        } else if (trimmed.startsWith("META_WA_PHONE_NUMBER_ID=")) {
          phoneId = trimmed.split("=")[1]?.trim() || phoneId;
        } else if (trimmed.startsWith("META_WA_VERIFY_TOKEN=")) {
          verifyToken = trimmed.split("=")[1]?.trim() || verifyToken;
        }
      }
    }
  } catch {
    // Fall back cleanly to process.env
  }

  return { token, phoneId, verifyToken };
}

/**
 * 1. Meta Webhook Verification (GET)
 * Meta checks this endpoint when you click "Verify and Save" in the developer portal.
 */
export async function GET(req: NextRequest) {
  const { verifyToken } = getCredentials();
  const searchParams = req.nextUrl.searchParams;
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  if (mode === "subscribe" && token === verifyToken) {
    console.log("[WhatsApp Webhook] Verification successful!");
    return new Response(challenge, { status: 200 });
  }

  console.warn("[WhatsApp Webhook] Verification failed! Token mismatch.");
  return new Response("Verification failed", { status: 403 });
}

/**
 * 2. Incoming Messages Webhook (POST)
 * Receives messages sent to your WhatsApp number and replies automatically.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const entry = body.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;
    const message = value?.messages?.[0];

    // Check if an incoming text message was received
    if (message && message.type === "text") {
      const fromNumber = message.from; // Sender's phone number
      const userText = message.text?.body || "";
      const lowerText = userText.toLowerCase().trim();

      console.log(`[WhatsApp Webhook] Message received from ${fromNumber}: "${userText}"`);

      // Generate the automated reply
      let replyText = "";

      if (/^(hi|hello|hey|salam|assalam|aao|مرحبا|السلام)/.test(lowerText)) {
        replyText =
          `👋 Hello! Welcome to *VisualSoft Global*.\n\n` +
          `Thank you for contacting our engineering team. How can we assist you today?\n\n` +
          `1️⃣ Enterprise Software Development\n` +
          `2️⃣ Omnia Intelligent Suite (Smart Parking & Vision)\n` +
          `3️⃣ Cloud, AI & Cybersecurity Solutions\n` +
          `4️⃣ Request a Demo / Quote\n\n` +
          `Reply with any question or visit: https://visualsoftglobal.com`;
      } else if (/omnia|parking|camera|surveillance/.test(lowerText)) {
        replyText =
          `🚗 *Omnia Intelligent Suite*\n\n` +
          `Omnia unifies AI Video Surveillance (85% false-alarm suppression), High-Speed ANPR (<1.2s edge inference), and Smart Parking Management (-43% search time).\n\n` +
          `Explore full details: https://visualsoftglobal.com/products/omnia-intelligent-suite`;
      } else if (/address|location|office|rawalpindi/.test(lowerText)) {
        replyText =
          `📍 *VisualSoft Global Headquarters*\n\n` +
          `House # 305, 2 Street Number 19, Westridge 1, Rawalpindi, 46000\n` +
          `📞 Direct: +92 327 6489 742\n` +
          `🌐 Website: https://visualsoftglobal.com/contact`;
      } else {
        replyText =
          `Thank you for reaching out to *VisualSoft Global*.\n\n` +
          `We have received your message:\n_"${userText}"_\n\n` +
          `One of our senior technical architects will follow up with you shortly.\n\n` +
          `📞 Urgent inquiries: +92 327 6489 742\n` +
          `🌐 https://visualsoftglobal.com`;
      }

      // Call Meta Graph API to send the automated reply
      const { token: tokenToSend, phoneId: activePhoneId } = getCredentials();
      if (tokenToSend && activePhoneId) {
        const sendRes = await fetch(
          `https://graph.facebook.com/v21.0/${activePhoneId}/messages`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${tokenToSend}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              messaging_product: "whatsapp",
              recipient_type: "individual",
              to: fromNumber,
              type: "text",
              text: { preview_url: false, body: replyText },
            }),
          }
        );

        if (!sendRes.ok) {
          const errData = await sendRes.json();
          console.error("[WhatsApp Webhook] Failed to send reply:", errData);
        } else {
          console.log(`[WhatsApp Webhook] Reply sent successfully to ${fromNumber}`);
        }
      } else {
        console.warn("[WhatsApp Webhook] META_WA_ACCESS_TOKEN is not configured in .env.local yet.");
      }
    }

    return NextResponse.json({ status: "success" });
  } catch (error) {
    console.error("[WhatsApp Webhook Error]:", error);
    return NextResponse.json({ status: "error" }, { status: 500 });
  }
}
