# Alder & Stone: interior design studio website

Static site in HTML, CSS and vanilla JavaScript. No build step.

## Run it
Open `index.html` in a browser, or run `python -m http.server 8000` in this folder and visit http://localhost:8000.
An internet connection is needed for the photos and fonts.

## Customize
| What | Where |
|---|---|
| Phone, WhatsApp, email, address, hours, social links | `CONFIG` in `js/data.js` |
| Photos, services, projects, testimonials, process | `js/data.js` |
| Colors, fonts, spacing | `:root` in `css/style.css` |
| Studio name, headings, SEO tags, Schema.org data, budget ranges | `index.html` |

The studio name "Alder & Stone" is made up. Search and replace it in `index.html` and `js/data.js`, and check that it (or your own name) is free to use.

## Connect the contact form
By default nothing is sent, and the success message says so. To receive inquiries, create a form endpoint
(for example with Formspree) and paste its URL into `CONFIG.formEndpoint`. The handler is `submitInquiry()` in `js/main.js`.
Add a privacy notice and spam protection before collecting real inquiries.

## Before launch
- [ ] Replace the placeholder contact details, social links and `example.com`.
- [ ] Replace the sample projects (stock photos, invented areas and timelines) with your own work.
- [ ] Replace the invented testimonials with real ones you have permission to publish, or remove the section.
- [ ] Remove the "sample" and "placeholder" notes under the Portfolio and Testimonials headings once that is done.
- [ ] Check every photo loads and suits its caption.
- [ ] Check the claims in the copy (weekly updates, written specifications and so on) match how you work.

## Image credits
Photos are hot-linked from Unsplash (https://unsplash.com/license).
