import { test } from "node:test";
import assert from "node:assert/strict";
import { OFFERS, offersFor, offerActive, offerLink } from "../../src/offers.js";

// Simply LED BULBS10 runs from 19 May 2020 to 30 May 2030, so the examples below
// don't break each time a short-lived code ends and comes out of OFFERS.
const bulbs = OFFERS.find((o) => o.id === 919337);

test("an offer is only active between its start and end", () => {
  assert.equal(offerActive(bulbs, new Date("2020-05-01T12:00:00Z")), false);
  assert.equal(offerActive(bulbs, new Date("2026-11-10T12:00:00Z")), true);
  assert.equal(offerActive(bulbs, new Date("2030-06-01T00:00:00Z")), false);
});

test("every offer is hidden before it starts, shows once started and is gone after it ends", () => {
  const all = OFFERS.map((o) => o.mid);
  for (const o of OFFERS) {
    const starts = new Date(o.starts).getTime();
    const ends = new Date(o.ends).getTime();
    assert.equal(offerActive(o, new Date(starts - 60000)), false, `${o.id} before start`);
    assert.equal(offerActive(o, new Date(starts)), true, `${o.id} at start`);
    assert.equal(offerActive(o, new Date(starts + 60000)), true, `${o.id} after start`);
    assert.equal(offerActive(o, new Date(ends)), false, `${o.id} at end`);
    for (const place of o.places) {
      assert.ok(offersFor(place, new Date(starts - 60000), all).includes(o), `${o.id} kept for the page script before it starts (${place})`);
      assert.ok(!offersFor(place, new Date(ends), all).includes(o), `${o.id} left out once ended (${place})`);
    }
  }
});

test("an offer only shows in the places it lists", () => {
  const all = OFFERS.map((o) => o.mid);
  for (const o of OFFERS) {
    const during = new Date(new Date(o.starts).getTime() + 60000);
    assert.ok(!offersFor("cost:not-a-real-page", during, all).includes(o), `${o.id} outside its places`);
  }
});

test("offers only show for programmes we've joined", () => {
  assert.deepEqual(offersFor("offers", new Date("2026-11-10T12:00:00Z"), []), []);
});

test("every offer has a valid window, a place and an https retailer page", () => {
  for (const o of OFFERS) {
    assert.ok(new Date(o.starts) < new Date(o.ends), `${o.id} dates`);
    assert.ok(o.places.length && o.places.includes("offers"), `${o.id} places`);
    assert.match(o.url, /^https:\/\//);
    assert.match(o.checked, /^\d{4}-\d{2}-\d{2}$/);
  }
});

test("offer links go through Awin with the landing page last", () => {
  const href = offerLink(bulbs, "offer-test");
  assert.match(href, /awinmid=5190&awinaffid=3143222&clickref=offer-test&ued=/);
});
