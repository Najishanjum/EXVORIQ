import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import { contactFormSchema } from "@/lib/validations";
import {
  persistSupabaseInquiry,
  sendResendInquiryEmail,
  type InquiryResult,
} from "@/lib/email";

// Simple per-instance rate limiting window to mitigate burst spam
const recentSubmissions = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = recentSubmissions.get(ip) ?? [];
  const active = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (active.length >= RATE_LIMIT_MAX_REQUESTS) {
    recentSubmissions.set(ip, active);
    return true;
  }
  active.push(now);
  recentSubmissions.set(ip, active);
  return false;
}

async function recordLocalFallback(
  payload: Record<string, unknown>
): Promise<void> {
  // In local / unconfigured environments, write structured inquiry log inside /data/inquiries.json
  // Note: Vercel serverless filesystems outside /tmp are read-only, so ignore EROFS gracefully.
  try {
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "inquiries.json");
    await fs.mkdir(dataDir, { recursive: true });

    let existing: unknown[] = [];
    try {
      const raw = await fs.readFile(filePath, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }

    existing.push(payload);
    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf8");
  } catch {
    // Expected on read-only serverless runtimes without external integrations configured
  }
}

export async function POST(request: NextRequest) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "unknown";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many inquiries submitted in a short period. Please wait a minute or reach us directly at 8180002119.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Honeypot check (bot filled hidden website input)
    if (data.website && data.website.length > 0) {
      return NextResponse.json(
        { ok: false, error: "Submission rejected." },
        { status: 400 }
      );
    }

    // Timing check (submitted impossibly fast, < 1.5s after mount)
    if (
      typeof data.formRenderedAt === "number" &&
      data.formRenderedAt > 0 &&
      Date.now() - data.formRenderedAt < 1500
    ) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please take a moment to review your brief before submitting.",
        },
        { status: 400 }
      );
    }

    const referenceId = `EXV-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    let emailSent = false;
    let storedInDatabase = false;

    const hasResend = Boolean(process.env.RESEND_API_KEY);
    const hasSupabase = Boolean(
      process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    if (hasResend) {
      emailSent = await sendResendInquiryEmail(data, referenceId);
    }

    if (hasSupabase) {
      storedInDatabase = await persistSupabaseInquiry(data, referenceId);
    }

    if (!hasResend && !hasSupabase) {
      await recordLocalFallback({
        referenceId,
        receivedAt,
        ...data,
        website: undefined,
        formRenderedAt: undefined,
      });
    }

    let deliveryMode: InquiryResult["deliveryMode"] = "local_recorded";
    if (emailSent && storedInDatabase) {
      deliveryMode = "resend_and_supabase";
    } else if (emailSent) {
      deliveryMode = "resend";
    } else if (storedInDatabase) {
      deliveryMode = "supabase";
    }

    const result: InquiryResult = {
      referenceId,
      deliveryMode,
      emailSent,
      storedInDatabase,
      receivedAt,
    };

    return NextResponse.json(
      {
        ok: true,
        result,
        message: emailSent
          ? "Your project brief has been received and dispatched to our studio team."
          : "Your project brief has been validated and logged in inquiry intake mode. Because live email dispatch credentials (RESEND_API_KEY) are not configured on this environment, no external email was sent—please also reach us directly at exvoriqaiw000@gmail.com or 8180002119 if urgent.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact form API error:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not process your request right now. Please contact us directly at exvoriqaiw000@gmail.com or 8180002119.",
      },
      { status: 500 }
    );
  }
}
