# Wedding Invitation — Version History (`sanket` Branch)

Every major design iteration on the `sanket` branch is version-tagged in Git so you can preview, compare, or switch back to any version anytime.

---

## Version Map

| Version | Git Tag | Commit | Style & Highlights |
| :--- | :--- | :--- | :--- |
| **v1** | `v1-coastal-card` | `cdfa12e` | **Centered Coastal Card** — Mobile-first `760px` centered card with editable `config.js`, 5-event timeline, modals (`MAP`, `STAY`, `TRAVEL`, `GALLERY`), WhatsApp RSVP, and `.ics`/Google Calendar export. |
| **v2** | `v2-widescreen-coastal` | `4096141` | **Full-Bleed Widescreen Coastal** — Edge-to-edge 100% desktop layout with custom 16:9 illustrated couple mandap hero, coastal umbrella Story backdrop, blush-curtain Celebrations backdrop, sunset beach dinner banner, and arched rattan-lantern RSVP footer. |
| **v3** | `v3-dynamic-sharp` | `5b50dc5` | **Dynamic Cinematic + Razor-Sharp Hero** — Replaced soft distant hero with a crisp photorealistic Indian Bride & Groom beachfront mandap photo, plus Silk Curtain Opening Gate, 60fps living rose-petal & bokeh canvas, 3D magnetic Polaroids, scroll-synced ceremony timeline rail, Day Filter pills, floating glass nav, Guided Auto-Tour (`▶`), and Live Guest Blessings Wall. |
| **v4** *(Current)* | `v4-canva-pro-dynamic` | *latest on `sanket`* | **Canva Pro Dynamic Edition** — Combines **real Canva Pro 1080p exported elements** (jasmine mogra & crimson rose sunset canopy, torn-paper coastal umbrella split spread, 5-Polaroid bridal mehendi & lantern scrapbook collage, torn-paper candlelit beachside dinner split) + Canva-Pro-style right-edge vertical dot navigator + the razor-sharp Bride & Groom hero + all v3 dynamic animations & interactivity. |

---

## Connected Canva Pro Designs (Editable Anytime in Your Canva Pro Account)
- **Canva Pro Interactive Wedding Website (`DAHdIJxjkc4`):** https://www.canva.com/d/7bi9ym3yuiiwIVr
- **Canva Pro 5-Slide Coastal Visual Asset Deck (`DAHdIPMHSL8`):** https://www.canva.com/d/DHr3_geb9Y3nz-F

---

## How to Preview or Switch Between Versions

1. **Preview any older version (read-only check):**
   ```bash
   git checkout v3-dynamic-sharp       # or v2-widescreen-coastal / v1-coastal-card
   ```
   Then refresh `http://127.0.0.1:8766/` in your browser.

2. **Return to the latest `sanket` branch (`v4`):**
   ```bash
   git checkout sanket
   ```

3. **Keep an earlier version permanently on a new branch if you prefer it:**
   ```bash
   git checkout -b final-wedding v3-dynamic-sharp
   ```

---

## How to Edit Names, Dates, Venues & WhatsApp Link
All placeholder text, events, venues, WhatsApp number, Google Maps URL, and image paths live in **`config.js`**. Update that single file and refresh!
