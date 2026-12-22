import { NextResponse } from "next/server";
import { careerSchema } from "@/lib/validation";

/**
 * Clean career application integration boundary.
 * Configure CAREERS_WEBHOOK_URL (and optional CRM_API_KEY) in environment variables.
 */
export async function POST(request: Request) {
  let fd: FormData;
  try {
    fd = await request.formData();
  } catch {
    return NextResponse.json(
      { delivered: false, message: "Invalid form submission." },
      { status: 400 }
    );
  }

  const parsed = careerSchema.safeParse({
    name: String(fd.get("name") || ""),
    email: String(fd.get("email") || ""),
    phone: String(fd.get("phone") || ""),
    position: String(fd.get("position") || ""),
    experience: String(fd.get("experience") || ""),
    expectedCtc: String(fd.get("expectedCtc") || ""),
    note: String(fd.get("note") || ""),
    consent: fd.get("consent") === "true",
    pageUrl: String(fd.get("pageUrl") || ""),
    companyWebsite: String(fd.get("companyWebsite") || ""),
  });

  if (!parsed.success) {
    const firstIssue =
      parsed.error.issues[0]?.message || "Please verify your application details.";
    return NextResponse.json(
      { delivered: false, message: firstIssue },
      { status: 400 }
    );
  }

  const resume = fd.get("resume");
  if (resume instanceof File && resume.size > 0) {
    if (resume.type !== "application/pdf") {
      return NextResponse.json(
        { delivered: false, message: "Resume must be uploaded as a PDF file." },
        { status: 400 }
      );
    }
    if (resume.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { delivered: false, message: "Resume file must be smaller than 5MB." },
        { status: 400 }
      );
    }
  }

  const webhookUrl = process.env.CAREERS_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      {
        delivered: false,
        mode: "unconfigured",
        message:
          "Your application hasn’t been sent. Please email your résumé to info@bhosalepatekargroup.com.",
      },
      { status: 503 }
    );
  }

  try {
    const headers: Record<string, string> = {};
    if (process.env.CRM_API_KEY) {
      headers.Authorization = `Bearer ${process.env.CRM_API_KEY}`;
    }

    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: fd,
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          delivered: false,
          message:
            "Unable to deliver your application right now. Please email info@bhosalepatekargroup.com.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      delivered: true,
      message:
        "Thank you. Your career application has been received by Bhosale Patekar Group.",
    });
  } catch {
    return NextResponse.json(
      {
        delivered: false,
        message:
          "Unable to reach the HR endpoint. Please email info@bhosalepatekargroup.com directly.",
      },
      { status: 502 }
    );
  }
}
