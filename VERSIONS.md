# Wedding Invitation — Version History (`sanket` Branch)

Every major design iteration on the `sanket` branch is version-tagged in Git so you can preview, compare, or switch back to any version anytime.

---

## Version Map

| Version | Git Tag | Commit | Style & Highlights |
| :--- | :--- | :--- | :--- |
| **v1** | `v1-coastal-card` | `cdfa12e` | **Centered Coastal Card** — Mobile-first `760px` centered card with editable `config.js`, 5-event timeline, modals (`MAP`, `STAY`, `TRAVEL`, `GALLERY`), WhatsApp RSVP, and `.ics`/Google Calendar export. |
| **v2** | `v2-widescreen-coastal` | `4096141` | **Full-Bleed Widescreen Coastal** — Edge-to-edge 100% desktop layout with custom 16:9 illustrated couple mandap hero, coastal umbrella Story backdrop, blush-curtain Celebrations backdrop, sunset beach dinner banner, and arched rattan-lantern RSVP footer. |
| **v3** | `v3-dynamic-sharp` | `5b50dc5` | **Dynamic Cinematic + Razor-Sharp Hero** — Replaced soft distant hero with a crisp photorealistic Indian Bride & Groom beachfront mandap photo, plus Silk Curtain Opening Gate, 60fps living rose-petal & bokeh canvas, 3D magnetic Polaroids, scroll-synced ceremony timeline rail, Day Filter pills, floating glass nav, Guided Auto-Tour (`▶`), and Live Guest Blessings Wall. |
| **v4** | `v4-canva-pro-dynamic` | `b799c65` | **Canva Pro Split Editorial Edition** — 50/50 torn-paper split spreads using exported Canva Pro artboards + right-edge dot nav. |
| **v5** *(Current)* | `v5-dynamic-elements-pro` | *latest on `sanket`* | **v3 Full-Bleed + Dynamic Animated Canva Elements (Best of Both)** — Restores v3's beloved full-bleed layout & razor-sharp Bride & Groom hero, layered with swaying transparent Canva floral vines, hanging flickering woven rattan lanterns, gold-shimmer title sweep, gliding luxury marquee ribbon, interactive **Gold-Foil Scratch Card** ("Save the Date"), expandable ceremony **Dress-Code Color Swatches**, flickering candle sparks over the sunset dinner banner, pulsing RSVP lantern halos, golden cursor stardust trail, Canva Pro Polaroids & right-edge dot nav. |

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

2. **Return to the latest `sanket` branch (`v5`):**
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
