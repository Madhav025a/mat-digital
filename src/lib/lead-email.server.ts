// Delivers form notifications. On Lovable hosting (LOVABLE_API_KEY present) the owner is alerted
// through Lovable; on GoDaddy Node.js Hosting, mail goes through the platform's loopback gateway.
const GODADDY_GATEWAY_URL = "http://127.0.0.1:2525/api/email/send";
const REQUEST_TIMEOUT_MS = 30_000;
const DEFAULT_RECIPIENTS = ["madhav@matdigital.in", "tech@matdigital.in"];
const SENDER_EMAIL = "inquiries@matdigital.in";
const WHATSAPP = "+91 88262 31174";

type GatewayEmail = { to: string[]; subject: string; text: string; from: string; replyTo?: string };

export function ownerRecipients(): string[] {
  const configured = (process.env["CONTACT_FORM_RECIPIENT_EMAIL"] ?? "")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);
  return configured.length > 0 ? configured : DEFAULT_RECIPIENTS;
}

// The sender is a fixed, verified-domain address requested by the business.
async function sendViaGateway(email: GatewayEmail): Promise<boolean> {
  try {
    const response = await fetch(GODADDY_GATEWAY_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(email),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    const body = (await response.json().catch(() => ({}))) as { success?: boolean; error?: string };
    if (!response.ok || !body.success) {
      console.error("email.send.failed", body.error ?? `HTTP ${response.status}`);
      return false;
    }
    return true;
  } catch (error) {
    console.error("email.gateway.unreachable", error instanceof Error ? error.message : String(error));
    return false;
  }
}

export function thankYouText(kind: "contact" | "application"): string {
  const received = kind === "contact" ? "your enquiry" : "your free homepage design application";
  return [
    "Hi,",
    "",
    `Thank you for getting in touch with MAT Digital. We have received ${received} and will get back to you shortly.`,
    "",
    "If you need us sooner, you can reach us here:",
    `Email: ${DEFAULT_RECIPIENTS.join(" or ")}`,
    `WhatsApp: ${WHATSAPP}`,
    "",
    "MAT Digital",
  ].join("\n");
}

export type LeadEmail = {
  id: string;
  kind: "contact" | "application";
  subject: string;
  text: string;
  submitterEmail: string;
};

/** Returns true when the business was notified of the submission. */
export async function notifyLead(lead: LeadEmail): Promise<boolean> {
  const apiKey = process.env["LOVABLE_API_KEY"];
  if (apiKey) {
    try {
      const { notifyOwner } = await import("@lovable.dev/email-js");
      const result = await notifyOwner(
        { subject: lead.subject, text: lead.text, replyTo: lead.submitterEmail },
        { apiKey, idempotencyKey: `${lead.kind}-${lead.id}` },
      );
      console.log("owner notification", JSON.stringify(result));
      return true;
    } catch (error) {
      console.error("owner notification failed", error instanceof Error ? error.message : String(error));
      return false;
    }
  }
  const notified = await sendViaGateway({
    to: ownerRecipients(),
    from: SENDER_EMAIL,
    subject: lead.subject,
    text: lead.text,
    replyTo: lead.submitterEmail,
  });
  // The thank-you carries fixed wording only, never text typed into the form.
  if (notified) {
    await sendViaGateway({
      to: [lead.submitterEmail],
      from: SENDER_EMAIL,
      subject: "Thank you for contacting MAT Digital",
      text: thankYouText(lead.kind),
      replyTo: DEFAULT_RECIPIENTS[0] ?? "madhav@matdigital.in",
    });
  }
  return notified;
}
