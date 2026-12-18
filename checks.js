// Lógica pura (sin DOM) para poder probarla con Node.
export async function dohTxt(name, fetchFn = fetch) {
  const url = `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=TXT`;
  const r = await fetchFn(url, { headers: { accept: "application/dns-json" } });
  if (!r.ok) throw new Error("DNS " + r.status);
  const j = await r.json();
  return (j.Answer || []).filter(a => a.type === 16).map(a => a.data.replace(/^"|"$/g, "").replace(/" "/g, ""));
}

export function parseSpf(records) {
  const spf = records.find(t => /^v=spf1\b/i.test(t));
  if (!spf) return { ok: false, msg: "No hay registro SPF." };
  const all = (spf.match(/([~\-+?]?)all\b/i) || [])[1];
  if (all === "+" || all === "?" ) return { ok: false, msg: "SPF permisivo (" + all + "all).", raw: spf };
  if (!all && !/all\b/i.test(spf)) return { ok: false, msg: "SPF sin mecanismo 'all' final.", raw: spf };
  return { ok: true, msg: all === "-" ? "SPF estricto (-all)." : "SPF con ~all (aceptable).", raw: spf };
}

export function parseDmarc(records) {
  const d = records.find(t => /^v=DMARC1\b/i.test(t));
  if (!d) return { ok: false, msg: "No hay registro DMARC.", policy: null };
  const policy = (d.match(/\bp=([a-z]+)/i) || [])[1]?.toLowerCase() || "none";
  const hasRua = /\brua=/i.test(d);
  if (policy === "none") return { ok: false, msg: "DMARC en p=none (solo monitoreo)" + (hasRua ? "." : " y sin reportes (rua)."), policy, raw: d };
  return { ok: true, msg: `DMARC activo (p=${policy}).`, policy, raw: d };
}

export async function checkDomain(domain, fetchFn = fetch) {
  const [root, dm] = await Promise.all([dohTxt(domain, fetchFn), dohTxt("_dmarc." + domain, fetchFn)]);
  return { domain, spf: parseSpf(root), dmarc: parseDmarc(dm) };
}
