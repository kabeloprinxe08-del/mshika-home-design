
// =====================================
// MSHIKA HOME DESIGN
// WEBSITE ACTIVATION SYSTEM
// =====================================

// Keep FALSE until the website is purchased.
// Change to TRUE after purchase.
const WEBSITE_ACTIVATED = false;

const WHATSAPP_NUMBER = "27615897057";

const whatsappMessage = "WhatsApp access is currently locked. Please contact the business through the available contact details.";

// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// =====================================
// PRODUCT FILTERS
// =====================================

const filterButtons = document.querySelectorAll(".filter");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;

    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    productCards.forEach(card => {
      const matches =
        category === "all" || card.dataset.category === category;

      card.classList.toggle("hidden", !matches);
    });
  });
});

// =====================================
// WHATSAPP ACCESS CONTROL
// =====================================

function openWhatsApp(message = "") {
  if (!WEBSITE_ACTIVATED) {
    alert("WhatsApp access is currently locked. Please contact the business directly.");
    return;
  }

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

// Lock or activate every WhatsApp link
document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
  const originalURL = link.href;

  if (!WEBSITE_ACTIVATED) {
    link.removeAttribute("href");
    link.setAttribute("aria-disabled", "true");
    link.setAttribute("tabindex", "-1");
    link.style.cursor = "not-allowed";
    link.style.opacity = "0.65";
  }

  link.addEventListener("click", event => {
    if (!WEBSITE_ACTIVATED) {
      event.preventDefault();
      alert("WhatsApp access is currently locked. Please contact the business directly.");
    }
  });

  if (WEBSITE_ACTIVATED) {
    link.href = originalURL;
    link.removeAttribute("aria-disabled");
    link.removeAttribute("tabindex");
    link.style.cursor = "pointer";
    link.style.opacity = "1";
  }
});

// =====================================
// FLOATING WHATSAPP LOGO
// =====================================

const floatingWhatsApp = document.querySelector(".floating-whatsapp");

if (floatingWhatsApp) {
  floatingWhatsApp.innerHTML = `
    <svg viewBox="0 0 32 32" width="27" height="27"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true">
      <path fill="currentColor" d="M16 .5A15.4 15.4 0 0 0 2.7 23.7L.5 31.5l8-2.1A15.5 15.5 0 1 0 16 .5Zm0 28.2c-2.4 0-4.7-.6-6.7-1.8l-.5-.3-4.7 1.2 1.3-4.6-.3-.5a12.7 12.7 0 1 1 10.9 6Zm7-9.5c-.4-.2-2.2-1.1-2.6-1.2-.3-.1-.6-.2-.8.2-.3.4-1 1.2-1.2 1.5-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.8-2.2-2-2.6-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.7.1-.2 0-.5 0-.7-.1-.2-.8-2-1.1-2.7-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 3s1.2 3.4 1.4 3.6c.2.2 2.4 3.7 5.9 5.2.8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 2.2-.9 2.5-1.7.3-.8.3-1.5.2-1.7-.1-.1-.4-.3-.8-.5Z"/>
    </svg>
    <span>WhatsApp</span>
  `;

  if (!WEBSITE_ACTIVATED) {
    floatingWhatsApp.style.background = "#777777";
    floatingWhatsApp.style.color = "#FFFFFF";
  } else {
    floatingWhatsApp.style.background = "#25D366";
    floatingWhatsApp.style.color = "#FFFFFF";
  }
}

// =====================================
// QUOTE FORM
// =====================================

const quoteForm = document.getElementById("quoteForm");

if (quoteForm) {
  quoteForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!WEBSITE_ACTIVATED) {
      alert("WhatsApp quote requests are currently locked.");
      return;
    }

    const fields = {
      name: document.getElementById("name").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      furniture: document.getElementById("furniture").value,
      location: document.getElementById("location").value.trim(),
      width: document.getElementById("width").value.trim(),
      height: document.getElementById("height").value.trim(),
      depth: document.getElementById("depth").value.trim(),
      finish: document.getElementById("finish").value,
      notes: document.getElementById("notes").value.trim()
    };

    const message = `
Hello Mshika Home Design!

I would like to request a furniture quote.

Name: ${fields.name}
Phone: ${fields.phone}
Furniture: ${fields.furniture}
Location: ${fields.location}

Measurements:
Width: ${fields.width || "Not provided"}
Height: ${fields.height || "Not provided"}
Depth: ${fields.depth || "Not provided"}

Finish: ${fields.finish || "Not decided"}

Additional details:
${fields.notes || "None"}

Please assist me with a quote. Thank you!
`;

    openWhatsApp(message);
  });
}
