import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import App from "@/App";
import ContactSection from "@/components/ContactSection";
import { contact, siteProjects } from "@/data/profile";

const goTo = (path: string) => window.history.pushState({}, "", path);

afterEach(() => {
  cleanup();
  goTo("/");
});

describe("Page d'accueil", () => {
  it("affiche toutes les sections et le menu", () => {
    goTo("/");
    const { container } = render(<App />);
    for (const id of ["accueil", "profil", "competences", "projets", "contact"]) {
      expect(container.querySelector(`#${id}`)).not.toBeNull();
    }
    expect(screen.getByRole("navigation", { name: "Navigation principale" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Modibo/);
  });

  it("montre chaque projet avec son image et un lien sûr", () => {
    goTo("/");
    render(<App />);
    for (const p of siteProjects) {
      const img = screen.getByAltText(`Aperçu du site ${p.titre}`);
      expect(img.getAttribute("src")).toMatch(/\.webp$/);
      const link = img.closest("a");
      expect(link).toHaveAttribute("href", p.link);
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  it("affiche la page 404 sur une adresse inconnue", () => {
    goTo("/page-inconnue");
    render(<App />);
    expect(screen.getByText("404")).toBeInTheDocument();
  });
});

describe("Formulaire de contact", () => {
  it("ouvre la messagerie avec le message, puis confirme", async () => {
    const original = window.location;
    let opened = "";
    // jsdom ne sait pas ouvrir une messagerie : on intercepte l'adresse demandée.
    Object.defineProperty(window, "location", {
      configurable: true,
      value: { ...original, set href(v: string) { opened = v; }, get href() { return opened; } },
    });
    try {
      render(<ContactSection />);
      fireEvent.change(screen.getByLabelText("Votre nom"), { target: { value: "Awa" } });
      fireEvent.change(screen.getByLabelText("Votre email"), { target: { value: "awa@example.com" } });
      fireEvent.change(screen.getByLabelText("Votre message"), { target: { value: "Bonjour" } });
      fireEvent.submit(screen.getByLabelText("Votre nom").closest("form")!);
      expect(opened.startsWith(`mailto:${contact.email}?`)).toBe(true);
      expect(await screen.findByRole("status", {}, { timeout: 3000 })).toHaveTextContent("prêt dans votre messagerie");
    } finally {
      Object.defineProperty(window, "location", { configurable: true, value: original });
    }
  });
});
