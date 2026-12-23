/** Limites des champs du formulaire de contact (un lien mailto trop long est tronqué par certains clients mail). */
export const LIMITS = { name: 100, email: 254, message: 1500 } as const;

export type ContactMessage = { name: string; email: string; message: string };

const clean = (v: string, max: number) => v.replace(/\s+$/g, "").trim().slice(0, max);

/**
 * Construit le lien mailto qui ouvre la messagerie du visiteur avec le message prêt à partir.
 * Tout est encodé : aucun caractère saisi ne peut ajouter d'en-tête (cc, bcc…) au mail.
 */
export const buildMailto = (to: string, { name, email, message }: ContactMessage) => {
  const n = clean(name, LIMITS.name);
  const e = clean(email, LIMITS.email);
  const m = clean(message, LIMITS.message);
  const subject = `Contact portfolio — ${n}`;
  const body = `${m}\n\n${n}\n${e}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};
