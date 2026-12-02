import { NextRequest, NextResponse } from "next/server";
import { resolveMx } from "node:dns/promises";
import { appendFile, access, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const CSV_FILE_PATH = path.join(process.cwd(), ".newsletter-subscribers.csv");
const subscribedEmailCache = new Set<string>();

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  if (rateLimitStore.size > 5000) {
    rateLimitStore.clear();
  }

  const timestamps = (rateLimitStore.get(ip) ?? []).filter(
    (ts) => ts > windowStart
  );

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    rateLimitStore.set(ip, timestamps);
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return { allowed: true, retryAfterSec: 0 };
}

async function hasValidMxRecord(email: string): Promise<boolean> {
  const domain = email.split("@")[1];
  if (!domain) return false;

  try {
    const records = await Promise.race([
      resolveMx(domain),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 2500)),
    ]);
    if (records === null) return true; // Fail open on DNS timeout
    return records.some((r) => Boolean(r.exchange));
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "ENOTFOUND" || code === "ENODATA" || code === "ESERVFAIL") {
      return false;
    }
    return true;
  }
}

function escapeCsvCell(value: string): string {
  const safe = value.replace(/"/g, '""');
  return `"${safe}"`;
}

async function hasEmailInLocalCsv(email: string): Promise<boolean> {
  try {
    const content = await readFile(CSV_FILE_PATH, "utf8");
    const target = escapeCsvCell(email);
    return content
      .split("\n")
      .some((line) => line.includes(`,${target},`));
  } catch {
    return false;
  }
}

async function appendLocalDemoCsv(
  subscribedAt: string,
  email: string,
  source: string
): Promise<void> {
  let exists = true;
  try {
    await access(CSV_FILE_PATH);
  } catch {
    exists = false;
  }

  if (!exists) {
    await writeFile(CSV_FILE_PATH, '"subscribedAt","email","source"\n', "utf8");
  }

  const row = `${escapeCsvCell(subscribedAt)},${escapeCsvCell(email)},${escapeCsvCell(source)}\n`;
  await appendFile(CSV_FILE_PATH, row, "utf8");
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const { allowed, retryAfterSec } = checkRateLimit(ip);
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again in a minute." },
        {
          status: 429,
          headers: { "Retry-After": String(retryAfterSec) },
        }
      );
    }

    const body = (await request.json()) as { email?: unknown; source?: unknown };
    const rawEmail =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!rawEmail || rawEmail.length > 254 || !EMAIL_REGEX.test(rawEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (subscribedEmailCache.has(rawEmail)) {
      return NextResponse.json(
        { error: "This email is already subscribed.", duplicate: true },
        { status: 409 }
      );
    }

    const domainHasMx = await hasValidMxRecord(rawEmail);
    if (!domainHasMx) {
      return NextResponse.json(
        { error: "Please enter an email address with a valid mail domain." },
        { status: 400 }
      );
    }

    const subscribedAt = new Date().toISOString();
    const source = typeof body.source === "string" ? body.source : "footer";
    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: rawEmail,
          subscribedAt,
          source,
          secret: process.env.GOOGLE_SHEETS_WEBHOOK_SECRET,
        }),
      });

      if (!webhookRes.ok) {
        const errBody = await webhookRes.text().catch(() => "");
        console.error(
          "[newsletter] Google Sheets webhook error:",
          webhookRes.status,
          errBody.slice(0, 300)
        );
        return NextResponse.json(
          {
            error: "Unable to save subscription right now.",
            upstreamStatus: webhookRes.status,
          },
          { status: 502 }
        );
      }

      const webhookData = (await webhookRes.json().catch(() => ({}))) as {
        ok?: boolean;
        duplicate?: boolean;
      };

      if (webhookData.duplicate) {
        subscribedEmailCache.add(rawEmail);
        return NextResponse.json(
          { error: "This email is already subscribed.", duplicate: true },
          { status: 409 }
        );
      }

      subscribedEmailCache.add(rawEmail);
      return NextResponse.json({ ok: true, mode: "google-sheets" });
    }

    if (await hasEmailInLocalCsv(rawEmail)) {
      subscribedEmailCache.add(rawEmail);
      return NextResponse.json(
        { error: "This email is already subscribed.", duplicate: true },
        { status: 409 }
      );
    }

    await appendLocalDemoCsv(subscribedAt, rawEmail, source);
    subscribedEmailCache.add(rawEmail);
    return NextResponse.json({ ok: true, mode: "demo-csv" });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
