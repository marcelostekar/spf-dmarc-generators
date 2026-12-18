# spf-dmarc-generators

Small, dependency-free JavaScript modules to build SPF and DMARC records and to check a domain's current SPF/DMARC through Cloudflare's public DNS-over-HTTPS.

Módulos pequeños de JavaScript, sin dependencias, para generar registros SPF y DMARC y revisar el SPF/DMARC actual de un dominio por DNS público (DoH de Cloudflare).

## Modules
- `spf-gen.js`: `buildSpf({includes, mx, ip4, policy})` → `{record, warning}`. Validates input, rejects `+all`, warns when the record may exceed the 10-lookup limit.
- `dmarc-gen.js`: `buildDmarc({policy, rua, pct})` → `{record, warnings}`. Validates policy, `pct`, alignment and the reporting address; warns that `p=none` only monitors, that a missing `rua` gives no reports, and that `pct` below 100 applies the policy to only part of the mail.
- `checks.js`: `checkDomain(domain)` → `{spf, dmarc}` with plain-language messages (browser, uses DoH).

## Example
```js
import { buildSpf } from "./spf-gen.js";
buildSpf({ includes: ["_spf.google.com"], policy: "-all" }).record;
// "v=spf1 include:_spf.google.com -all"
```

## Tests
```
node test.mjs
node test-dmarc.mjs
```

## Live tool
https://tools.nexoaudit.com (free SPF/DMARC checker and generators, Spanish).

## Notes
Written with AI assistance and reviewed and tested by the author. Informational only. License: MIT. Author: Marcelo Stekar · [Nexo Audit](https://nexoaudit.com)
