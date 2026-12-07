import { NextRequest, NextResponse } from "next/server";
import { getWordPressApiUrl } from "@/lib/wordpress";

export interface FormSubmitPayload {
  formType?: string;
  name?: string;
  email?: string;
  company?: string;
  website?: string;
  country?: string;
  phone?: string;
  enquiryType?: string;
  referralSource?: string;
  discipline?: string;
  portfolio?: string;
  message?: string;
  pageUrl?: string;
  honeypot?: string;
}

export async function POST(req: NextRequest) {
  let body: FormSubmitPayload;
  try {
    body = (await req.json()) as FormSubmitPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Silently accept honeypot-tripped spam without forwarding to WordPress
  if (body.honeypot && body.honeypot.trim().length > 0) {
    return NextResponse.json({ ok: true, skipped: true });
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const message = (body.message || "").trim();

  if (!name || name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your full name." },
      { status: 400 }
    );
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const wpBase = getWordPressApiUrl();
  if (wpBase.toLowerCase().endsWith("/graphql")) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "WORDPRESS_API_URL must point to /wp-json for form submissions.",
      },
      { status: 500 }
    );
  }

  const wpEndpoint = `${wpBase}/visualsoft/v1/submit`;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  if (process.env.WORDPRESS_FORM_SECRET) {
    headers["X-VS-Form-Secret"] = process.env.WORDPRESS_FORM_SECRET;
  }

  try {
    const wpRes = await fetch(wpEndpoint, {
      method: "POST",
      headers,
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        formType: (body.formType || "Contact Page").trim(),
        name,
        email,
        company: (body.company || "").trim(),
        website: (body.website || "").trim(),
        country: (body.country || "").trim(),
        phone: (body.phone || "").trim(),
        enquiryType: (body.enquiryType || "").trim(),
        referralSource: (body.referralSource || "").trim(),
        discipline: (body.discipline || "").trim(),
        portfolio: (body.portfolio || "").trim(),
        message,
        pageUrl: (body.pageUrl || "").trim(),
      }),
    });

    const text = await wpRes.text();
    let wpData: { success?: boolean; id?: number; message?: string } = {};
    try {
      wpData = JSON.parse(text) as typeof wpData;
    } catch {
      // ignore non-JSON response
    }

    if (!wpRes.ok) {
      console.error("[Form Submit -> WP Error]", wpRes.status, text.slice(0, 300));
      return NextResponse.json(
        {
          ok: false,
          error:
            wpData.message ||
            `WordPress endpoint returned ${wpRes.status}. Ensure the VisualSoft form snippet is added in WordPress functions.php.`,
        },
        { status: wpRes.status === 404 ? 502 : wpRes.status }
      );
    }

    return NextResponse.json({
      ok: true,
      id: wpData.id ?? null,
    });
  } catch (err) {
    console.error("[Form Submit Error]", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to reach the submission server. Please try again.",
      },
      { status: 502 }
    );
  }
}
