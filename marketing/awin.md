# Awin affiliate links

Cheap Watts' Awin publisher account is EmpowerInsightLtd, publisher id
3143222. The "Worth a look" picks in `src/products.js` that have an `awin`
entry switch from Amazon to the retailer's own site once that programme has
approved us. Until then they keep using Amazon, so nothing breaks while an
application is pending.

## Programmes to join

Join each one in Awin (Advertisers > Join Programmes, or the profile link
below). Each advertiser approves applications themselves.

| Pick on the site | Programme | Awin id | Profile |
|---|---|---|---|
| EcoFlow portable power station | EcoFlow UK (rejected 5 Nov 2026, see Rejections) | 51797 | https://ui.awin.com/merchant-profile/51797 |
| Anker SOLIX portable power station | Anker UK | 36326 | https://ui.awin.com/merchant-profile/36326 |
| Dehumidifier with a laundry mode | Meaco UK | 31711 | https://ui.awin.com/merchant-profile/31711 |
| Heated airer with a cover | Lakeland | 1751 | https://ui.awin.com/merchant-profile/1751 |
| Electric blanket or heated throw | Dimplex UK | 130445 | https://ui.awin.com/merchant-profile/130445 |
| Air fryer, slow cooker | Tower Housewares | 20823 | https://ui.awin.com/merchant-profile/20823 |

Once considered for heat pump tumble dryers and smart thermostats: AO.com
(19526), Currys (1599) and tado (24881). All three have since rejected us (see
Rejections), and their sites block automated checks, so landing pages need
checking by hand before any reapplication goes live.
Meross (107077) approved us on 11 Nov 2026 but sells from one shop in US dollars,
including to the UK, so Jon decided on 13 Nov 2026 not to use it (see below).

## Approved programmes

| Programme | Awin id | Approved | Terms | Where it appears |
|---|---|---|---|---|
| Simply LED | 5190 | 3 Nov 2026 | [5190-simply-led.md](awin-terms/5190-simply-led.md) | `/cost-to-run/lights/`, the LED bulbs pick (`led-bulbs`), the LED blog post |
| Tower Housewares | 20823 | 5 Nov 2026 | Terms PDF still to read (approval email: up to 6% commission, 30-day cookie) | Air fryer and slow cooker gift page (5 products), the `airfryer` and `slowcooker` picks on the oven, air fryer and slow cooker running-cost pages and blog posts |
| Swan Products | 16860 | 6 Nov 2026 | Terms PDF still to read (approval email: 10% commission on all products) | Three Swan products on the air fryer and slow cooker gift page (Nordic Duo air fryer, 1.5 and 6.5 litre slow cookers) |
| Meaco | 31711 | 6 Nov 2026 | Terms PDF still to read | The `dehumidifier` pick (Meaco's dehumidifiers page): heated airer and dehumidifier running-cost pages, the heated airer v tumble dryer post, and the tool's results for those appliances |
| Shelly UK | 121796 | 12 Nov 2026 | Terms PDF still to read ("Cheap Watts/Awin terms/121796*.pdf"); Awin's API shows deep linking allowed, GBP, 4% commission | The `monitor-plug` pick ("Smart plug with energy monitoring"), linking to the Shelly Plus Plug UK (UK 13A plug with power and energy metering, £22.90 on 13 Nov 2026, in stock), shown on about 17 running-cost pages, the planner and blog posts. Jon chose Shelly over Meross on 13 Nov 2026. The gift guide still uses the TP-Link Tapo P110 |

## When an advertiser approves Cheap Watts (do this every time)

1. **Spot it.** Awin emails jon@jondoesflow.com from no-reply@awin.com when a
   programme approves or rejects us. A rejection gives the reason; log it below
   and fix the site if the reason is about the site.
2. **Read the terms before linking.** The terms PDF is at
   `https://ui.awin.com/awin/affiliate/3143222/merchant-profile-terms/<id>/download-terms-pdf?locale=en_US`
   and needs Jon's Awin login, so Jon's Cowork downloads it into OneDrive
   (`Cheap Watts/Awin terms/`). Summarise it in `marketing/awin-terms/<id>-<name>.md`:
   whether editorial content and direct linking are allowed, the commission
   basis, paid search and discount code rules, brand guidelines. Stop and ask
   Jon if content sites or direct links aren't allowed.
3. **Pick products that fit a page we have.** Two to six products from the
   retailer's own site that match an existing page (running costs, gift guide,
   a blog post). Record every figure from the product page with its source URL
   and `lastChecked` date: power, price in whole pence, pack size. Anything the
   page doesn't state is null and listed as a TODO, never guessed.
4. **Wire it in.** Add the id to `src/awinJoined.js`, give the products their
   `awin` entry (`{ mid, retailer, url }`) in the right data file
   (`src/products.js`, `src/giftProducts.js`, `src/lightingProducts.js`), and
   add a "Worth a look" pick where a post or page should carry it. Links go
   through `src/affiliateLink.js`, which adds the clickref, `rel="sponsored nofollow"`
   and the new tab.
5. **Give it a page if none fits.** A running-cost page or gift page section
   when the product has a running cost to show; otherwise a blog topic at the
   top of `content/blog/TOPICS.md`, or a post written now under the blog
   workflow in CLAUDE.md.
6. **Check and raise a PR.** `npm run lint`, `npm run test:unit`,
   `npm run build`, `npx playwright test`. One PR titled
   "Awin approval: <programme>", subscribed, reviewed by Claude (see
   CLAUDE.md, "Reviews"), then merged by the Awin check itself: on
   16 November 2026 Jon approved merging approval and offer PRs without
   waiting for him, as long as checks are green, the review has passed and
   the PR only touches offers, picks and these notes. Jon gets a summary
   afterwards. Blog posts follow the blog workflow. Add a row to the table
   above.

## Approved but not used

| Programme | Awin id | Approved | Why not used |
| --- | --- | --- | --- |
| brkox | 129093 | 9 Nov 2026 | LED light kits for LEGO sets, sold to US collectors in US dollars. Jon decided on 11 November 2026: US-only, so don't use it. |
| Meross Smarthome | 107077 | 11 Nov 2026 | Sells to UK buyers in US dollars ($30.99 for the UK MSS315MA 2-pack on 11 Nov 2026). Jon decided on 13 Nov 2026 to drop it and use Shelly for the smart plug pick. |
| BLUETTI UK | 32273 | 18 Nov 2026 | Waiting for terms: "Cheap Watts/Awin terms/32273*.pdf" is not in OneDrive yet. Awin's API shows a UK programme in GBP with deep linking allowed and 5% commission, and the shop (bluettipower.co.uk) prices in GBP. Its vouchers (among them APEXAFF6 and EL400AFF6, an extra 6% off two power station ranges, until 7 Dec 2026; EL100MAFF6OFF, 6% off the Elite 100 mini, until 24 Feb 2027; and EL30MAFF5, 5% off the Elite 30 mini, until 29 Jan 2027) wait until the terms are read. |

## Rejections

| Programme | Awin id | Date | Reason given | What we did |
|---|---|---|---|---|
| Wickes | 1563 | 3 Nov 2026 | "Our systems are blocking content on your site" | Static content for crawlers, About, Contact and Affiliate disclosure pages (PR #46); reapply |
| The Range | 5238 | 3 Nov 2026 | "Dead URL, page not found" | As above; check the website address on the Awin profile; reapply |
| Currys | 1599 | 3 Nov 2026 | Not found in email | Reapply on or after 4 Dec 2026 |
| Cosori UK | 119831 | 4 Nov 2026 | "Site does not complement advertiser brand" | A brand-fit judgement, not a fault on the site; nothing to fix. Air fryer links stay with Tower (20823). Reapply later only with a reason, such as Cosori products on the air fryer page |
| SharkNinja UK | 8059 | 5 Nov 2026 | "Site does not complement advertiser brand" | Brand fit, nothing to fix on the site |
| AO.com | 19526 | 5 Nov 2026 | Not recorded: the email was no longer in the mailbox when checked | Reapply later |
| EcoFlow UK | 51797 | 5 Nov 2026 | "The monthly pageviews are insufficient to meet our needs" | Traffic, not a fault on the site; nothing to fix. The EcoFlow pick on the solar tool keeps its Amazon fallback. Reapply once monthly page views have grown |
| Morphy Richards UK | 115194 | 11 Nov 2026 | "Site does not complement advertiser brand" | Brand fit, nothing to fix on the site. Kettle and slow cooker picks stay on Amazon and Tower |
| Robert Dyas | 1528 | By 13 Nov 2026 | Not found in email: shown as rejected in Awin's API on 13 Nov 2026 | Reapply later |
| Lakeland | 1751 | By 13 Nov 2026 | Not found in email: shown as rejected in Awin's API on 13 Nov 2026 | The heated airer pick (`airer`) keeps its Amazon fallback, so nothing on the site changes. Reapply later |
| tado UK | 24881 | By 13 Nov 2026 | Not found in email: shown as rejected in Awin's API on 13 Nov 2026 | Not wired in; nothing to change. Reapply later |
| Heat Holders | 25357 | By 13 Nov 2026 | Not found in email: shown as rejected in Awin's API on 13 Nov 2026 | Not wired in; nothing to change. Reapply later |
| SMEG | 74372 | 24 Nov 2026 | "Not looking to partner right now" | Not about the site; nothing to fix. Not wired in, so nothing on the site changes. Reapply later |
| Pro Breeze | 19716 | 7 Dec 2026 | "Unfortunately, we're unable to approve your application at this time" | No reason about the site, so nothing to fix. Not wired in, so nothing on the site changes. Reapply later |
| Heatable | 18758 | By 30 Dec 2026 | Not found in email: shown as rejected in Awin's API on 30 Dec 2026, and no email mentions Heatable | Not wired in; nothing to change. Reapply later |

## Syncing with the Awin API (optional)

With an API token from Awin (Account > API Credentials), the sync script
checks every programme at once:

    AWIN_TOKEN=... node scripts/awin-sync.mjs

It reads which programmes have approved us, asks Awin's link builder to accept
each landing page, and rewrites `src/awinJoined.js`. Commit that file and the
site switches those picks over. The token must never be committed or put in the
site's code; the links themselves only carry the publisher id.

In the cloud sessions the token is saved as a network secret for api.awin.com
on the "Cost of living" environment (added 9 November 2026), so no variable is
needed there: run the script with `NODE_USE_ENV_PROXY=1 AWIN_TOKEN=proxy-injected` (Node's fetch only goes through the proxy with that flag) and the proxy
puts the real token in. Don't paste the token into chat or a file.

## Offers and discount codes

Offers from joined programmes come from Awin's offers API:

    POST https://api.awin.com/publisher/3143222/promotions
    {"filters":{"membership":"joined","status":"active","type":"all"},"pagination":{"page":1,"pageSize":200}}

Only offers that fit what the site covers go in `src/offers.js` (energy-saving
kit and products we already list; not vacuums, slushie makers and the like).
Each keeps Awin's start and end time. The build leaves out ended offers and an
inline script hides any that end, or haven't started, between deploys, so an
expired offer never shows. They appear on `/offers/` and on the pages named in
each offer's `places`.

Rules: only codes Awin lists for us (never codes found elsewhere), keep within
each programme's terms (Simply LED: codes over 12% need their agreement), and
reword the title plainly without adding claims. The thrice-daily Awin check
refreshes the list and opens a PR when it changes.

First run, 9 November 2026: 25 offers live (Swan, Tower, Simply LED; none from
Meaco). Four picked: Tower AIRFRYER (to 15 Nov), Swan Nordic Duo £50 off (to
30 Nov), Swan SWAN12 (to 31 Dec), Simply LED BULBS10 (to 2030).

16 November 2026: Tower AIRFRYER ended on 15 Nov and came out. Two new offers
not added: Tower BUNDLES (20% off kettle and toaster sets, pan sets and bread
bins, 16 to 22 Nov) and Swan FLOOR (20% off floorcare, 16 to 22 Nov), as
neither is energy-saving kit.

16 November 2026 (evening): added two upcoming codes that Awin lists with exact
times, both 25% off most of the site, from the retailers whose air fryers and
slow cookers the site already promotes (Swan's excludes sale items): Tower BLACKFRIDAY (23 Nov 00:01 to 29 Nov 23:59 UTC) and Swan
BLACKFRIDAY (23 Nov 00:01 to 30 Nov 23:59 UTC). They stay hidden until they
start. Not added: Tower's Slush 'n' Whip £100 off (25 to 30 Nov), not
energy-saving kit.

30 November 2026: Tower BLACKFRIDAY ended on 29 Nov at 23:59 UTC and Awin no
longer lists it, so it came out. The offer tests that used it as their example
now use Simply LED BULBS10 (2020 to 2030). Swan BLACKFRIDAY and the Swan Nordic
Duo offer end tonight (30 Nov, 23:59 UTC) and will come out on the next check.

30 November 2026 (evening): Awin dropped the Swan Nordic Duo offer a few hours
before its end, so it came out. Added two Christmas gifting codes, both GIFT, on
`/offers/` only: Tower (20% off selected Christmas products, 1 Dec 00:01 to
18 Dec 23:59 UTC) and Swan (20% off full-price items in its gifting range, £39.99
minimum, excludes microwaves and spares, 1 Dec 00:01 to 6 Dec 23:59 UTC). Each
gifting page lists a few slow cookers and an air fryer among kettles, toasters,
cleaners and the like, so the codes fit the offers page. They don't go on the
air fryer and slow cooker gift page, because neither range includes the models
that page lists and a reader there could assume the code covers them. Swan
BLACKFRIDAY ends at 23:59 tonight and comes out on the next check. The offer
unit tests now check every offer's window instead of naming short-lived codes.

1 December 2026: Swan BLACKFRIDAY ended on 30 Nov at 23:59 UTC and Awin no
longer lists it, so it came out. No test named it, so none needed changing.

2 December 2026: added Swan's sale price on its 20 litre dehumidifier (£149.99
instead of £199.99, no code, 2 Dec 09:01 to 31 Jan 2027 09:00 UTC), checked on
Swan's product page the same morning. It goes on `/offers/` and the dehumidifier
running-cost page, as the site already covers dehumidifiers. Awin also listed a
BLUETTI code, EL30MAFF5 (5% off the Elite 30 mini, until 29 Jan 2027); like
BLUETTI's other codes it waits until the terms are read.

7 December 2026: Swan GIFT ended on 6 Dec at 23:59 UTC and Awin no longer
lists it, so it came out. No test named it, so none needed changing.

7 December 2026 (afternoon): not added: Swan's handheld carpet cleaner at
£29.99 with a free cleaning solution (7 Dec 10:47 to 31 Dec 23:59 UTC), as the
site doesn't cover carpet cleaners and it isn't energy-saving kit.

14 December 2026 (evening): added two more GIFT codes, both 20% off selected
items in Christmas gifting ranges that include slow cookers and an air fryer:
Swan GIFT (14 Dec 18:23 to 20 Dec 23:59 UTC, full-price orders over £39.99) and
Tower GIFT (19 Dec 00:01 to 22 Dec 23:59 UTC), which follows on from the Tower
GIFT offer ending on 18 Dec. On /offers/ only, like the earlier GIFT codes; the
Tower one stays hidden until it starts.

15 December 2026: added two upcoming Tower codes, both on almost everything for
orders over £49.99 (excluding sale, clearance, microwaves and spares): BOXING,
25% off (24 Dec 00:01 to 27 Dec 23:59 UTC), and NEWYEAR, 22% off (30 Dec 00:01
to 10 Jan 23:59 UTC). On /offers/ only, and hidden until they start. Unlike
BLACKFRIDAY they stay off the air fryer gift and running-cost pages: on 15 Dec
three of the five Tower picks there were on sale (which the codes exclude) and
the other two each cost under £49.99, so a reader there could assume a code
covers a pick when it doesn't. Both landing pages load.

17 December 2026: added Swan's matching codes, both on eligible full-price
items when you spend £39.99 or more: BOXING, 25% off (24 Dec 00:01 to 27 Dec
23:59 UTC; excludes "NPP", microwaves, refrigeration, spares and clearance, so
the site says "some other lines" rather than guess what NPP means), and
NEWYEAR, 21% off (30 Dec 00:01 to 10 Jan 23:59 UTC; excludes items on sale,
microwaves, refrigeration, spares and clearance). On /offers/ only and hidden
until they start: the codes exclude sale items and the Swan picks on the gift
and cost pages weren't checked against them. Both landing pages load.

19 December 2026: the first Tower GIFT code (4193327) ended on 18 Dec at 23:59
UTC and Awin no longer lists it, so it came out. No test named it. The second
Tower GIFT code (4208676, 19 to 22 Dec) started today; Tower's gifting page
still lists some of its slow cookers and an air fryer, so its wording stands.

21 December 2026: Swan GIFT (4208684) ended on 20 Dec at 23:59 UTC and Awin no
longer lists it, so it came out. No test named it.

23 December 2026: the second Tower GIFT code (4208676) ended on 22 Dec at 23:59
UTC and Awin no longer lists it, so it came out. No test named it.

28 December 2026: Tower BOXING (4209511) and Swan BOXING (4212626) ended on
27 Dec at 23:59 UTC and Awin no longer lists either, so both came out. No test
named them.

30 December 2026: Awin now gives Swan SWAN12 (2563170) an end of 31 Dec 2027
at 14:31 UTC, a year later than the date the site had, so its end date moved.
Everything else Awin lists for it is unchanged.

## Disclosure

Every pick is labelled as an affiliate link wherever it appears, and the
screen reader text names the retailer ("Lakeland, opens in a new tab").
Clicks show in Umami as `affiliate-click`, with `retailer` alongside
`product` and `place`.
