import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation";

/**
 * Clean lead-generation integration boundary for Mindlooms Sales / CRM.
 * Configure CRM_WEBHOOK_URL (and optional CRM_API_KEY) in environment variables
 * to forward verified leads. Never silently simulates persistence when unconfigured.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { delivered: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || "Invalid enquiry details.";
    return NextResponse.json(
      { delivered: false, message: firstIssue, issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.CRM_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      {
        delivered: false,
        mode: "unconfigured",
        message:
          "Your enquiry hasn’t been sent. Please use the phone or email link below to reach our team.",
      },
      { status: 503 }
    );
  }

  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (process.env.CRM_API_KEY) {
      headers.Authorization = `Bearer ${process.env.CRM_API_KEY}`;
    }

    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({
        brand: "Bhosale Patekar Group",
        source: "website-nextjs",
        ...parsed.data,
        receivedAt: new Date().toISOString(),
      }),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          delivered: false,
          message:
            "Our enquiry desk could not process the request right now. Please call +91 70282 44344 or email info@bhosalepatekargroup.com.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      delivered: true,
      message:
        "Thank you. Your enquiry has been forwarded to the Bhosale Patekar Group sales desk.",
    });
  } catch {
    return NextResponse.json(
      {
        delivered: false,
        message:
          "Unable to reach the CRM endpoint. Please contact +91 70282 44344 or info@bhosalepatekargroup.com.",
      },
      { status: 502 }
    );
  }
}
