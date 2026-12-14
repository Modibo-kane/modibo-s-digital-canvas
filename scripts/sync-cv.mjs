// Met à jour le CV public du portfolio sur Sɛbɛn (PUT /v1/cv-profiles/fr).
// Le token reste côté serveur (variable SEBEN_API_TOKEN, jamais VITE_) ; le site ne reçoit
// que le lien public /p/<slug>, écrit dans src/data/cv-link.json.
// Lancé avant chaque build (npm "prebuild") : sans token, ou si le CV n'a pas changé,
// le lien déjà enregistré est gardé et rien n'est compté sur le quota.
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildCvData } from "../src/data/cv-data.js";

const SITE = (process.env.SEBEN_URL || "https://api-pdf.modibokanebis.workers.dev").replace(/\/+$/, "");
const KEY = "fr";
const TEMPLATE = "sobre";
const root = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const LINK_FILE = root("src/data/cv-link.json");
const HASH_FILE = root(".seben/cv.hash");

const readText = (file) => readFile(file, "utf8").catch(() => "");

async function main() {
  const body = { ...buildCvData(), template: TEMPLATE, langue: "fr" };
  const hash = createHash("sha256").update(JSON.stringify(body)).digest("hex");

  const link = JSON.parse((await readText(LINK_FILE)) || "{}");
  const savedHash = (await readText(HASH_FILE)).trim();
  if (link.url && savedHash === hash) {
    console.log("[sync-cv] CV inchangé, lien conservé.");
    return;
  }

  const token = process.env.SEBEN_API_TOKEN;
  if (!token) {
    console.warn("[sync-cv] SEBEN_API_TOKEN absent : CV public non mis à jour, lien actuel conservé.");
    return;
  }

  const res = await fetch(`${SITE}/v1/cv-profiles/${KEY}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
      // Même contenu renvoyé dans les 24 h : ni recompté ni refacturé.
      "Idempotency-Key": hash,
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(60_000),
  });

  if (!res.ok) {
    // Jamais le token ni le corps brut : seulement le statut et le code d'erreur.
    const data = await res.json().catch(() => ({}));
    console.warn(`[sync-cv] Échec ${res.status}${data.code ? ` (${data.code})` : ""} : lien actuel conservé.`);
    if (data.errors) console.warn("[sync-cv] Champs refusés :", Object.keys(data.errors).join(", "));
    return;
  }

  const { profile, ats_score: ats, warnings } = await res.json();
  if (!profile?.url?.startsWith("/p/")) {
    console.warn("[sync-cv] Réponse inattendue : lien actuel conservé.");
    return;
  }

  await writeFile(LINK_FILE, `${JSON.stringify({ url: `${SITE}${profile.url}` }, null, 2)}\n`);
  await mkdir(dirname(HASH_FILE), { recursive: true });
  await writeFile(HASH_FILE, `${hash}\n`);
  console.log(`[sync-cv] CV public à jour (${TEMPLATE})${ats ? `, score ATS ${ats}` : ""}.`);
  if (warnings?.length) console.log("[sync-cv] Remarques :", warnings.join(" | "));
}

// Le build ne doit jamais échouer à cause du CV : le site garde le dernier lien connu.
main().catch((err) => console.warn(`[sync-cv] Erreur réseau : ${err.message}. Lien actuel conservé.`));
