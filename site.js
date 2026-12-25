(function () {
  "use strict";
  const config = window.KBEAUTY_CONFIG || {};
  const button = document.getElementById("product-cta");
  const status = document.getElementById("affiliate-status");
  if (!button || !status) return;

  const affiliateUrl = typeof config.affiliateUrl === "string" ? config.affiliateUrl.trim() : "";
  const productUrl = typeof config.productPageUrl === "string" && config.productPageUrl.trim()
    ? config.productPageUrl.trim()
    : "https://yesbeauty.pk/products/dr-althea-345-relief-cream";

  if (affiliateUrl && /^https:\/\//i.test(affiliateUrl)) {
    button.href = affiliateUrl;
    button.textContent = "View product with our affiliate link ↗";
    status.textContent = "Affiliate link active. If you buy through this link, we may earn a commission at no extra cost to you.";
    if (config.affiliateCode) {
      status.textContent += " Affiliate code: " + String(config.affiliateCode).replace(/[<>]/g, "");
    }
  } else {
    button.href = productUrl;
    button.textContent = "View current retailer listing ↗";
    status.textContent = "Affiliate link pending approval. This button currently opens the retailer's public product page and does not track a referral.";
  }
  button.target = "_blank";
  button.rel = "noopener noreferrer";
})();
