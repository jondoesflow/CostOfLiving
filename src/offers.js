// Offers from Awin programmes Cheap Watts has joined, copied from Awin's offers
// API (POST /publisher/{id}/promotions) and picked for fit: only offers on
// things the site already talks about. Each runs from `starts` to `ends`
// (Awin's own times, UTC). Pages leave out offers that have ended when they're
// built, and a small script hides any that end (or haven't started) between
// builds, so an expired offer never shows.
//
// `places` says where each offer appears: "offers" is the /offers/ page,
// "gifts:<category>" a gift guide page, "cost:<appliance>" a running-cost page,
// "lights" the lighting page and "blog:<slug>" a blog post.
import { AWIN_JOINED } from "./awinJoined.js";
import { awinUrl } from "./products.js";

export const OFFERS = [
  {
    id: 4193327, mid: 20823, retailer: "Tower",
    title: "20% off selected Tower Christmas gifts",
    detail: "Tower's code for selected products in its Christmas gifting range, which includes some of its slow cookers and an air fryer.",
    code: "GIFT",
    url: "https://www.towerhousewares.co.uk/products/gifting",
    starts: "2026-12-01T00:01:00Z", ends: "2026-12-18T23:59:00Z",
    places: ["offers"],
    checked: "2026-11-30",
  },
  {
    id: 4208676, mid: 20823, retailer: "Tower",
    title: "20% off selected Tower Christmas gifts",
    detail: "Tower's code for selected products in its Christmas gifting range, which includes some of its slow cookers and an air fryer.",
    code: "GIFT",
    url: "https://www.towerhousewares.co.uk/products/gifting",
    starts: "2026-12-19T00:01:00Z", ends: "2026-12-22T23:59:00Z",
    places: ["offers"],
    checked: "2026-12-14",
  },
  {
    id: 4209511, mid: 20823, retailer: "Tower",
    title: "25% off most of Tower's range on orders over £49.99",
    detail: "Tower's Boxing Day code for orders over £49.99. Excludes items already on sale, clearance, microwaves and spares.",
    code: "BOXING",
    url: "https://www.towerhousewares.co.uk/pages/boxing-day-sale",
    starts: "2026-12-24T00:01:00Z", ends: "2026-12-27T23:59:00Z",
    places: ["offers"],
    checked: "2026-12-15",
  },
  {
    id: 4209515, mid: 20823, retailer: "Tower",
    title: "22% off most of Tower's range on orders over £49.99",
    detail: "Tower's New Year code for orders over £49.99. Excludes items already on sale, clearance, microwaves and spares.",
    code: "NEWYEAR",
    url: "https://www.towerhousewares.co.uk/pages/new-year-sale",
    starts: "2026-12-30T00:01:00Z", ends: "2027-01-10T23:59:00Z",
    places: ["offers"],
    checked: "2026-12-15",
  },
  {
    id: 4212626, mid: 16860, retailer: "Swan",
    title: "25% off full-price Swan items when you spend £39.99 or more",
    detail: "Swan's Boxing Day code for eligible full-price items. Excludes microwaves, refrigeration, spares, clearance and some other lines (see Swan's terms).",
    code: "BOXING",
    url: "https://shop.swan-brand.co.uk/pages/boxing-day-sale",
    starts: "2026-12-24T00:01:00Z", ends: "2026-12-27T23:59:00Z",
    places: ["offers"],
    checked: "2026-12-17",
  },
  {
    id: 4212627, mid: 16860, retailer: "Swan",
    title: "21% off full-price Swan items when you spend £39.99 or more",
    detail: "Swan's New Year code for eligible full-price items. Excludes items already on sale, microwaves, refrigeration, spares and clearance.",
    code: "NEWYEAR",
    url: "https://shop.swan-brand.co.uk/pages/new-year-sale",
    starts: "2026-12-30T00:01:00Z", ends: "2027-01-10T23:59:00Z",
    places: ["offers"],
    checked: "2026-12-17",
  },
  {
    id: 4208684, mid: 16860, retailer: "Swan",
    title: "20% off selected Swan Christmas gifts",
    detail: "Swan's code for selected items in its Christmas gifting range, which includes some of its slow cookers and an air fryer. Full-price orders over £39.99 only.",
    code: "GIFT",
    url: "https://shop.swan-brand.co.uk/products/gifting",
    starts: "2026-12-14T18:23:00Z", ends: "2026-12-20T23:59:00Z",
    places: ["offers"],
    checked: "2026-12-14",
  },
  {
    id: 4195712, mid: 16860, retailer: "Swan",
    title: "£50 off the Swan 20 litre dehumidifier",
    detail: "Sale price on Swan's website, £149.99 instead of £199.99 (2 December 2026), no code needed.",
    code: null,
    url: "https://shop.swan-brand.co.uk/dehumidifiers/swan-20-litre-dehumidifier",
    starts: "2026-12-02T09:01:00Z", ends: "2027-01-31T09:00:00Z",
    places: ["offers", "cost:dehumidifier"],
    checked: "2026-12-02",
  },
  {
    id: 2563170, mid: 16860, retailer: "Swan",
    title: "12% off full-price Swan orders over £39.99",
    detail: "Applies to full-price orders over £39.99 on Swan's website.",
    code: "SWAN12",
    url: "https://shop.swan-brand.co.uk/",
    starts: "2024-01-29T14:40:00Z", ends: "2026-12-31T14:31:00Z",
    places: ["offers", "gifts:air-fryers-slow-cookers"],
    checked: "2026-11-09",
  },
  {
    id: 919337, mid: 5190, retailer: "Simply LED",
    title: "10% off your next order at Simply LED",
    detail: "UK only. Simply LED's standard terms apply.",
    code: "BULBS10",
    url: "https://www.simplyled.co.uk/",
    starts: "2020-05-19T12:35:00Z", ends: "2030-05-30T22:59:00Z",
    places: ["offers", "lights", "blog:is-it-worth-switching-to-led-bulbs"],
    checked: "2026-11-09",
  },
];

// Offers for a place that haven't ended by `now`, from programmes we've joined.
// Ones that haven't started yet are included so the page script can reveal
// them on the day; offerActive says whether one is running now.
export const offersFor = (place, now = new Date(), joined = AWIN_JOINED) =>
  OFFERS.filter((o) => o.places.includes(place) && joined.includes(o.mid) && new Date(o.ends) > now)
    .sort((a, b) => new Date(a.ends) - new Date(b.ends));

export const offerActive = (o, now = new Date()) => new Date(o.starts) <= now && now < new Date(o.ends);

export const offerLink = (o, clickref) => awinUrl(o.mid, o.url, clickref);
