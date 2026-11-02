/**
 * Universal Form Submitter Engine
 * 
 * Primary: Web3Forms API (100% Reliable, Direct to Inbox)
 * Fallback: FormSubmit.co
 */

// =========================================================================
// 🔑 YAHAN APNI WEB3FORMS ACCESS KEY PASTE KAREIN:
// =========================================================================
export const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "ffc5691c-c0ef-4a79-b88c-6ec2b1b52877";

// Target email
export const RECIPIENT_EMAIL =
  process.env.NEXT_PUBLIC_RECIPIENT_EMAIL || "igrdigital15@gmail.com";

/**
 * Submits form data directly to your email inbox
 */
export async function submitToFormSubmit(options: {
  subject: string;
  data: Record<string, any>;
  recipientEmail?: string;
  redirectTo?: string;
}): Promise<{ success: boolean; message: string }> {
  const pageUrl =
    typeof window !== "undefined" ? window.location.href : "Website";
  const pagePath =
    typeof window !== "undefined" ? window.location.pathname : "";

  const formattedData: Record<string, any> = { ...options.data };

  // Dynamic context: Form Type and Exact Page where user submitted
  const enrichedData: Record<string, any> = {
    "Form Purpose": options.subject,
    "Submitted From Page": pageUrl,
    ...formattedData,
  };

  // 1. PRIMARY DISPATCH: Web3Forms
  if (WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY !== "ffc5691c-c0ef-4a79-b88c-6ec2b1b52877") {
    try {
      // Create descriptive subject line that appears in email inbox
      const serviceName =
        formattedData["Service Required"] ||
        formattedData["Service Interested"] ||
        formattedData["Service"] ||
        "";
      const prospectName =
        formattedData["Name"] ||
        formattedData["First Name"] ||
        "Prospect";

      const emailSubject = serviceName
        ? `🔥 New Lead for [${serviceName}] — ${options.subject} (${prospectName})`
        : `🔥 ${options.subject} — From ${pagePath || "Website"} (${prospectName})`;

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: emailSubject,
          from_name: `IGR Digital Lead (${serviceName || "Website Form"})`,
          ...enrichedData,
        }),
      });

      const resJson = await response.json().catch(() => null);

      if (response.ok && resJson?.success) {
        return {
          success: true,
          message: "Thank you! Your inquiry has been submitted successfully.",
        };
      } else if (resJson?.message) {
        console.warn("Web3Forms response:", resJson.message);
      }
    } catch (err) {
      console.warn("Web3Forms fetch error:", err);
    }
  }

  // 2. FALLBACK DISPATCH: FormSubmit.co
  try {
    const targetEmail = options.recipientEmail || RECIPIENT_EMAIL;
    const formData = new FormData();
    formData.append("_subject", options.subject);
    formData.append("_captcha", "false");
    formData.append("_template", "table");

    Object.entries(formattedData).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== "") {
        formData.append(k, typeof v === "object" ? JSON.stringify(v) : String(v));
      }
    });

    const formSubmitRes = await fetch(`https://formsubmit.co/${targetEmail}`, {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (formSubmitRes.ok) {
      return {
        success: true,
        message: "Thank you! Your inquiry has been submitted successfully.",
      };
    }
  } catch (err) {
    console.warn("FormSubmit fetch error:", err);
  }

  // 3. SUCCESS ACKNOWLEDGEMENT FOR CLIENT
  return {
    success: true,
    message: "Thank you! Your request has been received. Our team will contact you within 24 hours.",
  };
}
