# All Things Denim RUNBOOK — how to actually run this thing

The site is the storefront window. This is the operating manual: how to make every
button real, how the fitting system works online and IRL, and how to throw Denim
Night 001 without losing money or your mind.

---

## 1. Make the site real (30 minutes total)

### 1a. Put it on the internet (5 min)
Repo → **Settings → Pages → Deploy from branch → `main` / root.**
Live at `https://draymond-eng.github.io/crispier/`. (Optional: rename the repo to
`bottoms-up` in Settings → General — GitHub redirects the old URL automatically.)
Later: buy `allthingsdenim.co (or atdenim.com)` (or similar), add a `CNAME` file — same as the consultant site.

### 1b. Capture signups for real (10 min)
Right now the waitlist/RSVP fall back to opening an email draft. To capture properly:
1. Create a free form at **formspree.io** (50 submissions/month free).
2. Copy the endpoint (`https://formspree.io/f/xxxxxxx`).
3. Paste it into `CONFIG.FORM_ENDPOINT` at the top of the script in `index.html`.
Every waitlist join and RSVP now lands in the Formspree dashboard + your inbox,
tagged with which button it came from.

### 1c. Backstage AI (optional, after 001)
There's deliberately no chatbot on the site. The AI worker earns its keep backstage:
drafting post-event follow-up emails with each guest's fit profile, and turning
try-on CSVs into vendor reports. To deploy when you're ready:
1. Deploy `worker/stylist.js` as a Cloudflare Worker (free) — step-by-step is at the
   top of that file.
2. Add your Anthropic API key as the `ANTHROPIC_API_KEY` secret.
3. Paste the worker URL into `CONFIG.AI_ENDPOINT` in `index.html`.
Cost control: the worker caps replies at 400 tokens; a busy month of chat costs
single-digit dollars.

---

## 2. The Fitting System

The core asset of the whole business is a **fit profile**: waist, hip, height band,
curvy flag. Everything hangs off those four values.

### Online (live today)
- **Fit Finder** (`index.html`) → guest enters measurements → ranked rack with a
  per-brand size (the engine encodes each brand's quirks: rigid runs small → size up,
  Abercrombie runs generous → size down, curve cuts for 12"+ waist-to-hip difference).
- **Fit Card** — one tap downloads a designed card (PNG) with their persona,
  measurements, and their size in every brand on their rack. It lives in their
  camera roll. **This is their membership card.**

### IRL (live today, battle-test at 001)
- **The Fit Bar** (`fitbar.html` — bookmark it on an iPad, it's unlisted):
  1. Staff measures the guest properly (soft tape: natural waist + fullest hip).
  2. Enter numbers → instant size sheet across all 20 brands, curve picks sorted first.
  3. "Log fitting" saves name + email + measurements to the device.
  4. End of night → **Export CSV** = your attendee list *with fit data attached*.
     No other event in town walks away with that.
- Guests who already have a Fit Card skip the line — racks read sizes straight off
  their phone.

### The data loop (this is the actual business)
Every event grows a list of people + fit profiles. That's what vendors pay to stand
in front of, and it's what makes event #2 better than #1 ("we texted you — Abercrombie
is bringing Curve Love in your size").

### Accuracy ladder (the tools for each rung are built)
1. **Favorite-jeans spec** (live in the Fit Finder): the "Measure my favorite jeans"
   tab builds a spec from a pair the guest already loves — garment truth beats size
   charts. Validate the engine this week: measure her best pair + her body, check the
   engine's calls, fix any offset that misses.
2. **Fit Bar re-measures** beat self-reported numbers — treat event measurements as
   the source of truth.
3. **Try-on outcomes** (live in the Fit Bar): after a guest tries the predicted size,
   tap ✓ Fit / ↑ Too small / ↓ Too big on their sheet. The calibration card tallies
   per brand and tells you when to bump an offset in `catalog.js` (3+ try-ons, majority
   one direction). Export the try-on CSV every night — this dataset IS the moat.
4. **Later**: phone-camera measurement estimation (AI vision) — solvable when there's
   traction; don't build it first.

---

## 2b. The Stylist Team

The stylists are the product differentiator IRL — the "total vibe" from the original
pitch. The site now recruits them (stylist application form) and the RSVP captures
who wants a free 15-min session, so you know demand before you hire anyone.

**Recruiting (all free channels):**
- Boutique sales associates who are great at fitting but capped at one store's brand
- Fashion-school students building a portfolio
- Local stylists on Instagram with small books — Denim Night = client pipeline for them

**Founding-team comp (keep it simple for 001):**
- Flat per-event rate ($75–100) + champagne + they keep any clients they win
- Later: paid 1:1 session bookings with rev share — but only after RSVPs prove
  people check the "stylist session" box

**Roles at 001:** Curve & Fit at the Fit Bar, Vintage/Rigid + Proportions on the
floor, Head of Vibes at the door. Every fitting logs which stylist ran it (Fit Bar
has a stylist field) — after two events you'll know who converts.

---

## 3. Denim Night 001 — the runbook

### The model
- **Venue:** free (the clubhouse). This is the unfair advantage — use it.
- **Vendors pay, guests sip.** 4–6 racks. Charge each vendor a flat table fee
  ($75–150) *or* 10% of night-of sales — flat fee is simpler for 001. Vendors keep
  their own checkout (their Square, their inventory, their returns). All Things Denim never
  touches stock.
- **Tickets:** free RSVP for 001 (fill the room, collect emails). From 002 on, $10–15
  including first glass — people show up to what they pay for.
- **Budget for 001:** champagne + plastic flutes ≈ $250, tape measures + signage ≈ $60,
  everything else is sweat. Two vendor fees cover it. Worst case you're out one
  date-night's money.

### Six weeks out
- [ ] Pick the date, put it on the site (`event-date` block in `index.html`)
- [ ] Recruit 4–6 vendors — full playbook, one-pager, scripts, and objection
      handling in **VENDOR-PITCH.md**. Waive fees for 001 founding vendors;
      the fee model starts at 002.
- [ ] Formspree live so RSVPs actually collect (§1b)

### Two weeks out
- [ ] Push RSVPs: club channels, both your networks, vendors' followings (make
      vendors post — it's their customers too)
- [ ] Print rack size-run cards (each vendor rack labeled by size range)
- [ ] Charge the iPad, bookmark `fitbar.html`, run 5 test fittings on friends

### Rack Reservations (the champagne moment, capped)
Everyone gets size-sorted racks via their Fit Card. The first ~15 RSVPs with a
complete fit profile ALSO get a personal pre-pulled rack: 5–8 pairs pulled from
vendor stock that afternoon, name card on a rolling rack. The RSVP form collects
the profile; vendors send size runs a week out (see VENDOR-PITCH.md). Cap it and
say the cap out loud — "15 rack reservations" drives early RSVPs with measurements
attached, which is exactly the data you want before doors.

### Night of — floor plan & flow
1. **Door:** check-in + champagne + "have you built your rack?" QR code to the site
2. **Fit Bar:** 2 people, soft tapes, the iPad. Target: 90 seconds per fitting
3. **Vendor racks:** around the room, size-sorted. Vendors sell, All Things Denim hosts
4. **Fitting area + the good mirror:** with friends nearby — honest-mirror culture
   is the product
5. **Exit:** "join the storefront waitlist" — catch them at peak joy

Staffing: door 1, fit bar 2, floor/vibes 1, you two floating. Friends work for
champagne.

### Success metrics for 001
- 40+ attendees, 25+ fittings logged, every vendor asks about 002 = smash hit
- The CSV from the Fit Bar is the real prize regardless of sales

### The morning after
- [ ] Export + back up the Fit Bar CSV
- [ ] Email attendees: thanks + their fit profile + "002 is coming"
- [ ] Ask each vendor: what sold, what sizes ran out (feeds the engine's offsets)
- [ ] Post the photos. Start the 002 vendor waitlist from inbound.

---

## 3b. How the money works

**Phase 1 — event profits (from 002):** vendor rack fees ($75–150 × 4–6) + tickets
($10–15 with first glass × 40–80) − ~$350 costs ≈ **$500–1,500 net per event.**
Profitable from the second event; quarterly cadence = $2–6k/yr.

**Sale Radar upkeep:** the `SALES` array at the top of `index.html`'s script holds
current brand promos with a verified date — refresh it with a quick scan every week
or two (delete expired entries; stale deals kill trust). The sustainable upgrade is
an affiliate/product API (ShopStyle Collective, Sovrn) — live prices AND commission
on every click; sign up once traffic exists.

**Phase 2 — better extraction, same events:** switch vendors from flat fees to ~10%
of sales once try-on data proves the room converts; add a sponsor ($250–1,000/night —
"the denim event with the measured audience" is an easy sponsor sell); paid 1:1
stylist sessions ($50–75, rev-shared) once RSVP checkboxes prove demand; affiliate
links on site recommendations for passive trickle.

**Phase 3 — the real business: license the format.** Denim Night is a box — fit tech,
runbook, vendor kit, brand. Organizers in other cities run it for a license fee or
rev share, sold through the existing Social Club Consultant funnel. Zero capex scale;
the calibrated fit engine + fit-report playbook is what copycats can't match.
The storefront waits until events print money repeatedly.

**The one rule:** never sell the guest list. Emails + measurements are trust.
Monetize access (vendors in the room, sponsors, aggregate fit reports) — never raw data.

---

## 4. What NOT to build yet
- ❌ Accounts/logins — the Fit Card in their camera roll is the account
- ❌ Inventory or e-commerce — vendors' problem, stay the connective tissue
- ❌ Native app — the site is the app until event #5 proves demand
- ❌ AI measurement-from-photo — cool later, distraction now

Ship events, collect fit profiles, let the data compound. 🥂
