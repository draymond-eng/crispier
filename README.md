# 👖 All Things Denim

**Denim shopping, finally easy.** Buying jeans is hard — All Things Denim makes it easy and fun,
online and IRL.

Tell us your measurements once. We build **your rack**: the jeans that will actually fit,
with the right size to order in every brand. Then come try them on at a Denim Night —
champagne at the door.

## What's here

| File | What it is |
|---|---|
| `index.html` | The app: Fit Finder, Your Rack, Denim Persona, Fit Card download, AI Stylist chat, Denim Night RSVP, storefront waitlist |
| `fitbar.html` | **The Fit Bar** — staff tool for events: measure a guest, get their size in every brand, log fittings, export the night's CSV |
| `catalog.js` | Shared catalog + sizing engine (brand quirks, curve cuts, US size conversion) |
| `worker/stylist.js` | Cloudflare Worker that gives the AI Stylist a real Claude brain |
| `RUNBOOK.md` | **Start here** — how to make every button real + the full Denim Night 001 operating plan |

## The fitting system

1. **Online:** Fit Finder → measurements → ranked rack with per-brand sizes
   (rigid-runs-small size-ups, vanity-sizing size-downs, curve cuts for 12"+ waist-to-hip)
2. **The Fit Card:** one tap downloads a designed card with your persona, measurements,
   and your size in every brand — it lives in your camera roll and works at every event
3. **The Fit Bar:** at events, staff measure you properly once; your profile then works
   at every rack in the room — and every event after
4. **The data loop:** every event exports attendees *with fit profiles attached* —
   that's what vendors pay to stand in front of

## Roadmap

1. **Shipped** — Fit Finder, Your Rack, Fit Card, Sale Radar, Fit Bar, try-on calibration
2. **Next** — Denim Night 001 (vendors via VENDOR-PITCH.md, ops via RUNBOOK.md)
3. **Then** — fit profiles that follow guests event to event; backstage AI for
   follow-ups and vendor reports (worker/stylist.js)
4. **The dream** — the All Things Denim storefront: book a rack, champagne at the door

## Run it

Open `index.html`. To go live: GitHub Pages (Settings → Pages → `main` / root).
To make signups + the AI real: see `RUNBOOK.md` — about 30 minutes total.

---

*Sizing suggestions are estimates from published size charts and brand fit reputations —
always check the brand's own chart before ordering.*
