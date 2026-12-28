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

test("homepage HTML and finder endpoint share the server-configured catalogue", async t => {
  const sellers = [
    { id: "demo-trader-a", name: "A & B", category: "Plumbers", lat: 50, lng: -2, verified: false, featured: true },
    { id: "trader-b", name: "Studio B", category: "Decorators", lat: 51, lng: -1, verified: true, featured: false },
    { id: "trader-c", name: "Studio C", category: "Decorators", lat: 51, lng: -1, verified: true },
    { id: "trader-d", name: "Studio D", category: "Decorators", lat: 51, lng: -1 },
    { id: "trader-e", name: "Studio E", category: "Decorators", lat: 51, lng: -1, featured: "true" },
  ];
  let rows = [sellers[0], sellers[0]];
  const path = "/v1/members?directory=test%26club&region=uk";
  const api = createServer((request, response) => {
    assert.equal(request.url, path);
    response.end(JSON.stringify(rows));
  });
  const previousUrl = process.env.NEXT_PUBLIC_SELLERFINDER_URL;
  t.after(() => {
    if (previousUrl === undefined) delete process.env.NEXT_PUBLIC_SELLERFINDER_URL;
    else process.env.NEXT_PUBLIC_SELLERFINDER_URL = previousUrl;
  });
  process.env.NEXT_PUBLIC_SELLERFINDER_URL = (await listen(api)) + path;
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
  assert.doesNotMatch(html, /Poole, Dorset/);
  assert.match(html, /Find local tradespeople and services/);
  assert.equal(html.match(/class="reactedge-sellerlisting"/g)?.length, 1);
  assert.equal(html.match(/class="sellerCard\b/g)?.length, sellers.length);
  assert.match(html, /aria-label="Saved traders \(0\)"/);
  const [featured, listing] = html.split('id="trades"');
  assert.equal(featured.match(/class="categoryfeatured__card"/g)?.length, 1);
  assert.match(featured, /href="#featured-demo-trader-a"/);
  assert.match(featured, /<article id="featured-demo-trader-a"/);
  assert.ok(featured.includes(escapeText(sellers[0].name)));
  assert.match(featured, /<button class="tc-unverified"[^>]*disabled[^>]*>Unverified<\/button>/);
  const cards = listing.split('<li class="sellerCard">').slice(1);
  for (const [index, seller] of sellers.entries()) {
    const card = cards[index].split("</li>")[0];
    assert.ok(card.includes(escapeText(seller.name)));
    assert.ok(card.includes(`href="/report?trader=${seller.id}"`));
    assert.ok(card.includes(`href="/claim?trader=${seller.id}"`));
    if (seller.verified === true) assert.doesNotMatch(card, /Unverified/);
    else assert.match(card, /<button class="sellerBookmark tc-unverified"[^>]*disabled[^>]*>Unverified<\/button>/);
  }
  for (const seller of sellers.slice(1)) assert.ok(!featured.includes(seller.name));

  assert.match(featured, /href="\/report\?trader=demo-trader-a"/);
  const report = await fetch(origin + "/report?trader=demo-trader-a");
  const form = (await report.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  assert.match(form, /Business name<input[^>]*readOnly=""[^>]*value="A &amp; B"/i);
  assert.match(form, /data-contact-form/);
  assert.match(form, /data-field-name="business"/);
  for (const reason of ["Incorrect business information", "Business no longer trading", "Request removal of this listing", "Other issue"]) {
    assert.ok(form.includes(reason));
  }
  assert.doesNotMatch(form, /type="checkbox"|Business owner/);
  const claim = await fetch(origin + "/claim?trader=demo-trader-a");
  const claimForm = (await claim.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  assert.match(claimForm, /Business name<input[^>]*value="A &amp; B"/);
  assert.match(claimForm, /Business owner/);
  assert.match(claimForm, /Authorised representative/);
  assert.match(claimForm, /type="checkbox"[^>]*required/);
  assert.match(claimForm, /<option[^>]*>I confirm that I am authorised to represent this business\.<\/option>/);
  assert.match(claimForm, /I confirm that I am authorised to represent this business\.<\/label>/);
  assert.doesNotMatch(claimForm, /Incorrect business information/);
  const missing = await fetch(origin + "/report?trader=missing");
  assert.doesNotMatch(await missing.text(), /data-contact-form/);

  let submitted;
  let upstreamStatus = 200;
  const inbox = createServer(async (request, response) => {
    assert.equal(request.method, "POST");
    assert.equal(request.url, "/service/send/message");
    let body = "";
    for await (const chunk of request) body += chunk;
    submitted = JSON.parse(body);
    response.statusCode = upstreamStatus;
    response.end();
  });
  const previousEndpoint = process.env.CONTACT_MESSAGE_SERVICE_URL;
  const service = new URL(read(".env.example").match(/^CONTACT_MESSAGE_SERVICE_URL=(.+)$/m)[1]);
  assert.equal(service.origin, "https://contact.reactedge.net");
  const endpoint = (await listen(inbox)) + service.pathname;
  delete process.env.CONTACT_MESSAGE_SERVICE_URL;
  t.after(() => {
    inbox.close();
    if (previousEndpoint === undefined) delete process.env.CONTACT_MESSAGE_SERVICE_URL;
    else process.env.CONTACT_MESSAGE_SERVICE_URL = previousEndpoint;
  });
  const contact = {
    origin: "tradehome.club", turnstileToken: "test-token",
    fields: { name: "Jane", email: "jane@example.com", message: "Please review" },
  };
  const relay = origin + contract("contactus").data.endpoint;
  const submit = (id, payload) => fetch(id ? relay + "?trader=" + encodeURIComponent(id) : relay, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const general = { ...contact, category: "general" };
  assert.equal((await submit(null, general)).status, 503);
  process.env.CONTACT_MESSAGE_SERVICE_URL = endpoint;
  const reportPayload = { ...contact, category: "report-closed", fields: { ...contact.fields, business: sellers[0].name } };
  assert.equal((await submit("missing", reportPayload)).status, 404);
  assert.equal((await submit(sellers[0].id, { ...reportPayload, fields: null })).status, 400);
  assert.equal(submitted, undefined);

  for (const [seller, payload] of [
    [sellers[0], reportPayload],
    [sellers[1], { ...contact, category: "claim-owner", fields: { ...contact.fields, authorised: "true" } }],
  ]) {
    const fields = { ...payload.fields, traderId: "wrong-id", traderName: "Wrong name" };
    if (payload === reportPayload) fields.business = "Wrong business";
    assert.equal((await submit(seller.id, { ...payload, fields })).status, 204);
    assert.deepEqual(submitted, {
      ...payload,
      fields: { ...payload.fields, traderId: seller.id, traderName: seller.name },
    });
  }

  upstreamStatus = 204;
  assert.equal((await submit(null, general)).status, 204);
  assert.deepEqual(submitted, general);
  upstreamStatus = 502;
  assert.equal((await submit(null, general)).status, 502);

  rows = [];
  const cached = await fetch(origin + "/api/members");
  assert.deepEqual((await cached.json()).map(row => row.id), sellers.map(row => row.id));

  // Refresh the catalogue with the unflagged data shape used by TradeHome.
  const now = Date.now();
  t.mock.method(Date, "now", () => now + 3_600_001);
  rows = [
    sellers[3],
    { ...sellers[3], id: "wesley-hayman", name: "Updated member name" },
  ];
  const refreshed = await fetch(origin);
  const [selection, directory] = (await refreshed.text()).split('id="trades"');
  assert.doesNotMatch(selection, /Featured members/);
  assert.match(directory, /Updated member name/);
  assert.doesNotMatch(selection, /Studio D/);
  assert.match(directory, /Studio D/);
});

test("the built contact page includes one form before JavaScript runs", () => {
  const contact = page("contact");
  assert.match(contact, /href="\/#saved">Saved<\/a>/);
  assert.equal(contact.match(/data-contact-form=/g)?.length, 1);
  assert.doesNotMatch(contact, /name="traderName"|data-field-name="business"/);
  assert.match(contact, /<textarea\b/);
  assert.doesNotMatch(contact, /Poole, Dorset|Poole business listing|Poole directory/);
});
