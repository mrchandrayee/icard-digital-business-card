# iCard — Digital Business Card Landing Page

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/icard-digital-business-card/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive, runnable front-end recreation of the uploaded 1080×1080 iCard promotional graphic.

## Source content reproduced
- Brand: **iCard by I-SOFTZONE**
- Brand positioning: “Your Digital Identity. Your Business Showcase. Your Networking Hub.”
- Headline: “Create Your Digital Business Card on iCard Absolutely FREE!”
- Supporting copy: “Showcase Your Business, Generate Leads, Manage Contacts & Grow Your Network — All in One Platform!”
- Profile shown: **Pranay Gupta**, Founder & CEO, I-SOFTZONE.
- Actions shown: Call, WhatsApp, Email, Website, Save Contact.
- Products & Services: IT & Technology Solutions; Real Estate & Property; Event Management.
- Feature claims shown: Showcase products/services; collect business leads & enquiries; manage leads with CRM; track profile views & insights; get business referrals & networking; join the iCard Business Community.
- Bottom feature strip: Lifetime Free Plan; Dynamic QR Code; Save Contact (VCF); Quick & Easy Setup; Trusted & Professional.
- CTA: Register Now for FREE!

## Implemented functionality
- Responsive promotional landing page with a CSS-built phone mockup.
- Mobile navigation toggle.
- Share profile button (Web Share API where available; clipboard fallback).
- Save Contact downloads a `.vcf` contact card.
- Phone quick links use placeholder contact destinations because the source image does not show actual phone, WhatsApp, email or website details.
- Registration form validates required fields and shows a local demo confirmation; it does not submit to a backend.
- Product showcase and section navigation.

## Project structure
```text
icard-digital-business-card/
├── index.html
├── styles.css
├── app.js
├── README.md
└── assets/
    ├── poster-qr-crop.png
    └── pranay-gupta-portrait.png
```

## Run locally
No npm dependencies or build step are required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Important source limitations
The supplied source is a single promotional image, not an HTML/CSS/JS project. This is a new implementation based on the visible design and copy, not recovered original source code. The QR code is cropped from the supplied image as a visual asset; its destination has not been decoded or verified. The contact actions and registration are demo placeholders because the image does not provide actual contact details, website URLs, registration endpoint, or CRM API credentials. The portrait is cropped from the supplied poster.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
