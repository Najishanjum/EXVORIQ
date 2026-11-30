import type { ContactFormValues } from "./validations";

export interface InquiryResult {
  referenceId: string;
  deliveryMode: "resend" | "supabase" | "resend_and_supabase" | "local_recorded";
  emailSent: boolean;
  storedInDatabase: boolean;
  receivedAt: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml(data: ContactFormValues, referenceId: string): string {
  const rows: [string, string][] = [
    ["Reference ID", referenceId],
    ["Full Name", data.fullName],
    ["Company", data.companyName],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Project Scope", data.projectType],
    ["Exhibition / Event", data.eventName],
    ["Event Date", data.eventDate],
    ["Booth Size", data.boothSize],
    ["Project Location", data.projectLocation],
    ["Estimated Budget", data.estimatedBudget],
  ];

  const tableRows = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding: 10px 14px; border-bottom: 1px solid #DCD7CF; color: #8A8983; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; width: 190px;">${escapeHtml(label)}</td>
          <td style="padding: 10px 14px; border-bottom: 1px solid #DCD7CF; color: #171716; font-size: 14px; font-weight: 500;">${escapeHtml(val)}</td>
        </tr>
      `
    )
    .join("");

  return `
    <div style="background-color: #F3F0E9; padding: 32px 16px; font-family: Arial, Helvetica, sans-serif;">
      <div style="max-width: 640px; margin: 0 auto; background-color: #FFFFFF; border: 1px solid #DCD7CF;">
        <div style="background-color: #171716; padding: 28px 32px; color: #F3F0E9;">
          <div style="font-size: 11px; letter-spacing: 0.22em; color: #B5A184; text-transform: uppercase;">EXVORIQ — PROJECT BRIEF</div>
          <h1 style="margin: 8px 0 0; font-size: 24px; font-weight: 400; color: #FFFFFF;">New Exhibition Inquiry</h1>
        </div>
        <div style="padding: 24px 32px;">
          <table style="width: 100%; border-collapse: collapse;">
            ${tableRows}
          </table>
          <div style="margin-top: 24px; padding: 18px; background-color: #F3F0E9; border-left: 2px solid #B5A184;">
            <div style="font-size: 11px; letter-spacing: 0.14em; color: #8A8983; text-transform: uppercase; margin-bottom: 8px;">Project Description</div>
            <p style="margin: 0; color: #171716; font-size: 14px; line-height: 1.65; white-space: pre-wrap;">${escapeHtml(data.projectDescription)}</p>
          </div>
        </div>
        <div style="padding: 16px 32px; border-top: 1px solid #DCD7CF; font-size: 12px; color: #8A8983;">
          EXVORIQ — DESIGN. FABRICATE. EXECUTE.
        </div>
      </div>
    </div>
  `;
}

export async function sendResendInquiryEmail(
  data: ContactFormValues,
  referenceId: string
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "EXVORIQ Inquiries <onboarding@resend.dev>";
  const toEmail = process.env.CONTACT_TO_EMAIL || "exvoriqaiw000@gmail.com";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: data.email,
      subject: `[EXVORIQ Brief ${referenceId}] ${data.companyName} — ${data.eventName}`,
      html: buildEmailHtml(data, referenceId),
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Resend API error (${response.status}): ${errorText}`);
  }

  return true;
}

export async function persistSupabaseInquiry(
  data: ContactFormValues,
  referenceId: string
): Promise<boolean> {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) return false;

  const endpoint = `${supabaseUrl.replace(/\/$/, "")}/rest/v1/project_inquiries`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      reference_id: referenceId,
      full_name: data.fullName,
      company_name: data.companyName,
      email: data.email,
      phone: data.phone,
      project_type: data.projectType,
      event_name: data.eventName,
      event_date: data.eventDate,
      booth_size: data.boothSize,
      project_location: data.projectLocation,
      estimated_budget: data.estimatedBudget,
      project_description: data.projectDescription,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Supabase insert error (${response.status}): ${errorText}`);
  }

  return true;
}
