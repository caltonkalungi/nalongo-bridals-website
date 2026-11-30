# Handover Demo, Hosting & Configuration Guide

## 1. Two-minute handover demo script

**0:00–0:15 — Introduce the client and purpose**  
“Hello. I am Agaba Mason Junior from KampalaCraft Studio. I developed this website concept for Nalongo Bridals, a bridal and traditional occasion-wear business at Ham Shopping Grounds in Kampala. The goal is to help customers discover the collections, understand buy and hire options, plan an occasion and contact the shop.”

**0:15–0:40 — Show the home page and design choices**  
“On the home page, customers immediately see the main services and the listed shop location. The burgundy, champagne and ivory colours create a bridal identity. Cormorant Garamond gives headings an editorial feel, while Plus Jakarta Sans keeps paragraphs and controls readable. The illustrated artwork is a local fallback; approved product photographs should replace it after the client authorises them.”

**0:40–1:05 — Demonstrate the collection filter**  
“Here, visitors can filter wedding gowns, Gomesi, modest bridal and entourage pieces. They can switch between Zipangisa hire and Zigula purchase. The displayed figures are illustrative only, so the customer is directed to confirm actual prices, deposits and stock with the shop.”

**1:05–1:30 — Demonstrate the signature estimator**  
“I can select a ceremony, choose hire or buy, adjust the bridesmaid count and set a delivery region. The page updates an itemised estimate and builds a WhatsApp message. This is a planning aid, not a confirmed quotation or delivery promise.”

**1:30–1:50 — Show location, readiness and contact**  
“The contact page lists the supplied Block S and Block U units, opening hours, phone numbers and social links. The date checker gives a planning prompt. The contact form needs the client’s Web3Forms key for automatic email submission; without that configuration it prepares a WhatsApp draft, which the visitor reviews and sends.”

**1:50–2:00 — Close and explain launch status**  
“The next steps are client approval, replacing images and estimates with confirmed information, testing actual message receipt and phone use, then publishing the approved site. Thank you.”

> Record an actual screen capture of the running site and speak the final script in your own words. Show a phone-sized viewport and a desktop viewport, the signature feature, and a real test message only after the receiving service is configured and verified. Upload the video to YouTube and add its public URL to your Moodle submission.

## 2. Recommended free static hosting: Netlify

This site is static HTML, CSS, JavaScript and SVG. Netlify is a practical free-host option because it can publish a folder of static files without a backend. The assessment requires the site to remain public through marking; check the host's current free-plan limits and service terms before deployment. Netlify's official pricing page describes its Free plan: [Netlify pricing](https://www.netlify.com/pricing/).

### Deploy by dragging the folder

1. Finish the client approval and configuration steps below. Run the site locally first; do not publish a draft with placeholder pricing or unauthorised images as final client facts.
2. Open [Netlify](https://app.netlify.com/) and create or sign in to an account.
3. Choose **Add new site** / **Deploy manually** (the labels may change), then drag the complete `agaba-mason-website` folder into the deploy area.
4. Wait for the deployment to finish and open the generated public URL. Keep the site name and URL safe for the submission.
5. Visit each page directly: `/`, `/collections.html`, `/packages.html`, and `/contact.html`. Check images, navigation, buttons, links and mobile menu.
6. Make corrections locally and redeploy the complete folder. Keep the same public site address active until marking is complete.

A Git-connected deployment is another option: push the project to a repository you control, then connect that repository in Netlify and choose the folder containing `index.html` as the publish directory. No build command is required for this plain static site.

## 3. Configure the contact service (required before claiming automatic delivery)

The site uses the Web3Forms JSON submission endpoint. Web3Forms requires an access key associated with a receiving email address. See the official [JavaScript integration documentation](https://docs.web3forms.com/how-to-guides/js-frameworks) and [API endpoint guide](https://docs.web3forms.com/getting-started/installation).

1. Ask the client which email inbox should receive website enquiries. Obtain explicit permission to use it.
2. Create/configure the Web3Forms project for that inbox using the official Web3Forms dashboard. The service sends a verification step to the receiving address.
3. Copy the access key from the service dashboard. Do not send it in a public post or paste it into a client-facing document.
4. Open `js/main.js`. At the top, find `SITE_CONFIG` and replace the empty `web3formsKey` string with the access key. Set `clientEmail` only if the client supplied and approved the address.
5. Deploy the changed project. Submit a test enquiry using an email/phone you control, then ask the client to confirm that the message arrived in the correct inbox. Check the response shown on the website.
6. Do not claim a message was delivered until the service returns success and the receiving inbox has been checked.

**Current prototype state:** the key and client email are blank. With no key, the contact form explains that the email service is not connected and creates a WhatsApp draft. The visitor must open WhatsApp and press **Send**. That is a manual hand-off, not automatic form delivery. The direct WhatsApp link and phone links are available, but the contact criterion is not complete until the actual receiving route is configured and tested.

## 4. Add approved social-media images

The JavaScript file starts with a `CLIENT_IMAGES` object. Its fields correspond to the image slots used by the website:

- `heroBride`
- `gownBallgown`
- `gownPlusSize`
- `gomesiKwanjula`
- `gomesiKukyala`
- `muslimBridal`
- `bridesmaidsSet`
- `accessoriesSet`

To add an image:

1. Ask the client to approve the actual photograph and its use on this student project website.
2. Obtain a stable, direct public image URL from an approved source. A social post page URL is not necessarily a direct image-file URL. Do not copy private or access-controlled media.
3. Paste the direct URL between the quotation marks for the matching field, for example: `heroBride: "https://example.com/approved-image.jpg",` (replace the example with the real approved URL).
4. Save and reload the site. Check the image and its crop on desktop and a real phone. Ensure the `alt` text describes the visible item accurately.
5. The page includes local SVG fallback illustrations. If a remote image fails, JavaScript restores the corresponding local artwork. The local fallbacks keep the page from showing a broken-image icon.

Do not remove or rename the fallback files unless you also update the `data-fallback` paths in the HTML.

## 5. Final pre-submission checklist

- [ ] Signed written permission from the client is saved separately and can be shown to the lecturer.
- [ ] Interview notes, actual competitor observations, sketches and mood board have been reviewed and completed.
- [ ] Client confirms all business facts, shop units, hours, phone / WhatsApp / social links and product categories.
- [ ] Client approves all photographs, logos, wording and displayed contact details.
- [ ] Replace all illustrative prices, deposits, estimator totals, delivery fees and time ranges with client-confirmed figures, or remove them.
- [ ] Confirm what each unit sells / hires; the current Block S / Block U recommendations are only suggested enquiry starting points.
- [ ] Add Web3Forms key, deploy, send a test message and confirm receipt in the approved inbox.
- [ ] Open the public link on an actual phone and desktop; test every page, image, link and interactive feature.
- [ ] Confirm there is no horizontal scrolling at a 360px screen width and that tap targets are comfortable.
- [ ] Record and upload the two-minute YouTube handover demo; include the public link in Moodle.
- [ ] Keep the live site available through marking and submit the ZIP with the required filename.

## 6. Important academic integrity and project notes

This is an AI-assisted starter implementation created with ChatGPT (OpenAI). The HTML, CSS and JavaScript comments identify the design-skill inspiration and external assets; the code should also be reviewed and personalised by the student. The examination instructions say every line must be the student's own and that code from an AI tool must be attributed. Follow the lecturer's policy: disclose assistance, rewrite or adapt the code as required, and be ready to explain it line by line. Do not claim the generated code was independently authored.

The assessment cover page labels the mode **INDIVIDUAL**, while the instructions on page 2 call it **group examination** and mention group submission. Ask the lecturer which submission arrangement applies; the website footer currently uses the student identity specified in the supplied brief.
