import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { enquiryMessage, site, whatsappLink } from "../config/site.ts";
import { gallery } from "./gallery.ts";
import { categories, products } from "./products.ts";

test("product slugs are unique and every category is real and used", () => {
  assert.equal(new Set(products.map((p) => p.slug)).size, products.length);
  assert.deepEqual(new Set(products.map((p) => p.category)), new Set(categories.map((c) => c.slug)));
});

test("every listed photo exists", () => {
  for (const { src } of [...gallery, ...products.flatMap((p) => p.photos ?? [])]) {
    assert.ok(existsSync(`public${src}`), `missing public${src}`);
  }
});

test("WhatsApp number is digits only and the message survives encoding", () => {
  assert.match(site.whatsapp, /^(\d{11,15})?$/);
  const message = enquiryMessage("Shirts & coats");
  assert.equal(new URL(whatsappLink(message)).searchParams.get("text"), message);
});
