import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createServer } from "node:http";
import { once } from "node:events";
import next from "next";

function read(path) {
  return readFileSync(new URL("../" + path, import.meta.url), "utf8");
}

function contract(name) {
  return JSON.parse(read("src/app/reactedge/contracts/" + name + ".json"));
}

function page(name) {
  return read(".next/server/app/" + name + ".html").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

function escapeText(text) {
  return text.replaceAll("&", "&amp;").replaceAll("'", "&#x27;").replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

async function listen(server) {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  return "http://127.0.0.1:" + server.address().port;
}

test("homepage HTML and finder endpoint share the TradeHome catalogue", async t => {
  const sellers = [
    { id: "trader-a", name: "A & B", category: "Plumbers", lat: 50, lng: -2 },
    { id: "demo-trader-b", name: "Studio B", category: "Decorators", lat: 51, lng: -1 },
  ];
  let rows = [sellers[0], sellers[0]];
  const api = createServer((request, response) => {
    assert.equal(request.url, "/members?directory=tradehome");
    response.end(JSON.stringify(rows));
  });
  const previousOrigin = process.env.MEMBER_API_ORIGIN;
  t.after(() => {
    if (previousOrigin === undefined) delete process.env.MEMBER_API_ORIGIN;
    else process.env.MEMBER_API_ORIGIN = previousOrigin;
  });
  process.env.MEMBER_API_ORIGIN = await listen(api);
  t.after(() => api.close());
  const app = next({ dev: false });
  await app.prepare();
  const server = createServer(app.getRequestHandler());
  const origin = await listen(server);
  t.after(async () => {
    server.close();
    await app.close();
  });

  assert.equal((await fetch(origin + "/api/members")).status, 503);
  const unavailable = await fetch(origin);
  assert.match(await unavailable.text(), /Trader directory unavailable/);
  for (const id of [" ", "bad|id"]) {
    rows = [{ ...sellers[0], id }];
    assert.equal((await fetch(origin + "/api/members")).status, 503);
  }
  rows = sellers;
  const members = await fetch(origin + "/api/members?directory=other");
  assert.deepEqual((await members.json()).map(row => row.id), sellers.map(row => row.id));
  const response = await fetch(origin);
  const html = (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  assert.equal(response.status, 200);
  assert.equal(contract("sellerfinder").data.sellers, undefined);
  assert.equal(html.match(/class="reactedge-sellerlisting"/g)?.length, 1);
  assert.equal(html.match(/class="sellerCard\b/g)?.length, sellers.length);
  const [featured, listing] = html.split('id="trades"');
  assert.ok(featured.includes(escapeText(sellers[0].name)));
  assert.ok(!featured.includes(sellers[1].name));
  for (const seller of sellers) assert.ok(listing.includes(escapeText(seller.name)));

  rows = [];
  const cached = await fetch(origin + "/api/members");
  assert.deepEqual((await cached.json()).map(row => row.id), sellers.map(row => row.id));
});

test("the built contact page includes one form before JavaScript runs", () => {
  const contact = page("contact");
  assert.equal(contact.match(/data-contact-form=/g)?.length, 1);
  assert.match(contact, /<textarea\b/);
});
