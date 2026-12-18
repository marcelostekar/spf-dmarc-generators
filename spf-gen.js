// Generador de registro SPF (lógica pura, probada con Node).
export function buildSpf({ includes = [], ip4 = [], ip6 = [], mx = false, a = false, policy = "~all" }) {
  const clean = s => s.trim().toLowerCase();
  const bad = x => !/^[a-z0-9._:\/-]+$/.test(x);
  const parts = ["v=spf1"];
  if (mx) parts.push("mx"); if (a) parts.push("a");
  for (const i of includes.map(clean).filter(Boolean)) { if (bad(i)) throw new Error("include inválido: " + i); parts.push("include:" + i); }
  for (const i of ip4.map(clean).filter(Boolean)) { if (bad(i)) throw new Error("ip4 inválida: " + i); parts.push("ip4:" + i); }
  for (const i of ip6.map(clean).filter(Boolean)) { if (bad(i)) throw new Error("ip6 inválida: " + i); parts.push("ip6:" + i); }
  if (!["~all", "-all"].includes(policy)) throw new Error("política no permitida");
  parts.push(policy);
  const lookups = (mx ? 1 : 0) + (a ? 1 : 0) + includes.filter(Boolean).length;
  return { record: parts.join(" "), lookups, warning: lookups > 10 ? "SPF permite como máximo 10 consultas DNS: este registro las supera." : null };
}
