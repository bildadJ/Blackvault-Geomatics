# BlackVault Geomatics Ltd website

Static website for **land.blackvault.co.ke**. Plain HTML, CSS and JavaScript. No build step, no frameworks, no external dependencies.

## Structure
```
index.html        Home
services.html     Services
process.html      How it works and FAQ
resources.html    Landowner's Guide (web version + PDF)
about.html        About
contact.html      Contact and quote form
privacy.html      Privacy
404.html          Not-found page
assets/css        style.css
assets/js         main.js
assets/img        logos, favicon, social image
assets/docs       BlackVault_Landowners_Guide.pdf
_headers          Security and cache headers (Cloudflare)
```

## Deploy: GitHub + Cloudflare Pages
1. Create a GitHub repository (for example `blackvault-geomatics-website`) and upload every file in this folder to the repository root.
2. In Cloudflare: **Workers & Pages > Create > Pages > Connect to Git**, and choose the repository.
3. Build settings: framework preset **None**, build command **(empty)**, output directory **/** (root).
4. After the first deploy, open the project's **Custom domains** tab and add `land.blackvault.co.ke`. Cloudflare creates the DNS record when the domain is on Cloudflare.

## Editing
- Contact details appear in the header/footer template of every page, in `contact.html`, in `assets/js/main.js` (quote form) and in the JSON-LD block on `index.html`. Search for `land@blackvault.co.ke` and `0732` to find them all.
- Colours are CSS variables at the top of `assets/css/style.css`.
- The quote form opens the visitor's email or WhatsApp app with the message prepared. To receive submissions directly, connect a form service later (for example a Cloudflare Worker or Formspree) and replace the submit handler in `main.js`.

## Still to add (when available)
Physical address, KRA PIN, surveyor licence and registration particulars, project photographs, client testimonials and sample deliverables. Add only verified information.
