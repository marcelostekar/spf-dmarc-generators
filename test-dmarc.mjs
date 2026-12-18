import { buildDmarc } from "./dmarc-gen.js"; import assert from "node:assert/strict";
assert.equal(buildDmarc({ policy: "none", rua: "r@ejemplo.com" }).record, "v=DMARC1; p=none; rua=mailto:r@ejemplo.com");
assert.equal(buildDmarc({ policy: "quarantine", rua: "r@ejemplo.com", pct: 25 }).record, "v=DMARC1; p=quarantine; rua=mailto:r@ejemplo.com; pct=25");
assert.equal(buildDmarc({ policy: "reject", adkim: "s", aspf: "s" }).record, "v=DMARC1; p=reject; adkim=s; aspf=s");
assert.throws(() => buildDmarc({ policy: "xx" })); assert.throws(() => buildDmarc({ pct: 0 })); assert.throws(() => buildDmarc({ rua: "no-es-correo" }));
assert.ok(buildDmarc({ policy: "none" }).warnings.length === 2);
console.log("dmarc-gen OK");
