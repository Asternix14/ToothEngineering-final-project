# Tooth Engineering website

Eight-page site for Tooth Engineering, Dr. Michael J. Ruelf's pediatric dentistry and orthodontics office in Tampa. The theme is a toy train: the practice is "Tooth Engineering", so the tooth is the engineer.
Plain HTML, CSS and vanilla JS. No build step: open `index.html` in a browser.

Content source: the client's current site, toothengineering.com.

## Pages
| File | What is on it |
| --- | --- |
| `index.html` | Train hero, hours/insurance/address, ages route, services, Dr. Ruelf, emergency signal |
| `dental-care.html` | Checkups, cleanings, fluoride, fillings, special needs care |
| `ages.html` | What to expect at each age, from pregnancy to teens |
| `orthodontics.html` | First check around age 7, braces and Invisalign, FAQ |
| `dr-ruelf.html` | Bio and training |
| `new-patients.html` | First visit, what to bring, insurance, payment, cancellations |
| `emergencies.html` | Knocked-out tooth, toothache, broken jaw |
| `contact.html` | Request form, hours, directions, map |

Nav, mobile menu, footer and the mobile Call / Request bar are copied identically on every page.

## Review mode
Add `?review` to any page URL to outline unconfirmed details. They carry a `data-placeholder` attribute.

## Before launch
- PLACEHOLDER: Dr. Ruelf's photo and the practice's real logo. The tooth drawings stand in for both.
- PLACEHOLDER: form endpoint. Replace `YOUR_FORM_ID` in `contact.html`. Until then the form asks visitors to call.
- PLACEHOLDER: privacy policy page.
- The health history form links to the PDF on the current site. Copy it into `assets/` before that site is replaced.
- Ask the client to confirm the insurance list and the medical advice wording.
- Change `og:image` to a full web address once the domain is set.
