// Run with node --test tests/funnel.cjs. No credentials or outbound requests.
const test = require("node:test");
const assert = require("node:assert/strict");
const ts = require("typescript");
const fs = require("node:fs");
const Module = require("node:module");
const path = require("node:path");
const original = Module._resolveFilename;
Module._resolveFilename = function (name, ...args) {
  if (name.startsWith("@/")) name = path.join(__dirname, "../src", name.slice(2));
  return original.call(this, name, ...args);
};
require.extensions[".ts"] = (mod, filename) => {
  const code = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  mod._compile(code, filename);
};

const { queueInquiry, flushPendingLeadEvent } = require("../src/lib/lead-event");
const { recordCallBooked } = require("../src/lib/booking-conversion");
const store = new Map();
global.window = {
  dataLayer: [], location: { pathname: "/contact/thanks/" },
  sessionStorage: { setItem: store.set.bind(store), getItem: store.get.bind(store), removeItem: store.delete.bind(store) },
};
process.env.AGENCY_SHEET_WEBHOOK = "https://example.invalid";
const events = () => window.dataLayer.filter(a => a[0] === "event");
for (const form of ["agency", "contact"]) {
  const partner = form === "agency";
  const { POST } = require("../src/app/api/" + (partner ? "agency-partner" : "contact-lead") + "/route");
  const payload = {
    name: "Example Tester", email: "synthetic@example.invalid", website: "example.invalid",
    ...(partner ? { agency: "Example" } : { company: "Example", need: "Synthetic form submission" }),
  };
  const submit = data => POST(new Request("https://example.invalid", { method: "POST", body: JSON.stringify(data) }));
  test(form + " requires confirmed delivery and consumes only its own receipt once", async () => {
    assert.equal(flushPendingLeadEvent(form), false);
    let sent; let ok = false;
    global.fetch = async (url, opts) => {
      assert.equal(url, "https://example.invalid");
      sent = JSON.parse(opts.body);
      return Response.json({ ok });
    };
    assert.equal((await submit({})).status, 400);
    assert.deepEqual(await (await submit({ ...payload, [partner ? "company" : "fax"]: "bot" })).json(), { ok: true });
    assert.equal(sent, undefined);
    assert.equal((await submit(payload)).status, 502);
    ok = true;
    const response = await (await submit(payload)).json();
    assert.equal(response.lead, true);
    assert.ok(sent.message.includes("Inquiry ID: " + response.inquiryId));
    const before = events().length;
    queueInquiry(form, response.inquiryId);
    assert.equal(flushPendingLeadEvent(partner ? "contact" : "agency"), false);
    assert.equal(flushPendingLeadEvent(form), true);
    assert.equal(flushPendingLeadEvent(form), false);
    assert.equal(events().length, before + 1);
    const e = events().at(-1);
    assert.equal(e[1], partner ? "agency_partner_submit" : "contact_form_submit");
    assert.equal(e[2].inquiry_id, response.inquiryId);
    assert.equal(e[2].send_to, "G-Z1L4M2SD14");
    queueInquiry(form, payload.email);
    assert.equal(flushPendingLeadEvent(form), false);
    store.set("ht_received_" + form, JSON.stringify({id: response.inquiryId, time: Date.now() - 301000}));
    assert.equal(flushPendingLeadEvent(form), false);
    assert.doesNotMatch(JSON.stringify(window.dataLayer), /synthetic|example.invalid|qualif|conversion/i);
  });
}
test("two calendar callbacks count one booking, with no qualification", () => {
  const before = events().length;
  assert.equal(recordCallBooked("embed"), true);
  assert.equal(recordCallBooked("embed"), false);
  assert.deepEqual(events().slice(before).map(e => e[1]), ["call_booked", "conversion"]);
});
