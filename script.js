const contact = window.TRANSPORTS_ATLAS_CONTACT || {};
const form = document.querySelector(".contact-form");
const note = document.querySelector(".form-note");

const phoneDisplay = contact.phoneDisplay || "+41 78 258 74 34";
const phoneHref = contact.phoneHref || "+41782587434";
const email = contact.email || "gva@atlasprivatetransfers.com";
const whatsappNumber = contact.whatsappNumber || "41782587434";
const whatsappMessage = contact.whatsappMessage || "Hello Atlas Private, I would like to book a journey.";
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

document.querySelectorAll(".js-phone-link").forEach((link) => {
  link.href = `tel:${phoneHref}`;
});

document.querySelectorAll(".js-phone-text").forEach((link) => {
  link.textContent = phoneDisplay;
});

document.querySelectorAll(".js-email-link").forEach((link) => {
  link.href = `mailto:${email}`;
});

document.querySelectorAll(".js-email-text").forEach((link) => {
  link.textContent = email;
});

document.querySelectorAll(".js-whatsapp-link").forEach((link) => {
  link.href = whatsappUrl;
});

if (form && note) {
  const emailButton = form.querySelector("#email-request");
  if (emailButton) {
    emailButton.disabled = false;
    emailButton.addEventListener("click", () => {
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const body = [
        "Hello Atlas Private,",
        "",
        "I would like to request a journey.",
        `Name: ${data.get("name")}`,
        `Phone: ${data.get("phone")}`,
        "",
        String(data.get("message"))
      ].join("\n").replace(/\r?\n/g, "\r\n");
      const subject = encodeURIComponent("Atlas Private booking request");
      note.textContent = "Press Send in your email app to send your request. If no draft opens, use Book now.";
      window.location.href = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(body)}`;
    });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;
    const body = new URLSearchParams();

    formData.forEach((value, key) => {
      body.append(key, String(value));
    });

    submitButton.disabled = true;
    if (emailButton) emailButton.disabled = true;
    submitButton.textContent = "Sending...";
    note.textContent = "Sending your request...";

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString()
      });

      if (!response.ok) {
        throw new Error(`Form submission failed with status ${response.status}`);
      }

      form.reset();
      note.textContent = "Request sent successfully. Atlas Private will get back to you shortly.";
    } catch (error) {
      note.textContent = "The request could not be sent. Please contact us by WhatsApp or phone.";
    } finally {
      submitButton.disabled = false;
      if (emailButton) emailButton.disabled = false;
      submitButton.textContent = originalButtonText;
    }
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});
