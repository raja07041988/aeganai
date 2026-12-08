# AEGANAI.IN — Aegan Anegan Industries Private Limited

Official website for **Aegan Anegan Industries Private Limited** (founded as *Vishnu Engineering*, established and GST-registered in October 2017), specializing in the manufacturing of authentic Wooden and Steel Rotary Cold-Pressed Oil Extraction Machines in C. Meyyur, Vilupuram District, Tamil Nadu.

## Website Architecture
This website is built as a pure, lightweight **Multi-Page Static Website** using standard:
- **HTML5** (semantic page markup)
- **CSS3** (modular stylesheet at `css/style.css` with responsive mobile layout)
- **Vanilla JavaScript** (DOM navigation, bilingual EN/Tamil toggle at `js/translations.js`, and WhatsApp enquiry integration at `js/contact.js`)

**No runtime frameworks, build tools, backend servers, or databases are required.** The files can be hosted directly on **GitHub Pages**, Cloudflare Pages, Netlify, Apache, Nginx, or any standard web hosting service.

## Page Structure
1. `index.html` — **Home Page**: Company introduction, manufacturing focus, verified product highlights, and links to all core sections.
2. `about.html` — **About Us**: Company vision, mission, October 2017 Vishnu Engineering foundation, and 9+ years of experience.
3. `products.html` — **Machinery & Specifications**: Technical details for Steel Rotary, Low Height Steel Rotary, Stone & Wood Hybrid, Wooden Rotary, and Wooden Oil Extraction Machines.
4. `news.html` — **Product Updates & Bulletins**: Workshop updates, technical bulletins, and seasonal Vaagai wood notes.
5. `service.html` — **Services & FAQ**: Oil Extraction Machine services, replacement Vaagai wood parts, electrical supply options, and subsidy documentation FAQs.
6. `portfolio.html` — **Machinery Gallery**: Standard model catalog (M1 to M6) illustrating workshop configurations.
7. `contact.html` — **Contact Us**: C. Meyyur workshop address, phone, email, interactive WhatsApp enquiry form, and Google Maps embed.
8. `Vegas.html` — Preserved original route with safe canonical redirect to `index.html`.

## Verified Company Details
- **Company Name:** Aegan Anegan Industries Private Limited
- **Former Name:** Vishnu Engineering (est. October 2017)
- **Founder & Director:** Yuvaraja
- **Additional Director:** Loganathan
- **Motto:** Creation with Innovation
- **Guiding Purpose:** Our Health Comes First !
- **Factory Address:** No. 176/1, South Street, C. Meyyur, Thirukovilur to Thiruvennainallur Road, Vilupuram District, Tamil Nadu - 605803.
- **Phone / WhatsApp:** +91 8220 50 10 51
- **Email:** aegananeganindustries@gmail.com
- **Wider Ecosystem:** [AEGAM.IN](https://aegam.in)

## How to Test on a Separate GitHub Branch Before Deployment
To safely test these files without overwriting the production website:

1. **Create and switch to a new branch:**
   ```bash
   git checkout -b redesign-static-preservation
   ```

2. **Commit all updated files:**
   ```bash
   git add index.html about.html products.html news.html service.html portfolio.html contact.html Vegas.html css/ js/ README.md metadata.json
   git commit -m "Preserve genuine multi-page static website with Yuvaraja founder leadership and verified specs"
   ```

3. **Push the branch to your GitHub repository:**
   ```bash
   git push -u origin redesign-static-preservation
   ```

4. **Test locally in any browser:**
   Simply open `index.html` directly in Google Chrome, Firefox, or Safari, or run a simple local server:
   ```bash
   npx serve .
   # or
   python3 -m http.server 8000
   ```

5. **Deploy to GitHub Pages:**
   In your repository Settings &rarr; Pages, select the branch `redesign-static-preservation` and folder `/ (root)` to preview the live site.
