import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

function page(name) {
  const html = readFileSync(new URL(`../.next/server/app/${name}.html`, import.meta.url), "utf8");
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

test("the built directory includes the full seller preview and one listing", () => {
  const home = page("index");
  const contract = new URL("../src/app/reactedge/contracts/sellerfinder.json", import.meta.url);
  const { sellers } = JSON.parse(readFileSync(contract, "utf8")).data;
  assert.ok(sellers.length);
  assert.equal(new Set(sellers.map(({ id }) => id)).size, sellers.length);
  assert.ok(sellers.every(({ id }) => id.trim() && !id.includes("|")));
  assert.equal(home.match(/class="reactedge-sellerfinder"/g)?.length, 1);
  assert.equal(home.match(/class="sellerCard\b/g)?.length, sellers.length);
  assert.equal(home.match(/class="reactedge-sellerlisting"/g)?.length, 1);
});

test("the built contact page includes one form before JavaScript runs", () => {
  const contact = page("contact");
  assert.equal(contact.match(/data-contact-form=/g)?.length, 1);
  assert.match(contact, /<textarea\b/);
});
