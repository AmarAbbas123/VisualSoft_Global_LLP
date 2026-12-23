"use client";

import { useEffect } from "react";

interface StaticFormInteractivityProps {
  formKind: "contact" | "careers";
}

function getFieldValue(root: ParentNode, selector: string): string {
  const el = root.querySelector<
    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  >(selector);
  return el ? el.value.trim() : "";
}

function renderStatusBanner(
  form: HTMLFormElement,
  kind: "success" | "error",
  text: string
) {
  const existing = form.querySelector<HTMLElement>("[data-vs-form-status]");
  if (existing) existing.remove();

  const banner = document.createElement("div");
  banner.setAttribute("data-vs-form-status", kind);
  banner.setAttribute("role", kind === "error" ? "alert" : "status");
  banner.className =
    kind === "success"
      ? "mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900"
      : "mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800";
  banner.textContent = text;
  form.appendChild(banner);
}

export default function StaticFormInteractivity({
  formKind,
}: StaticFormInteractivityProps) {
  useEffect(() => {
    const form =
      formKind === "contact"
        ? document.querySelector<HTMLFormElement>(
            "form:has(#field-full_name), main form"
          )
        : document.querySelector<HTMLFormElement>(
            'form[aria-label="Register your interest"], main form'
          );

    if (!form) return;

    const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : "";

    // When clicking "Apply for Role" on Careers page, pre-select that role in the form
    const handleApplyClick = (e: Event) => {
      if (formKind !== "careers") return;
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "a[href='#stay-connected']"
      );
      if (!target) return;

      const roleFromAttr = target.getAttribute("data-apply-role");
      const roleFromCard = target
        .closest("article")
        ?.querySelector("h3")
        ?.textContent?.trim();
      const desiredRole = roleFromAttr || roleFromCard || "";
      if (!desiredRole) return;

      const select = form.querySelector<HTMLSelectElement>('select[name="discipline"]');
      if (!select) return;

      const matchingOption = Array.from(select.options).find(
        (opt) =>
          opt.value.toLowerCase() === desiredRole.toLowerCase() ||
          desiredRole.toLowerCase().includes(opt.value.toLowerCase())
      );
      if (matchingOption && matchingOption.value) {
        select.value = matchingOption.value;
      }
    };

    if (formKind === "careers") {
      document.addEventListener("click", handleApplyClick);
    }

    const handleSubmit = async (e: Event) => {
      e.preventDefault();

      let payload: Record<string, string>;

      if (formKind === "contact") {
        const enquiryType = getFieldValue(form, "#field-enquiry_type");
        const name = getFieldValue(form, "#field-full_name");
        const email = getFieldValue(form, "#field-email");
        const company = getFieldValue(form, "#field-company_name");
        const website = getFieldValue(form, "#field-company_url");
        const country = getFieldValue(form, "#field-country_region");
        const phone = getFieldValue(form, "#field-phone");
        const referralSource = getFieldValue(form, "#field-referral_source");
        const message = getFieldValue(form, "#field-message");
        const honeypot = getFieldValue(form, "#contact-website-honeypot");

        if (
          !enquiryType ||
          !name ||
          !email ||
          !country ||
          !referralSource ||
          !message
        ) {
          renderStatusBanner(
            form,
            "error",
            "Please fill in all required fields marked with *."
          );
          return;
        }

        payload = {
          formType: "Contact Page",
          enquiryType,
          name,
          email,
          company,
          website,
          country,
          phone,
          referralSource,
          message,
          honeypot,
          pageUrl: window.location.href,
        };
      } else {
        const name = getFieldValue(form, 'input[name="name"]');
        const email = getFieldValue(form, 'input[name="email"]');
        const country = getFieldValue(form, 'input[name="location"]');
        const discipline = getFieldValue(form, 'select[name="discipline"]');
        const portfolio = getFieldValue(form, 'input[name="portfolio"]');
        const message = getFieldValue(form, 'textarea[name="experience"]');
        const honeypot = getFieldValue(form, 'input[name="website"]');
        const consentEl = form.querySelector<HTMLInputElement>(
          'input[name="consent"]'
        );

        if (!name || !email || !country || !discipline || !message) {
          renderStatusBanner(
            form,
            "error",
            "Please complete all required fields."
          );
          return;
        }
        if (consentEl && !consentEl.checked) {
          renderStatusBanner(
            form,
            "error",
            "Please accept the privacy policy consent checkbox."
          );
          return;
        }

        payload = {
          formType: "Careers",
          name,
          email,
          country,
          discipline,
          portfolio,
          message,
          honeypot,
          pageUrl: window.location.href,
        };
      }

      form.setAttribute("aria-busy", "true");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }

      try {
        const res = await fetch("/api/forms/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = (await res.json()) as { ok?: boolean; error?: string };

        if (!res.ok || !data.ok) {
          renderStatusBanner(
            form,
            "error",
            data.error || "Something went wrong while sending your inquiry."
          );
        } else {
          form.reset();
          renderStatusBanner(
            form,
            "success",
            formKind === "careers"
              ? "Thank you! Your career interest has been saved and our team will review it shortly."
              : "Thank you for reaching out! Your inquiry has been received and our team will respond within one business day."
          );
        }
      } catch {
        renderStatusBanner(
          form,
          "error",
          "Network error while submitting form. Please try again."
        );
      } finally {
        form.setAttribute("aria-busy", "false");
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
      }
    };

    form.addEventListener("submit", handleSubmit);
    return () => {
      form.removeEventListener("submit", handleSubmit);
      if (formKind === "careers") {
        document.removeEventListener("click", handleApplyClick);
      }
    };
  }, [formKind]);

  return null;
}
