import { NextResponse } from "next/server";
import { projectBudgets, projectTypes } from "@/lib/content";
import { site } from "@/lib/site";

type InquiryPayload = {
  name?: unknown;
  company?: unknown;
  email?: unknown;
  phone?: unknown;
  location?: unknown;
  type?: unknown;
  budget?: unknown;
  requirements?: unknown;
  source?: unknown;
};

function clean(value: unknown, max = 500): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  let body: InquiryPayload;
  try {
    body = (await request.json()) as InquiryPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request format." }, { status: 400 });
  }

  // "quick" = the pop-up enquiry: only name, phone and an optional requirement.
  const quick = body.source === "quick";
  const name = clean(body.name, 120);
  const company = clean(body.company, 140);
  const email = clean(body.email, 160);
  const rawPhone = clean(body.phone, 24);
  const digits = rawPhone.replace(/\D/g, "");
  const location = clean(body.location, 140);
  const type = clean(body.type, 80);
  const budget = clean(body.budget, 80);
  const requirements = clean(body.requirements, 2000);

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) fieldErrors.name = "Please enter your full name.";
  if (digits.length < 10 || digits.length > 15) fieldErrors.phone = "Please enter a valid phone number (at least 10 digits).";
  if (!quick) {
    if (!EMAIL_RE.test(email)) fieldErrors.email = "Please enter a valid email address.";
    if (!projectTypes.some((p) => p.value === type)) fieldErrors.type = "Please select a project type.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", fieldErrors },
      { status: 400 },
    );
  }

  const typeLabel = projectTypes.find((p) => p.value === type)?.label ?? type;
  const budgetLabel = projectBudgets.find((b) => b.value === budget)?.label ?? "";

  const lines = [
    quick ? "Quick Enquiry — Bhoomi Nirman" : "Project Consultation Inquiry — Bhoomi Nirman",
    `Name: ${name}`,
    company && `Company: ${company}`,
    email && `Email: ${email}`,
    `Phone: ${rawPhone}`,
    location && `Project Location: ${location}`,
    typeLabel && `Project Type: ${typeLabel}`,
    budgetLabel && `Estimated Budget: ${budgetLabel}`,
    requirements && `Requirements: ${requirements}`,
  ].filter(Boolean);

  const summaryText = lines.join("\n");
  const whatsappUrl = `https://wa.me/91${site.phone}?text=${encodeURIComponent(summaryText)}`;
  const mailtoUrl = `mailto:${site.email}?subject=${encodeURIComponent(`${quick ? "Quick Enquiry" : `Project Inquiry: ${typeLabel}`} — ${name}`)}&body=${encodeURIComponent(summaryText)}`;

  const referenceId = `BN-${Date.now().toString(36).toUpperCase()}`;

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      whatsappUrl,
      mailtoUrl,
      summary: {
        name,
        company,
        email,
        phone: rawPhone,
        location,
        typeLabel,
        budgetLabel,
      },
    },
    { status: 200 },
  );
}
