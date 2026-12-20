"use server";

import { sendEmail } from "@/src/lib/email";
import { after } from "next/server";
import { appendLeadToSheet } from "@/src/lib/lead-sheet";
import { buildModernizationReport, parseAssessment } from "@/src/lib/tools/modernization";
import { ENQUIRY_TYPES, type EnquiryType, screenEnquiry } from "@/src/lib/lead-screening";
import {
  isLabTool,
  customerHubConfigured,
  submitLabLead,
} from "@/src/lib/tools/customer-hub";

export interface FormState {
  success: boolean;
  message: string;
  /** True only for a genuine new-business enquiry; drives the GA4 generate_lead event. */
  qualifiedLead?: boolean;
  fieldErrors?: Partial<
    Record<
      | "enquiryType"
      | "name"
      | "email"
      | "help"
      | "project"
      | "description"
      | "phone"
      | "budget"
      | "legalTermsConsent"
      | "smsTransactionalConsent"
      | "smsMarketingConsent",
      string
    >
  >;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Optional phone: digits only, optional leading + for country code */
const OPTIONAL_PHONE_REGEX = /^\+?[0-9]{8,20}$/;

const BUDGET_CURRENCIES = new Set(["USD", "EUR", "GBP", "AED", "PKR", "OTHER"]);

function readText(formData: FormData, key: string): string {
  const v = formData.get(key);
  if (typeof v !== "string") return "";
  return v.trim();
}

/** Strip formatting; keep optional leading + then digits only */
function normalizeContactPhone(raw: string): string {
  const t = raw.trim();
  if (!t) return "";
  const plus = t.startsWith("+");
  const digits = t.replace(/\D/g, "");
  if (!digits) return "";
  return plus ? `+${digits}` : digits;
}

export async function submitContactForm(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const name = readText(formData, "name");
  const emailRaw = readText(formData, "email");
  const company = readText(formData, "company");
  const phone = normalizeContactPhone(readText(formData, "phone"));
  let help = readText(formData, "help");
  let project = readText(formData, "project");
  const hear = readText(formData, "hear");
  const legalTermsConsent = formData.get("legalTermsConsent") === "yes";
  const smsTransactionalConsent =
    formData.get("smsTransactionalConsent") === "yes";
  const smsMarketingConsent = formData.get("smsMarketingConsent") === "yes";
  const budgetAmountRaw = readText(formData, "budgetAmount");
  const budgetCurrencyRaw = readText(formData, "budgetCurrency");
  const budgetRange = readText(formData, "budgetRange").slice(0, 60);
  const enquiryTypeRaw = readText(formData, "enquiryType");
  const enquiryType = (enquiryTypeRaw in ENQUIRY_TYPES ? enquiryTypeRaw : "") as EnquiryType | "";

  const fieldErrors: FormState["fieldErrors"] = {};

  if (!enquiryType) {
    fieldErrors.enquiryType = "Please tell us what your message is about.";
  }

  if (!name) {
    fieldErrors.name = "Please enter your name.";
  } else if (name.length < 2) {
    fieldErrors.name = "Name looks too short.";
  }

  if (!emailRaw) {
    fieldErrors.email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(emailRaw)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (!help && !project) {
    fieldErrors.project = "Please share a few details about what you need.";
  } else {
    if (!project) {
      project = help;
    } else if (project.length < 5) {
      fieldErrors.project = "Please share a little more about your project (at least 5 characters).";
    }
    if (!help) {
      help = project.length > 100 ? `${project.slice(0, 97)}...` : project;
    }
  }

  if (phone) {
    if (!OPTIONAL_PHONE_REGEX.test(phone)) {
      fieldErrors.phone = "Use digits only (optional + at the start for country code).";
    }
  }

  if (!legalTermsConsent) {
    fieldErrors.legalTermsConsent =
      "You must agree to the Privacy Policy and Terms of Service to submit this form.";
  }

  if ((smsTransactionalConsent || smsMarketingConsent) && !phone) {
    fieldErrors.phone = "Please enter a mobile number to receive SMS messages.";
  }

  let budgetLine = budgetRange;
  if (!budgetLine && (budgetAmountRaw || budgetCurrencyRaw)) {
    const currency =
      budgetCurrencyRaw && BUDGET_CURRENCIES.has(budgetCurrencyRaw.toUpperCase())
        ? budgetCurrencyRaw.toUpperCase()
        : "USD";
    if (budgetAmountRaw) {
      if (!/^\d[\d,]*(\.\d{1,2})?$/.test(budgetAmountRaw.replace(/,/g, ""))) {
        fieldErrors.budget = "Budget amount should use numbers only (optional commas or decimals).";
      } else {
        budgetLine = `${currency} ${budgetAmountRaw}`.trim();
      }
    } else if (budgetCurrencyRaw) {
      budgetLine = currency;
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      success: false,
      message: "Please fix the highlighted fields below.",
      fieldErrors,
    };
  }

  const screening = screenEnquiry({
    enquiryType,
    honeypot: readText(formData, "website"),
    renderedAt: readText(formData, "formRenderedAt"),
    name,
    company,
    text: `${help}\n${project}`,
  });
  if (screening.verdict === "spam") {
    // Look like a normal success so bots learn nothing; nothing is sent.
    console.warn("Contact form spam dropped:", screening.reasons.join("; "));
    return { success: true, qualifiedLead: false, message: "Thanks! We'll be in touch within 1 business day." };
  }
  const isNewBusiness = enquiryType === "project" && screening.verdict === "lead";
  const subjectTag =
    screening.verdict === "solicitation"
      ? "[Not a lead] "
      : enquiryType === "support"
        ? "[Client support] "
        : "";

  const labTool = readText(formData, "labTool");
  if (isLabTool(labTool) && project.length > 8000) {
    return {
      success: false,
      message: "Please shorten Project Details to 8,000 characters.",
      fieldErrors: { project: "Maximum 8,000 characters." },
    };
  }
  try {
    if (isLabTool(labTool) && customerHubConfigured()) {
      await submitLabLead({
        name,
        email: emailRaw,
        phone,
        company,
        message: project,
        tool: labTool,
        inputs: readText(formData, "labInputs") || "{}",
        results: readText(formData, "labResults") || "{}",
        idempotencyKey: readText(formData, "labSubmissionId"),
      });
      return {
        success: true,
        qualifiedLead: isNewBusiness,
        message: "Thanks! Your scenario has been sent to our team for review.",
        fieldErrors: {},
      };
    }
    await sendEmail({
      subject: `${subjectTag}New Contact Form - ${name}`,
      replyTo: emailRaw,
      html: `
        <h2>New Contact Form Submission</h2>
        <table style="border-collapse:collapse;width:100%;max-width:600px;font-family:sans-serif;font-size:14px;color:#333">
          <tr><td style="padding:8px 12px;font-weight:600;border-bottom:1px solid #eee;width:140px">Enquiry Type</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(enquiryType ? ENQUIRY_TYPES[enquiryType] : "")}</td></tr>
          ${screening.verdict === "solicitation" ? `<tr><td style="padding:8px 12px;font-weight:600;border-bottom:1px solid #eee">Screening</td><td style="padding:8px 12px;border-bottom:1px solid #eee">Filtered as not a lead: ${esc(screening.reasons.join("; "))}</td></tr>` : ""}
          <tr><td style="padding:8px 12px;font-weight:600;border-bottom:1px solid #eee;width:140px">Name</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(name)}</td></tr>
          <tr><td style="padding:8px 12px;font-weight:600;border-bottom:1px solid #eee">Email</td><td style="padding:8px 12px;border-bottom:1px solid #eee"><a href="mailto:${esc(emailRaw)}">${esc(emailRaw)}</a></td></tr>
          <tr><td style="padding:8px 12px;font-weight:600;border-bottom:1px solid #eee">Company</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(company) || " - "}</td></tr>
          <tr><td style="padding:8px 12px;font-weight:600;border-bottom:1px solid #eee">Phone</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(phone) || " - "}</td></tr>
          <tr><td style="padding:8px 12px;font-weight:600;border-bottom:1px solid #eee">SMS transactional opt-in</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${smsTransactionalConsent ? "Yes" : "No"}</td></tr>
          <tr><td style="padding:8px 12px;font-weight:600;border-bottom:1px solid #eee">SMS marketing opt-in</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${smsMarketingConsent ? "Yes" : "No"}</td></tr>
          <tr><td style="padding:8px 12px;font-weight:600;border-bottom:1px solid #eee">Help With</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(help)}</td></tr>
          <tr><td style="padding:8px 12px;font-weight:600;border-bottom:1px solid #eee">Project Details</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(project)}</td></tr>
          <tr><td style="padding:8px 12px;font-weight:600;border-bottom:1px solid #eee">How They Heard</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(hear) || " - "}</td></tr>
          <tr><td style="padding:8px 12px;font-weight:600">Budget</td><td style="padding:8px 12px">${esc(budgetLine) || " - "}</td></tr>
        </table>
        <p style="margin-top:16px;font-size:12px;color:#999">Submitted at ${new Date().toISOString()}</p>
      `,
    });

    after(() =>
      appendLeadToSheet({
        date: new Date().toISOString().slice(0, 16).replace("T", " "),
        name,
        company,
        email: emailRaw,
        source: "Contact form",
        heardFrom: hear,
        need: project,
        budget: budgetLine,
        status: screening.verdict === "solicitation" ? "not a fit" : "new",
        notes: [
          enquiryType ? ENQUIRY_TYPES[enquiryType] : "",
          screening.verdict === "solicitation" ? `Filtered: ${screening.reasons.join("; ")}` : "",
        ]
          .filter(Boolean)
          .join(" | "),
      }),
    );

    return {
      success: true,
      qualifiedLead: isNewBusiness,
      message: "Thanks! We'll be in touch within 1 business day.",
      fieldErrors: {},
    };
  } catch (err) {
    console.error("Contact form error:", err);
    if (err instanceof Error && err.message === "EMAIL_NOT_CONFIGURED") {
      return {
        success: false,
        message:
          "Message sending is not configured on the server. Please email info@stellixsoft.com directly.",
      };
    }
    return {
      success: false,
      message:
        "We could not deliver your message. Please email info@stellixsoft.com or try again in a few minutes.",
    };
  }
}

export async function submitQuoteForm(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const name = readText(formData, "name");
  const emailRaw = readText(formData, "email");
  const company = readText(formData, "company");
  const projectType = readText(formData, "projectType");
  const budgetRange = readText(formData, "budgetRange");
  const description = readText(formData, "description");

  const fieldErrors: FormState["fieldErrors"] = {};

  if (!name) {
    fieldErrors.name = "Please enter your name.";
  } else if (name.length < 2) {
    fieldErrors.name = "Name looks too short.";
  }

  if (!emailRaw) {
    fieldErrors.email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(emailRaw)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (!description) {
    fieldErrors.description = "Please describe what you need a quote for.";
  } else if (description.length < 5) {
    fieldErrors.description =
      "Please add a bit more detail (at least 5 characters) so we can scope your quote.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      success: false,
      message: "Please fix the highlighted fields below.",
      fieldErrors,
    };
  }

  const screening = screenEnquiry({
    honeypot: readText(formData, "website"),
    renderedAt: readText(formData, "formRenderedAt"),
    name,
    company,
    text: description,
  });
  if (screening.verdict === "spam") {
    console.warn("Quote form spam dropped:", screening.reasons.join("; "));
    return {
      success: true,
      qualifiedLead: false,
      message: "Quote request received! We'll send a detailed proposal within 5 business days.",
    };
  }
  const subjectTag = screening.verdict === "solicitation" ? "[Not a lead] " : "";

  try {
    await sendEmail({
      subject: `${subjectTag}Quote Request - ${name}`,
      replyTo: emailRaw,
      html: `
        <h2>New Quote Request</h2>
        ${screening.verdict === "solicitation" ? `<p style="font-family:sans-serif;font-size:13px;color:#b45309">Filtered as not a lead: ${esc(screening.reasons.join("; "))}</p>` : ""}
        <table style="border-collapse:collapse;width:100%;max-width:600px;font-family:sans-serif;font-size:14px;color:#333">
          <tr><td style="padding:8px 12px;font-weight:600;border-bottom:1px solid #eee;width:140px">Name</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(name)}</td></tr>
          <tr><td style="padding:8px 12px;font-weight:600;border-bottom:1px solid #eee">Email</td><td style="padding:8px 12px;border-bottom:1px solid #eee"><a href="mailto:${esc(emailRaw)}">${esc(emailRaw)}</a></td></tr>
          <tr><td style="padding:8px 12px;font-weight:600;border-bottom:1px solid #eee">Company</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(company) || " - "}</td></tr>
          <tr><td style="padding:8px 12px;font-weight:600;border-bottom:1px solid #eee">Project Type</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(projectType) || " - "}</td></tr>
          <tr><td style="padding:8px 12px;font-weight:600;border-bottom:1px solid #eee">Budget Range</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(budgetRange) || " - "}</td></tr>
          <tr><td style="padding:8px 12px;font-weight:600">Description</td><td style="padding:8px 12px">${esc(description) || " - "}</td></tr>
        </table>
        <p style="margin-top:16px;font-size:12px;color:#999">Submitted at ${new Date().toISOString()}</p>
      `,
    });

    return {
      success: true,
      qualifiedLead: screening.verdict === "lead",
      message: "Quote request received! We'll send a detailed proposal within 5 business days.",
      fieldErrors: {},
    };
  } catch (err) {
    console.error("Quote form error:", err);
    if (err instanceof Error && err.message === "EMAIL_NOT_CONFIGURED") {
      return {
        success: false,
        message:
          "Message sending is not configured on the server. Please email info@stellixsoft.com directly.",
      };
    }
    return {
      success: false,
      message:
        "We could not deliver your message. Please email info@stellixsoft.com or try again in a few minutes.",
    };
  }
}

export async function submitNewsletterForm(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const emailRaw = readText(formData, "email");

  const fieldErrors: FormState["fieldErrors"] = {};
  if (!emailRaw) {
    fieldErrors.email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(emailRaw)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      success: false,
      message: "Please check your email address.",
      fieldErrors,
    };
  }

  try {
    await sendEmail({
      subject: `New Newsletter Subscriber`,
      html: `
        <h2>New Newsletter Subscription</h2>
        <p style="font-family:sans-serif;font-size:14px;color:#333">
          <strong>${esc(emailRaw)}</strong> subscribed to the newsletter.
        </p>
        <p style="margin-top:16px;font-size:12px;color:#999">Subscribed at ${new Date().toISOString()}</p>
      `,
    });

    return {
      success: true,
      message: "Thanks for subscribing! Check your inbox to confirm.",
      fieldErrors: {},
    };
  } catch (err) {
    console.error("Newsletter form error:", err);
    if (err instanceof Error && err.message === "EMAIL_NOT_CONFIGURED") {
      return {
        success: false,
        message: "Subscription is not configured. Please try again later.",
      };
    }
    return {
      success: false,
      message: "We could not subscribe you right now. Please try again later.",
    };
  }
}

function esc(str: string | null): string {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export interface ReportEmailState {
  success: boolean;
  message: string;
  /** Set when sending failed on our side, so the visitor can still download the report. */
  unlock?: boolean;
}

/**
 * Lead magnet: emails the .NET modernization report to the visitor and tells the team.
 * The report is rebuilt on the server from validated option indexes, so the email to the
 * visitor never carries free text typed into the form.
 */
export async function emailToolReport(
  _prev: ReportEmailState,
  formData: FormData,
): Promise<ReportEmailState> {
  if (readText(formData, "website")) return { success: true, message: "Thanks! Check your inbox." };
  const email = readText(formData, "email");
  const name = readText(formData, "name").slice(0, 120);
  const company = readText(formData, "company").slice(0, 160);
  if (!email || !EMAIL_REGEX.test(email) || email.length > 254) {
    return { success: false, message: "Please enter a valid work email." };
  }
  const answers = parseAssessment(readText(formData, "answers"));
  if (!answers) return { success: false, message: "Please run the assessment again, then request the report." };
  const report = buildModernizationReport(answers);
  try {
    await sendEmail({
      to: email,
      subject: "Your .NET modernization planning report from Stellix Soft",
      html: `
        <p style="font-family:sans-serif;font-size:14px;color:#333">Here is the report from the .NET modernization assessment on stellixsoft.com.</p>
        <pre style="font-family:ui-monospace,monospace;font-size:13px;white-space:pre-wrap;color:#222;background:#f5f7fb;padding:16px;border-radius:8px">${esc(report)}</pre>
        <p style="font-family:sans-serif;font-size:14px;color:#333">Want a second opinion on the plan? <a href="https://stellixsoft.com/contact?tool=dotnet-modernization-assessment">Book a free roadmap review</a> with our team.</p>
        <p style="font-family:sans-serif;font-size:12px;color:#999">You received this because you asked for this report on stellixsoft.com. We do not add you to a mailing list.</p>
      `,
    });
  } catch (err) {
    console.error("Report email error:", err);
    return {
      success: false,
      unlock: true,
      message: "We could not send the report right now. You can download it below instead.",
    };
  }
  after(async () => {
    try {
      await sendEmail({
        subject: `Lead magnet sign-up - .NET assessment report - ${name || email}`,
        replyTo: email,
        html: `
          <h2>New lead magnet sign-up</h2>
          <p style="font-family:sans-serif;font-size:14px;color:#333"><strong>${esc(name) || "(no name)"}</strong> ${company ? `at <strong>${esc(company)}</strong> ` : ""}(${esc(email)}) asked for the .NET modernization report.</p>
          <pre style="font-family:ui-monospace,monospace;font-size:12px;white-space:pre-wrap">${esc(report)}</pre>
        `,
      });
    } catch (e) {
      console.warn("Lead magnet notification failed", e);
    }
    await appendLeadToSheet({
      date: new Date().toISOString().slice(0, 16).replace("T", " "),
      name,
      company,
      email,
      source: "Lead magnet: .NET assessment report",
      heardFrom: "",
      need: ".NET modernization (assessment report)",
      budget: "",
      status: "new",
      notes: report.split("\n").filter((l) => /^(Suggested approach|Change risk|Illustrative)/.test(l)).join(" | "),
    });
  });
  return { success: true, message: "Sent! Check your inbox for the full report." };
}
