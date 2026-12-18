import { buildSpf } from "./spf-gen.js"; import assert from "node:assert/strict";
assert.equal(buildSpf({ includes: ["_spf.google.com"], policy: "-all" }).record, "v=spf1 include:_spf.google.com -all");
assert.equal(buildSpf({ mx: true, ip4: ["203.0.113.5"] }).record, "v=spf1 mx ip4:203.0.113.5 ~all");
assert.throws(() => buildSpf({ includes: ["x y"] })); assert.throws(() => buildSpf({ policy: "+all" }));
assert.ok(buildSpf({ includes: Array(11).fill("a.com") }).warning);
console.log("spf-gen OK");
