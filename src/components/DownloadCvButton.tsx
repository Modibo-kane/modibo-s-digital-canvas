import { Download } from "lucide-react";
import { FillLayer, RollLabel } from "@/components/motion/PillLink";
import { pillBase, pillVariants } from "@/lib/pill";
import cvLink from "@/data/cv-link.json";

// Lien public du CV sur Sɛbɛn (écrit par scripts/sync-cv.mjs au build) : aucun token
// côté navigateur, aucun appel à l'API au clic, le PDF est servi déjà généré.
const cvUrl: string | undefined = (cvLink as { url?: string }).url;

const DownloadCvButton = () => {
  // Tant que le CV public n'a pas été créé, pas de bouton cassé.
  if (!cvUrl) return null;

  return (
    <a
      href={`${cvUrl}?download=1`}
      rel="noopener"
      data-cursor="PDF"
      aria-label="Télécharger mon CV (PDF)"
      className={`${pillBase} ${pillVariants.outline}`}
    >
      <FillLayer />
      <span className="relative flex items-center gap-2 transition-colors duration-300 group-hover:text-secondary-foreground">
        <Download size={16} aria-hidden="true" />
        <RollLabel>Télécharger mon CV</RollLabel>
      </span>
    </a>
  );
};

export default DownloadCvButton;
