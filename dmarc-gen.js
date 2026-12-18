// Generador de registro DMARC (lógica pura, probada con Node).
export function buildDmarc({ policy = "none", rua = "", pct = 100, sp = "", adkim = "r", aspf = "r" }) {
  if (!["none", "quarantine", "reject"].includes(policy)) throw new Error("política no permitida");
  const p = Number(pct);
  if (!Number.isInteger(p) || p < 1 || p > 100) throw new Error("pct debe ser un entero entre 1 y 100");
  if (!["r", "s"].includes(adkim) || !["r", "s"].includes(aspf)) throw new Error("alineación no permitida");
  const mail = rua.trim().toLowerCase();
  if (mail && !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(mail)) throw new Error("correo de reportes inválido");
  const parts = ["v=DMARC1", "p=" + policy];
  if (mail) parts.push("rua=mailto:" + mail);
  if (p !== 100) parts.push("pct=" + p);
  if (sp) { if (!["none", "quarantine", "reject"].includes(sp)) throw new Error("política de subdominios no permitida"); parts.push("sp=" + sp); }
  if (adkim === "s") parts.push("adkim=s");
  if (aspf === "s") parts.push("aspf=s");
  const warnings = [];
  if (policy === "none") warnings.push("p=none solo monitorea: no protege todavía.");
  if (!mail) warnings.push("Sin rua no recibís reportes para saber quién envía correo por tu dominio.");
  if (policy !== "none" && p < 100) warnings.push("Con pct menor a 100 la política se aplica solo a una parte de los mensajes.");
  return { record: parts.join("; "), warnings };
}
