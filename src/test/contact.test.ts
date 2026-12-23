import { describe, it, expect } from "vitest";
import { LIMITS, buildMailto } from "@/lib/contact";

describe("buildMailto", () => {
  it("prépare un mail lisible vers l'adresse du portfolio", () => {
    const url = buildMailto("moi@example.com", { name: "Awa", email: "awa@example.com", message: "Bonjour !" });
    const parsed = new URL(url);
    expect(parsed.protocol).toBe("mailto:");
    expect(parsed.pathname).toBe("moi@example.com");
    expect(parsed.searchParams.get("subject")).toBe("Contact portfolio — Awa");
    expect(parsed.searchParams.get("body")).toBe("Bonjour !\n\nAwa\nawa@example.com");
  });

  it("n'autorise pas l'ajout d'en-têtes (cc, bcc) via les champs", () => {
    const url = buildMailto("moi@example.com", {
      name: "x&bcc=pirate@example.com",
      email: "a@b.c\r\nBcc: pirate@example.com",
      message: "?cc=pirate@example.com",
    });
    const params = new URL(url).searchParams;
    expect([...params.keys()]).toEqual(["subject", "body"]);
    expect(url).not.toMatch(/[&?](cc|bcc)=/i);
  });

  it("coupe un message trop long", () => {
    const url = buildMailto("moi@example.com", { name: "A", email: "a@b.c", message: "x".repeat(5000) });
    const body = new URL(url).searchParams.get("body") ?? "";
    expect(body.startsWith("x".repeat(LIMITS.message) + "\n")).toBe(true);
  });
});
