import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const fromEmail = process.env.FROM_EMAIL || "ResumeKraft <noreply@resumekraft.app>";

function escapeHtml(value: unknown) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

type PaymentReceiptInput = {
  to: string | null | undefined;
  name?: string | null;
  planName: string;
  amount: number;
  expiresAt: string;
  paymentId: string;
};

type FollowUpInput = {
  to: string | null | undefined;
  companyName: string;
  jobTitle: string;
  followUpDate?: string | null;
  notes?: string | null;
};

export async function sendPaymentReceipt(input: PaymentReceiptInput) {
  if (!resend || !input.to) return { skipped: true };

  return resend.emails.send({
    from: fromEmail,
    to: input.to,
    subject: `ResumeKraft ${input.planName} plan activated`,
    html: `
      <div style="font-family: Arial, sans-serif; color: #111827; line-height: 1.5;">
        <h2>Your ${input.planName} plan is active</h2>
        <p>Hi ${escapeHtml(input.name || "there")},</p>
        <p>Your payment was verified and your ResumeKraft plan has been upgraded.</p>
        <ul>
          <li><strong>Plan:</strong> ${escapeHtml(input.planName)}</li>
          <li><strong>Amount:</strong> INR ${input.amount / 100}</li>
          <li><strong>Valid until:</strong> ${new Date(input.expiresAt).toLocaleDateString("en-IN")}</li>
          <li><strong>Payment ID:</strong> ${escapeHtml(input.paymentId)}</li>
        </ul>
      </div>
    `,
  });
}

export async function sendFollowUpReminder(input: FollowUpInput) {
  if (!resend || !input.to) return { skipped: true };

  return resend.emails.send({
    from: fromEmail,
    to: input.to,
    subject: `Follow up: ${input.jobTitle} at ${input.companyName}`,
    html: `
      <div style="font-family: Arial, sans-serif; color: #111827; line-height: 1.5;">
        <h2>Application follow-up reminder</h2>
        <p>This is your reminder to follow up for <strong>${escapeHtml(input.jobTitle)}</strong> at <strong>${escapeHtml(input.companyName)}</strong>.</p>
        ${input.followUpDate ? `<p><strong>Planned date:</strong> ${new Date(input.followUpDate).toLocaleDateString("en-IN")}</p>` : ""}
        ${input.notes ? `<p><strong>Notes:</strong> ${escapeHtml(input.notes)}</p>` : ""}
      </div>
    `,
  });
}
