# K-Beauty Price Check PK — launch kit

This is a responsive, one-page static website. It is ready to preview locally and publish with GitHub Pages.

## Files
- `index.html` — the website content.
- `styles.css` — responsive design.
- `config.js` — the only file you need to edit after YESBEAUTY approves you.
- `site.js` — switches the product button from a normal retailer URL to your tracked affiliate URL.
- `CONTENT_PACK.md` — voiceover scripts, captions and first-week publishing plan.

## Before publishing
1. Open `index.html` in Chrome to preview it.
2. Check the date and product price. They were checked against the YESBEAUTY listing on 25 December 2026; update them before publishing if the listing changes.
3. Ask YESBEAUTY whether you may reuse official product photos/logos in social posts. This website uses a CSS illustration instead of copying the retailer's product photography.
4. Keep `affiliateUrl` blank until YESBEAUTY issues your unique link. The site will then correctly label the button as a normal, non-tracked retailer link.
5. Do not add customer testimonials or claim you personally tested the product.

## Activate affiliate tracking later
Open `config.js` and replace:

```js
affiliateUrl: "",
affiliateCode: "",
```

with your own unique link and code, for example:

```js
affiliateUrl: "https://YOUR-REAL-TRACKING-LINK-FROM-YESBEAUTY",
affiliateCode: "YOUR-REAL-CODE-FROM-YESBEAUTY",
```

The example above is a placeholder only. Never use it as a real link or code. Save the file and upload the changed `config.js` to GitHub Pages.

## Publish free with GitHub Pages
1. Sign in to GitHub and create a **public** repository named `kbeautypricecheckpk`.
2. Open the repository and choose **Add file → Upload files**.
3. Upload `index.html`, `styles.css`, `config.js`, `site.js`, and (optionally) this README and CONTENT_PACK.
4. Commit the upload to the `main` branch.
5. Open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Choose branch `main` and folder `/ (root)`, then Save.
8. Wait for the first deployment and open the URL shown in Settings → Pages. GitHub documents that a new deployment can take several minutes.

GitHub Pages sites are publicly accessible. Do not put passwords, phone numbers, payment details, private emails, or other personal information in this repository.

## Account setup choices
- Instagram: create the brand profile, then switch it to a **Creator** professional account. Hide public contact information if you do not want it displayed.
- YouTube: create a brand channel and upload original vertical videos as Shorts.
- Pinterest: create a free business account and post pins linking to your website.
- Use the same brand name and logo text across channels. Keep your personal account separate.

Do not buy followers, spam groups, send unsolicited DMs, or use product photos/music/footage unless you have rights or permission to use them.
# kbeautypricecheckpk
